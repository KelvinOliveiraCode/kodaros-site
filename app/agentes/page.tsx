import type { Metadata } from "next";
import Link from "next/link";
import { AgentSimulation } from "@/components/agent-simulation";
import { Reveal } from "@/components/reveal";
import { Rich } from "@/components/rich-text";
import { Wrap } from "@/components/wrap";
import { Callout, Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { agentesMap } from "@/lib/content";

export const metadata: Metadata = {
  title: "Agentes",
  description:
    "Área de ensino da kodaros sobre agentes de software. Conceitos, termos, aplicações, ferramentas, guardrails e avaliação em uma trilha de leitura.",
};

export default function AgentesPage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <Eyebrow>Área de ensino</Eyebrow>
            <h1 className="mx-auto mb-6 max-w-[24ch] font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em] wrap-anywhere">
              Agentes que fazem trabalho real
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              Esta é a área de ensino da kodaros sobre agentes de software. Ela reúne o que
              precisamos para desenhar, construir, operar e medir um agente. A leitura começa no loop
              de execução e termina na avaliação, sem promessas de resultado e sem números soltos.
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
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

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Por onde começar</SectionTitle>
            <Lead className="mb-8">
              Se você nunca montou um agente, leia conceitos antes de ferramentas. Se já montou,
              comece por guardrails e avaliação.
            </Lead>
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                Um agente não é um chat com um nome diferente. É um programa que recebe um objetivo,
                escolhe ações, usa ferramentas, observa o que aconteceu e continua até que uma
                condição de parada seja atendida. Entender essa mecânica vem antes de escolher
                biblioteca, modelo ou fornecedor. Sem ela, qualquer decisão técnica vira palpite.
              </p>
              <p>
                A trilha abaixo foi organizada na ordem em que costumamos usar essas ideias em
                projeto real. Primeiro definimos o que é um agente e quais peças o compõem. Depois
                fixamos a linguagem para que equipe, cliente e sistema estejam falando da mesma
                coisa. Em seguida olhamos onde a função faz sentido no negócio, quais ferramentas
                sustentam a implementação, quais limites impedem dano e como medir o que foi
                entregue.
              </p>
              <p>
                Cada página pode ser lida sozinha. Os links entre elas existem para que você possa
                voltar uma etapa quando uma dúvida aparecer. Não há ordem obrigatória, mas há uma
                ordem que evita retrabalho e discussão vaga sobre o que seria um agente.
              </p>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>O mapa da área</SectionTitle>
            <Lead className="mb-8">Seis páginas, cada uma com uma função específica na trilha.</Lead>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {agentesMap.map((item) => (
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
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Como usar este material</SectionTitle>
            <div className="prose-copy mb-8 max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                Uma página de ensino só presta se ela mudar uma decisão. Ao ler conceitos, procure
                identificar no seu próprio fluxo onde está o loop, onde está o estado e onde uma
                pessoa precisa intervir. Ao lermos aplicações, compare a entrada e a saída descritas
                com os dados que você realmente tem disponíveis. Se a entrada não existe com
                qualidade, o agente não resolve o problema.
              </p>
              <p>
                Na prática, recomendamos percorrer a área em duas passagens. A primeira é rápida, só
                para montar o mapa mental. A segunda acontece durante um projeto, quando cada página
                é consultada no momento em que a decisão aparece. É assim que termos deixam de ser
                palavra bonita em slide e passam a orientar código, revisão e conversa com o cliente.
              </p>
              <p>
                Guarde as dúvidas que sobrarem. Elas costumam indicar qual etapa do seu processo
                ainda não foi especificada, e não uma falha do material.
              </p>
            </div>
            <nav aria-label="Páginas da área" className="flex flex-wrap gap-x-6 gap-y-2">
              {agentesMap.map((item) => (
                <Link
                  key={item.title}
                  href={item.href ?? "/agentes"}
                  className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted transition-colors duration-150 hover:text-fg"
                >
                  {item.title}
                </Link>
              ))}
            </nav>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>O que você não vai encontrar aqui</SectionTitle>
            <Callout className="text-[0.9375rem]">
              <p>
                Não há depoimentos, selos, estatísticas de mercado ou promessa de economia. Não há
                número que não possa ser conferido no próprio sistema. O que existe é descrição de
                mecanismo, limite e critério, escrita para quem precisa responder por aquilo que o
                agente faz.
              </p>
              <p className="mt-4 font-mono text-[0.75rem] tracking-[-0.03em] text-muted">
                Critério editorial
              </p>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
