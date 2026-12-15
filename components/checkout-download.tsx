"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

const PENDING_SKILL_KEY = "kodaros:pendingSkillId";

type DownloadState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ready"; url: string; email: string | null }
  | { kind: "error"; message: string };

function readField(data: unknown, key: string): string | null {
  if (typeof data !== "object" || data === null || !(key in data)) {
    return null;
  }
  const value = (data as Record<string, unknown>)[key];
  return typeof value === "string" && value !== "" ? value : null;
}

function readStoredSkill(): string | null {
  try {
    return window.sessionStorage.getItem(PENDING_SKILL_KEY);
  } catch {
    return null;
  }
}

function clearStoredSkill() {
  try {
    window.sessionStorage.removeItem(PENDING_SKILL_KEY);
  } catch {
    // Nada a remover quando o armazenamento não está disponível.
  }
}

export function CheckoutDownload() {
  const params = useSearchParams();
  const checkout = params.get("checkout");
  const sessionId = params.get("session_id");
  const skillIdParam = params.get("skillId") ?? params.get("skill");
  const skillIdRef = useRef<string | null>(null);
  const [state, setState] = useState<DownloadState>({ kind: "idle" });

  useEffect(() => {
    if (checkout !== "success" || sessionId === null || sessionId === "") {
      return;
    }

    if (skillIdRef.current === null) {
      const chosen =
        skillIdParam !== null && skillIdParam !== "" ? skillIdParam : readStoredSkill();
      if (chosen !== null && chosen !== "") {
        skillIdRef.current = chosen;
        clearStoredSkill();
      }
    }

    const skillId = skillIdRef.current;
    if (skillId === null) {
      setState({
        kind: "error",
        message: "Não identificamos a skill comprada. Volte ao checkout para recuperar o link.",
      });
      return;
    }

    const controller = new AbortController();
    setState({ kind: "loading" });

    const prepareDownload = async () => {
      try {
        const tokenResponse = await fetch("/api/download-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ skillId, sessionId: sessionId as string }),
          signal: controller.signal,
        });
        if (!tokenResponse.ok) {
          throw new Error("Não foi possível liberar o download. Confira o e-mail do pagamento.");
        }

        const tokenBody = await tokenResponse.json();
        const token = readField(tokenBody, "token");
        const email = readField(tokenBody, "email");
        if (token === null) {
          throw new Error("O serviço não devolveu um token de download.");
        }

        const downloadResponse = await fetch(
          "/api/download?skillId=" + encodeURIComponent(skillId),
          {
            headers: { "x-download-token": token },
            signal: controller.signal,
          },
        );
        if (!downloadResponse.ok) {
          throw new Error("Não foi possível gerar o link de download. Tente novamente.");
        }

        const url = readField(await downloadResponse.json(), "url");
        if (url === null) {
          throw new Error("O serviço não devolveu um endereço de download.");
        }

        setState({ kind: "ready", url, email });
      } catch (cause) {
        if (controller.signal.aborted) {
          return;
        }
        setState({
          kind: "error",
          message: cause instanceof Error ? cause.message : "Não foi possível preparar o download.",
        });
      }
    };

    void prepareDownload();
    return () => controller.abort();
  }, [checkout, sessionId, skillIdParam]);

  if (checkout !== "success" || sessionId === null || sessionId === "") {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="rounded-card bg-surface p-5 sm:p-6">
        <p className="mb-2 text-sm text-muted">Pedido confirmado</p>
        <div aria-live="polite" role="status">
          {state.kind === "loading" && <p className="text-[0.9375rem] text-fg">Preparando seu download...</p>}
          {state.kind === "ready" && (
            <div className="flex flex-col items-start gap-3">
              <a
                href={state.url}
                className="inline-flex min-h-[46px] items-center justify-center rounded-card border border-fg bg-fg px-5 py-3 text-sm font-bold text-ink"
              >
                Baixar skill
              </a>
              <p className="text-sm text-muted">
                O link expira em menos de um minuto.{" "}
                {state.email ? (
                  <>
                    Para baixar de novo depois, crie uma conta com{" "}
                    <strong className="text-fg">{state.email}</strong>.{" "}
                    <Link href="/entrar" className="text-fg underline decoration-line underline-offset-4">
                      Criar conta ou entrar
                    </Link>
                    .
                  </>
                ) : null}
              </p>
            </div>
          )}
          {state.kind === "error" && <p className="text-[0.9375rem] text-fg">{state.message}</p>}
        </div>
      </div>
    </div>
  );
}
