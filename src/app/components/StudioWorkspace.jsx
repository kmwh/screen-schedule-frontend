import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Toast } from '@/shared/components/Toast';
import { ResetModal } from '@/shared/components/ResetModal';
import { ScheduleEditor, getActiveSchedule } from '@/features/schedule';
import { TodoEditor } from '@/features/todo';
import {
  CanvasPreview,
  StyleControls,
  ExportCanvas,
  downloadWallpaperAsPng,
} from '@/features/wallpaper';
import { GoogleAuthModal, useDriveAutoSync } from '@/features/google-sync';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useWorkspaceState } from '../hooks/useWorkspaceState';

export function StudioWorkspace({ initialMode, onGoHome }) {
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
    resetWorkspace,
  } = useWorkspaceState();

  const [isExporting, setIsExporting] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const exportRef = useRef(null);

  useEffect(() => {
    if (initialMode === 'weekly' || initialMode === 'todo') {
      setActiveMode(initialMode);
    }
  }, [initialMode, setActiveMode]);

  const handleNotify = useCallback((notification) => {
    if (!notification) {
      setToast(null);
      return;
    }
    setToast({ ...notification, id: Date.now() + Math.random() });
  }, []);

  const { handleSaveToDrive, handleLoadFromDrive } = useDriveAutoSync({
    scheduleData,
    todoData,
    styleSettings,
    onHydrate: hydrateFromCloud,
    onNotify: handleNotify,
  });

  // Global keyboard shortcuts (Linear / Figma ergonomics)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isEditable || !e.altKey || e.ctrlKey || e.metaKey) return;

      if (e.key === '1') {
        e.preventDefault();
        setActiveMode('weekly');
      } else if (e.key === '2') {
        e.preventDefault();
        setActiveMode('todo');
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setActiveTab((prev) => (prev === 'edit' ? 'preview' : 'edit'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActiveMode, setActiveTab]);

  // Derived workspace metrics (no cascading state)
  const activeSchedule = getActiveSchedule(scheduleData);
  const activeScheduleCount = (activeSchedule?.items || []).length;
  const todoSections = todoData?.sections || [];
  const todoTotalCount = todoSections.reduce((sum, s) => sum + (s.items?.length || 0), 0);
  const todoCompletedCount = todoSections.reduce(
    (sum, s) => sum + (s.items || []).filter((i) => i.completed).length,
    0
  );
  const todoRemainingCount = Math.max(0, todoTotalCount - todoCompletedCount);

  const handleDownload = async () => {
    if (!exportRef.current) {
      handleNotify({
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

      handleNotify({
        message: `배경화면이 성공적으로 다운로드되었습니다! (${filename})`,
        type: 'success',
      });
    } catch (err) {
      console.error('Download error:', err);
      handleNotify({
        message: '이미지 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
        type: 'error',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleResetConfirm = () => {
    resetWorkspace();
    handleNotify({
      message: '모든 워크스페이스 데이터가 초기 기본값으로 복원되었습니다.',
      type: 'info',
    });
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0b0c0f] text-zinc-200 antialiased">
      <Sidebar
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        scheduleItemCount={activeScheduleCount}
        todoRemainingCount={todoRemainingCount}
        onOpenReset={() => setIsResetModalOpen(true)}
        onGoHome={onGoHome}
      />

      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        <Header
          activeMode={activeMode}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeScheduleName={activeSchedule?.name}
          todoCompletedCount={todoCompletedCount}
          todoTotalCount={todoTotalCount}
          onDownload={handleDownload}
          isExporting={isExporting}
          resolutionWidth={styleSettings.resolutionWidth}
          resolutionHeight={styleSettings.resolutionHeight}
        />

        <main className="flex-1 flex min-h-0 overflow-hidden">
          {activeTab === 'edit' ? (
            activeMode === 'weekly' ? (
              <ScheduleEditor
                scheduleData={scheduleData}
                setScheduleData={setScheduleData}
                onSaveSchedule={handleSaveToDrive}
                onLoadSchedule={handleLoadFromDrive}
                onNotify={handleNotify}
              />
            ) : (
              <TodoEditor
                todoData={todoData}
                setTodoData={setTodoData}
                onSaveTodo={handleSaveToDrive}
                onLoadTodo={handleLoadFromDrive}
                onNotify={handleNotify}
              />
            )
          ) : (
            <div className="flex-1 flex h-full min-w-0 overflow-hidden">
              <StyleControls
                mode={activeMode}
                styleSettings={styleSettings}
                setStyleSettings={setStyleSettings}
                onNotify={handleNotify}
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

      <ResetModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={handleResetConfirm}
      />

      <Toast
        toastKey={toast?.id}
        message={toast?.message}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
