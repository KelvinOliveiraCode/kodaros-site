import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Agentes sob medida, mentoria em agentes e aplicação de agentes em processos existentes. Escopo, entrada, saída e ponto de revisão definidos antes de começar.",
};

const services = [
  {
    title: "Agentes sob medida",
    price: "A partir de R$ 25.000",
    paragraphs: [
      "Escopo. Desenho, construção e entrega de um agente com documentação e critério de aceite.",
      "Entrada. Processo atual, ferramentas em uso, permissões disponíveis e um exemplo concreto de tarefa a automatizar.",
      "Saída. Agente funcionando, repositório, instruções de uso e registro das decisões tomadas durante o desenho.",
      "Revisão. Uma checagem com você antes da entrada em operação e outra depois do primeiro ciclo real de uso.",
    ],
  },
  {
    title: "Mentoria em agentes",
    price: "A partir de R$ 8.000",
    paragraphs: [
      "Escopo. Trabalho guiado com seu time para tirar uma ideia do desenho à operação, com decisões registradas ao longo do caminho.",
      "Entrada. Um caso de uso, as pessoas envolvidas e o problema que o agente precisa resolver.",
      "Saída. Desenho do agente, critérios de avaliação, pontos de revisão e um plano que seu time possa executar depois.",
      "Revisão. Cada etapa é revisada com o time antes da seguinte, para que o desenho não avance sem consenso.",
    ],
  },
  {
    title: "Aplicação de agentes em processos existentes",
    price: "A partir de R$ 8.000 por mês",
    paragraphs: [
      "Escopo. Inserção do agente em um fluxo que já roda, com operação gerenciada, monitoramento e melhoria contínua.",
      "Entrada. Fluxo atual, pontos de falha conhecidos, sistemas conectados e definição do que o agente pode ou não fazer.",
      "Saída. Agente integrado ao processo, acompanhamento do funcionamento e ajustes registrados a cada ciclo.",
      "Revisão. O ponto de revisão fica no limite de permissão do agente, antes de qualquer ação que mude dados ou acione outro sistema.",
    ],
  },
];

const decisions = [
  {
    title: "Quando comprar um agente",
    text: "O processo já está descrito, a tarefa é repetitiva e existe uma pessoa capaz de revisar o resultado. Nesse caso, a entrega sob medida costuma ser o caminho mais direto.",
  },
  {
    title: "Quando escolher mentoria",
    text: "Seu time quer construir e operar o agente, mas ainda não definiu critérios de avaliação nem limites de permissão. O trabalho guiado resolve essa parte antes da implementação.",
  },
  {
    title: "Quando aplicar em um fluxo existente",
    text: "Já há um agente ou um fluxo rodando, e o problema está na integração, no monitoramento ou na melhoria contínua. Aí o serviço é acompanhar a operação.",
  },
  {
    title: "Quando esperar",
    text: "Se a regra de negócio ainda muda toda semana ou não há ninguém para revisar as saídas, o agente tende a gerar retrabalho. Vale resolver isso antes de contratar.",
  },
];

export default function ServicosPage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <Eyebrow>Três formas de trabalhar</Eyebrow>
            <h1 className="mx-auto mb-6 max-w-[24ch] font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em] wrap-anywhere">
              Serviços com escopo fechado antes de começar
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              Venda de agentes, mentoria sobre agentes e aplicação de agentes em processos existentes.
              Cada linha abaixo diz o que entra, o que é preciso fornecer, o que será entregue e onde
              fica o ponto de revisão.
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>O que oferecemos</SectionTitle>
            <Lead className="mb-8">
              Os valores são ponto de partida. O orçamento final depende do processo real, das
              integrações necessárias e das permissões disponíveis no seu ambiente.
            </Lead>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              {services.map((service) => (
                <Panel key={service.title}>
                  <PanelTitle>{service.title}</PanelTitle>
                  {service.paragraphs.map((paragraph, index) => (
                    <PanelText key={index}>{paragraph}</PanelText>
                  ))}
                  <PanelMeta className="mt-6">{service.price}</PanelMeta>
                </Panel>
              ))}
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Como o trabalho começa</SectionTitle>
            <Lead className="mb-8">
              Antes de qualquer implementação, o escopo é escrito. O que não entra também fica dito,
              para evitar expectativa que não cabe no projeto.
            </Lead>
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                A primeira conversa serve para descrever o processo como ele funciona hoje, não como
                gostaríamos que funcionasse. A partir daí, definimos a tarefa do agente, as
                ferramentas que ele pode chamar e o ponto em que uma pessoa reassume. Essas três
                decisões costumam determinar mais do resultado do que a escolha de modelo ou de
                framework.
              </p>
              <p>
                Depois vêm a entrada e a saída esperadas. Entrada é o material que você fornece:
                documentos, regras, exemplos e acessos. Saída é o que fica com você no fim:
                repositório, arquivos, credenciais no seu nome e instruções para operar. O projeto
                não depende de uma única pessoa para continuar.
              </p>
              <p>
                A avaliação acompanha o trabalho desde o início. Em vez de perguntar se o agente
                parece inteligente, observamos critérios concretos: ele segue as regras dadas, chama
                as ferramentas permitidas, sinaliza quando não sabe e deixa registro do que fez.
                Quando um critério falha, ele vira ajuste ou fica de fora do escopo.
              </p>
            </div>
            <Button asChild variant="secondary" className="mt-8">
              <Link href="/agentes">Entender agentes por dentro</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>O que ajuda a decidir</SectionTitle>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {decisions.map((item) => (
                <Panel key={item.title}>
                  <PanelTitle>{item.title}</PanelTitle>
                  <PanelText>{item.text}</PanelText>
                </Panel>
              ))}
            </div>
            <nav aria-label="Leituras relacionadas" className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/skills" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Ver as skills operacionais</Link>
              <Link href="/agentes" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Entrar na área de agentes</Link>
              <Link href="/newsletter" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Ler O Sinal Semanal</Link>
            </nav>
            <Callout className="mt-10 text-[0.9375rem]">
              <p>
                Para discutir escopo, valor e o ponto de revisão do seu caso, use a{" "}
                <Link href="/contato" className="text-fg underline decoration-muted underline-offset-4">
                  página de contato
                </Link>
                . A conversa começa pelo processo atual, não por uma lista de recursos.
              </p>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
