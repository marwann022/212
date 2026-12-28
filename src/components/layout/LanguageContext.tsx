"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

export type Language = "en" | "ar";

interface LanguageContextValue {
  lang: Language;
  isAr: boolean;
  dir: "ltr" | "rtl";
  setLang: (next: Language) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = "212-lang";
const listeners = new Set<() => void>();

function getStoredLanguage(): Language {
  if (typeof window === "undefined") return "en";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function applyDocumentLanguage(lang: Language) {
  const dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.documentElement.dataset.lang = lang;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  isAr: false,
  dir: "ltr",
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Language>(subscribe, getStoredLanguage, () => "en");

  useEffect(() => {
    applyDocumentLanguage(lang);
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    applyDocumentLanguage(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in private browsing modes.
    }
    listeners.forEach((listener) => listener());
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "ar" : "en");
  }, [lang, setLang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isAr: lang === "ar",
        dir: lang === "ar" ? "rtl" : "ltr",
        setLang,
        toggleLang,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
