"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore, ReactNode } from "react";
import { en } from "@/locales/en";
import { vi } from "@/locales/vi";

export type Language = "en" | "vi";

const STORAGE_KEY = "app-lang";
const listeners = new Set<() => void>();
let current: Language | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Ngôn ngữ đã nhớ trong trình duyệt; mặc định tiếng Việt. */
function getSnapshot(): Language {
  if (current === null) {
    try {
      current = localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "vi";
    } catch {
      current = "vi";
    }
  }
  return current;
}

// Server và lần render đầu luôn là tiếng Việt để không lệch hydration.
const getServerSnapshot = (): Language => "vi";

function setLang(lang: Language) {
  current = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Trình duyệt chặn lưu trữ: chỉ giữ lựa chọn trong phiên này.
  }
  listeners.forEach((listener) => listener());
}

interface LanguageContextType {
  lang: Language;
  toggle: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: (path: string) => any;
  dict: typeof en;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = () => setLang(lang === "en" ? "vi" : "en");
  const dict = lang === "vi" ? vi : en;

  const t = (path: string) => {
    const keys = path.split(".");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = dict;
    for (const key of keys) {
      if (current === undefined || current[key] === undefined) return path;
      current = current[key];
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggle, t, dict }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
