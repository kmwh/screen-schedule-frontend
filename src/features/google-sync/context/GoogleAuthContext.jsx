import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  getStoredClientId,
  saveStoredClientId,
  getStoredUser,
  getStoredToken,
  clearAuthSession,
  requestGoogleAccessToken,
  isTokenExpired,
  isTokenExpiringSoon,
} from '../services/googleAuth';
import {
  saveToGoogleDrive,
  loadFromGoogleDrive,
} from '../services/googleDrive';

const GoogleAuthContext = createContext(null);

const LAST_SYNCED_KEY = 'deskcanvas_last_drive_sync';

function isAuthFailure(err) {
  return Boolean(
    err?.isAuthError ||
      err?.status === 401 ||
      (err?.message &&
        (err.message.includes('401') ||
          err.message.includes('토큰이 만료') ||
          err.message.includes('토큰이 없습니다')))
  );
}

export const GoogleAuthProvider = ({ children }) => {
  const [clientId, setClientIdState] = useState(() => getStoredClientId());
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => getStoredToken());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalReason, setAuthModalReason] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'
  const [lastSavedTime, setLastSavedTime] = useState(() => {
    try {
      return localStorage.getItem(LAST_SYNCED_KEY) || null;
    } catch {
      return null;
    }
  });

  const savedTimerRef = useRef(null);
  const refreshingPromiseRef = useRef(null);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    };
  }, []);

  const updateClientId = useCallback((newId) => {
    saveStoredClientId(newId);
    setClientIdState(newId);
  }, []);

  const openAuthModal = useCallback((reason = '') => {
    setAuthModalReason(reason);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
    setAuthModalReason('');
  }, []);

  const refreshAccessToken = useCallback(
    async (silent = true) => {
      if (refreshingPromiseRef.current) {
        return refreshingPromiseRef.current;
      }

      const targetClientId = clientId || getStoredClientId();
      if (!targetClientId) {
        throw new Error('.env 파일의 GOOGLE_CLIENT_ID를 확인해주세요.');
      }

      refreshingPromiseRef.current = (async () => {
        try {
          const res = await requestGoogleAccessToken({
            customClientId: targetClientId,
            prompt: silent ? '' : 'consent',
          });
          setUser(res.user);
          setToken(res.token);
          return res.token;
        } finally {
          refreshingPromiseRef.current = null;
        }
      })();

      return refreshingPromiseRef.current;
    },
    [clientId]
  );

  // Background Heartbeat: Check token expiration and auto-refresh before it expires
  useEffect(() => {
    if (!user) return;

    const checkAndRefresh = async () => {
      if (isTokenExpiringSoon(300)) {
        try {
          await refreshAccessToken(true);
        } catch (err) {
          console.warn('[GoogleAuth] Automatic background token refresh failed:', err);
        }
      }
    };

    checkAndRefresh();
    const interval = setInterval(checkAndRefresh, 30000);
    return () => clearInterval(interval);
  }, [user, refreshAccessToken]);

  const ensureValidToken = useCallback(
    async (reason = 'save', suppressModal = false) => {
      if (token && !isTokenExpired(60)) {
        return token;
      }

      if (user) {
        try {
          const refreshedToken = await refreshAccessToken(true);
          if (refreshedToken) return refreshedToken;
        } catch (err) {
          console.warn('[GoogleAuth] Silent token renewal failed:', err);
        }
      }

      if (!suppressModal) {
        openAuthModal(reason);
      }
      const authErr = new Error('구글 로그인이 필요하거나 세션이 만료되었습니다.');
      authErr.isAuthRequired = true;
      throw authErr;
    },
    [token, user, refreshAccessToken, openAuthModal]
  );

  const handleGoogleLogin = useCallback(
    async (overrideClientId) => {
      const targetClientId = overrideClientId || clientId || getStoredClientId();
      if (!targetClientId) {
        throw new Error('.env 파일의 GOOGLE_CLIENT_ID를 확인해주세요.');
      }

      const res = await requestGoogleAccessToken({
        customClientId: targetClientId,
        prompt: 'consent',
      });
      setUser(res.user);
      setToken(res.token);
      updateClientId(targetClientId);
      closeAuthModal();
      return res.user;
    },
    [clientId, updateClientId, closeAuthModal]
  );

  const handleLogout = useCallback(() => {
    clearAuthSession();
    setUser(null);
    setToken(null);
    setSyncStatus('idle');
  }, []);

  const saveToDrive = useCallback(
    async (data, isEmergencyUnload = false) => {
      const activeToken = await ensureValidToken('save', isEmergencyUnload);

      setIsSyncing(true);
      setSyncStatus('saving');
      try {
        let result;
        try {
          result = await saveToGoogleDrive(data, activeToken, isEmergencyUnload);
        } catch (err) {
          if (!isEmergencyUnload && isAuthFailure(err)) {
            const freshToken = await refreshAccessToken(true);
            result = await saveToGoogleDrive(data, freshToken, isEmergencyUnload);
          } else {
            throw err;
          }
        }

        const formattedTime = new Date().toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
        });
        setLastSavedTime(formattedTime);
        try {
          localStorage.setItem(LAST_SYNCED_KEY, formattedTime);
        } catch {
          // Ignore storage restriction errors
        }
        setSyncStatus('saved');

        if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
        savedTimerRef.current = setTimeout(() => {
          setSyncStatus('idle');
        }, 3000);

        return result;
      } catch (err) {
        setSyncStatus('error');
        if (!isEmergencyUnload && isAuthFailure(err)) {
          openAuthModal('save');
        }
        throw err;
      } finally {
        setIsSyncing(false);
      }
    },
    [ensureValidToken, refreshAccessToken, openAuthModal]
  );

  const loadFromDrive = useCallback(async () => {
    const activeToken = await ensureValidToken('load', false);

    setIsSyncing(true);
    setSyncStatus('saving');
    try {
      let data;
      try {
        data = await loadFromGoogleDrive(activeToken);
      } catch (err) {
        if (isAuthFailure(err)) {
          const freshToken = await refreshAccessToken(true);
          data = await loadFromGoogleDrive(freshToken);
        } else {
          throw err;
        }
      }

      setSyncStatus('idle');
      return data;
    } catch (err) {
      setSyncStatus('error');
      if (isAuthFailure(err)) {
        openAuthModal('load');
      }
      throw err;
    } finally {
      setIsSyncing(false);
    }
  }, [ensureValidToken, refreshAccessToken, openAuthModal]);

  const value = {
    user,
    isLoggedIn: Boolean(user),
    token,
    clientId,
    setClientId: updateClientId,
    isAuthModalOpen,
    authModalReason,
    openAuthModal,
    closeAuthModal,
    loginWithGoogle: handleGoogleLogin,
    refreshAccessToken,
    ensureValidToken,
    logout: handleLogout,
    isSyncing,
    syncStatus,
    lastSavedTime,
    saveToDrive,
    loadFromDrive,
  };

  return (
    <GoogleAuthContext.Provider value={value}>
      {children}
    </GoogleAuthContext.Provider>
  );
};

export const useGoogleAuth = () => {
  const context = useContext(GoogleAuthContext);
  if (!context) {
    throw new Error('useGoogleAuth must be used within a GoogleAuthProvider');
  }
  return context;
};
