import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";
import { T } from "@/components/t";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Agentes sob medida, mentoria em agentes e aplicação de agentes em processos existentes. Escopo, entrada, saída e ponto de revisão definidos antes de começar.",
};

const services = [
  {
    title: "Agentes sob medida",
    titleEn: "Custom agents",
    price: "A partir de R$ 25.000",
    priceEn: "From R$ 25,000",
    paragraphs: [
      "Escopo. Desenho, construção e entrega de um agente com documentação e critério de aceite.",
      "Entrada. Processo atual, ferramentas em uso, permissões disponíveis e um exemplo concreto de tarefa a automatizar.",
      "Saída. Agente funcionando, repositório, instruções de uso e registro das decisões tomadas durante o desenho.",
      "Revisão. Uma checagem com você antes da entrada em operação e outra depois do primeiro ciclo real de uso.",
    ],
    paragraphsEn: [
      "Scope. Design, build and delivery of an agent with documentation and acceptance criteria.",
      "Input. Current process, tools in use, available permissions and a concrete example of a task to automate.",
      "Output. A working agent, the repository, usage instructions and a record of the decisions made during the design.",
      "Review. A check-in with you before it goes live and another after the first real cycle of use.",
    ],
  },
  {
    title: "Mentoria em agentes",
    titleEn: "Agent mentoring",
    price: "A partir de R$ 8.000",
    priceEn: "From R$ 8,000",
    paragraphs: [
      "Escopo. Trabalho guiado com seu time para tirar uma ideia do desenho à operação, com decisões registradas ao longo do caminho.",
      "Entrada. Um caso de uso, as pessoas envolvidas e o problema que o agente precisa resolver.",
      "Saída. Desenho do agente, critérios de avaliação, pontos de revisão e um plano que seu time possa executar depois.",
      "Revisão. Cada etapa é revisada com o time antes da seguinte, para que o desenho não avance sem consenso.",
    ],
    paragraphsEn: [
      "Scope. Guided work with your team to take an idea from design to operation, with decisions recorded along the way.",
      "Input. A use case, the people involved and the problem the agent needs to solve.",
      "Output. The agent design, evaluation criteria, review points and a plan your team can run afterwards.",
      "Review. Each stage is reviewed with the team before the next, so the design does not move ahead without agreement.",
    ],
  },
  {
    title: "Aplicação de agentes em processos existentes",
    titleEn: "Applying agents to existing processes",
    price: "A partir de R$ 8.000 por mês",
    priceEn: "From R$ 8,000 per month",
    paragraphs: [
      "Escopo. Inserção do agente em um fluxo que já roda, com operação gerenciada, monitoramento e melhoria contínua.",
      "Entrada. Fluxo atual, pontos de falha conhecidos, sistemas conectados e definição do que o agente pode ou não fazer.",
      "Saída. Agente integrado ao processo, acompanhamento do funcionamento e ajustes registrados a cada ciclo.",
      "Revisão. O ponto de revisão fica no limite de permissão do agente, antes de qualquer ação que mude dados ou acione outro sistema.",
    ],
    paragraphsEn: [
      "Scope. Placing the agent in a workflow that already runs, with managed operation, monitoring and continuous improvement.",
      "Input. The current flow, known failure points, connected systems and a definition of what the agent may and may not do.",
      "Output. The agent integrated into the process, follow-up on how it runs and adjustments recorded each cycle.",
      "Review. The review point sits at the agent's permission limit, before any action that changes data or triggers another system.",
    ],
  },
];

const decisions = [
  {
    title: "Quando comprar um agente",
    titleEn: "When to buy an agent",
    text: "O processo já está descrito, a tarefa é repetitiva e existe uma pessoa capaz de revisar o resultado. Nesse caso, a entrega sob medida costuma ser o caminho mais direto.",
    textEn:
      "The process is already described, the task is repetitive and there is someone able to review the result. In that case, a custom delivery is usually the most direct route.",
  },
  {
    title: "Quando escolher mentoria",
    titleEn: "When to choose mentoring",
    text: "Seu time quer construir e operar o agente, mas ainda não definiu critérios de avaliação nem limites de permissão. O trabalho guiado resolve essa parte antes da implementação.",
    textEn:
      "Your team wants to build and operate the agent, but has not yet defined evaluation criteria or permission limits. Guided work covers that ground before implementation.",
  },
  {
    title: "Quando aplicar em um fluxo existente",
    titleEn: "When to apply it to an existing workflow",
    text: "Já há um agente ou um fluxo rodando, e o problema está na integração, no monitoramento ou na melhoria contínua. Aí o serviço é acompanhar a operação.",
    textEn:
      "There is already an agent or a workflow running, and the problem sits in integration, monitoring or continuous improvement. Then the service is to follow the operation.",
  },
  {
    title: "Quando esperar",
    titleEn: "When to wait",
    text: "Se a regra de negócio ainda muda toda semana ou não há ninguém para revisar as saídas, o agente tende a gerar retrabalho. Vale resolver isso antes de contratar.",
    textEn:
      "If the business rule still changes every week or there is no one to review the outputs, the agent tends to create rework. It is worth sorting that out before hiring anyone.",
  },
];

export default function ServicosPage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <Eyebrow>
              <T pt="Três formas de trabalhar" en="Three ways to work" />
            </Eyebrow>
            <h1 className="mx-auto mb-6 max-w-[24ch] font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em] wrap-anywhere">
              <T
                pt="Serviços com escopo fechado antes de começar"
                en="Services with scope defined before work begins"
              />
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              <T
                pt="Venda de agentes, mentoria sobre agentes e aplicação de agentes em processos existentes. Cada linha abaixo diz o que entra, o que é preciso fornecer, o que será entregue e onde fica o ponto de revisão."
                en="Sale of custom agents, agent mentoring, and applying agents to existing processes. Each line below states what is included, what you need to provide, what will be delivered, and where the review point sits."
              />
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="O que oferecemos" en="What we offer" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Os valores são ponto de partida. O orçamento final depende do processo real, das integrações necessárias e das permissões disponíveis no seu ambiente."
                en="Prices are a starting point. The final quote depends on the actual process, the integrations required and the permissions available in your environment."
              />
            </Lead>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              {services.map((service) => (
                <Panel key={service.title}>
                  <PanelTitle>
                    <T pt={service.title} en={service.titleEn} />
                  </PanelTitle>
                  {service.paragraphs.map((paragraph, index) => (
                    <PanelText key={index}>
                      <T pt={paragraph} en={service.paragraphsEn[index]} />
                    </PanelText>
                  ))}
                  <PanelMeta className="mt-6">
                    <T pt={service.price} en={service.priceEn} />
                  </PanelMeta>
                </Panel>
              ))}
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Como o trabalho começa" en="How the work begins" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Antes de qualquer implementação, o escopo é escrito. O que não entra também fica dito, para evitar expectativa que não cabe no projeto."
                en="Before any implementation, the scope is written down. What is out of scope is also stated, to avoid expectations that do not fit the project."
              />
            </Lead>
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                <T
                  pt="A primeira conversa serve para descrever o processo como ele funciona hoje, não como gostaríamos que funcionasse. A partir daí, definimos a tarefa do agente, as ferramentas que ele pode chamar e o ponto em que uma pessoa reassume. Essas três decisões costumam determinar mais do resultado do que a escolha de modelo ou de framework."
                  en="The first conversation is about describing the process as it works today, not as we would like it to work. From there, we define the agent's task, the tools it can call, and the point at which a person takes back over. Those three decisions usually shape the result more than the choice of model or framework."
                />
              </p>
              <p>
                <T
                  pt="Depois vêm a entrada e a saída esperadas. Entrada é o material que você fornece: documentos, regras, exemplos e acessos. Saída é o que fica com você no fim: repositório, arquivos, credenciais no seu nome e instruções para operar. O projeto não depende de uma única pessoa para continuar."
                  en="Next come the expected input and output. Input is the material you provide: documents, rules, examples and access. Output is what stays with you at the end: the repository, files, credentials in your name and instructions to operate it. The project does not depend on a single person to continue."
                />
              </p>
              <p>
                <T
                  pt="A avaliação acompanha o trabalho desde o início. Em vez de perguntar se o agente parece inteligente, observamos critérios concretos: ele segue as regras dadas, chama as ferramentas permitidas, sinaliza quando não sabe e deixa registro do que fez. Quando um critério falha, ele vira ajuste ou fica de fora do escopo."
                  en="Evaluation follows the work from the start. Instead of asking whether the agent looks smart, we watch concrete criteria: does it follow the given rules, call only the permitted tools, flag when it does not know, and leave a record of what it did. When a criterion fails, it becomes an adjustment or stays out of scope."
                />
              </p>
            </div>
            <Button asChild variant="secondary" className="mt-8">
              <Link href="/agentes">
                <T pt="Entender agentes por dentro" en="Understand how agents work" />
              </Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="O que ajuda a decidir" en="What helps you decide" />
            </SectionTitle>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {decisions.map((item) => (
                <Panel key={item.title}>
                  <PanelTitle>
                    <T pt={item.title} en={item.titleEn} />
                  </PanelTitle>
                  <PanelText>
                    <T pt={item.text} en={item.textEn} />
                  </PanelText>
                </Panel>
              ))}
            </div>
            <nav aria-label="Leituras relacionadas" className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/skills" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">
                <T pt="Ver as skills operacionais" en="See the operational skills" />
              </Link>
              <Link href="/agentes" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">
                <T pt="Entrar na área de agentes" en="Go to the agents section" />
              </Link>
              <Link href="/newsletter" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">
                <T pt="Ler O Sinal Semanal" en="Read O Sinal Semanal" />
              </Link>
            </nav>
            <Callout className="mt-10 text-[0.9375rem]">
              <p>
                <T
                  pt="Para discutir escopo, valor e o ponto de revisão do seu caso, use a"
                  en="To discuss scope, value and the review point for your case, use the"
                />{" "}
                <Link href="/contato" className="text-fg underline decoration-muted underline-offset-4">
                  <T pt="página de contato" en="contact page" />
                </Link>
                <T
                  pt=". A conversa começa pelo processo atual, não por uma lista de recursos."
                  en=". The conversation starts with the current process, not with a feature list."
                />
              </p>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
