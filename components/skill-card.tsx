"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { SKILL_PRICE, type Skill } from "@/lib/content";

const PENDING_SKILL_KEY = "kodaros:pendingSkillId";

function readField(data: unknown, key: string): string | null {
  if (typeof data !== "object" || data === null || !(key in data)) {
    return null;
  }
  const value = (data as Record<string, unknown>)[key];
  return typeof value === "string" && value !== "" ? value : null;
}

export function SkillCard({ skill }: { skill: Skill }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skillId: skill.name }),
      });

      if (!response.ok) {
        throw new Error("Não foi possível abrir o checkout. Tente novamente.");
      }

      const url = readField(await response.json(), "url");
      if (url === null) {
        throw new Error("O checkout não devolveu um endereço válido.");
      }

      try {
        window.sessionStorage.setItem(PENDING_SKILL_KEY, skill.name);
      } catch {
        // Sem armazenamento local, o retorno depende do parâmetro na URL.
      }

      window.location.assign(url);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Não foi possível abrir o checkout.",
      );
      setLoading(false);
    }
  }

  return (
    <Panel>
      <PanelTitle>{skill.name}</PanelTitle>
      <PanelText>{skill.description}</PanelText>
      <div className="mt-auto space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <PanelMeta className="mt-0">{skill.category}</PanelMeta>
          <span className="font-mono text-[0.8125rem] font-semibold text-fg">{SKILL_PRICE}</span>
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full"
          onClick={handleCheckout}
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? "Abrindo checkout..." : `Comprar por ${SKILL_PRICE}`}
        </Button>
        <p role="status" aria-live="polite" className="min-h-[1.2em] font-mono text-[0.75rem] text-muted">
          {error}
        </p>
      </div>
    </Panel>
  );
}
