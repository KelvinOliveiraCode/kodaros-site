"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

const PENDING_SKILL_KEY = "kodaros:pendingSkillId";

type DownloadState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ready"; url: string }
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

        const token = readField(await tokenResponse.json(), "token");
        if (token === null) {
          throw new Error("O serviço não devolveu um token de download.");
        }

        const downloadResponse = await fetch(
          `/api/download?skillId=${encodeURIComponent(skillId)}`,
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

        setState({ kind: "ready", url });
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
    <div className="mb-8 text-left">
      <div className="rounded-card border border-line bg-surface p-5">
        <p className="mb-2 font-mono text-[0.75rem] tracking-[-0.03em] text-muted">
          Pedido confirmado
        </p>
        <div aria-live="polite" role="status">
          {state.kind === "loading" && (
            <p className="text-[0.9375rem] text-fg">Preparando seu download...</p>
          )}
          {state.kind === "ready" && (
            <a
              href={state.url}
              className="inline-flex min-h-[46px] items-center justify-center rounded-card border border-fg bg-fg px-5 py-3 font-mono text-[0.8125rem] font-semibold text-ink hover:border-muted hover:bg-muted"
            >
              Baixar skill
            </a>
          )}
          {state.kind === "error" && (
            <p className="text-[0.9375rem] text-fg">{state.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
