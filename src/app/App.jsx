import React, { useState, useRef, useCallback } from 'react';
import { Toast } from '@/shared/components/Toast';
import { ScheduleEditor } from '@/features/schedule';
import { TodoEditor } from '@/features/todo';
import {
  CanvasPreview,
  StyleControls,
  ExportCanvas,
  downloadWallpaperAsPng,
} from '@/features/wallpaper';
import { GoogleAuthModal, useDriveAutoSync } from '@/features/google-sync';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { useWorkspaceState } from './hooks/useWorkspaceState';

export function App() {
  const {
    activeMode,
    setActiveMode,
    activeTab,
    setActiveTab,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    scheduleData,
    setScheduleData,
    todoData,
    setTodoData,
    styleSettings,
    setStyleSettings,
    hydrateFromCloud,
  } = useWorkspaceState();

  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState(null);
  const exportRef = useRef(null);

  const handleNotify = useCallback((notification) => {
    setToast(notification);
  }, []);

  const { handleSaveToDrive, handleLoadFromDrive } = useDriveAutoSync({
    scheduleData,
    todoData,
    styleSettings,
    onHydrate: hydrateFromCloud,
    onNotify: handleNotify,
  });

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
      const prefix = activeMode === 'weekly' ? 'wallpaper-schedule' : 'wallpaper-todo';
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

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0e0f12] text-zinc-200 antialiased">
      <Sidebar
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header
          activeMode={activeMode}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onDownload={handleDownload}
          isExporting={isExporting}
          resolutionWidth={styleSettings.resolutionWidth}
          resolutionHeight={styleSettings.resolutionHeight}
        />

        <main className="flex-1 flex overflow-hidden">
          {activeTab === 'edit' ? (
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

      <ExportCanvas
        ref={exportRef}
        mode={activeMode}
        scheduleData={scheduleData}
        todoData={todoData}
        styleSettings={styleSettings}
      />

      <GoogleAuthModal />

      <Toast
        message={toast?.message}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
}

export default App;
