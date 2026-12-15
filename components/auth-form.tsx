"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Mode = "login" | "register";
type State = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string };

function safeNext(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/conta";
  return value;
}

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "register" && password !== confirm) {
      setState({ kind: "error", message: "As duas senhas não coincidem." });
      return;
    }

    setState({ kind: "loading" });
    try {
      const response = await fetch("/api/auth/" + mode, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(data?.message ?? "Não foi possível concluir agora.");
      }

      const next = new URLSearchParams(window.location.search).get("next");
      router.push(safeNext(next));
      router.refresh();
    } catch (cause) {
      setState({
        kind: "error",
        message: cause instanceof Error ? cause.message : "Não foi possível concluir agora.",
      });
    }
  }

  function switchMode(next: Mode) {
    setMode(next);
    setState({ kind: "idle" });
  }

  return (
    <div className="max-w-[520px]">
      <div role="group" aria-label="Entrar ou criar conta" className="mb-8 flex gap-2">
        <button
          type="button"
          aria-pressed={mode === "login"}
          onClick={() => switchMode("login")}
          className="min-h-11 rounded-card border border-muted px-4 text-sm text-muted aria-pressed:border-fg aria-pressed:text-fg"
        >
          Entrar
        </button>
        <button
          type="button"
          aria-pressed={mode === "register"}
          onClick={() => switchMode("register")}
          className="min-h-11 rounded-card border border-muted px-4 text-sm text-muted aria-pressed:border-fg aria-pressed:text-fg"
        >
          Criar conta
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="auth-email" className="text-sm font-bold">
            E-mail
          </label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="min-h-12 rounded-card border border-muted bg-transparent px-4 py-3 text-fg"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="auth-password" className="text-sm font-bold">
            Senha
          </label>
          <input
            id="auth-password"
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            required
            minLength={10}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="min-h-12 rounded-card border border-muted bg-transparent px-4 py-3 text-fg"
          />
          <p className="text-sm text-muted">
            {mode === "register"
              ? "Mínimo de 10 caracteres."
              : "Use a senha da conta que recebeu a compra."}
          </p>
        </div>

        {mode === "register" ? (
          <div className="flex flex-col gap-2">
            <label htmlFor="auth-confirm" className="text-sm font-bold">
              Repita a senha
            </label>
            <input
              id="auth-confirm"
              type="password"
              autoComplete="new-password"
              required
              minLength={10}
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              className="min-h-12 rounded-card border border-muted bg-transparent px-4 py-3 text-fg"
            />
          </div>
        ) : null}

        <button
          type="submit"
          disabled={state.kind === "loading"}
          className="inline-flex min-h-[46px] items-center justify-center rounded-card border border-fg bg-fg px-5 py-3 text-sm font-bold text-ink disabled:opacity-50"
        >
          {state.kind === "loading"
            ? "Enviando..."
            : mode === "login"
              ? "Entrar na conta"
              : "Criar conta"}
        </button>

        {state.kind === "error" ? (
          <p role="alert" aria-live="polite" className="text-sm text-fg">
            {state.message}
          </p>
        ) : null}
      </form>

      <p className="mt-8 max-w-[52ch] text-sm text-muted">
        Esqueceu a senha? Não há recuperação automática enquanto o envio de e-mail não está no ar.
        Escreva para{" "}
        <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-line underline-offset-4">
          kodaros01@gmail.com
        </a>
        .
      </p>
    </div>
  );
}
