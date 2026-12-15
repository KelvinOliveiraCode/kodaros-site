"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SKILL_PRICE, SKILLS_COMING_SOON, type Skill } from "@/lib/skills";

const PENDING_SKILL_KEY = "kodaros:pendingSkillId";

function readField(data: unknown, key: string): string | null {
  if (typeof data !== "object" || data === null || !(key in data)) return null;
  const value = (data as Record<string, unknown>)[key];
  return typeof value === "string" && value !== "" ? value : null;
}

export function SkillPurchase({
  skill,
  size = "default",
}: {
  skill: Skill;
  size?: "sm" | "default";
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skillId: skill.id }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(readField(data, "error") ?? "Não foi possível abrir o checkout. Tente novamente.");
      }

      const url = readField(data, "url");
      if (url === null) throw new Error("O checkout não devolveu um endereço válido.");

      try {
        window.sessionStorage.setItem(PENDING_SKILL_KEY, skill.id);
      } catch {
        // Sem armazenamento local, o retorno depende do parâmetro na URL.
      }

      window.location.assign(url);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível abrir o checkout.");
      setLoading(false);
    }
  }

  if (SKILLS_COMING_SOON) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold text-fg">Em breve</p>
        <p className="text-sm text-muted">As vendas das skills ainda não abriram.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-bold text-fg">{SKILL_PRICE}</p>
      <Button
        type="button"
        size={size}
        onClick={handleCheckout}
        disabled={loading}
        aria-busy={loading}
        aria-label={"Comprar " + skill.name + " por " + SKILL_PRICE}
      >
        {loading ? "Abrindo checkout..." : "Comprar por " + SKILL_PRICE}
      </Button>
      {error ? (
        <p role="alert" className="text-sm text-fg">
          {error}
        </p>
      ) : null}
    </div>
  );
}
