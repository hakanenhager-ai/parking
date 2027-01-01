import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { LANGUAGE_OPTIONS, TRANSLATIONS, type Language, type Translations } from './translations';

const LANG_STORAGE_KEY = 'jobbpakering_language_v1';

interface LanguageContextValue {
  language: Language;
  locale: string;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadStoredLanguage(): Language {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'sv' || raw === 'en' || raw === 'de' || raw === 'fr') {
      return raw;
    }
  } catch {
    // ignore storage read errors
  }
  return 'sv';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => loadStoredLanguage());

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
      document.documentElement.lang = language;
    } catch {
      // ignore storage write errors
    }
  }, [language]);

  const option = LANGUAGE_OPTIONS.find((o) => o.code === language) ?? LANGUAGE_OPTIONS[0];

  return (
    <LanguageContext.Provider
      value={{
        language,
        locale: option.locale,
        setLanguage: setLanguageState,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

/** Crisp inline SVG flags so they render reliably on Windows, macOS, and mobile. */
export function FlagIcon({ lang, className = 'h-3.5 w-5 rounded-[2px] shadow-2xs' }: { lang: Language; className?: string }) {
  switch (lang) {
    case 'sv':
      return (
        <svg viewBox="0 0 16 10" className={className} aria-hidden="true">
          <rect width="16" height="10" fill="#006AA7" />
          <rect x="5" width="2" height="10" fill="#FECC00" />
          <rect y="4" width="16" height="2" fill="#FECC00" />
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2.5" />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      );
    case 'de':
      return (
        <svg viewBox="0 0 5 3" className={className} aria-hidden="true">
          <rect width="5" height="1" y="0" fill="#000" />
          <rect width="5" height="1" y="1" fill="#DD0000" />
          <rect width="5" height="1" y="2" fill="#FFCE00" />
        </svg>
      );
    case 'fr':
      return (
        <svg viewBox="0 0 3 2" className={className} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#002395" />
          <rect width="1" height="2" x="1" fill="#fff" />
          <rect width="1" height="2" x="2" fill="#ED2939" />
        </svg>
      );
  }
}
