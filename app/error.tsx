"use client";

import { useEffect } from "react";
import { useLang } from "@/components/language";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const lang = useLang();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="pb-24 pt-16 sm:pt-24">
      <div className="wrap">
        <p className="mb-4 text-sm text-muted">{lang === "pt" ? "Erro" : "Error"}</p>
        <h1 className="mb-6 max-w-[22ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          {lang === "pt" ? "Esta página não carregou" : "This page did not load"}
        </h1>
        <p className="mb-10 max-w-[52ch] text-muted">
          {lang === "pt"
            ? "A falha foi registrada. Tente carregar de novo. Se continuar, o conteúdo pode estar indisponível no momento."
            : "The failure was logged. Try loading it again. If it persists, the content may be unavailable right now."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink"
        >
          {lang === "pt" ? "Tentar de novo" : "Try again"}
        </button>
      </div>
    </section>
  );
}
