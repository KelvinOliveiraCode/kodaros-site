"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/language";
import { SKILL_PRICE, SKILLS_COMING_SOON, type Skill } from "@/lib/skills";
import { SKILL_EN } from "@/lib/skills.en";
import { apiMessage } from "@/lib/api-messages";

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
  const lang = useLang();
  const isEn = lang === "en";
  const localizedName = isEn ? (SKILL_EN[skill.id]?.name ?? skill.name) : skill.name;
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
        throw new Error(apiMessage(readField(data, "error"), lang) ?? (isEn ? "Could not open checkout. Try again." : "Não foi possível abrir o checkout. Tente novamente."));
      }

      const url = readField(data, "url");
      if (url === null) throw new Error(isEn ? "Checkout did not return a valid address." : "O checkout não devolveu um endereço válido.");

      try {
        window.sessionStorage.setItem(PENDING_SKILL_KEY, skill.id);
      } catch {
        // Sem armazenamento local, o retorno depende do parâmetro na URL.
      }

      window.location.assign(url);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : isEn ? "Could not open checkout." : "Não foi possível abrir o checkout.");
      setLoading(false);
    }
  }

  if (SKILLS_COMING_SOON) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold text-fg">{isEn ? "Coming soon" : "Em breve"}</p>
        <p className="text-sm text-muted">{isEn ? "Skill sales have not opened yet." : "As vendas das skills ainda não abriram."}</p>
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
        aria-label={
          isEn
            ? "Buy " + localizedName + " for " + SKILL_PRICE
            : "Comprar " + localizedName + " por " + SKILL_PRICE
        }
      >
        {loading
          ? isEn
            ? "Opening checkout..."
            : "Abrindo checkout..."
          : isEn
            ? "Buy for " + SKILL_PRICE
            : "Comprar por " + SKILL_PRICE}
      </Button>
      {error ? (
        <p role="alert" className="text-sm text-fg">
          {error}
        </p>
      ) : null}
    </div>
  );
}
