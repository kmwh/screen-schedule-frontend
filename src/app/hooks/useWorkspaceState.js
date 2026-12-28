import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '@/shared/utils/storage';
import { DEFAULT_SCHEDULE_DATA, normalizeScheduleData } from '@/features/schedule';
import { DEFAULT_TODO_DATA } from '@/features/todo';
import { DEFAULT_STYLE_SETTINGS } from '@/features/wallpaper';

function normalizeMode(raw) {
  return raw === 'weekly' || raw === 'todo' ? raw : 'weekly';
}

function normalizeTab(raw) {
  return raw === 'edit' || raw === 'preview' ? raw : 'edit';
}

function normalizeTodoData(raw) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.sections)) {
    return DEFAULT_TODO_DATA;
  }
  return {
    ...raw,
    sections: raw.sections
      .filter((sec) => sec && typeof sec === 'object')
      .map((sec, idx) => ({
        id: sec.id || `sec-${idx + 1}`,
        title: typeof sec.title === 'string' ? sec.title : `섹션 ${idx + 1}`,
        color: sec.color || 'blue',
        items: Array.isArray(sec.items) ? sec.items.filter(Boolean) : [],
      })),
  };
}

/**
 * Manages persisted workspace state (navigation, schedule, todo, styleSettings)
 * with lazy localStorage initialization and automatic local persistence.
 */
export function useWorkspaceState() {
  const [activeMode, setActiveMode] = useState(() =>
    normalizeMode(loadFromStorage(STORAGE_KEYS.ACTIVE_NAV, 'weekly'))
  );
  const [activeTab, setActiveTab] = useState(() =>
    normalizeTab(loadFromStorage(STORAGE_KEYS.ACTIVE_TAB, 'edit'))
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const [scheduleData, setScheduleData] = useState(() =>
    normalizeScheduleData(loadFromStorage(STORAGE_KEYS.SCHEDULE, DEFAULT_SCHEDULE_DATA))
  );
  const [todoData, setTodoData] = useState(() =>
    normalizeTodoData(loadFromStorage(STORAGE_KEYS.TODO, DEFAULT_TODO_DATA))
  );
  const [styleSettings, setStyleSettings] = useState(() => {
    const loaded = loadFromStorage(STORAGE_KEYS.STYLE, DEFAULT_STYLE_SETTINGS);
    return loaded && typeof loaded === 'object'
      ? { ...DEFAULT_STYLE_SETTINGS, ...loaded }
      : { ...DEFAULT_STYLE_SETTINGS };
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
    if (!data || typeof data !== 'object') return;
    if (data.scheduleData) {
      setScheduleData(normalizeScheduleData(data.scheduleData));
    }
    if (data.todoData) {
      setTodoData(normalizeTodoData(data.todoData));
    }
    if (data.styleSettings && typeof data.styleSettings === 'object') {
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
