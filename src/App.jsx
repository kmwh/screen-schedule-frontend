import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ScheduleEditor } from './components/ScheduleEditor';
import { TodoEditor } from './components/TodoEditor';
import { CanvasPreview } from './components/CanvasPreview';
import { StyleControls } from './components/StyleControls';
import { ExportCanvas } from './components/ExportCanvas';
import { ResetModal } from './components/ResetModal';
import { Toast } from './components/Toast';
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
    loadFromStorage(STORAGE_KEYS.SCHEDULE, DEFAULT_SCHEDULE_DATA)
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
  const [resetModalOpen, setResetModalOpen] = useState(false);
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

  // Handle All Data Reset
  const handleConfirmReset = () => {
    clearAllStorage();
    setScheduleData(DEFAULT_SCHEDULE_DATA);
    setTodoData(DEFAULT_TODO_DATA);
    setStyleSettings(DEFAULT_STYLE_SETTINGS);
    setToast({
      message: '모든 데이터와 스타일 설정이 초기화되었습니다.',
      type: 'info',
    });
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#18191e] text-[#dadde6]">
      {/* 1. Left Sidebar */}
      <Sidebar
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        onResetAll={() => setResetModalOpen(true)}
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
              />
            ) : (
              <TodoEditor
                todoData={todoData}
                setTodoData={setTodoData}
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

      {/* Confirmation Modal for Reset */}
      <ResetModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />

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
