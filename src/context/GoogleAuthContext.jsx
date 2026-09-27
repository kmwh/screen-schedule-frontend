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

export const GoogleAuthProvider = ({ children }) => {
  const [clientId, setClientIdState] = useState(() => getStoredClientId());
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => getStoredToken());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalReason, setAuthModalReason] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'
  const [lastSavedTime, setLastSavedTime] = useState(() =>
    localStorage.getItem(LAST_SYNCED_KEY) || null
  );

  const savedTimerRef = useRef(null);
  const refreshingPromiseRef = useRef(null);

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

  // Refresh Google access token (silent by default, or interactive if requested)
  const refreshAccessToken = useCallback(
    async (silent = true) => {
      // De-duplicate concurrent refresh requests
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
      // If token expires within 5 minutes, auto-refresh in background
      if (isTokenExpiringSoon(300)) {
        try {
          await refreshAccessToken(true);
        } catch (err) {
          console.warn('[GoogleAuth] Automatic background token refresh failed:', err);
        }
      }
    };

    // Run check immediately, then every 30 seconds
    checkAndRefresh();
    const interval = setInterval(checkAndRefresh, 30000);
    return () => clearInterval(interval);
  }, [user, refreshAccessToken]);

  // Ensure we have a valid, non-expired token before any Drive API operation
  const ensureValidToken = useCallback(async () => {
    // 1. Current token is still valid (more than 60s remaining)
    if (token && !isTokenExpired(60)) {
      return token;
    }

    // 2. Token expired or not present, but user was logged in -> Auto refresh!
    if (user) {
      try {
        const refreshedToken = await refreshAccessToken(true);
        if (refreshedToken) return refreshedToken;
      } catch (err) {
        console.warn('[GoogleAuth] Silent token renewal failed:', err);
      }
    }

    // 3. If silent refresh fails or no user session, open login modal
    openAuthModal('save');
    throw new Error('구글 로그인이 필요하거나 세션이 만료되었습니다.');
  }, [token, user, refreshAccessToken, openAuthModal]);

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

  // Save to Google Drive inside 'deskcanvas' folder with auto-token validation and 401 retry
  const saveToDrive = useCallback(
    async (data, isEmergencyUnload = false) => {
      let activeToken;
      try {
        activeToken = await ensureValidToken();
      } catch (err) {
        if (!isEmergencyUnload) openAuthModal('save');
        throw err;
      }

      setIsSyncing(true);
      setSyncStatus('saving');
      try {
        let result;
        try {
          result = await saveToGoogleDrive(data, activeToken, isEmergencyUnload);
        } catch (err) {
          // If 401 Unauthorized, automatically refresh token and retry once!
          if (err.message && err.message.includes('401')) {
            console.log('[GoogleAuth] 401 received during save, attempting auto token refresh & retry...');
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
        localStorage.setItem(LAST_SYNCED_KEY, formattedTime);
        setSyncStatus('saved');

        if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
        savedTimerRef.current = setTimeout(() => {
          setSyncStatus('idle');
        }, 3000);

        return result;
      } catch (err) {
        setSyncStatus('error');
        if (err.message && (err.message.includes('401') || err.message.includes('토큰이 없습니다'))) {
          openAuthModal('save');
        }
        throw err;
      } finally {
        setIsSyncing(false);
      }
    },
    [ensureValidToken, refreshAccessToken, openAuthModal]
  );

  // Load from Google Drive inside 'deskcanvas' folder with auto-token validation and 401 retry
  const loadFromDrive = useCallback(async () => {
    let activeToken;
    try {
      activeToken = await ensureValidToken();
    } catch (err) {
      openAuthModal('load');
      throw err;
    }

    setIsSyncing(true);
    setSyncStatus('saving');
    try {
      let data;
      try {
        data = await loadFromGoogleDrive(activeToken);
      } catch (err) {
        // If 401 Unauthorized, automatically refresh token and retry once!
        if (err.message && err.message.includes('401')) {
          console.log('[GoogleAuth] 401 received during load, attempting auto token refresh & retry...');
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
      if (err.message && (err.message.includes('401') || err.message.includes('토큰이 없습니다'))) {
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
