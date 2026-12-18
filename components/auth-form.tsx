"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/language";
import { apiMessage } from "@/lib/api-messages";

type Mode = "login" | "register";
type State = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string };

function safeNext(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/conta";
  return value;
}

export function AuthForm() {
  const router = useRouter();
  const lang = useLang();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "register" && password !== confirm) {
      setState({
        kind: "error",
        message:
          lang === "pt" ? "As duas senhas não coincidem." : "The two passwords do not match.",
      });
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
        throw new Error(
          apiMessage(data?.message, lang) ??
            (lang === "pt" ? "Não foi possível concluir agora." : "Could not complete this now."),
        );
      }

      const next = new URLSearchParams(window.location.search).get("next");
      router.push(safeNext(next));
      router.refresh();
    } catch (cause) {
      setState({
        kind: "error",
        message:
          cause instanceof Error
            ? cause.message
            : lang === "pt"
              ? "Não foi possível concluir agora."
              : "Could not complete this now.",
      });
    }
  }

  function switchMode(next: Mode) {
    setMode(next);
    setState({ kind: "idle" });
  }

  return (
    <div className="max-w-[520px]">
      <div role="group" aria-label={lang === "pt" ? "Entrar ou criar conta" : "Sign in or create account"} className="mb-8 flex gap-2">
        <button
          type="button"
          aria-pressed={mode === "login"}
          onClick={() => switchMode("login")}
          style={mode === "login" ? { borderColor: "#38A3B8", backgroundColor: "#38A3B81A", color: "#38A3B8" } : undefined}
          className="min-h-11 rounded-card border border-line bg-surface px-4 text-sm font-semibold text-muted transition-colors hover:text-fg"
        >
          {lang === "pt" ? "Entrar" : "Sign in"}
        </button>
        <button
          type="button"
          aria-pressed={mode === "register"}
          onClick={() => switchMode("register")}
          style={mode === "register" ? { borderColor: "#57AE87", backgroundColor: "#57AE871A", color: "#57AE87" } : undefined}
          className="min-h-11 rounded-card border border-line bg-surface px-4 text-sm font-semibold text-muted transition-colors hover:text-fg"
        >
          {lang === "pt" ? "Criar conta" : "Create account"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="auth-email" className="text-sm font-bold">
            {lang === "pt" ? "E-mail" : "Email"}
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
            {lang === "pt" ? "Senha" : "Password"}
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
              ? lang === "pt"
                ? "Mínimo de 10 caracteres."
                : "Minimum of 10 characters."
              : lang === "pt"
                ? "Use a senha da conta que recebeu a compra."
                : "Use the password of the account that received the purchase."}
          </p>
        </div>

        {mode === "register" ? (
          <div className="flex flex-col gap-2">
            <label htmlFor="auth-confirm" className="text-sm font-bold">
              {lang === "pt" ? "Repita a senha" : "Repeat the password"}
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
            ? lang === "pt"
              ? "Enviando..."
              : "Sending..."
            : mode === "login"
              ? lang === "pt"
                ? "Entrar na conta"
                : "Sign in to account"
              : lang === "pt"
                ? "Criar conta"
                : "Create account"}
        </button>

        {state.kind === "error" ? (
          <p role="alert" aria-live="polite" className="text-sm text-fg">
            {state.message}
          </p>
        ) : null}
      </form>

      <p className="mt-8 max-w-[52ch] text-sm text-muted">
        {lang === "pt" ? (
          <>
            Esqueceu a senha? Não há recuperação automática enquanto o envio de e-mail não está no
            ar. Escreva para{" "}
            <a href="mailto:kodaros01@gmail.com" className="font-semibold text-[#D17042] transition-opacity hover:opacity-80">
              kodaros01@gmail.com
            </a>
            .
          </>
        ) : (
          <>
            Forgot your password? There is no automatic recovery while email sending is not live.
            Write to{" "}
            <a href="mailto:kodaros01@gmail.com" className="font-semibold text-[#D17042] transition-opacity hover:opacity-80">
              kodaros01@gmail.com
            </a>
            .
          </>
        )}
      </p>
    </div>
  );
}
