"use client";

import { useState } from "react";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "loading" });

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(data?.message ?? "Não foi possível concluir a assinatura agora.");
      }

      setState({
        kind: "success",
        message: data?.message ?? "Endereço registrado na lista de aviso. A edição sai no site aos sábados.",
      });
      setEmail("");
    } catch (cause) {
      setState({
        kind: "error",
        message: cause instanceof Error ? cause.message : "Não foi possível concluir a assinatura.",
      });
    }
  }

  const message = state.kind === "success" || state.kind === "error" ? state.message : "";

  return (
    <div className="max-w-[620px]">
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
      <label htmlFor="signup-email" className="sr-only">
        Seu e-mail
      </label>
      <input
        id="signup-email"
        name="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="voce@empresa.com"
        autoComplete="email"
        required
        className="min-h-12 min-w-0 flex-1 rounded-card border border-muted bg-transparent px-4 py-3 text-fg placeholder:text-muted"
      />
      <button
        type="submit"
        disabled={state.kind === "loading"}
        className="inline-flex min-h-[46px] items-center justify-center rounded-card border border-fg bg-fg px-5 py-3 text-sm font-bold text-ink disabled:opacity-50"
      >
        {state.kind === "loading" ? "Registrando..." : "Assinar a newsletter"}
      </button>
    </form>
    <p aria-live="polite" role="status" className="mt-3 text-sm text-muted">
      {message}
    </p>
    </div>
  );
}
