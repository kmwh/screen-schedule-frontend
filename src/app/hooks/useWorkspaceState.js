import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '@/shared/utils/storage';
import { DEFAULT_SCHEDULE_DATA, normalizeScheduleData } from '@/features/schedule';
import { DEFAULT_TODO_DATA } from '@/features/todo';
import { DEFAULT_STYLE_SETTINGS } from '@/features/wallpaper';

/**
 * Manages persisted workspace state (navigation, schedule, todo, styleSettings)
 * with lazy localStorage initialization and automatic local persistence.
 */
export function useWorkspaceState() {
  const [activeMode, setActiveMode] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_NAV, 'weekly')
  );
  const [activeTab, setActiveTab] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_TAB, 'edit')
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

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

  const hydrateFromCloud = useCallback((data) => {
    if (!data) return;
    if (data.scheduleData) {
      setScheduleData(normalizeScheduleData(data.scheduleData));
    }
    if (data.todoData) {
      setTodoData(data.todoData);
    }
    if (data.styleSettings) {
      setStyleSettings({ ...DEFAULT_STYLE_SETTINGS, ...data.styleSettings });
    }
  }, []);

  const resetWorkspace = useCallback(() => {
    setScheduleData(normalizeScheduleData(DEFAULT_SCHEDULE_DATA));
    setTodoData(DEFAULT_TODO_DATA);
    setStyleSettings({ ...DEFAULT_STYLE_SETTINGS });
  }, []);

  return {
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
  };
}
