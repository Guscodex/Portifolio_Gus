import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import ptBR from '../data/translations/pt-BR.json';
import en from '../data/translations/en.json';

export type Language = 'pt-BR' | 'en';

const LANG_STORAGE_KEY = 'gvs:v2:lang';

type Dict = typeof ptBR;

const DICTIONARIES: Record<Language, Dict> = {
  'pt-BR': ptBR,
  en: en as Dict,
};

function loadInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'pt-BR') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'pt-BR';
}

interface LanguageContextValue {
  lang: Language;
  isEn: boolean;
  dict: Dict;
  setLang: (next: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(loadInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'pt-BR' ? 'en' : 'pt-BR');
  }, [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const dict = DICTIONARIES[lang] || DICTIONARIES['pt-BR'];
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', dict.meta.descriptionHome);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict.meta.descriptionHome);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', dict.meta.descriptionHome);
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isEn: lang === 'en',
      dict: DICTIONARIES[lang] || DICTIONARIES['pt-BR'],
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
