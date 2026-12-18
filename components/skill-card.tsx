"use client";

import Image from "next/image";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { SkillPurchase } from "@/components/skill-purchase";
import { useLang } from "@/components/language";
import { accentForCategory, catForCategory } from "@/lib/cats";
import type { Skill } from "@/lib/skills";
import { CATEGORY_EN, SKILL_EN } from "@/lib/skills.en";

export function SkillCard({ skill }: { skill: Skill }) {
  const lang = useLang();
  const isEn = lang === "en";
  const name = isEn ? (SKILL_EN[skill.id]?.name ?? skill.name) : skill.name;
  const description = isEn
    ? (SKILL_EN[skill.id]?.description ?? skill.description)
    : skill.description;
  const category = isEn ? (CATEGORY_EN[skill.category] ?? skill.category) : skill.category;
  const accentHex = accentForCategory(skill.category);

  return (
    <Panel
      style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
      className="gap-0 border border-line hover:border-accent/70"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <PanelTitle href={"/skills/" + skill.id} className="mb-0">
          {name}
        </PanelTitle>
        <div
          style={{
            backgroundColor: `${accentHex}16`,
            borderColor: `${accentHex}45`,
          }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-card border p-1 transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3"
        >
          <Image
            src={catForCategory(skill.category)}
            alt=""
            width={30}
            height={30}
            className="h-full w-full rounded-card object-contain"
          />
        </div>
      </div>
      <PanelText>{description}</PanelText>
      <div className="mt-auto flex flex-col gap-3 pt-2">
        <PanelMeta style={{ color: accentHex }} className="mt-0 font-semibold">
          {category}
        </PanelMeta>
        <SkillPurchase skill={skill} size="sm" />
      </div>
    </Panel>
  );
}
