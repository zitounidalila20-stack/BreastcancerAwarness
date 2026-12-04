import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../data/translations.js';

const AppContext = createContext(null);

const THEME_STORAGE_KEY = 'octobrerose_theme';
const LANG_STORAGE_KEY = 'octobrerose_lang';
const CHECK_STORAGE_KEY = 'octobrerose_last_self_exam';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'light';
}

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function getInitialCheckDate() {
  try {
    return localStorage.getItem(CHECK_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState(getInitialLanguage);
  const [lastCheckDate, setLastCheckDate] = useState(getInitialCheckDate);
  const [isReminderOpen, setIsReminderOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      if (lastCheckDate) {
        localStorage.setItem(CHECK_STORAGE_KEY, lastCheckDate);
      } else {
        localStorage.removeItem(CHECK_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [lastCheckDate]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
  };

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
      lastCheckDate,
      setLastCheckDate,
      isReminderOpen,
      openReminder: () => setIsReminderOpen(true),
      closeReminder: () => setIsReminderOpen(false),
    }),
    [theme, language, lastCheckDate, isReminderOpen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
