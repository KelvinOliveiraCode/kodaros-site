import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CheckoutDownload } from "@/components/checkout-download";
import { Reveal } from "@/components/reveal";
import { SkillCard } from "@/components/skill-card";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";
import { skillGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "Skills operacionais",
  description:
    "Catálogo de skills operacionais da kodaros. Unidades de trabalho com entrada, saída, limites e critério de aceite.",
};

export default function SkillsPage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Suspense fallback={null}>
            <CheckoutDownload />
          </Suspense>
          <Reveal>
            <Eyebrow>Catálogo de skills</Eyebrow>
            <h1 className="mx-auto mb-6 font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
              Skills que executam
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              Cada skill é uma unidade de trabalho com entrada, saída, ferramentas, limites e critério
              de aceite. As versões Kodaros foram reescritas a partir das famílias que usamos
              internamente, com duplicatas unificadas e proprietabilidade definida.
            </Lead>
            <p className="mt-6 font-mono text-[0.75rem] tracking-[-0.03em] text-muted">
              Catálogo em preparação
            </p>
          </Reveal>
        </Wrap>
      </section>

      {skillGroups.map((group) => (
        <section key={group.title} className="py-12 sm:py-16">
          <Wrap>
            <Reveal>
              <SectionTitle>{group.title}</SectionTitle>
              <Lead className="mb-8">{group.lead}</Lead>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </Reveal>
          </Wrap>
        </section>
      ))}

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <div className="max-w-[72ch] rounded-card border border-line bg-surface p-5 text-muted sm:p-7">
              Quer uma skill adaptada ao seu processo? A especificação abre o escopo antes de
              qualquer implementação.
            </div>
            <Button asChild className="mt-8">
              <Link href="/contato">Pedir uma skill sob medida</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
