import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CheckoutDownload } from "@/components/checkout-download";
import { Reveal } from "@/components/reveal";
import { ScrollParallax } from "@/components/scroll-parallax";
import { SkillCatalog } from "@/components/skill-catalog";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Lead } from "@/components/ui/typography";
import { T } from "@/components/t";
import { SKILL_CATALOG, SKILL_PRICE } from "@/lib/skills";

export const metadata: Metadata = {
  title: "Skills operacionais",
  description:
    "Catálogo de skills operacionais da Kodaros. Unidades de trabalho com entrada, saída, limites e critério de aceite, com compra direta via WhatsApp ou e-mail.",
};

export default function SkillsPage() {
  return (
    <>
      <section className="pb-10 pt-10 sm:pb-16 sm:pt-16">
        <Wrap>
          <Suspense fallback={null}>
            <CheckoutDownload />
          </Suspense>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            <Reveal className="flex flex-col justify-center">
              <h1 className="mb-6 max-w-[18ch] text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.045em] text-balance">
                <T pt="Skills que executam" en="Skills that execute" />
              </h1>
              <Lead className="max-w-[64ch]">
                <T
                  pt={
                    <>
                      Cada skill é uma unidade de trabalho com entrada, saída, ferramentas, limites e
                      critério de aceite. O catálogo reúne {SKILL_CATALOG.length} skills disponíveis por{" "}
                      {SKILL_PRICE}: clique em comprar para falar direto por WhatsApp ou e-mail, realizar
                      o pagamento e receber o pacote.
                    </>
                  }
                  en={
                    <>
                      Each skill is a unit of work with input, output, tools, limits, and acceptance
                      criteria. The catalog gathers {SKILL_CATALOG.length} skills available for{" "}
                      {SKILL_PRICE}: click buy to open our WhatsApp or email contact, arrange payment,
                      and receive your package directly.
                    </>
                  }
                />
              </Lead>
            </Reveal>
            <Reveal direction="scale" delay={0.08} className="h-full">
              <ScrollParallax
                speed={26}
                className="h-full min-h-[240px] rounded-card border border-line bg-surface"
              >
                <Image
                  src="/assets/img/skills-cat-modular.jpg"
                  alt="Mascotes Kodaros sobre blocos modulares representando skills operacionais"
                  width={960}
                  height={720}
                  className="h-full w-full object-cover"
                />
              </ScrollParallax>
            </Reveal>
          </div>
        </Wrap>
      </section>

      <section className="py-8 sm:py-12">
        <Wrap>
          <Reveal>
            <SkillCatalog skills={SKILL_CATALOG} />
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <div
              style={{ borderTopColor: "#C84B52", borderTopWidth: "2px" }}
              className="max-w-[72ch] rounded-card border border-line bg-surface p-5 text-muted sm:p-7"
            >
              <T
                pt="Precisa de uma skill adaptada ao processo da sua empresa? Desenhamos o escopo, as entradas e os critérios de aceite antes de implementar."
                en="Need a skill tailored to your company's process? We define the scope, inputs, and acceptance criteria before building."
              />
            </div>
            <Button asChild className="mt-8">
              <Link href="/contato?assunto=skills">
                <T pt="Pedir uma skill sob medida" en="Request a custom skill" />
              </Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
