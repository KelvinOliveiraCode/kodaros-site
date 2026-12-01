import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { SKILL_PRICE, type Skill } from "@/lib/content";

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <Panel>
      <PanelTitle>{skill.name}</PanelTitle>
      <PanelText>{skill.description}</PanelText>
      <div className="mt-auto space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <PanelMeta className="mt-0">{skill.category}</PanelMeta>
          <span className="font-mono text-[0.8125rem] font-semibold text-fg">{SKILL_PRICE}</span>
        </div>
        <Button type="button" variant="secondary" size="sm" disabled className="w-full">
          Em breve
        </Button>
      </div>
    </Panel>
  );
}
