import { createContext, useContext, useEffect, useState } from 'react';
import { OPENSHELF_I18N } from '../constants/i18n';

export { OPENSHELF_I18N };

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('openshelf_lang');
      return saved === 'kh' ? 'kh' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = (next) => {
    const normalized = next === 'kh' ? 'kh' : 'en';
    setLangState(normalized);
    try {
      localStorage.setItem('openshelf_lang', normalized);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'kh' ? 'km' : 'en';
  }, [lang]);

  const t = OPENSHELF_I18N[lang] || OPENSHELF_I18N.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return { lang: 'en', setLang: () => {}, t: OPENSHELF_I18N.en };
  }
  return ctx;
}
