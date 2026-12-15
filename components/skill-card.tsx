import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { SkillPurchase } from "@/components/skill-purchase";
import type { Skill } from "@/lib/skills";

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <Panel className="gap-0">
      <PanelTitle href={"/skills/" + skill.id}>{skill.name}</PanelTitle>
      <PanelText>{skill.description}</PanelText>
      <div className="mt-auto flex flex-col gap-3 pt-2">
        <PanelMeta className="mt-0">{skill.category}</PanelMeta>
        <SkillPurchase skill={skill} size="sm" />
      </div>
    </Panel>
  );
}
