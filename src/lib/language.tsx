"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export type Lang = "zh" | "en";

export interface Bilingual {
  zh: string;
  en: string;
}

const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "zh",
  setLang: () => {},
});

const PAGE_TITLES: Record<string, Bilingual> = {
  "/": { zh: "Pengran Chen — 陈芃然", en: "Pengran Chen — Portfolio" },
  "/installations": { zh: "装置 — Pengran Chen", en: "Installations — Pengran Chen" },
  "/ai-video": { zh: "AI影像 — Pengran Chen", en: "AI Video — Pengran Chen" },
  "/experimental-video": {
    zh: "实验影像 — Pengran Chen",
    en: "Experimental Video — Pengran Chen",
  },
  "/games": { zh: "游戏 — Pengran Chen", en: "Games — Pengran Chen" },
  "/about": { zh: "关于 — Pengran Chen", en: "About — Pengran Chen" },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("zh");
  const pathname = usePathname();

  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    // Syncing initial state from localStorage on mount (SSR always renders the "zh" default first).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved === "zh" || saved === "en") setLangState(saved);
  }, []);

  // Static metadata titles are bilingual; once the UI language is known,
  // narrow the tab title (and html lang) to the language actually shown.
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const title = PAGE_TITLES[pathname];
    if (title) document.title = title[lang];
  }, [lang, pathname]);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("lang", l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/** Picks the current-language string from a bilingual field. */
export function t(field: Bilingual, lang: Lang): string {
  return field[lang];
}
