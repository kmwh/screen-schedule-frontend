import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  getStoredClientId,
  saveStoredClientId,
  getStoredUser,
  getStoredToken,
  clearAuthSession,
  requestGoogleAccessToken,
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

  // Auto-sync token expiration check
  useEffect(() => {
    if (user && !token) {
      // Token expired, reset user
      setUser(null);
      clearAuthSession();
    }
  }, [user, token]);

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

  const handleGoogleLogin = useCallback(
    async (overrideClientId) => {
      const targetClientId = overrideClientId || clientId || getStoredClientId();
      if (!targetClientId) {
        throw new Error('.env 파일의 GOOGLE_CLIENT_ID를 확인해주세요.');
      }

      const res = await requestGoogleAccessToken(targetClientId);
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

  // Save to Google Drive inside 'deskcanvas' folder
  const saveToDrive = useCallback(
    async (data, isEmergencyUnload = false) => {
      if (!user || !token) {
        if (!isEmergencyUnload) openAuthModal('save');
        throw new Error('구글 로그인이 필요합니다.');
      }

      setIsSyncing(true);
      setSyncStatus('saving');
      try {
        const result = await saveToGoogleDrive(data, token, isEmergencyUnload);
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
          handleLogout();
        }
        throw err;
      } finally {
        setIsSyncing(false);
      }
    },
    [user, token, openAuthModal, handleLogout]
  );

  // Load from Google Drive inside 'deskcanvas' folder
  const loadFromDrive = useCallback(async () => {
    if (!user || !token) {
      openAuthModal('load');
      throw new Error('구글 로그인이 필요합니다.');
    }

    setIsSyncing(true);
    setSyncStatus('saving');
    try {
      const data = await loadFromGoogleDrive(token);
      setSyncStatus('idle');
      return data;
    } catch (err) {
      setSyncStatus('error');
      if (err.message && (err.message.includes('401') || err.message.includes('토큰이 없습니다'))) {
        handleLogout();
      }
      throw err;
    } finally {
      setIsSyncing(false);
    }
  }, [user, token, openAuthModal, handleLogout]);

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
