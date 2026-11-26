import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import de from "./de";

/* English is the source text. `t("…")` returns the German version when the site is
   in German and falls back to the English text when no translation exists, so a
   missing entry never breaks a page. */

const STORAGE_KEY = "portfolio-lang";
const LanguageContext = createContext({ lang: "en", setLang: () => {}, t: (s) => s });

function initialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "de") return saved;
  } catch (e) {
    /* storage blocked — fall through */
  }
  const nav = (navigator.language || "").toLowerCase();
  return nav.startsWith("de") ? "de" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const t = (text) => {
      if (lang !== "de" || typeof text !== "string") return text;
      const hit = de[text];
      return hit === undefined ? text : hit;
    };
    return { lang, setLang, t };
  }, [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
