import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SKILL_CATALOG } from "../lib/skills.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const sourceDir = path.join(root, "skills-src");

const REQUIRED = ["## Quando usar", "## Entrada", "## Procedimento", "## Regras", "## Saída", "## Verificação"];
const failures = [];

for (const skill of SKILL_CATALOG) {
  const file = path.join(sourceDir, skill.id, "SKILL.md");
  if (!existsSync(file)) {
    failures.push({ id: skill.id, reason: "arquivo ausente" });
    continue;
  }

  const text = readFileSync(file, "utf8");
  const lines = text.split(/\r?\n/).length;
  const problems = [];

  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!frontmatter) {
    problems.push("frontmatter ausente");
  } else {
    if (!new RegExp("^name:\\s*" + skill.id + "\\s*$", "m").test(frontmatter[1])) {
      problems.push("name do frontmatter diferente de " + skill.id);
    }
    if (!/^description:\s*\S/m.test(frontmatter[1])) {
      problems.push("description vazia");
    }
  }

  for (const section of REQUIRED) {
    if (!text.includes(section)) problems.push("seção ausente: " + section);
  }

  if (lines < 70 || lines > 140) problems.push("linhas fora da faixa: " + lines);
  if (/[\u2014\u2013]/.test(text)) problems.push("travessão ou meia-risca");
  if (/\p{Extended_Pictographic}/u.test(text)) problems.push("emoji");

  if (problems.length > 0) failures.push({ id: skill.id, reason: problems.join("; ") });
}

const ok = SKILL_CATALOG.length - failures.length;
console.log("Skills no catálogo: " + SKILL_CATALOG.length);
console.log("Válidas: " + ok);
console.log("Com problema: " + failures.length);
for (const failure of failures.slice(0, 80)) {
  console.log("- " + failure.id + ": " + failure.reason);
}
process.exit(failures.length === 0 ? 0 : 1);
