export const STORAGE_KEYS = {
  SCHEDULE: 'schedule_data',
  TODO: 'todo_data',
  STYLE: 'style_settings',
  ACTIVE_NAV: 'active_nav_mode',
  ACTIVE_TAB: 'active_tab_mode',
};

export const loadFromStorage = (key, defaultValue) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw);
  } catch (e) {
    console.warn(`Failed to parse localStorage for key "${key}":`, e);
    return defaultValue;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Failed to save to localStorage for key "${key}":`, e);
  }
};

export const clearAllStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  } catch (e) {
    console.error('Failed to clear localStorage:', e);
  }
};
