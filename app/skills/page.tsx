import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CheckoutDownload } from "@/components/checkout-download";
import { SkillCatalog } from "@/components/skill-catalog";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Lead } from "@/components/ui/typography";
import { T } from "@/components/t";
import { SKILL_CATALOG } from "@/lib/skills";

export const metadata: Metadata = {
  title: "Skills operacionais",
  description:
    "Catálogo de skills operacionais da Kodaros. Unidades de trabalho com entrada, saída, limites e critério de aceite. Vendas em breve.",
};

export default function SkillsPage() {
  return (
    <>
      <section className="pb-10 pt-10 sm:pb-16 sm:pt-16">
        <Wrap>
          <Suspense fallback={null}>
            <CheckoutDownload />
          </Suspense>
          <h1 className="mb-6 max-w-[18ch] text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.045em]">
            <T pt="Skills que executam" en="Skills that execute" />
          </h1>
          <Lead className="max-w-[68ch]">
            <T
              pt={
                <>
                  Cada skill é uma unidade de trabalho com entrada, saída, ferramentas, limites e
                  critério de aceite. O catálogo tem {SKILL_CATALOG.length} skills em leitura
                  aberta. As vendas abrem em breve.
                </>
              }
              en={
                <>
                  Each skill is a unit of work with input, output, tools, limits and acceptance
                  criteria. The catalog has {SKILL_CATALOG.length} skills open to read. Sales open
                  soon.
                </>
              }
            />
          </Lead>
        </Wrap>
      </section>

      <section className="py-8 sm:py-12">
        <Wrap>
          <SkillCatalog skills={SKILL_CATALOG} />
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <div className="max-w-[72ch] rounded-card bg-surface p-5 text-muted sm:p-7">
            <T
              pt="Quer uma skill adaptada ao seu processo? A especificação abre o escopo antes de qualquer implementação."
              en="Want a skill tailored to your process? The specification defines the scope before any implementation."
            />
          </div>
          <Button asChild className="mt-8">
            <Link href="/contato"><T pt="Pedir uma skill sob medida" en="Request a custom skill" /></Link>
          </Button>
        </Wrap>
      </section>
    </>
  );
}
