import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'ar' | 'en';
export type Theme = 'dark' | 'light';

interface SitePreferencesContextValue {
  language: Language;
  theme: Theme;
  direction: 'rtl' | 'ltr';
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  toggleTheme: () => void;
}

const SitePreferencesContext = createContext<SitePreferencesContextValue | undefined>(undefined);

function detectBrowserLanguage(): Language {
  if (typeof window === 'undefined') return 'ar';
  const browserLanguage = window.navigator.language || window.navigator.languages?.[0] || 'ar';
  return browserLanguage.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

function detectPreferredTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ar';
  const stored = window.localStorage.getItem('sms-language');
  return stored === 'ar' || stored === 'en' ? stored : detectBrowserLanguage();
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('sms-theme');
  return stored === 'dark' || stored === 'light' ? stored : detectPreferredTheme();
}

export function SitePreferencesProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const direction: 'rtl' | 'ltr' = language === 'ar' ? 'rtl' : 'ltr';

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem('sms-language', nextLanguage);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const toggleTheme = () => {
    setTheme((current) => {
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      window.localStorage.setItem('sms-theme', nextTheme);
      return nextTheme;
    });
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.documentElement.classList.toggle('dark-theme', theme === 'dark');
    document.documentElement.classList.toggle('light-theme', theme === 'light');
  }, [direction, language, theme]);

  const value = useMemo(
    () => ({ language, theme, direction, setLanguage, toggleLanguage, toggleTheme }),
    [direction, language, theme],
  );

  return <SitePreferencesContext.Provider value={value}>{children}</SitePreferencesContext.Provider>;
}

export function useSitePreferences() {
  const context = useContext(SitePreferencesContext);
  if (!context) {
    throw new Error('useSitePreferences must be used inside SitePreferencesProvider');
  }
  return context;
}
