"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

/**
 * English / Spanish for the Academy's menus, course pages and buttons.
 *
 * Lesson text is English for now. Pages render English on the server and
 * switch after hydration when a visitor has picked Spanish, so every page can
 * stay statically generated. The choice is remembered per browser. The main
 * site links here with ?lang=es when its own toggle is on Spanish.
 */
export type Lang = "en" | "es";

const KEY = "bla:lang";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const fromLink = new URLSearchParams(window.location.search).get("lang");
    if (fromLink === "es" || fromLink === "en") {
      setLangState(fromLink);
      return;
    }
    try {
      const saved = window.localStorage.getItem(KEY);
      if (saved === "es" || saved === "en") setLangState(saved);
    } catch {
      /* storage blocked: stay in English */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(KEY, l);
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Inline bilingual text: <T en="Lessons" es="Lecciones" /> */
export function T({ en, es }: { en: React.ReactNode; es?: React.ReactNode }) {
  const { lang } = useLang();
  return <>{lang === "es" && es != null ? es : en}</>;
}

/** Pick one of two strings in a client component. */
export function useT() {
  const { lang } = useLang();
  return useCallback((en: string, es?: string) => (lang === "es" && es ? es : en), [lang]);
}

/** Shown on lesson pages while Spanish is selected. */
export function EnglishOnlyNote({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  if (lang !== "es") return null;
  return (
    <p className={`rounded-xl border border-brass-200 bg-brass-50 px-4 py-3 text-sm text-brass-900 ${className}`}>
      Por ahora, el texto de esta lección está en inglés. Los menús y botones están en español.
    </p>
  );
}

export function LangToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  const next = lang === "en" ? "es" : "en";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={lang === "en" ? "Ver en español" : "View in English"}
      className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-colors ${
        dark
          ? "border-white/20 text-stone-200 hover:border-brass-300 hover:text-brass-200"
          : "border-ink-line bg-white text-ink hover:border-ink/40"
      }`}
    >
      <span className={lang === "en" ? "" : "opacity-50"}>EN</span>
      <span className="opacity-30">/</span>
      <span className={lang === "es" ? "" : "opacity-50"}>ES</span>
    </button>
  );
}
