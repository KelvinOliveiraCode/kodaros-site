import Image from "next/image";
import Link from "next/link";
import { AgentSimulation } from "@/components/agent-simulation";
import { HeroMascotStrip } from "@/components/hero-mascot-strip";
import { MascotSquad } from "@/components/mascot-squad";
import { NewsList } from "@/components/news-list";
import { PromoVideoShowcase } from "@/components/promo-video-showcase";
import { Reveal } from "@/components/reveal";
import { ScrollMotion } from "@/components/scroll-motion";
import { ScrollParallax } from "@/components/scroll-parallax";
import { SkillCard } from "@/components/skill-card";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Lead, SectionTitle } from "@/components/ui/typography";
import { agentesTopics } from "@/lib/content";
import { agentesTopicsEn } from "@/lib/content.en";
import { formatEditionDate, listEditions } from "@/lib/newsletter";
import { listNews } from "@/lib/news";
import { VIBRANT_MASCOT_ACCENTS } from "@/lib/cats";
import { FEATURED_SKILLS, SKILL_CATALOG, SKILL_PRICE } from "@/lib/skills";

const engineeringCapabilities = [
  {
    title: "Agentes e copilotos",
    titleEn: "Agents and copilots",
    description:
      "Agentes com acesso controlado a ferramentas, memória operacional, critérios de parada e revisão humana antes de ações críticas.",
    descriptionEn:
      "Agents with controlled tool access, operational memory, stopping rules, and human review before critical actions.",
    deliverable: "Escopo, repositório e trilha de auditoria",
    deliverableEn: "Scope, repository, and audit trail",
    href: "/servicos#agentes",
    cat: "/assets/img/cat-teal.png",
    accentHex: "#38A3B8",
  },
  {
    title: "Bots de atendimento e operação",
    titleEn: "Support and workflow bots",
    description:
      "Bots para WhatsApp, atendimento interno e triagem comercial conectados ao seu banco de dados e regras de negócio.",
    descriptionEn:
      "Bots for WhatsApp, internal support, and commercial triage connected to your database and business rules.",
    deliverable: "Fluxo ativo em produção e painel de regras",
    deliverableEn: "Live production flow and rule controls",
    href: "/servicos#bots",
    cat: "/assets/img/cat-green.png",
    accentHex: "#57AE87",
  },
  {
    title: "Sites e landing pages",
    titleEn: "Websites and landing pages",
    description:
      "Páginas rápidas, responsivas e claras, com copy direta, SEO técnico, formulário integrado e arquitetura fácil de evoluir.",
    descriptionEn:
      "Fast, responsive, clear websites with direct copy, technical SEO, integrated forms, and maintainable architecture.",
    deliverable: "Site publicado e código no seu nome",
    deliverableEn: "Published site and code in your name",
    href: "/servicos#sites",
    cat: "/assets/img/cat-purple.png",
    accentHex: "#8D76BD",
  },
  {
    title: "Softwares e sistemas sob medida",
    titleEn: "Custom software and systems",
    description:
      "Painéis administrativos, portais de cliente, APIs, checkout próprio e bancos de dados desenhados para a operação real da empresa.",
    descriptionEn:
      "Admin dashboards, client portals, APIs, custom checkouts, and databases engineered for your company's actual operations.",
    deliverable: "Aplicação completa, banco e documentação",
    deliverableEn: "Full application, database, and documentation",
    href: "/servicos#sistemas",
    cat: "/assets/img/cat-orange.png",
    accentHex: "#D17042",
  },
  {
    title: "Automações e integrações",
    titleEn: "Automations and integrations",
    description:
      "Rotinas que ligam planilhas, CRMs, webhooks, pagamentos e relatórios sem intervenção manual repetitiva.",
    descriptionEn:
      "Routines connecting spreadsheets, CRMs, webhooks, payments, and reports without repetitive manual work.",
    deliverable: "Pipeline monitorado com registro de falhas",
    deliverableEn: "Monitored pipeline with failure logs",
    href: "/servicos#automacoes",
    cat: "/assets/img/cat-yellow.png",
    accentHex: "#DEB04A",
  },
  {
    title: "Skills operacionais",
    titleEn: "Operational skills",
    description:
      "Pacotes prontos com entrada, protocolo e critério de aceite para acelerar engenharia, redação, revisão e pesquisa.",
    descriptionEn:
      "Ready-to-use packages with inputs, protocols, and acceptance criteria to speed up engineering, writing, review, and research.",
    deliverable: "Envio direto por WhatsApp ou e-mail",
    deliverableEn: "Direct delivery via WhatsApp or email",
    href: "/skills",
    cat: "/assets/img/cat-crimson.png",
    accentHex: "#C84B52",
  },
];

export default function HomePage() {
  const editions = listEditions().slice(0, 2);
  const newsPt = listNews("pt", 4);
  const newsEn = listNews("en", 4);

  return (
    <>
      <section className="pb-14 pt-12 sm:pb-20 sm:pt-20">
        <Wrap>
          <ScrollMotion yRange={[14, -22]} scaleRange={[1, 0.98]}>
            <div className="mx-auto max-w-[1120px] text-center">
              <h1 className="mx-auto mb-7 max-w-[20ch] font-mono text-[clamp(2.125rem,5.5vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.06em] text-balance">
                <T
                  pt="Agentes, softwares e automações que fazem trabalho real."
                  en="Agents, software, and automations that do real work."
                />
              </h1>
              <Lead className="mx-auto mb-10 max-w-[64ch] text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
                <T
                  pt="A kodaros projeta, constrói e opera agentes de IA, bots, sites, sistemas sob medida e automações para empresas e criadores, além de publicar skills operacionais e a Newsletter Semanal."
                  en="Kodaros designs, builds, and operates AI agents, bots, websites, custom systems, and automations for companies and creators, alongside operational skills and our Weekly Newsletter."
                />
              </Lead>
              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild>
                  <Link href="/contato">
                    <T pt="Falar sobre um projeto" en="Start a project" />
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/skills">
                    <T
                      pt={`Explorar as ${SKILL_CATALOG.length} skills`}
                      en={`Explore the ${SKILL_CATALOG.length} skills`}
                    />
                  </Link>
                </Button>
              </div>

              <HeroMascotStrip />
            </div>
          </ScrollMotion>
        </Wrap>
      </section>

      <section className="py-10 sm:py-16">
        <Wrap>
          <ScrollMotion yRange={[24, -18]} scaleRange={[0.95, 1]} clampToCenter>
            <PromoVideoShowcase />
          </ScrollMotion>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <SectionTitle className="mb-0">
                <T pt="Tecnologias que entregamos" en="Technology we deliver" />
              </SectionTitle>
              <Lead>
                <T
                  pt="Do primeiro site ao sistema interno com agentes e bots integrados. Escopo fechado antes de começar, código no seu nome e entrega verificável."
                  en="From your first website to internal systems with integrated agents and bots. Scope defined before starting, code in your name, and verifiable delivery."
                />
              </Lead>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {engineeringCapabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="h-full">
                <Panel
                  style={{ borderTopColor: item.accentHex, borderTopWidth: "2px" }}
                  className="h-full border border-line hover:border-accent/70"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <PanelTitle href={item.href} className="mb-0">
                      <T pt={item.title} en={item.titleEn} />
                    </PanelTitle>
                    <div
                      style={{
                        backgroundColor: `${item.accentHex}18`,
                        borderColor: `${item.accentHex}45`,
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card border p-1 transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3"
                    >
                      <Image
                        src={item.cat}
                        alt=""
                        width={32}
                        height={32}
                        className="h-full w-full rounded-card object-contain"
                      />
                    </div>
                  </div>
                  <PanelText>
                    <T pt={item.description} en={item.descriptionEn} />
                  </PanelText>
                  <PanelMeta style={{ color: item.accentHex }} className="font-semibold">
                    <T pt={item.deliverable} en={item.deliverableEn} />
                  </PanelMeta>
                </Panel>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <Button asChild variant="secondary" className="mt-8">
              <Link href="/servicos">
                <T pt="Ver escopos e investimentos" en="See scopes and pricing" />
              </Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section id="equipe-agentes" className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <SectionTitle className="mb-0">
                <T pt="Os agentes da equipe" en="The agents on the team" />
              </SectionTitle>
              <Lead>
                <T
                  pt="Bento, Sora, Otto, Luma, Kira, Téo e Nilo representam cada frente técnica da Kodaros: sistemas seguros, bots de coleta, automações, interfaces, skills, curadoria e arquitetura de agentes."
                  en="Bento, Sora, Otto, Luma, Kira, Téo, and Nilo represent each technical discipline at Kodaros: safe systems, field bots, automations, interfaces, skills, curation, and agent architecture."
                />
              </Lead>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <MascotSquad />
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <SectionTitle className="mb-0">
                <T pt="Agentes em trabalho" en="Agents at work" />
              </SectionTitle>
              <Lead>
                <T
                  pt="Uma sequência real de etapas: um fluxo prepara a entrada, outro executa a tarefa e uma pessoa revisa o resultado antes da entrega. Clique nas etapas ou inicie o ciclo."
                  en="A real sequence of steps: one step prepares the input, another runs the task, and a person reviews the result before delivery. Click any stage or play the cycle."
                />
              </Lead>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <AgentSimulation />
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <SectionTitle className="mb-0">
                <T pt="Skills prontas para uso" en="Ready-to-use skills" />
              </SectionTitle>
              <Lead>
                <T
                  pt={`Cada skill é uma unidade de trabalho com entrada, saída e critério de aceite. São ${SKILL_CATALOG.length} skills disponíveis por ${SKILL_PRICE} cada. Clique em comprar para receber nossos canais diretos de WhatsApp e e-mail para pagamento e envio.`}
                  en={`Each skill is a unit of work with input, output, and acceptance criteria. ${SKILL_CATALOG.length} skills are available for ${SKILL_PRICE} each. Click buy to open our direct WhatsApp and email channels for payment and delivery.`}
                />
              </Lead>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_SKILLS.map((skill, index) => (
              <Reveal key={skill.id} delay={index * 0.05} className="h-full">
                <SkillCard skill={skill} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <Button asChild className="mt-8">
              <Link href="/skills">
                <T pt="Abrir o catálogo completo" en="Open the full catalog" />
              </Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-10 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <SectionTitle className="mb-0">
                <T pt="Newsletter Semanal" en="Weekly Newsletter" />
              </SectionTitle>
              <Lead>
                <T
                  pt="Newsletter técnica semanal com pesquisa diária por agentes e bots, fontes abertas antes de publicar e espaços de patrocínio para marcas de tecnologia."
                  en="Weekly technical newsletter with daily research by agents and bots, opened sources before publication, and sponsorship slots for tech brands."
                />
              </Lead>
            </div>
          </Reveal>
          <div className="grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-3">
              {editions.map((edition, index) => {
                const accentHex = index === 0 ? "#DEB04A" : "#38A3B8";
                return (
                  <Reveal key={edition.slug} delay={index * 0.07}>
                    <Link
                      href={"/newsletter/" + edition.slug}
                      style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                      className="block rounded-card border border-line bg-surface p-5 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-strong sm:p-7"
                    >
                      <h3 className="text-[1.125rem] font-bold leading-snug text-fg">
                        <T pt={edition.title} en={edition.titleEn} />
                      </h3>
                      <p className="mt-2 text-sm text-muted">
                        <T pt={edition.summary} en={edition.summaryEn} />
                      </p>
                      <p style={{ color: accentHex }} className="mt-3 font-mono text-xs font-semibold tabular-nums">
                        <T
                          pt={`${formatEditionDate(edition.publishedAt, "pt")} · ${edition.readingMinutes} min`}
                          en={`${formatEditionDate(edition.publishedAt, "en")} · ${edition.readingMinutesEn} min`}
                        />
                      </p>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
            <Reveal direction="right" delay={0.08} className="h-full">
              <ScrollParallax
                speed={32}
                className="h-full min-h-[240px] rounded-card border border-line bg-surface"
              >
                <Image
                  src="/assets/img/newsletter-cat-editorial.jpg"
                  alt="Mascote Kodaros junto às páginas da Newsletter Semanal"
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover"
                />
              </ScrollParallax>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="secondary">
                <Link href="/newsletter">
                  <T pt="Abrir a revista semanal" en="Open the weekly magazine" />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/contato?assunto=patrocinio">
                  <T pt="Anunciar na newsletter" en="Sponsor the newsletter" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <SectionTitle className="mb-0">
                <T pt="Notícias com fonte" en="Sourced news" />
              </SectionTitle>
              <Link href="/noticias" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#57AE87] transition-opacity hover:opacity-80">
                <T pt="Ver todas" en="See all" />
              </Link>
            </div>
            <p className="mb-8 max-w-[62ch] text-muted">
              <T
                pt="Itens coletados pelos agentes e bots da Kodaros, com a fonte aberta e o resumo técnico. A edição revisada da semana sai no sábado."
                en="Items collected by Kodaros agents and bots, with the source opened and a technical summary. The reviewed weekly edition lands on Saturday."
              />
            </p>
            <T block pt={<NewsList items={newsPt} lang="pt" />} en={<NewsList items={newsEn} lang="en" />} />
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Entenda agentes por dentro" en="Understand agents from the inside" />
            </SectionTitle>
            <Lead className="mb-10 max-w-[62ch]">
              <T
                pt="Conceitos, termos, aplicações, ferramentas, guardrails e avaliação. Uma referência prática para quem decide, constrói ou opera agentes."
                en="Concepts, terms, applications, tools, guardrails, and evaluation. A practical reference for anyone deciding, building, or operating agents."
              />
            </Lead>
          </Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {agentesTopics.map((topic, index) => {
              const en = agentesTopicsEn[index];
              const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
              return (
                <Reveal key={topic.title} delay={index * 0.04} className="h-full">
                  <Panel
                    style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                    className="h-full border border-line hover:border-accent/70"
                  >
                    <PanelTitle href={topic.href}>
                      <T pt={topic.title} en={en?.title ?? topic.title} />
                    </PanelTitle>
                    {topic.text ? (
                      <PanelText>
                        <T pt={topic.text.join("")} en={(en?.text ?? topic.text).join("")} />
                      </PanelText>
                    ) : null}
                    {topic.meta ? (
                      <PanelMeta style={{ color: accentHex }} className="font-semibold">
                        <T pt={topic.meta} en={en?.meta ?? topic.meta} />
                      </PanelMeta>
                    ) : null}
                  </Panel>
                </Reveal>
              );
            })}
          </div>
        </Wrap>
      </section>
    </>
  );
}
