import { useCallback, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./useLanguage";

const STORAGE_KEY = "lang";

// English by default; a visitor who switched to Portuguese keeps that choice.
const initialLanguage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "pt") return saved;
  } catch {
    // storage blocked: fall through to the default
  }
  return "en";
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage blocked: the choice lasts for this visit only
    }
  }, []);

  const t = useCallback(
    (value) =>
      value !== null && typeof value === "object" && "en" in value
        ? value[lang]
        : value,
    [lang]
  );

  const context = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang(lang === "en" ? "pt" : "en"),
      t,
    }),
    [lang, setLang, t]
  );

  return (
    <LanguageContext.Provider value={context}>
      {children}
    </LanguageContext.Provider>
  );
};
