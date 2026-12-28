import { useEffect, useRef, useCallback } from 'react';
import { useGoogleAuth } from '../context/GoogleAuthContext';

/**
 * Orchestrates initial Google Drive hydration, debounced auto-save,
 * emergency unload flush, and manual save/load actions.
 */
export function useDriveAutoSync({
  scheduleData,
  todoData,
  styleSettings,
  onHydrate,
  onNotify,
}) {
  const { isLoggedIn, saveToDrive, loadFromDrive, token } = useGoogleAuth();

  const isInitialMount = useRef(true);
  const skipNextAutoSaveRef = useRef(false);
  const debounceTimerRef = useRef(null);
  const latestDataRef = useRef({ scheduleData, todoData, styleSettings });
  const hasAttemptedInitialDriveLoad = useRef(false);

  useEffect(() => {
    latestDataRef.current = { scheduleData, todoData, styleSettings };
  }, [scheduleData, todoData, styleSettings]);

  const hydrateSafely = useCallback(
    (data) => {
      // Prevent immediately re-uploading freshly hydrated cloud data
      skipNextAutoSaveRef.current = true;
      onHydrate(data);
    },
    [onHydrate]
  );

  // Initial Drive auto-load once per login session
  useEffect(() => {
    if (isLoggedIn && token && !hasAttemptedInitialDriveLoad.current) {
      hasAttemptedInitialDriveLoad.current = true;
      loadFromDrive()
        .then((data) => {
          if (data) {
            hydrateSafely(data);
          }
        })
        .catch((err) => {
          console.warn('Initial Drive auto-load notice:', err);
        });
    }
    if (!isLoggedIn) {
      hasAttemptedInitialDriveLoad.current = false;
    }
  }, [isLoggedIn, token, loadFromDrive, hydrateSafely]);

  // Debounced background auto-sync on workspace mutations
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (skipNextAutoSaveRef.current) {
      skipNextAutoSaveRef.current = false;
      return;
    }

    if (!isLoggedIn || !token) return;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    debounceTimerRef.current = setTimeout(async () => {
      debounceTimerRef.current = null;
      try {
        await saveToDrive(latestDataRef.current);
      } catch (err) {
        if (!window.__isWindowUnloading) {
          console.warn('Google Drive auto-save notice:', err);
        }
      }
    }, 1200);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [scheduleData, todoData, styleSettings, isLoggedIn, token, saveToDrive]);

  // Emergency flush only when there are genuine unsaved pending edits
  useEffect(() => {
    const handleBeforeUnload = () => {
      window.__isWindowUnloading = true;
      if (debounceTimerRef.current && isLoggedIn && token) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
        saveToDrive(latestDataRef.current, true).catch(() => {});
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handleBeforeUnload);
    };
  }, [isLoggedIn, token, saveToDrive]);

  const handleSaveToDrive = useCallback(async () => {
    try {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      await saveToDrive(latestDataRef.current);
      onNotify?.({
        message: '구글 드라이브 deskcanvas 폴더에 성공적으로 동기화되었습니다!',
        type: 'success',
      });
    } catch (err) {
      if (!err?.isAuthRequired && err?.message) {
        onNotify?.({
          message: `구글 드라이브 저장 실패: ${err.message}`,
          type: 'error',
        });
      }
    }
  }, [saveToDrive, onNotify]);

  const handleLoadFromDrive = useCallback(async () => {
    try {
      const data = await loadFromDrive();
      if (!data) {
        onNotify?.({
          message: '구글 드라이브 deskcanvas 폴더에 저장된 데이터가 없습니다.',
          type: 'info',
        });
        return;
      }

      hydrateSafely(data);

      const savedTime = data.savedAt
        ? new Date(data.savedAt).toLocaleString('ko-KR')
        : '';
      onNotify?.({
        message: `구글 드라이브에서 데이터를 성공적으로 불러왔습니다! ${savedTime ? `(${savedTime})` : ''}`,
        type: 'success',
      });
    } catch (err) {
      if (!err?.isAuthRequired && err?.message) {
        onNotify?.({
          message: `구글 드라이브 불러오기 실패: ${err.message}`,
          type: 'error',
        });
      }
    }
  }, [loadFromDrive, hydrateSafely, onNotify]);

  return {
    handleSaveToDrive,
    handleLoadFromDrive,
  };
}
