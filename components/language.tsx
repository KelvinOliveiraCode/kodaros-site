"use client";

import { useEffect, useState } from "react";

export type Lang = "pt" | "en";

const STORAGE_KEY = "kodaros-lang";
const EVENT = "kodaros:lang";

export function currentLang(): Lang {
  if (typeof document === "undefined") return "pt";
  return document.documentElement.dataset.lang === "en" ? "en" : "pt";
}

export function applyLang(
  lang: Lang,
  options: { persist?: boolean; updateUrl?: boolean } = {},
): void {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en-US";

  if (options.persist) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Modo privado: a escolha vale só para esta página.
    }
  }

  if (options.updateUrl) {
    const url = new URL(window.location.href);
    if (lang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url.toString());
  }

  window.dispatchEvent(new CustomEvent(EVENT, { detail: { lang } }));
}

export function useLang(): Lang {
  const [lang, setLang] = useState<Lang>("pt");

  useEffect(() => {
    setLang(currentLang());
    const handler = (event: Event) => {
      setLang((event as CustomEvent<{ lang: Lang }>).detail.lang);
    };
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
  }, []);

  return lang;
}

export function LangToggle({ className }: { className?: string }) {
  const lang = useLang();

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("lang");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }
    const initial: Lang =
      requested === "en" || requested === "pt"
        ? requested
        : saved === "en"
          ? "en"
          : "pt";
    if (initial !== currentLang()) {
      applyLang(initial, { updateUrl: requested !== null });
    }
  }, []);

  return (
    <button
      type="button"
      onClick={() =>
        applyLang(lang === "pt" ? "en" : "pt", { persist: true, updateUrl: true })
      }
      aria-label={lang === "pt" ? "Mudar para inglês" : "Mudar para português"}
      className={className}
    >
      {lang === "pt" ? "EN" : "PT"}
    </button>
  );
}
