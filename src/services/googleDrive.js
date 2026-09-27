/**
 * Google Drive REST API v3 Integration
 * Syncs DeskCanvas schedules, todos, and styles with Google Drive.
 * Automatically creates and uses the 'deskcanvas' folder.
 * Fallbacks gracefully so saving never fails.
 */

const FOLDER_NAME = 'deskcanvas';
const DRIVE_FILE_NAME = 'deskcanvas_data.json';

// Track window unloading to prevent errors when user closes the window during an active save
let isWindowUnloading = false;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => {
    isWindowUnloading = true;
    window.__isWindowUnloading = true;
  });
  window.addEventListener('pagehide', () => {
    isWindowUnloading = true;
    window.__isWindowUnloading = true;
  });
}

/**
 * Parses Drive API error responses into clear, actionable Korean messages
 */
export function parseDriveApiError(status, rawError) {
  try {
    const json = typeof rawError === 'string' ? JSON.parse(rawError) : rawError;
    const errorObj = json.error || {};
    const message = errorObj.message || (typeof rawError === 'string' ? rawError : '');
    const reason = errorObj.errors?.[0]?.reason || '';

    if (
      status === 401 ||
      reason === 'authError' ||
      message.includes('token') ||
      message.includes('credential')
    ) {
      return '구글 로그인 토큰이 만료되었습니다. 사이드바에서 다시 로그인해주세요.';
    }

    if (status === 403) {
      if (
        reason === 'accessNotConfigured' ||
        message.includes('has not been used') ||
        message.includes('disabled')
      ) {
        return 'Google Cloud Console에서 [Google Drive API]가 활성화되지 않았습니다. Google Cloud Console(console.cloud.google.com) ➔ [API 및 서비스] ➔ [라이브러리]에서 "Google Drive API"를 [사용] 설정해주세요.';
      }
      if (
        reason === 'insufficientPermissions' ||
        message.includes('insufficient') ||
        message.includes('Insufficient Permission')
      ) {
        return '드라이브 접근 권한이 부족합니다. 사이드바에서 [로그아웃] 후 다시 [구글 로그인]할 때 "Google Drive 파일 및 폴더 생성" 권한 체크박스를 허용해주세요.';
      }
      return `구글 드라이브 권한 오류 (403): ${message || '접근이 거부되었습니다. Cloud Console 설정을 확인해주세요.'}`;
    }

    return `구글 드라이브 요청 실패 (${status}): ${message || rawError}`;
  } catch {
    return `구글 드라이브 요청 실패 (${status}): ${rawError}`;
  }
}

/**
 * Searches for or creates the 'deskcanvas' folder in Google Drive.
 * If creation fails for any reason, gracefully returns null so file can be saved in root.
 */
export async function getOrCreateDeskCanvasFolder(token) {
  if (!token) return null;

  try {
    // 1. Search for existing 'deskcanvas' folder
    const query = encodeURIComponent(
      `name='${FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`
    );
    const searchUrl = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)&spaces=drive`;

    const searchRes = await fetch(searchUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (searchRes.ok) {
      const searchData = await searchRes.json();
      if (searchData.files && searchData.files.length > 0) {
        return searchData.files[0].id;
      }
    } else {
      console.warn('Folder search response status:', searchRes.status);
    }
  } catch (err) {
    console.warn('Error searching for deskcanvas folder:', err);
  }

  // 2. Folder not found -> Create the 'deskcanvas' folder
  try {
    const createUrl = 'https://www.googleapis.com/drive/v3/files';
    const createRes = await fetch(createUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: FOLDER_NAME,
        mimeType: 'application/vnd.google-apps.folder',
        description: 'DeskCanvas 주간 스케줄 및 할 일 데이터 저장 폴더',
      }),
    });

    if (createRes.ok) {
      const createdData = await createRes.json();
      return createdData.id;
    } else {
      const errText = await createRes.text();
      console.warn(`Folder creation notice (${createRes.status}):`, errText);
    }
  } catch (err) {
    console.warn('Error creating deskcanvas folder:', err);
  }

  // Graceful fallback to null: allow saving directly to root without throwing
  return null;
}

/**
 * Searches for existing deskcanvas_data.json inside deskcanvas folder (or anywhere in Drive)
 */
async function findDriveFile(token, folderId) {
  if (!token) return null;

  try {
    // 1. Search inside the specific folder first
    if (folderId) {
      const query = encodeURIComponent(
        `name='${DRIVE_FILE_NAME}' and '${folderId}' in parents and trashed=false`
      );
      const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name,modifiedTime)&spaces=drive`;
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const result = await response.json();
        if (result.files && result.files.length > 0) {
          return result.files[0];
        }
      }
    }

    // 2. Fallback: Search anywhere in drive
    const anyQuery = encodeURIComponent(
      `name='${DRIVE_FILE_NAME}' and trashed=false`
    );
    const anyUrl = `https://www.googleapis.com/drive/v3/files?q=${anyQuery}&fields=files(id,name,modifiedTime,parents)&spaces=drive`;
    const anyResponse = await fetch(anyUrl, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (anyResponse.ok) {
      const anyResult = await anyResponse.json();
      if (anyResult.files && anyResult.files.length > 0) {
        return anyResult.files[0];
      }
    }
  } catch (err) {
    console.warn('Error finding existing Drive file:', err);
  }

  return null;
}

/**
 * Save schedule, todo, and style data to Google Drive inside the deskcanvas folder
 */
export async function saveToGoogleDrive(data, token, isEmergencyUnload = false) {
  if (!token) {
    if (isEmergencyUnload || isWindowUnloading) return { success: false, aborted: true };
    throw new Error('유효한 구글 로그인 토큰이 없습니다. 다시 로그인해주세요.');
  }

  const timestamp = new Date().toISOString();
  const payload = {
    version: '1.0',
    appName: 'DeskCanvas',
    savedAt: timestamp,
    scheduleData: data.scheduleData || null,
    todoData: data.todoData || null,
    styleSettings: data.styleSettings || null,
  };

  try {
    // 1. Get or create the 'deskcanvas' folder
    const folderId = await getOrCreateDeskCanvasFolder(token);

    // 2. Search for existing deskcanvas_data.json
    const existingFile = await findDriveFile(token, folderId);

    if (existingFile) {
      // 3a. Update existing file content directly via media upload
      const updateUrl = `https://www.googleapis.com/upload/drive/v3/files/${existingFile.id}?uploadType=media`;
      const response = await fetch(updateUrl, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(payload, null, 2),
        keepalive: isEmergencyUnload || isWindowUnloading,
      });

      if (!response.ok) {
        if (isEmergencyUnload || isWindowUnloading) return { success: false, aborted: true };
        // If file was not found (404), maybe it was deleted, so fall through to create a new one
        if (response.status === 404) {
          return await createNewDriveFile(payload, folderId, token, isEmergencyUnload);
        }
        const err = await response.text();
        throw new Error(parseDriveApiError(response.status, err));
      }

      return {
        success: true,
        savedAt: timestamp,
        fileId: existingFile.id,
        folder: folderId ? FOLDER_NAME : 'root',
      };
    } else {
      // 3b. Create new file inside deskcanvas folder
      return await createNewDriveFile(payload, folderId, token, isEmergencyUnload);
    }
  } catch (err) {
    if (isEmergencyUnload || isWindowUnloading) {
      return { success: false, aborted: true };
    }
    throw err;
  }
}

/**
 * Creates a new file entry in Drive and writes the JSON content
 */
async function createNewDriveFile(payload, folderId, token, isEmergencyUnload = false) {
  const timestamp = payload.savedAt || new Date().toISOString();
  const createUrl = 'https://www.googleapis.com/drive/v3/files';
  const metadata = {
    name: DRIVE_FILE_NAME,
    mimeType: 'application/json',
    description: 'DeskCanvas 주간 스케줄 및 할 일 데이터 백업',
  };

  if (folderId) {
    metadata.parents = [folderId];
  }

  // 1. Create file metadata
  let createRes = await fetch(createUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(metadata),
    keepalive: isEmergencyUnload || isWindowUnloading,
  });

  // If failed with parent folder, retry without parent folder (root)
  if (!createRes.ok && folderId) {
    delete metadata.parents;
    createRes = await fetch(createUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(metadata),
      keepalive: isEmergencyUnload || isWindowUnloading,
    });
  }

  if (!createRes.ok) {
    if (isEmergencyUnload || isWindowUnloading) return { success: false, aborted: true };
    const err = await createRes.text();
    throw new Error(parseDriveApiError(createRes.status, err));
  }

  const createdData = await createRes.json();
  const fileId = createdData.id;

  // 2. Upload file content
  const uploadUrl = `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`;
  const uploadRes = await fetch(uploadUrl, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(payload, null, 2),
    keepalive: isEmergencyUnload || isWindowUnloading,
  });

  if (!uploadRes.ok) {
    if (isEmergencyUnload || isWindowUnloading) return { success: false, aborted: true };
    const err = await uploadRes.text();
    throw new Error(parseDriveApiError(uploadRes.status, err));
  }

  return {
    success: true,
    savedAt: timestamp,
    fileId,
    folder: folderId ? FOLDER_NAME : 'root',
  };
}

/**
 * Load saved data from Google Drive (inside deskcanvas folder or anywhere in Drive)
 */
export async function loadFromGoogleDrive(token) {
  if (!token) {
    throw new Error('유효한 구글 로그인 토큰이 없습니다.');
  }

  const folderId = await getOrCreateDeskCanvasFolder(token);
  const file = await findDriveFile(token, folderId);
  if (!file) {
    return null;
  }

  const downloadUrl = `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`;
  const response = await fetch(downloadUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(parseDriveApiError(response.status, err));
  }

  const data = await response.json();
  return data;
}
