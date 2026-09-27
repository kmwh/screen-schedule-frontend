import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ScheduleEditor } from './components/ScheduleEditor';
import { TodoEditor } from './components/TodoEditor';
import { CanvasPreview } from './components/CanvasPreview';
import { StyleControls } from './components/StyleControls';
import { ExportCanvas } from './components/ExportCanvas';
import { GoogleAuthModal } from './components/GoogleAuthModal';
import { Toast } from './components/Toast';
import { useGoogleAuth } from './context/GoogleAuthContext';
import {
  DEFAULT_SCHEDULE_DATA,
  DEFAULT_TODO_DATA,
  DEFAULT_STYLE_SETTINGS,
} from './constants/defaults';
import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  clearAllStorage,
} from './utils/storage';
import { normalizeScheduleData } from './utils/scheduleLayout';
import { downloadWallpaperAsPng } from './utils/exportEngine';

export function App() {
  // Navigation & Tab states
  const [activeMode, setActiveMode] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_NAV, 'weekly')
  );
  const [activeTab, setActiveTab] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_TAB, 'edit')
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Core Data states
  const [scheduleData, setScheduleData] = useState(() =>
    normalizeScheduleData(loadFromStorage(STORAGE_KEYS.SCHEDULE, DEFAULT_SCHEDULE_DATA))
  );
  const [todoData, setTodoData] = useState(() =>
    loadFromStorage(STORAGE_KEYS.TODO, DEFAULT_TODO_DATA)
  );
  const [styleSettings, setStyleSettings] = useState(() => {
    const loaded = loadFromStorage(STORAGE_KEYS.STYLE, DEFAULT_STYLE_SETTINGS);
    return { ...DEFAULT_STYLE_SETTINGS, ...loaded };
  });

  // Export & UI states
  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState(null);
  const exportRef = useRef(null);

  // Auto-save effects to localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ACTIVE_NAV, activeMode);
  }, [activeMode]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ACTIVE_TAB, activeTab);
  }, [activeTab]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SCHEDULE, scheduleData);
  }, [scheduleData]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TODO, todoData);
  }, [todoData]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.STYLE, styleSettings);
  }, [styleSettings]);

  // Handle Export to PNG
  const handleDownload = async () => {
    if (!exportRef.current) {
      setToast({
        message: '캔버스를 준비하는 중입니다. 잠시 후 다시 시도해주세요.',
        type: 'error',
      });
      return;
    }

    try {
      setIsExporting(true);
      const prefix =
        activeMode === 'weekly' ? 'wallpaper-schedule' : 'wallpaper-todo';
      const filename = await downloadWallpaperAsPng(
        exportRef.current,
        styleSettings.resolutionWidth,
        styleSettings.resolutionHeight,
        prefix
      );

      setToast({
        message: `배경화면이 성공적으로 다운로드되었습니다! (${filename})`,
        type: 'success',
      });
    } catch (err) {
      console.error('Download error:', err);
      setToast({
        message: '이미지 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
        type: 'error',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const { isLoggedIn, saveToDrive, loadFromDrive, token } = useGoogleAuth();

  // Asynchronous Google Drive auto-sync
  const isInitialMount = useRef(true);
  const debounceTimerRef = useRef(null);
  const latestDataRef = useRef({ scheduleData, todoData, styleSettings });
  const hasAttemptedInitialDriveLoad = useRef(false);

  useEffect(() => {
    latestDataRef.current = { scheduleData, todoData, styleSettings };
  }, [scheduleData, todoData, styleSettings]);

  // When user is logged in, automatically load existing data from Google Drive once
  useEffect(() => {
    if (isLoggedIn && token && !hasAttemptedInitialDriveLoad.current) {
      hasAttemptedInitialDriveLoad.current = true;
      loadFromDrive()
        .then((data) => {
          if (data) {
            if (data.scheduleData) setScheduleData(normalizeScheduleData(data.scheduleData));
            if (data.todoData) setTodoData(data.todoData);
            if (data.styleSettings) setStyleSettings(data.styleSettings);
          }
        })
        .catch((err) => {
          console.warn('Initial Drive auto-load notice:', err);
        });
    }
    if (!isLoggedIn) {
      hasAttemptedInitialDriveLoad.current = false;
    }
  }, [isLoggedIn, token, loadFromDrive]);

  // Asynchronous background auto-sync to Google Drive whenever schedule, todo, or styles are modified
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (!isLoggedIn || !token) return;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(async () => {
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
      }
    };
  }, [scheduleData, todoData, styleSettings, isLoggedIn, token, saveToDrive]);

  // Safe window close handling: flush pending save using emergency unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      window.__isWindowUnloading = true;
      if (debounceTimerRef.current && isLoggedIn && token) {
        clearTimeout(debounceTimerRef.current);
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

  // Handle Manual Save to Google Drive
  const handleSaveToDrive = async () => {
    try {
      await saveToDrive({
        scheduleData,
        todoData,
        styleSettings,
      });
      setToast({
        message: '구글 드라이브 deskcanvas 폴더에 성공적으로 동기화되었습니다!',
        type: 'success',
      });
    } catch (err) {
      if (err.message && err.message !== '구글 로그인이 필요합니다.') {
        setToast({
          message: `구글 드라이브 저장 실패: ${err.message}`,
          type: 'error',
        });
      }
    }
  };

  // Handle Load from Google Drive
  const handleLoadFromDrive = async () => {
    try {
      const data = await loadFromDrive();
      if (!data) {
        setToast({
          message: '구글 드라이브 deskcanvas 폴더에 저장된 데이터가 없습니다.',
          type: 'info',
        });
        return;
      }

      if (data.scheduleData) setScheduleData(normalizeScheduleData(data.scheduleData));
      if (data.todoData) setTodoData(data.todoData);
      if (data.styleSettings) setStyleSettings(data.styleSettings);

      const savedTime = data.savedAt
        ? new Date(data.savedAt).toLocaleString('ko-KR')
        : '';
      setToast({
        message: `구글 드라이브에서 데이터를 성공적으로 불러왔습니다! ${savedTime ? `(${savedTime})` : ''}`,
        type: 'success',
      });
    } catch (err) {
      if (err.message && err.message !== '구글 로그인이 필요합니다.') {
        setToast({
          message: `구글 드라이브 불러오기 실패: ${err.message}`,
          type: 'error',
        });
      }
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0e0f12] text-zinc-200 antialiased">
      {/* 1. Left Sidebar */}
      <Sidebar
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <Header
          activeMode={activeMode}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onDownload={handleDownload}
          isExporting={isExporting}
          resolutionWidth={styleSettings.resolutionWidth}
          resolutionHeight={styleSettings.resolutionHeight}
        />

        {/* Dynamic Body based on Active Tab */}
        <main className="flex-1 flex overflow-hidden">
          {activeTab === 'edit' ? (
            /* Input / Editor Mode */
            activeMode === 'weekly' ? (
              <ScheduleEditor
                scheduleData={scheduleData}
                setScheduleData={setScheduleData}
                onSaveSchedule={handleSaveToDrive}
                onLoadSchedule={handleLoadFromDrive}
              />
            ) : (
              <TodoEditor
                todoData={todoData}
                setTodoData={setTodoData}
                onSaveTodo={handleSaveToDrive}
                onLoadTodo={handleLoadFromDrive}
              />
            )
          ) : (
            /* Wallpaper Customize & Preview Mode */
            <div className="flex-1 flex h-full overflow-hidden">
              <StyleControls
                mode={activeMode}
                styleSettings={styleSettings}
                setStyleSettings={setStyleSettings}
              />
              <CanvasPreview
                mode={activeMode}
                scheduleData={scheduleData}
                todoData={todoData}
                styleSettings={styleSettings}
                setStyleSettings={setStyleSettings}
              />
            </div>
          )}
        </main>
      </div>

      {/* Persistent Offscreen Canvas for high-definition 1:1 pixel PNG export */}
      <ExportCanvas
        ref={exportRef}
        mode={activeMode}
        scheduleData={scheduleData}
        todoData={todoData}
        styleSettings={styleSettings}
      />

      {/* Google Authentication & Drive Connect Modal */}
      <GoogleAuthModal />

      {/* Floating Toast Notification */}
      <Toast
        message={toast?.message}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
}

export default App;
