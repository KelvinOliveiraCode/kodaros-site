import Link from "next/link";
import { AgentSimulation } from "@/components/agent-simulation";
import { NewsList } from "@/components/news-list";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Lead, SectionTitle } from "@/components/ui/typography";
import { agentesTopics } from "@/lib/content";
import { agentesTopicsEn } from "@/lib/content.en";
import { formatEditionDate, listEditions } from "@/lib/newsletter";
import { listNews } from "@/lib/news";
import { FEATURED_SKILLS, SKILL_CATALOG } from "@/lib/skills";
import { CATEGORY_EN, SKILL_EN } from "@/lib/skills.en";

function skillEn(id: string) {
  return SKILL_EN[id] ?? null;
}

export default function HomePage() {
  const editions = listEditions().slice(0, 2);
  const newsPt = listNews("pt", 6);
  const newsEn = listNews("en", 6);

  return (
    <>
      <section className="pb-24 pt-20 sm:pb-32 sm:pt-32">
        <Wrap>
          <div className="mx-auto max-w-[1120px] text-center">
            <h1 className="mb-8 font-mono text-[clamp(2.125rem,6vw,5rem)] font-bold leading-[1.06] tracking-[-0.065em] wrap-anywhere">
              <T pt="Agentes que fazem trabalho real." en="Agents that do real work." />
            </h1>
            <Lead className="mx-auto mb-12 max-w-[60ch] text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              <T
                pt="A kodaros constrói, publica e opera agentes de IA para empresas e criadores. Skills operacionais, agentes sob medida e uma newsletter semanal com fontes verificadas."
                en="Kodaros builds, publishes and operates AI agents for companies and creators. Operational skills, custom agents and a weekly newsletter with verified sources."
              />
            </Lead>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href="/skills">
                  <T pt={"Ver as " + SKILL_CATALOG.length + " skills"} en={"See the " + SKILL_CATALOG.length + " skills"} />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/newsletter">
                  <T pt="Ler a newsletter" en="Read the newsletter" />
                </Link>
              </Button>
            </div>
          </div>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
            <SectionTitle className="mb-0">
              <T pt="Agentes em trabalho" en="Agents at work" />
            </SectionTitle>
            <Lead>
              <T
                pt="Uma sequência de etapas: um skill prepara a entrada, outro executa a tarefa e uma pessoa revisa o resultado antes da entrega. Cada passo fica registrado."
                en="A sequence of steps: one skill prepares the input, another runs the task, and a person reviews the result before delivery. Every step is recorded."
              />
            </Lead>
          </div>
          <AgentSimulation />
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
            <SectionTitle className="mb-0">
              <T pt="Skills que executam" en="Skills that execute" />
            </SectionTitle>
            <Lead>
              <T
                pt={"Cada skill é uma unidade de trabalho com entrada, saída e critério de aceite. São " + SKILL_CATALOG.length + " skills no catálogo. As vendas abrem em breve."}
                en={"Each skill is a unit of work with input, output and acceptance criteria. There are " + SKILL_CATALOG.length + " skills in the catalog. Sales open soon."}
              />
            </Lead>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_SKILLS.map((skill) => {
              const en = skillEn(skill.id);
              return (
                <Panel key={skill.id}>
                  <PanelTitle href={"/skills/" + skill.id}>
                    <T pt={skill.name} en={en?.name ?? skill.name} />
                  </PanelTitle>
                  <PanelText>
                    <T pt={skill.description} en={en?.description ?? skill.description} />
                  </PanelText>
                  <PanelMeta>
                    <T pt={skill.category} en={CATEGORY_EN[skill.category] ?? skill.category} />
                  </PanelMeta>
                </Panel>
              );
            })}
          </div>
          <Button asChild className="mt-8">
            <Link href="/skills">
              <T pt="Abrir o catálogo completo" en="Open the full catalog" />
            </Link>
          </Button>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <div className="mb-10 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
            <SectionTitle className="mb-0">
              <T pt="O Sinal Semanal" en="The Weekly Signal" />
            </SectionTitle>
            <Lead>
              <T
                pt="Pesquisa diária durante a semana, por agentes e bots, com cada link aberto antes de entrar. A edição revisada sai no site aos sábados."
                en="Daily research during the week with agents and bots, every link opened before it runs. The reviewed edition goes live on the site every Saturday."
              />
            </Lead>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {editions.map((edition) => (
              <Link
                key={edition.slug}
                href={"/newsletter/" + edition.slug}
                className="rounded-card bg-surface p-5 transition-colors duration-150 hover:bg-surface-strong sm:p-7"
              >
                <p className="text-sm text-muted">
                  {edition.kind === "capitulo" ? (
                    <T pt="Comece por aqui" en="Start here" />
                  ) : (
                    <T pt={edition.label} en={edition.labelEn} />
                  )}
                </p>
                <h3 className="mt-2 text-[1.0625rem] font-bold leading-snug">
                  <T pt={edition.title} en={edition.titleEn} />
                </h3>
                <p className="mt-2 text-sm text-muted">
                  <T
                    pt={formatEditionDate(edition.publishedAt, "pt")}
                    en={formatEditionDate(edition.publishedAt, "en")}
                  />
                </p>
              </Link>
            ))}
          </div>
          <Button asChild variant="secondary" className="mt-8">
            <Link href="/newsletter">
              <T pt="Abrir a newsletter" en="Open the newsletter" />
            </Link>
          </Button>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionTitle className="mb-0">
              <T pt="Notícias com fonte" en="Sourced news" />
            </SectionTitle>
            <Link href="/noticias" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg">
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
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <SectionTitle>
            <T pt="Entenda agentes por dentro" en="Understand agents from the inside" />
          </SectionTitle>
          <Lead className="mb-10 max-w-[62ch]">
            <T
              pt="Conceitos, termos, aplicações, ferramentas, guardrails e avaliação. Uma referência prática para quem decide, constrói ou opera agentes."
              en="Concepts, terms, applications, tools, guardrails and evaluation. A practical reference for anyone deciding, building or operating agents."
            />
          </Lead>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {agentesTopics.map((topic, index) => {
              const en = agentesTopicsEn[index];
              return (
                <Panel key={topic.title}>
                  <PanelTitle href={topic.href}>
                    <T pt={topic.title} en={en?.title ?? topic.title} />
                  </PanelTitle>
                  {topic.text ? (
                    <PanelText>
                      <T pt={topic.text.join("")} en={(en?.text ?? topic.text).join("")} />
                    </PanelText>
                  ) : null}
                </Panel>
              );
            })}
          </div>
          <Button asChild variant="secondary" className="mt-8">
            <Link href="/agentes">
              <T pt="Entrar na área de agentes" en="Enter the agents area" />
            </Link>
          </Button>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
            <SectionTitle className="mb-0">
              <T pt="O que oferecemos" en="What we offer" />
            </SectionTitle>
            <Lead>
              <T
                pt="Venda de agentes, mentoria sobre agentes e aplicação de agentes em processos existentes. Escopo fechado antes de começar."
                en="Agent sales, agent mentoring and applying agents to existing processes. Scope fixed before we start."
              />
            </Lead>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Panel>
              <PanelTitle><T pt="Agentes sob medida" en="Custom agents" /></PanelTitle>
              <PanelText>
                <T
                  pt="Construção e entrega de agentes com documentação e critério de aceite."
                  en="Agent design and delivery with documentation and acceptance criteria."
                />
              </PanelText>
              <PanelMeta><T pt="A partir de R$ 25.000" en="From R$ 25,000" /></PanelMeta>
            </Panel>
            <Panel>
              <PanelTitle><T pt="Mentoria em agentes" en="Agent mentoring" /></PanelTitle>
              <PanelText>
                <T
                  pt="Trabalho guiado com seu time para tirar uma ideia do desenho à operação."
                  en="Guided work with your team to take an idea from design to operation."
                />
              </PanelText>
              <PanelMeta><T pt="A partir de R$ 8.000" en="From R$ 8,000" /></PanelMeta>
            </Panel>
            <Panel>
              <PanelTitle><T pt="Aplicação em processos" en="Applying agents to processes" /></PanelTitle>
              <PanelText>
                <T
                  pt="Operação gerenciada, monitoramento e melhoria contínua dos seus agentes."
                  en="Managed operation, monitoring and continuous improvement of your agents."
                />
              </PanelText>
              <PanelMeta><T pt="A partir de R$ 8.000 por mês" en="From R$ 8,000 per month" /></PanelMeta>
            </Panel>
          </div>
          <Button asChild className="mt-8">
            <Link href="/servicos">
              <T pt="Ver serviços" en="See services" />
            </Link>
          </Button>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <SectionTitle>
            <T pt="Engenharia antes de promessa" en="Engineering before promises" />
          </SectionTitle>
          <Lead className="max-w-[62ch]">
            <T
              pt="A kodaros publica ferramentas, modelos de site, materiais e projetos funcionais. O mesmo rigor aparece nos agentes que construímos e operamos."
              en="Kodaros publishes tools, site templates, materials and working projects. The same rigor shows up in the agents we build and operate."
            />
          </Lead>
          <Button asChild variant="secondary" className="mt-8">
            <Link href="/sobre">
              <T pt="Conhecer a kodaros" en="Get to know Kodaros" />
            </Link>
          </Button>
        </Wrap>
      </section>
    </>
  );
}
