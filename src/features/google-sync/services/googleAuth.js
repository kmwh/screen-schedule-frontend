/**
 * Google OAuth & Identity Services Manager
 * Handles client-side authentication using Google Identity Services (GIS).
 */

const STORAGE_KEYS = {
  CLIENT_ID: 'deskcanvas_google_client_id',
  TOKEN: 'deskcanvas_google_token',
  USER: 'deskcanvas_google_user',
  TOKEN_EXPIRES: 'deskcanvas_google_token_expires',
};

const FALLBACK_CLIENT_ID =
  '201130827708-ab9bughs2t4hrd1v1em28g0sqpshbc79.apps.googleusercontent.com';

// Default scopes needed for User profile and app-specific Google Drive access
export const GOOGLE_SCOPES = [
  'https://www.googleapis.com/auth/userinfo.profile',
  'https://www.googleapis.com/auth/userinfo.email',
  'https://www.googleapis.com/auth/drive.file', // Access only to files created by DeskCanvas
].join(' ');

function safeStorageGet(key) {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, value);
  } catch {
    // Ignore quota or storage restriction errors
  }
}

function safeStorageRemove(key) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(key);
  } catch {
    // Ignore storage restriction errors
  }
}

export function getStoredClientId() {
  return (
    import.meta.env.GOOGLE_CLIENT_ID ||
    import.meta.env.VITE_GOOGLE_CLIENT_ID ||
    safeStorageGet(STORAGE_KEYS.CLIENT_ID) ||
    FALLBACK_CLIENT_ID
  );
}

export function saveStoredClientId(clientId) {
  if (clientId && clientId.trim()) {
    safeStorageSet(STORAGE_KEYS.CLIENT_ID, clientId.trim());
  } else {
    safeStorageRemove(STORAGE_KEYS.CLIENT_ID);
  }
}

export function getStoredUser() {
  try {
    const raw = safeStorageGet(STORAGE_KEYS.USER);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getStoredToken() {
  const token = safeStorageGet(STORAGE_KEYS.TOKEN);
  const expiresAt = Number(safeStorageGet(STORAGE_KEYS.TOKEN_EXPIRES) || 0);

  // If token is expired (with 60s buffer), return null
  if (!token || (expiresAt && Date.now() > expiresAt - 60000)) {
    return null;
  }
  return token;
}

export function saveAuthSession(user, token, expiresIn = 3600) {
  if (user) {
    safeStorageSet(STORAGE_KEYS.USER, JSON.stringify(user));
  }
  if (token) {
    safeStorageSet(STORAGE_KEYS.TOKEN, token);
    const expiresAt = Date.now() + expiresIn * 1000;
    safeStorageSet(STORAGE_KEYS.TOKEN_EXPIRES, String(expiresAt));
  }
}

export function clearAuthSession() {
  safeStorageRemove(STORAGE_KEYS.TOKEN);
  safeStorageRemove(STORAGE_KEYS.USER);
  safeStorageRemove(STORAGE_KEYS.TOKEN_EXPIRES);
}

export function getTokenExpiresAt() {
  return Number(safeStorageGet(STORAGE_KEYS.TOKEN_EXPIRES) || 0);
}

export function isTokenExpired(bufferSeconds = 60) {
  const expiresAt = getTokenExpiresAt();
  if (!expiresAt) return true;
  return Date.now() >= expiresAt - bufferSeconds * 1000;
}

export function isTokenExpiringSoon(thresholdSeconds = 300) {
  const expiresAt = getTokenExpiresAt();
  if (!expiresAt) return true;
  return Date.now() >= expiresAt - thresholdSeconds * 1000;
}

/**
 * Request Access Token using Google Identity Services (GIS)
 * Supports silent refresh via prompt: '' (or empty prompt)
 * Handles popup closure and popup-blocked errors via error_callback so promises never hang.
 */
export function requestGoogleAccessToken(options = {}) {
  let clientId;
  let prompt = 'consent';

  if (typeof options === 'string') {
    clientId = options;
  } else {
    clientId = options.customClientId || getStoredClientId();
    if (options.prompt !== undefined) {
      prompt = options.prompt;
    }
  }

  if (!clientId) {
    clientId = getStoredClientId();
  }

  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      return reject(new Error('Window environment not available'));
    }

    if (!window.google?.accounts?.oauth2) {
      return reject(
        new Error(
          'Google Identity Services 스크립트가 아직 로드되지 않았습니다. 잠시 후 다시 시도해주세요.'
        )
      );
    }

    if (!clientId) {
      return reject(
        new Error('.env 파일의 GOOGLE_CLIENT_ID가 설정되지 않았습니다.')
      );
    }

    let settled = false;
    const settleResolve = (val) => {
      if (settled) return;
      settled = true;
      resolve(val);
    };
    const settleReject = (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    };

    try {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: GOOGLE_SCOPES,
        error_callback: (err) => {
          const type = err?.type || '';
          if (type === 'popup_closed') {
            settleReject(new Error('구글 로그인 창이 닫혀 인증이 취소되었습니다.'));
          } else if (type === 'popup_failed_to_open') {
            settleReject(
              new Error('브라우저에서 로그인 팝업이 차단되었습니다. 팝업 차단을 해제 후 다시 시도해주세요.')
            );
          } else {
            settleReject(
              new Error(err?.message || '구글 인증 요청 중 오류가 발생했습니다.')
            );
          }
        },
        callback: async (response) => {
          if (response.error) {
            return settleReject(new Error(response.error_description || response.error));
          }
          if (!response.access_token) {
            return settleReject(new Error('액세스 토큰을 받아오지 못했습니다.'));
          }

          if (response.scope && !response.scope.includes('drive.file')) {
            clearAuthSession();
            return settleReject(
              new Error(
                'Google Drive 권한이 허용되지 않았습니다. 로그인 팝업 창에서 "Google Drive 파일 및 폴더 생성" 권한 체크박스를 체크한 후 진행해주세요.'
              )
            );
          }

          try {
            const userInfoRes = await fetch(
              'https://www.googleapis.com/oauth2/v3/userinfo',
              {
                headers: {
                  Authorization: `Bearer ${response.access_token}`,
                },
              }
            );

            if (!userInfoRes.ok) {
              throw new Error('사용자 정보를 가져오는 데 실패했습니다.');
            }

            const userInfo = await userInfoRes.json();
            const user = {
              id: userInfo.sub,
              name: userInfo.name || userInfo.email.split('@')[0],
              email: userInfo.email,
              picture: userInfo.picture,
              isDemo: false,
            };

            const expiresIn = Number(response.expires_in) || 3600;
            saveAuthSession(user, response.access_token, expiresIn);

            settleResolve({
              user,
              token: response.access_token,
            });
          } catch (err) {
            settleReject(err);
          }
        },
      });

      const requestOptions = prompt ? { prompt } : {};
      client.requestAccessToken(requestOptions);
    } catch (err) {
      settleReject(err);
    }
  });
}
