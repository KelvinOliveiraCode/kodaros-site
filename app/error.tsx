"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="pb-24 pt-16 sm:pt-24">
      <div className="wrap">
        <p className="mb-4 text-sm text-muted">Erro</p>
        <h1 className="mb-6 max-w-[22ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          Esta página não carregou
        </h1>
        <p className="mb-10 max-w-[52ch] text-muted">
          A falha foi registrada. Tente carregar de novo. Se continuar, o conteúdo pode estar
          indisponível no momento.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink"
        >
          Tentar de novo
        </button>
      </div>
    </section>
  );
}
