import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ScrollParallax } from "@/components/scroll-parallax";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Lead, SectionTitle } from "@/components/ui/typography";
import { T } from "@/components/t";

import { VIBRANT_MASCOT_ACCENTS } from "@/lib/cats";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Agentes sob medida, bots, sites e landing pages, softwares e sistemas, automações, mentoria e operação contínua pela Kodaros.",
};

const services = [
  {
    id: "agentes",
    cat: "/assets/img/cat-crimson.png",
    accentHex: "#C84B52",
    title: "Agentes sob medida",
    titleEn: "Custom agents",
    price: "A partir de R$ 25.000",
    priceEn: "From R$ 25,000",
    paragraphs: [
      "Escopo: desenho, construção e entrega de um agente com documentação e critério de aceite.",
      "Entrada: processo atual, ferramentas em uso, permissões disponíveis e exemplo concreto de tarefa.",
      "Saída: agente funcionando, repositório no seu nome, instruções de uso e registro de decisões.",
      "Revisão: checagem antes da entrada em operação e após o primeiro ciclo real de uso.",
    ],
    paragraphsEn: [
      "Scope: design, build, and delivery of an agent with documentation and acceptance criteria.",
      "Input: current process, tools in use, available permissions, and concrete task examples.",
      "Output: working agent, repository in your name, usage guide, and recorded decisions.",
      "Review: check-in before launch and after the first real cycle of use.",
    ],
  },
  {
    id: "bots",
    cat: "/assets/img/cat-green.png",
    accentHex: "#57AE87",
    title: "Bots e canais de atendimento",
    titleEn: "Support and channel bots",
    price: "A partir de R$ 8.000",
    priceEn: "From R$ 8,000",
    paragraphs: [
      "Escopo: bots para WhatsApp, Slack ou atendimento web integrados ao catálogo e agenda da empresa.",
      "Entrada: perguntas frequentes, regras de encaminhamento humano e canais ativos.",
      "Saída: bot em operação, histórico de conversas, limites de resposta e handoff para equipe.",
      "Revisão: validação dos fluxos de atendimento antes da publicação e ajuste fino na primeira semana.",
    ],
    paragraphsEn: [
      "Scope: bots for WhatsApp, Slack, or web chat integrated with company catalogs and scheduling.",
      "Input: frequent questions, human escalation rules, and active channels.",
      "Output: live bot, conversation logs, response guardrails, and team handoff.",
      "Review: workflow check before launch and tuning during the first week.",
    ],
  },
  {
    id: "sites",
    cat: "/assets/img/cat-purple.png",
    accentHex: "#8D76BD",
    title: "Sites e landing pages",
    titleEn: "Websites and landing pages",
    price: "A partir de R$ 4.500",
    priceEn: "From R$ 4,500",
    paragraphs: [
      "Escopo: páginas institucionais e landing pages com design, copy objetiva, SEO técnico e formulários.",
      "Entrada: oferta da empresa, público alvo, identidade visual e canais de conversão.",
      "Saída: site publicado com alta performance, código fonte aberto para sua equipe e metas configuradas.",
      "Revisão: aprovação de estrutura e texto antes da publicação final.",
    ],
    paragraphsEn: [
      "Scope: company websites and landing pages with design, clear copy, technical SEO, and lead capture.",
      "Input: company offer, target audience, visual identity, and conversion channels.",
      "Output: live high-performance site, full source code in your name, and configured analytics.",
      "Review: layout and copy approval before going live.",
    ],
  },
  {
    id: "sistemas",
    cat: "/assets/img/cat-orange.png",
    accentHex: "#D17042",
    title: "Softwares e sistemas sob medida",
    titleEn: "Custom software and systems",
    price: "A partir de R$ 18.000",
    priceEn: "From R$ 18,000",
    paragraphs: [
      "Escopo: portais de cliente, painéis internos, áreas logadas, checkout próprio e APIs completas.",
      "Entrada: regras de negócio, perfis de acesso e fluxos que hoje dependem de planilhas ou processos soltos.",
      "Saída: aplicação web e banco de dados em produção, testes e guia operacional.",
      "Revisão: entregas incrementais validadas com quem opera o sistema no dia a dia.",
    ],
    paragraphsEn: [
      "Scope: client portals, internal dashboards, member areas, custom checkouts, and complete APIs.",
      "Input: business rules, access roles, and workflows currently stuck in spreadsheets or manual steps.",
      "Output: production web application and database, tests, and operations guide.",
      "Review: incremental milestones validated with the people running the operation daily.",
    ],
  },
  {
    id: "automacoes",
    cat: "/assets/img/cat-yellow.png",
    accentHex: "#DEB04A",
    title: "Automações e integrações",
    titleEn: "Automations and integrations",
    price: "A partir de R$ 6.000",
    priceEn: "From R$ 6,000",
    paragraphs: [
      "Escopo: conexão entre CRM, faturamento, planilhas, webhooks, envio de avisos e coleta de dados.",
      "Entrada: sistemas envolvidos, eventos disparadores e formatos esperados de entrada e saída.",
      "Saída: rotina automatizada com tratamento de erro, reenvio seguro e alertas de falha.",
      "Revisão: testes com dados reais em ambiente controlado antes de ativar em produção.",
    ],
    paragraphsEn: [
      "Scope: bridges between CRM, billing, spreadsheets, webhooks, alerts, and data pipelines.",
      "Input: connected systems, trigger events, and expected input/output formats.",
      "Output: automated routine with error handling, safe retries, and failure notifications.",
      "Review: testing against real payloads in staging before production cutover.",
    ],
  },
  {
    id: "mentoria",
    cat: "/assets/img/cat-teal.png",
    accentHex: "#38A3B8",
    title: "Mentoria e operação contínua",
    titleEn: "Mentoring and ongoing operations",
    price: "A partir de R$ 8.000 por mês",
    priceEn: "From R$ 8,000 per month",
    paragraphs: [
      "Escopo: acompanhamento técnico do seu time ou operação gerenciada de agentes, bots e sistemas em produção.",
      "Entrada: fluxo atual, gargalos conhecidos e metas mensais de confiabilidade.",
      "Saída: critérios de avaliação, monitoramento ativo, ajustes contínuos e transferência de conhecimento.",
      "Revisão: acompanhamento periódico das métricas reais e dos limites de permissão.",
    ],
    paragraphsEn: [
      "Scope: technical guidance for your team or managed operation of live agents, bots, and systems.",
      "Input: active workflow, known bottlenecks, and monthly reliability goals.",
      "Output: evaluation criteria, active monitoring, continuous tuning, and team enablement.",
      "Review: scheduled check-ins on real operational metrics and permission boundaries.",
    ],
  },
];

const decisions = [
  {
    title: "Quando contratar um sistema ou site",
    titleEn: "When to build a system or website",
    text: "Quando a operação depende de planilhas frágeis, atendimento manual ou uma vitrine que não explica o que sua empresa realmente entrega.",
    textEn:
      "When operations rely on fragile spreadsheets, manual support, or a site that does not explain what your company actually delivers.",
  },
  {
    title: "Quando usar bots e automações",
    titleEn: "When to use bots and automations",
    text: "Quando as regras são claras e o volume repetitivo consome horas da equipe entre canais de conversa, cadastros e relatórios.",
    textEn:
      "When rules are clear and repetitive volume consumes team hours across chat channels, records, and reports.",
  },
  {
    title: "Quando escolher um agente sob medida",
    titleEn: "When to choose a custom agent",
    text: "Quando a tarefa exige interpretar contexto variado, acionar ferramentas com permissão limitada e passar por revisão humana antes da entrega.",
    textEn:
      "When the task requires interpreting varied context, calling permission-scoped tools, and passing human review before delivery.",
  },
  {
    title: "Quando começar por skills ou mentoria",
    titleEn: "When to start with skills or mentoring",
    text: "Quando o time quer autonomia rápida usando pacotes prontos do catálogo ou estruturar critérios internos antes de desenvolver.",
    textEn:
      "When your team wants immediate leverage from catalog packages or needs clear internal criteria before building.",
  },
];

export default function ServicosPage() {
  return (
    <>
      <section className="pb-10 pt-10 sm:pb-16 sm:pt-16">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
            <Reveal className="flex flex-col justify-center">
              <h1 className="mb-6 max-w-[20ch] font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-balance">
                <T
                  pt="Serviços com escopo fechado antes de começar"
                  en="Services with scope defined before work begins"
                />
              </h1>
              <Lead className="text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
                <T
                  pt="Construímos agentes, bots, sites, softwares sob medida e automações, além de mentoria e operação contínua. Cada bloco abaixo detalha escopo, entrada, saída e ponto de revisão."
                  en="We build custom agents, bots, websites, tailored software, and automations, alongside mentoring and managed operations. Each line below details scope, input, output, and review points."
                />
              </Lead>
            </Reveal>

            <Reveal direction="scale" delay={0.08} className="h-full">
              <ScrollParallax
                speed={28}
                className="h-full min-h-[240px] rounded-card border border-line bg-surface"
              >
                <Image
                  src="/assets/img/mascot-automation-relay.jpg"
                  alt="Mascotes Kodaros ao lado de blocos arquiteturais de software e automação"
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover"
                  priority
                />
              </ScrollParallax>
            </Reveal>
          </div>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="O que entregamos" en="What we deliver" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Os valores servem como ponto de partida. O orçamento final considera integrações, volume e permissões do seu ambiente."
                en="Prices serve as a starting point. Final quotes depend on integrations, volume, and environment permissions."
              />
            </Lead>
          </Reveal>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05} className="h-full">
                <Panel
                  style={{ borderTopColor: service.accentHex, borderTopWidth: "2px" }}
                  className="h-full border border-line hover:border-accent/70"
                >
                  <div id={service.id} className="mb-4 flex items-center justify-between gap-3 scroll-mt-24">
                    <PanelTitle className="mb-0">
                      <T pt={service.title} en={service.titleEn} />
                    </PanelTitle>
                    <div
                      style={{
                        backgroundColor: `${service.accentHex}18`,
                        borderColor: `${service.accentHex}45`,
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card border p-1 transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3"
                    >
                      <Image
                        src={service.cat}
                        alt=""
                        width={32}
                        height={32}
                        className="h-full w-full rounded-card object-contain"
                      />
                    </div>
                  </div>
                  {service.paragraphs.map((paragraph, pIndex) => (
                    <PanelText key={pIndex}>
                      <T pt={paragraph} en={service.paragraphsEn[pIndex]} />
                    </PanelText>
                  ))}
                  <div className="mt-auto flex flex-col gap-3 pt-4">
                    <PanelMeta style={{ color: service.accentHex }} className="mt-0 font-semibold tabular-nums">
                      <T pt={service.price} en={service.priceEn} />
                    </PanelMeta>
                    <Link
                      href={`/contato?assunto=${service.id}`}
                      style={{ color: service.accentHex }}
                      className="inline-flex min-h-10 items-center text-sm font-bold transition-opacity hover:opacity-80"
                    >
                      <T pt="Solicitar diagnóstico" en="Request diagnosis" />
                    </Link>
                  </div>
                </Panel>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Como escolher a frente certa" en="How to choose the right track" />
            </SectionTitle>
          </Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {decisions.map((item, index) => {
              const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
              return (
                <Reveal key={item.title} delay={index * 0.05} className="h-full">
                  <Panel
                    style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                    className="h-full border border-line hover:border-accent/70"
                  >
                    <PanelTitle>
                      <T pt={item.title} en={item.titleEn} />
                    </PanelTitle>
                    <PanelText>
                      <T pt={item.text} en={item.textEn} />
                    </PanelText>
                  </Panel>
                </Reveal>
              );
            })}
          </div>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Patrocínio e mídia na newsletter" en="Newsletter sponsorship" />
            </SectionTitle>
            <Callout
              style={{ borderTopColor: "#D17042", borderTopWidth: "2px" }}
              className="border border-line text-[0.9375rem]"
            >
              <p>
                <T
                  pt="Além dos serviços de engenharia, empresas de tecnologia podem patrocinar edições da Newsletter Semanal com presença editorial na capa, no corpo da edição e na coluna lateral."
                  en="Alongside engineering services, tech companies can sponsor issues of our Weekly Newsletter with editorial placements on the cover, inline reading view, and sidebar."
                />
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/contato?assunto=patrocinio">
                    <T pt="Reservar espaço editorial" en="Reserve editorial slot" />
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/newsletter">
                    <T pt="Ver a revista" en="View the magazine" />
                  </Link>
                </Button>
              </div>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
