import fs from "node:fs";
import path from "node:path";
import { Reveal } from "@/components/reveal";
import { Wrap } from "@/components/wrap";
import { Eyebrow, SectionTitle } from "@/components/ui/typography";

const issuesDir = path.join(process.cwd(), "content", "newsletter", "issues");

function resolveIssue(): { week: string; source: string } | null {
  try {
    const weeks = fs
      .readdirSync(issuesDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .filter((name) => /^\d{4}-W\d{2}$/.test(name))
      .sort();

    for (let index = weeks.length - 1; index >= 0; index -= 1) {
      const file = path.join(issuesDir, weeks[index], "final.md");
      try {
        const source = fs.readFileSync(file, "utf8");
        if (source.trim() !== "") {
          return { week: weeks[index], source };
        }
      } catch {
        continue;
      }
    }

    return null;
  } catch {
    return null;
  }
}

const issue = resolveIssue();

function MarkdownBody({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/);

  return (
    <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
      {blocks.map((block, index) => {
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
        if (lines.length === 0) {
          return null;
        }

        const first = lines[0];

        if (first.startsWith("### ")) {
          return (
            <h3 key={index} className="mb-2 mt-8 font-mono text-base font-semibold tracking-[-0.03em] text-fg">
              {first.slice(4)}
            </h3>
          );
        }

        if (first.startsWith("## ")) {
          return (
            <h3 key={index} className="mb-2 mt-8 font-mono text-lg font-semibold tracking-[-0.04em] text-fg">
              {first.slice(3)}
            </h3>
          );
        }

        if (first.startsWith("# ")) {
          return (
            <h3 key={index} className="mb-3 font-mono text-xl font-semibold tracking-[-0.045em] text-fg">
              {first.slice(2)}
            </h3>
          );
        }

        if (lines.every((line) => line.startsWith("- ") || line.startsWith("* "))) {
          return (
            <ul key={index} className="mb-4 list-disc space-y-1 pl-5">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex}>{line.slice(2)}</li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{lines.join(" ")}</p>;
      })}
    </div>
  );
}

export function NewsletterEdition() {

  return (
    <section className="py-12 sm:py-20">
      <Wrap>
        <Reveal>
          <Eyebrow>{issue ? "Edição publicada" : "Prévia"}</Eyebrow>
          <SectionTitle>{issue ? "Última edição" : "Prévia da edição #042"}</SectionTitle>
          <div className="mb-8 rounded-card border border-line bg-surface p-5 sm:p-7">
            <p className="font-mono text-[0.75rem] tracking-[-0.03em] text-muted">
              {issue ? issue.week : "Prévia da próxima edição"}
            </p>
            <p className="mt-2 font-mono text-[clamp(1.0625rem,2vw,1.375rem)] font-semibold leading-snug tracking-[-0.045em]">
              {issue
                ? "Relatório semanal da Kodaros"
                : "Edição #042: O fim dos prompts mágicos e a era da operação de sistemas."}
            </p>
          </div>
          {issue ? (
            <MarkdownBody source={issue.source} />
          ) : (
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                A edição #042 trata de um ponto que aparece em toda implementação séria. Quando um
                agente passa a operar um sistema, as instruções de texto deixam de ser o centro da
                questão. O que sustenta a operação são estado, memória, ferramentas, limites de
                permissão e uma trilha que permita reconstruir o que aconteceu.
              </p>
              <p>
                O texto percorre esses elementos e mostra onde a validação entra. Uma saída correta
                não é a mesma coisa que uma saída segura, e a diferença aparece no momento em que o
                agente ganha acesso a uma ferramenta capaz de mudar dados. A edição também explica
                por que um ponto de revisão humana continua necessário mesmo quando o fluxo funciona
                bem na maior parte das vezes.
              </p>
              <p>
                Esta é a prévia da edição #042, e não um índice de edições futuras. Os temas
                relacionados abaixo correspondem às áreas já publicadas na seção de agentes, onde
                cada assunto tem uma página própria.
              </p>
            </div>
          )}
        </Reveal>
      </Wrap>
    </section>
  );
}
