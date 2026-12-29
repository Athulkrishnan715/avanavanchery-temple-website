import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'temple-language';

// Replaces every { en, ml } pair, at any depth, with the text for one language.
function localize(value, lang) {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang));
  if (value === null || typeof value !== 'object') return value;
  if ('en' in value) return value[lang] ?? value.en;
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)]));
}

function savedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ml' ? 'ml' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(savedLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      toggle: () => setLang(lang === 'en' ? 'ml' : 'en'),
      t: (content) => localize(content, lang),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
