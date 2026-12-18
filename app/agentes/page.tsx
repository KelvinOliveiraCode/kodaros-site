import type { Metadata } from "next";
import Link from "next/link";
import { AgentSimulation } from "@/components/agent-simulation";
import { MascotSquad } from "@/components/mascot-squad";
import { Reveal } from "@/components/reveal";
import { Rich } from "@/components/rich-text";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import { Callout, Lead, SectionTitle } from "@/components/ui/typography";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { agentesMap, agentesTopics } from "@/lib/content";
import { agentesMapEn, agentesTopicsEn } from "@/lib/content.en";
import { VIBRANT_MASCOT_ACCENTS } from "@/lib/cats";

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
            <h1 className="mx-auto mb-6 max-w-[24ch] font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em] wrap-anywhere">
              <T pt="Agentes que fazem trabalho real" en="Agents that do real work" />
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              <T
                pt="Esta é a área da kodaros sobre agentes de software. Ela apresenta nossa equipe de agentes por especialidade e reúne o que precisamos para desenhar, construir, operar e medir um agente sem promessas soltas."
                en="This is the kodaros area on software agents. It introduces our agent squad by discipline and gathers what we need to design, build, operate, and measure an agent without empty promises."
              />
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section id="equipe" className="py-10 sm:py-16">
        <Wrap>
          <Reveal>
            <div className="mb-10 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
              <div>
                <SectionTitle className="mb-0">
                  <T pt="Equipe de agentes Kodaros" en="Kodaros agent squad" />
                </SectionTitle>
              </div>
              <Lead>
                <T
                  pt="Bento, Sora, Otto, Luma, Kira, Téo e Nilo marcam cada especialidade: sistemas seguros, bots de coleta, automações, interfaces, skills, curadoria e arquitetura."
                  en="Bento, Sora, Otto, Luma, Kira, Téo, and Nilo mark each discipline: safe systems, field bots, automations, interfaces, skills, curation, and architecture."
                />
              </Lead>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <MascotSquad />
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <div className="mb-12 grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-start sm:gap-12">
            <Reveal>
              <SectionTitle className="mb-0">
                <T pt="Agentes em trabalho" en="Agents at work" />
              </SectionTitle>
            </Reveal>
            <Reveal delay={0.05}>
              <Lead>
                <T
                  pt="Uma sequência real de etapas: um fluxo prepara a entrada, outro executa a tarefa e uma pessoa revisa o resultado antes da entrega. Cada passo fica registrado."
                  en="A real sequence of steps: one flow prepares the input, another runs the task, and a person reviews the result before delivery. Every step is recorded."
                />
              </Lead>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <AgentSimulation />
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Por onde começar" en="Where to start" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Se você nunca montou um agente, leia conceitos antes de ferramentas. Se já montou, comece por guardrails e avaliação."
                en="If you have never built an agent, read concepts before tools. If you already have, start with guardrails and evaluation."
              />
            </Lead>
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                <T
                  pt="Um agente não é um chat com um nome diferente. É um programa que recebe um objetivo, escolhe ações, usa ferramentas, observa o que aconteceu e continua até que uma condição de parada seja atendida. Entender essa mecânica vem antes de escolher biblioteca, modelo ou fornecedor. Sem ela, qualquer decisão técnica vira palpite."
                  en="An agent is not a chat with a different name. It is a program that receives a goal, chooses actions, uses tools, observes what happened, and continues until a stopping condition is met. Understanding these mechanics comes before choosing a library, a model, or a vendor. Without them, any technical decision becomes a guess."
                />
              </p>
              <p>
                <T
                  pt="A trilha abaixo foi organizada na ordem em que costumamos usar essas ideias em projeto real. Primeiro definimos o que é um agente e quais peças o compõem. Depois fixamos a linguagem para que equipe, cliente e sistema estejam falando da mesma coisa. Em seguida olhamos onde a função faz sentido no negócio, quais ferramentas sustentam a implementação, quais limites impedem dano e como medir o que foi entregue."
                  en="The path below was organized in the order we usually use these ideas in a real project. First we define what an agent is and which pieces make it up. Then we pin down the language so the team, the client, and the system are talking about the same thing. Next we look at where the function makes sense in the business, which tools support the implementation, which limits prevent harm, and how to measure what was delivered."
                />
              </p>
              <p>
                <T
                  pt="Cada página pode ser lida sozinha. Os links entre elas existem para que você possa voltar uma etapa quando uma dúvida aparecer. Não há ordem obrigatória, mas há uma ordem que evita retrabalho e discussão vaga sobre o que seria um agente."
                  en="Each page can be read on its own. The links between them exist so you can go back one step when a question comes up. There is no required order, but there is an order that avoids rework and vague discussion about what an agent is."
                />
              </p>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="O mapa da área" en="The map of the area" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Seis páginas, cada uma com uma função específica na trilha."
                en="Six pages, each with a specific role in the path."
              />
            </Lead>
          </Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {agentesMap.map((item, index) => {
              const itemEn = agentesMapEn[index];
              const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
              return (
                <Reveal key={item.title} delay={index * 0.05} className="h-full">
                  <Panel
                    style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                    className="h-full border border-line hover:border-accent/70"
                  >
                    <PanelTitle href={item.href}>
                      <T pt={item.title} en={itemEn?.title ?? item.title} />
                    </PanelTitle>
                    {item.text ? (
                      <PanelText>
                        <T
                          pt={<Rich value={item.text} />}
                          en={<Rich value={itemEn?.text ?? item.text} />}
                        />
                      </PanelText>
                    ) : null}
                    {item.meta ? (
                      <PanelMeta style={{ color: accentHex }} className="font-semibold">
                        <T pt={item.meta} en={itemEn?.meta ?? item.meta} />
                      </PanelMeta>
                    ) : null}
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
              <T pt="Como usar este material" en="How to use this material" />
            </SectionTitle>
            <div className="prose-copy mb-8 max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                <T
                  pt="Uma página de ensino só presta se ela mudar uma decisão. Ao ler conceitos, procure identificar no seu próprio fluxo onde está o loop, onde está o estado e onde uma pessoa precisa intervir. Ao lermos aplicações, compare a entrada e a saída descritas com os dados que você realmente tem disponíveis. Se a entrada não existe com qualidade, o agente não resolve o problema."
                  en="A teaching page is only worthwhile if it changes a decision. When reading concepts, try to identify in your own workflow where the loop is, where the state is, and where a person needs to step in. When we read applications, compare the described input and output with the data you actually have available. If the input does not exist with quality, the agent does not solve the problem."
                />
              </p>
              <p>
                <T
                  pt="Na prática, recomendamos percorrer a área em duas passagens. A primeira é rápida, só para montar o mapa mental. A segunda acontece durante um projeto, quando cada página é consultada no momento em que a decisão aparece. É assim que termos deixam de ser palavra bonita em slide e passam a orientar código, revisão e conversa com o cliente."
                  en="In practice, we recommend going through the area in two passes. The first is quick, just to build the mental map. The second happens during a project, when each page is consulted at the moment the decision comes up. That is how terms stop being pretty words on a slide and start guiding code, review, and conversation with the client."
                />
              </p>
              <p>
                <T
                  pt="Guarde as dúvidas que sobrarem. Elas costumam indicar qual etapa do seu processo ainda não foi especificada, e não uma falha do material."
                  en="Keep the questions that remain. They usually indicate which step of your process has not been specified yet, and not a flaw in the material."
                />
              </p>
            </div>
            <nav aria-label="Páginas da área" className="flex flex-wrap gap-x-6 gap-y-2">
              {agentesTopics.map((item, index) => {
                const itemEn = agentesTopicsEn[index];
                const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
                return (
                  <Link
                    key={item.title}
                    href={item.href ?? "/agentes"}
                    style={{ color: accentHex }}
                    className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] font-semibold transition-opacity duration-150 hover:opacity-80"
                  >
                    <T pt={item.title} en={itemEn?.title ?? item.title} />
                  </Link>
                );
              })}
            </nav>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="O que você não vai encontrar aqui" en="What you will not find here" />
            </SectionTitle>
            <Callout
              style={{ borderTopColor: "#57AE87", borderTopWidth: "2px" }}
              className="border border-line text-[0.9375rem]"
            >
              <p>
                <T
                  pt="Não há depoimentos, selos, estatísticas de mercado ou promessa de economia. Não há número que não possa ser conferido no próprio sistema. O que existe é descrição de mecanismo, limite e critério, escrita para quem precisa responder por aquilo que o agente faz."
                  en="There are no testimonials, seals, market statistics, or promises of savings. There is no number that cannot be checked in the system itself. What exists is a description of mechanism, limit, and criterion, written for whoever needs to answer for what the agent does."
                />
              </p>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
