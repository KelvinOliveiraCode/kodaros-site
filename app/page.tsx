import Link from "next/link";
import { AgentSimulation } from "@/components/agent-simulation";
import { NewsList } from "@/components/news-list";
import { Reveal } from "@/components/reveal";
import { Rich } from "@/components/rich-text";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Lead, SectionTitle } from "@/components/ui/typography";
import { agentesTopics, homeSkillPanels, type PanelItem } from "@/lib/content";
import { listEditions, formatEditionDate } from "@/lib/newsletter";
import { listNews } from "@/lib/news";
import { SKILL_CATALOG } from "@/lib/skills";

function PanelGrid({ items }: { items: PanelItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Panel key={item.title}>
          <PanelTitle href={item.href}>{item.title}</PanelTitle>
          {item.text ? (
            <PanelText>
              <Rich value={item.text} />
            </PanelText>
          ) : null}
          {item.meta ? <PanelMeta>{item.meta}</PanelMeta> : null}
        </Panel>
      ))}
    </div>
  );
}

export default function HomePage() {
  const editions = listEditions().slice(0, 2);
  const news = listNews(6);

  return (
    <>
      <section className="pb-24 pt-20 sm:pb-32 sm:pt-32">
        <Wrap>
          <Reveal className="mx-auto max-w-[1120px] text-center">
            <h1 className="mb-8 font-mono text-[clamp(2.125rem,6vw,5rem)] font-bold leading-[1.06] tracking-[-0.065em] wrap-anywhere">
              Agentes que fazem trabalho real.
            </h1>
            <Lead className="mx-auto mb-12 max-w-[60ch] text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              A kodaros constrói, publica e opera agentes de IA para empresas e criadores. Skills
              operacionais, agentes sob medida e uma newsletter semanal com fontes verificadas.
            </Lead>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href="/skills">Ver as {SKILL_CATALOG.length} skills</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/newsletter">Ler a newsletter</Link>
              </Button>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
            <Reveal>
              <SectionTitle className="mb-0">Agentes em trabalho</SectionTitle>
            </Reveal>
            <Reveal delay={0.05}>
              <Lead>
                Uma sequência de etapas: um skill prepara a entrada, outro executa a tarefa e uma
                pessoa revisa o resultado antes da entrega. Cada passo fica registrado.
              </Lead>
            </Reveal>
          </div>
          <AgentSimulation />
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <div>
                <SectionTitle className="mb-0">Skills que executam</SectionTitle>
              </div>
              <Lead>
                Cada skill é uma unidade de trabalho com entrada, saída e critério de aceite.
                São {SKILL_CATALOG.length} skills no catálogo. As vendas abrem em breve.
              </Lead>
            </div>
            <PanelGrid items={homeSkillPanels} />
            <Button asChild className="mt-8">
              <Link href="/skills">Abrir o catálogo completo</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-10 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <SectionTitle className="mb-0">O Sinal Semanal</SectionTitle>
              <Lead>
                Pesquisa diária durante a semana, por agentes e bots, com cada link aberto antes
                de entrar. A edição revisada sai no site aos sábados.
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
                    {edition.kind === "capitulo" ? "Comece por aqui" : edition.label}
                  </p>
                  <h3 className="mt-2 text-[1.0625rem] font-bold leading-snug">{edition.title}</h3>
                  <p className="mt-2 text-sm text-muted">{formatEditionDate(edition.publishedAt)}</p>
                </Link>
              ))}
            </div>
            <Button asChild variant="secondary" className="mt-8">
              <Link href="/newsletter">Abrir a newsletter</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <SectionTitle className="mb-0">Notícias com fonte</SectionTitle>
              <Link href="/noticias" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg">
                Ver todas
              </Link>
            </div>
            <p className="mb-8 max-w-[62ch] text-muted">
              Itens coletados pelos agentes e bots da Kodaros, com a fonte aberta e o resumo
              técnico. A edição revisada da semana sai no sábado.
            </p>
            <NewsList items={news} />
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <SectionTitle>Entenda agentes por dentro</SectionTitle>
            <Lead className="mb-10 max-w-[62ch]">
              Conceitos, termos, aplicações, ferramentas, guardrails e avaliação. Uma referência
              prática para quem decide, constrói ou opera agentes.
            </Lead>
            <PanelGrid items={agentesTopics} />
            <Button asChild variant="secondary" className="mt-8">
              <Link href="/agentes">Entrar na área de agentes</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <Reveal>
            <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <div>
                <SectionTitle className="mb-0">O que oferecemos</SectionTitle>
              </div>
              <Lead>
                Venda de agentes, mentoria sobre agentes e aplicação de agentes em processos
                existentes. Escopo fechado antes de começar.
              </Lead>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Panel>
                <PanelTitle>Agentes sob medida</PanelTitle>
                <PanelText>
                  Construção e entrega de agentes com documentação e critério de aceite.
                </PanelText>
                <PanelMeta>A partir de R$ 25.000</PanelMeta>
              </Panel>
              <Panel>
                <PanelTitle>Mentoria em agentes</PanelTitle>
                <PanelText>
                  Trabalho guiado com seu time para tirar uma ideia do desenho à operação.
                </PanelText>
                <PanelMeta>A partir de R$ 8.000</PanelMeta>
              </Panel>
              <Panel>
                <PanelTitle>Aplicação em processos</PanelTitle>
                <PanelText>
                  Operação gerenciada, monitoramento e melhoria contínua dos seus agentes.
                </PanelText>
                <PanelMeta>A partir de R$ 8.000 por mês</PanelMeta>
              </Panel>
            </div>
            <Button asChild className="mt-8">
              <Link href="/servicos">Ver serviços</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Engenharia antes de promessa</SectionTitle>
            <Lead className="max-w-[62ch]">
              A kodaros publica ferramentas, modelos de site, materiais e projetos funcionais. O
              mesmo rigor aparece nos agentes que construímos e operamos.
            </Lead>
            <Button asChild variant="secondary" className="mt-8">
              <Link href="/sobre">Conhecer a kodaros</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
