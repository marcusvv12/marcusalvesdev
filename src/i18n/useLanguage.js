import { createContext, useContext } from "react";

export const LanguageContext = createContext(null);

/**
 * `lang` is "en" or "pt". `t` takes a `{ en, pt }` pair and returns the text for
 * the current language; anything else (a plain string, a number) is returned
 * as is, so text that is the same in both languages needs no pair.
 */
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return context;
};
