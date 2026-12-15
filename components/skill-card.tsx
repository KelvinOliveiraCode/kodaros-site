"use client";

import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { SkillPurchase } from "@/components/skill-purchase";
import { useLang } from "@/components/language";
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
  return (
    <Panel className="gap-0">
      <PanelTitle href={"/skills/" + skill.id}>{name}</PanelTitle>
      <PanelText>{description}</PanelText>
      <div className="mt-auto flex flex-col gap-3 pt-2">
        <PanelMeta className="mt-0">{category}</PanelMeta>
        <SkillPurchase skill={skill} size="sm" />
      </div>
    </Panel>
  );
}
