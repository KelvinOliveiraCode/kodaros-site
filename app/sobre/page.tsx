import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Wrap } from "@/components/wrap";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Lead, SectionTitle } from "@/components/ui/typography";
import { T } from "@/components/t";
import { VIBRANT_MASCOT_ACCENTS } from "@/lib/cats";

export const metadata: Metadata = {
  title: "Sobre a kodaros",
  description:
    "A kodaros é um ecossistema de tecnologia com landing pages, automações, bots e agentes, sistemas sob medida, ferramentas e mostruário publicados.",
};

const decisions = [
  {
    title: "Mostrar, não prometer",
    titleEn: "Show, do not promise",
    text: "O projeto vem com link, repositório ou número verificável. Não entram métricas inventadas na descrição do trabalho.",
    textEn: "The project comes with a link, a repository or a verifiable number. Invented metrics do not belong in the description of the work.",
    meta: "Evidência",
    metaEn: "Evidence",
  },
  {
    title: "Fechar antes de começar",
    titleEn: "Define it before starting",
    text: "Entregáveis, prazo e valor por escrito. O que fica de fora do escopo também fica dito desde o início.",
    textEn: "Deliverables, deadline and price in writing. What stays out of scope is also stated from the start.",
    meta: "Escopo",
    metaEn: "Scope",
  },
  {
    title: "O código é seu",
    titleEn: "The code is yours",
    text: "Repositório, arquivos e credenciais no seu nome. O projeto não cria dependência de uma única pessoa para continuar.",
    textEn: "Repository, files and credentials in your name. The project creates no dependency on a single person for it to continue.",
    meta: "Propriedade",
    metaEn: "Ownership",
  },
  {
    title: "Continuar depois",
    titleEn: "Continue after launch",
    text: "Treinamento e suporte fazem parte da entrega. O trabalho não termina no dia em que o sistema entra no ar.",
    textEn: "Training and support are part of the delivery. The work does not end on the day the system goes live.",
    meta: "Suporte",
    metaEn: "Support",
  },
];

export default function SobrePage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <h1 className="mx-auto mb-6 font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
              <T pt="Engenharia antes de promessa" en="Engineering before promises" />
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              <T
                pt="A kodaros é um ecossistema de tecnologia. O trabalho cobre landing pages, automações, bots e agentes, sistemas sob medida, além de ferramentas e modelos publicados para uso aberto."
                en="kodaros is a technology ecosystem. The work covers landing pages, automations, bots and agents, custom-built systems, and tools and templates published for open use."
              />
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="O que a kodaros faz" en="What kodaros does" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Um acervo de software que já roda, organizado em serviços e em material publicado. A mesma disciplina usada para entregar um projeto aparece nas ferramentas que qualquer pessoa pode abrir."
                en="A collection of software that already runs, organized into services and published material. The same discipline used to deliver a project shows up in tools anyone can open."
              />
            </Lead>
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                <T
                  pt="O ecossistema reúne duas frentes. A primeira é de serviços: landing pages com copy, design e formulário integrado, automações de tarefas repetitivas, bots para canais de conversa, agentes com base de conhecimento e revisão humana, e sistemas sob medida que vão do banco de dados à interface. Em cada frente, o entregável é descrito antes do início do trabalho."
                  en="The ecosystem brings together two areas. The first is services: landing pages with copywriting, design and an integrated form, automations for repetitive tasks, bots for conversation channels, agents with a knowledge base and human review, and custom-built systems that go from the database to the interface. In each area, the deliverable is described before work begins."
                />
              </p>
              <p>
                <T
                  pt="A segunda frente é de material publicado. O ecossistema inclui o KodaGrid, as ferramentas gratuitas, o mostruário de modelos de site e o Garimpo. São projetos que podem ser abertos e examinados, em vez de citados como prova abstrata. A intenção é simples: quando uma página afirma que algo foi construído, o visitante precisa ter onde conferir."
                  en="The second area is published material. The ecosystem includes KodaGrid, the free tools, the website template showcase and Garimpo. These are projects that can be opened and examined, rather than cited as abstract proof. The intention is simple: when a page says something was built, visitors need somewhere to check it."
                />
              </p>
              <p>
                <T
                  pt="Da mesma forma, a área de skills reúne unidades de trabalho com entrada, saída e critério de aceite. Revisão de código, pesquisa web, auditoria de SEO, revisão anti-slop, avaliação de modelos e brief de projeto são exemplos do vocabulário aplicado em engenharia, pesquisa, design, segurança e decisão. O catálogo é a ponte entre o que a kodaros usa internamente e o que oferece aos clientes."
                  en="Likewise, the skills area brings together units of work with inputs, outputs and acceptance criteria. Code review, web research, SEO audit, anti-slop review, model evaluation and project brief are examples of the vocabulary applied in engineering, research, design, security and decision-making. The catalog is the bridge between what kodaros uses internally and what it offers to clients."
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
              <T pt="Quatro decisões que não mudam" en="Four decisions that do not change" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Essas decisões orientam tanto um projeto pago quanto uma ferramenta gratuita publicada no repositório."
                en="These decisions guide both a paid project and a free tool published in the repository."
              />
            </Lead>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {decisions.map((item, index) => {
                const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
                return (
                  <Reveal key={item.title} delay={index * 0.06} className="h-full">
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
                      <PanelMeta style={{ color: accentHex }} className="font-semibold">
                        <T pt={item.meta} en={item.metaEn} />
                      </PanelMeta>
                    </Panel>
                  </Reveal>
                );
              })}
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Como isso chega aos agentes" en="How this reaches agents" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="A operação de agentes é a extensão natural do que já existe no ecossistema."
                en="Agent operations are the natural extension of what already exists in the ecosystem."
              />
            </Lead>
            <div className="prose-copy mb-8 max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                <T
                  pt="Um agente só funciona bem quando o processo ao redor dele está claro. Por isso, o trabalho começa pelo mapeamento do fluxo real, pela definição de permissões e pela escolha de um ponto de revisão. Depois entram as ferramentas, a memória e os critérios que permitem dizer se o agente está pronto para operar."
                  en="An agent only works well when the process around it is clear. That is why the work starts by mapping the real flow, defining permissions and choosing a point of review. Then come the tools, the memory and the criteria for saying whether the agent is ready to operate."
                />
              </p>
              <p>
                <T
                  pt="Esse mesmo raciocínio aparece na Newsletter Semanal da Kodaros. A coleta roda durante a semana com agentes e bots, cada link é aberto antes de entrar e a edição sai aos sábados. O Capítulo 0 descreve o formato e a regra editorial: fonte não confirmada não entra na edição."
                  en="The same reasoning appears in the Kodaros Weekly Newsletter. Collection runs throughout the week with agents and bots, every link is opened before it is included, and the edition comes out on Saturdays. Chapter 0 describes the format and the editorial rule: an unconfirmed source does not go into the edition."
                />
              </p>
              <p>
                <T
                  pt="Quando uma empresa procura a kodaros, o ponto de partida é o problema concreto. Pode ser um fluxo manual que consome tempo, um atendimento que demora ou um sistema que não acompanha a operação. A resposta pode ser uma automação, um bot, um agente ou um sistema novo. A decisão vem do processo, não de um catálogo de soluções."
                  en="When a company comes to kodaros, the starting point is the concrete problem. It could be a manual workflow that consumes time, support that takes too long, or a system that does not keep up with operations. The answer could be an automation, a bot, an agent or a new system. The decision comes from the process, not from a catalog of solutions."
                />
              </p>
            </div>
            <nav aria-label="Leituras relacionadas" className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/skills" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] font-semibold text-[#C84B52] transition-opacity hover:opacity-80">
                <T pt="Catálogo de skills" en="Skills catalog" />
              </Link>
              <Link href="/agentes" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] font-semibold text-[#57AE87] transition-opacity hover:opacity-80">
                <T pt="Área de agentes" en="Agents area" />
              </Link>
              <Link href="/servicos" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] font-semibold text-[#D17042] transition-opacity hover:opacity-80">
                <T pt="Serviços" en="Services" />
              </Link>
              <Link href="/newsletter" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] font-semibold text-[#DEB04A] transition-opacity hover:opacity-80">
                <T pt="Newsletter Semanal" en="Weekly Newsletter" />
              </Link>
            </nav>
            <Callout
              style={{ borderTopColor: "#8D76BD", borderTopWidth: "2px" }}
              className="mt-10 border border-line text-[0.9375rem]"
            >
              <p>
                <T
                  pt={
                    <>
                      Para ver o que foi publicado, comece pelo{" "}
                      <a href="https://kodarosmostruario.vercel.app" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#D17042] transition-opacity hover:opacity-80">
                        mostruário de modelos de site
                      </a>{" "}
                      e pelas ferramentas gratuitas. Para conversar sobre um projeto, use a{" "}
                      <Link href="/contato" className="font-semibold text-[#D17042] transition-opacity hover:opacity-80">
                        página de contato
                      </Link>
                      .
                    </>
                  }
                  en={
                    <>
                      To see what has been published, start with the{" "}
                      <a href="https://kodarosmostruario.vercel.app" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#D17042] transition-opacity hover:opacity-80">
                        website template showcase
                      </a>{" "}
                      and the free tools. To talk about a project, use the{" "}
                      <Link href="/contato" className="font-semibold text-[#D17042] transition-opacity hover:opacity-80">
                        contact page
                      </Link>
                      .
                    </>
                  }
                />
              </p>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
