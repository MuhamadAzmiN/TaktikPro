"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

export type AppLanguage = "id" | "en";

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  toggleLang: () => void;
  t: (idText: string, enText: string) => string;
}

const DEFAULT_LANG: AppLanguage = "id";
const STORAGE_KEY = "taktikpro-lang";
const listeners = new Set<() => void>();

let memoryLang: AppLanguage | null = null;

function readStoredLang(): AppLanguage {
  if (memoryLang) return memoryLang;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "en" || raw === "id") {
      memoryLang = raw;
      return raw;
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_LANG;
}

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      memoryLang = e.newValue === "en" ? "en" : "id";
      document.documentElement.lang = memoryLang;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): AppLanguage {
  return readStoredLang();
}

function getServerSnapshot(): AppLanguage {
  return DEFAULT_LANG;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  toggleLang: () => {},
  t: (idText) => idText,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = (next: AppLanguage) => {
    memoryLang = next;
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    emitChange();
  };

  const toggleLang = () => setLang(lang === "id" ? "en" : "id");
  const t = (idText: string, enText: string) => (lang === "id" ? idText : enText);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
