"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SkillCheckoutModal } from "@/components/skill-checkout-modal";
import { useLang } from "@/components/language";
import { SKILL_PRICE, SKILLS_COMING_SOON, type Skill } from "@/lib/skills";
import { SKILL_EN } from "@/lib/skills.en";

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
  const [open, setOpen] = useState(false);

  if (SKILLS_COMING_SOON) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold text-fg">{isEn ? "Coming soon" : "Em breve"}</p>
        <p className="text-sm text-muted">
          {isEn ? "Skill sales have not opened yet." : "As vendas das skills ainda não abriram."}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-3">
        <p className="font-mono text-sm font-bold tabular-nums text-fg">
          {SKILL_PRICE} ·{" "}
          <span className="font-sans font-normal text-muted">
            {isEn ? "Direct contact order" : "Compra por contato direto"}
          </span>
        </p>
        <Button
          type="button"
          size={size}
          onClick={() => setOpen(true)}
          aria-label={
            isEn
              ? "Buy " + localizedName + " for " + SKILL_PRICE
              : "Comprar " + localizedName + " por " + SKILL_PRICE
          }
        >
          {isEn ? "Buy for " + SKILL_PRICE : "Comprar por " + SKILL_PRICE}
        </Button>
      </div>
      <SkillCheckoutModal skill={skill} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
