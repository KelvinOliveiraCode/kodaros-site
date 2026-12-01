import Image from "next/image";
import Link from "next/link";
import { AgentSimulation } from "@/components/agent-simulation";
import { Reveal } from "@/components/reveal";
import { Rich } from "@/components/rich-text";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";
import { agentesTopics, homeSkillPanels, type PanelItem } from "@/lib/content";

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
  return (
    <>
      <section className="pb-24 pt-20 text-center sm:pb-32 sm:pt-32">
        <Wrap>
          <Reveal className="mx-auto max-w-[1120px]">
            <p className="mb-10 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs tracking-[-0.03em] text-muted">
              <strong className="font-semibold text-fg">Ativo</strong>
              agentes em WhatsApp, Telegram e Slack
            </p>
            <h1 className="mb-8 font-mono text-[clamp(2.125rem,6vw,5rem)] font-semibold leading-[1.06] tracking-[-0.065em] wrap-anywhere">
              &gt; a{" "}
              <Image
                src="/logo.png"
                alt=""
                width={48}
                height={48}
                className="inline-block h-[0.9em] w-[0.9em] rounded-[0.18em] object-contain align-[-0.08em]"
              />{" "}
              kodaros constrói, publica e opera agentes que fazem trabalho real.
            </h1>
            <Lead className="mx-auto mb-12 max-w-[60ch] text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              Infraestrutura de agentes de IA para empresas e criadores. Menos promessas, mais
              execução.
            </Lead>
            <div className="flex flex-wrap justify-center gap-3 gap-x-4">
              <Button asChild className="rounded-full">
                <Link href="/skills">Ver Skills</Link>
              </Button>
              <Button asChild variant="secondary" className="rounded-full">
                <Link href="/newsletter">Ler a Newsletter</Link>
              </Button>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 sm:py-24">
        <Wrap>
          <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
            <Reveal>
              <Eyebrow>Operação observável</Eyebrow>
              <SectionTitle className="mb-0">Agentes em trabalho</SectionTitle>
            </Reveal>
            <Reveal delay={0.05}>
              <Lead>
                Uma sequência real de etapas: um skill prepara a entrada, outro executa a tarefa e
                uma pessoa revisa o resultado antes da entrega. Cada passo fica registrado.
              </Lead>
            </Reveal>
          </div>
          <AgentSimulation />
        </Wrap>
      </section>

      <section className="py-12 text-center sm:py-20">
        <Wrap>
          <Reveal>
            <Eyebrow>Newsletter</Eyebrow>
            <SectionTitle>O Sinal Semanal</SectionTitle>
            <Lead className="mx-auto">
              Uma curadoria técnica sobre o ecossistema de agentes de IA, operada pelo nosso bot
              Hermes e revisada por humanos.
            </Lead>
            <div className="mx-auto mt-12 max-w-[820px] rounded-card border border-line p-5 sm:p-7">
              <p className="font-mono text-[0.75rem] tracking-[-0.03em] text-muted">
                Prévia da próxima edição
              </p>
              <p className="mt-2.5 font-mono text-[clamp(1.0625rem,2vw,1.375rem)] font-semibold leading-snug tracking-[-0.045em] text-balance">
                Edição #042: O fim dos prompts mágicos e a era da operação de sistemas.
              </p>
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
            <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <div>
                <Eyebrow>Skills operacionais</Eyebrow>
                <SectionTitle className="mb-0">Skills que executam</SectionTitle>
              </div>
              <Lead>
                Cada skill é uma unidade de trabalho com entrada, saída e critério de aceite. O
                catálogo reúne as versões Kodaros, reescritas e unificadas a partir das skills que
                usamos internamente.
              </Lead>
            </div>
            <PanelGrid items={homeSkillPanels} />
            <Button asChild className="mt-8">
              <Link href="/skills">Abrir o catálogo de skills</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-16 text-center sm:py-24">
        <Wrap>
          <Reveal>
            <Eyebrow>Área de ensino</Eyebrow>
            <SectionTitle>Entenda agentes por dentro</SectionTitle>
            <Lead className="mx-auto">
              Conceitos, termos, aplicações, ferramentas, guardrails e avaliação. Uma referência
              prática para quem decide, constrói ou opera agentes.
            </Lead>
            <div className="mt-12 text-left">
              <PanelGrid items={agentesTopics} />
            </div>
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
                <Eyebrow>Serviços</Eyebrow>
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

      <section className="py-12 text-center sm:py-20">
        <Wrap>
          <Reveal>
            <Eyebrow>Sobre nós</Eyebrow>
            <SectionTitle>Engenharia antes de promessa</SectionTitle>
            <Lead className="mx-auto">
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
