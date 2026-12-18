"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/reveal";
import { SkillCard } from "@/components/skill-card";
import { useLang } from "@/components/language";
import { accentForCategory } from "@/lib/cats";
import { SKILL_CATEGORIES, type Skill, type SkillCategory } from "@/lib/skills";
import { CATEGORY_EN, SKILL_EN } from "@/lib/skills.en";

type Filter = SkillCategory | "todas";

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function SkillCatalog({ skills }: { skills: readonly Skill[] }) {
  const lang = useLang();
  const isEn = lang === "en";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("todas");

  const groups = useMemo(() => {
    const term = normalize(query);
    const categoryLabel = (category: SkillCategory) =>
      isEn ? (CATEGORY_EN[category] ?? category) : category;
    const matches = skills.filter((skill) => {
      const inCategory = filter === "todas" || skill.category === filter;
      if (!inCategory) return false;
      if (term === "") return true;
      const name = isEn ? (SKILL_EN[skill.id]?.name ?? skill.name) : skill.name;
      const description = isEn
        ? (SKILL_EN[skill.id]?.description ?? skill.description)
        : skill.description;
      return (
        normalize(name).includes(term) ||
        normalize(description).includes(term) ||
        normalize(categoryLabel(skill.category)).includes(term)
      );
    });

    return SKILL_CATEGORIES.map((category) => ({
      category,
      label: categoryLabel(category),
      accentHex: accentForCategory(category),
      items: matches.filter((skill) => skill.category === category),
    })).filter((group) => group.items.length > 0);
  }, [skills, query, filter, isEn]);

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="skill-search" className="text-sm font-bold text-fg">
            {isEn ? "Search the catalog" : "Buscar no catálogo"}
          </label>
          <input
            id="skill-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={isEn ? "E.g.: SEO, security, newsletter" : "Ex.: SEO, segurança, newsletter"}
            className="min-h-12 w-full max-w-[520px] rounded-card border border-muted bg-transparent px-4 py-3 text-fg placeholder:text-muted"
          />
        </div>

        <div role="group" aria-label={isEn ? "Filter by category" : "Filtrar por categoria"} className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={filter === "todas"}
            onClick={() => setFilter("todas")}
            className="min-h-11 rounded-card border border-muted px-4 text-sm text-muted transition-colors aria-pressed:border-fg aria-pressed:bg-surface aria-pressed:text-fg"
          >
            {isEn ? "All" : "Todas"}
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const accentHex = accentForCategory(category);
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(category)}
                style={{
                  borderColor: active ? accentHex : `${accentHex}45`,
                  backgroundColor: active ? `${accentHex}1A` : undefined,
                  color: active ? "#F2F2F0" : undefined,
                }}
                className="min-h-11 rounded-card border px-4 text-sm text-muted transition-colors hover:text-fg"
              >
                {isEn ? (CATEGORY_EN[category] ?? category) : category}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="text-sm text-muted">
          {isEn
            ? total === 1
              ? "1 skill found"
              : total + " skills found"
            : total === 1
              ? "1 skill encontrada"
              : total + " skills encontradas"}
          {query.trim() !== ""
            ? isEn
              ? " for “" + query.trim() + "”"
              : " para “" + query.trim() + "”"
            : ""}
        </p>
      </div>

      {total === 0 ? (
        <div className="mt-10 flex flex-col items-start gap-4 rounded-card bg-surface p-6">
          <p className="text-fg">
            {isEn ? "No skill matches that search. Try another term or browse all categories." : "Nenhuma skill corresponde a essa busca. Tente outro termo ou veja todas as categorias."}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("todas");
            }}
            className="min-h-11 rounded-card border border-muted px-4 text-sm text-fg"
          >
            {isEn ? "Clear filters" : "Limpar filtros"}
          </button>
        </div>
      ) : (
        groups.map((group) => (
          <section key={group.category} aria-labelledby={"grupo-" + group.category} className="mt-12">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: group.accentHex }}
                  className="h-3 w-3 shrink-0 rounded-[2px]"
                />
                <h2
                  id={"grupo-" + group.category}
                  className="text-[1.375rem] font-bold tracking-[-0.03em]"
                >
                  {group.label}
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((skill, index) => (
                <Reveal key={skill.id} delay={(index % 3) * 0.06} className="h-full">
                  <SkillCard skill={skill} />
                </Reveal>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
