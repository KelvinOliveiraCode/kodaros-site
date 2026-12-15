import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";
import { T } from "@/components/t";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a kodaros pelo e-mail kodaros01@gmail.com ou pelo WhatsApp +55 91 92094 5044. Formulário simples, sem backend.",
};

export default function ContatoPage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <Eyebrow>
              <T pt="Canais diretos" en="Direct channels" />
            </Eyebrow>
            <h1 className="mx-auto mb-6 font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
              <T pt="Fale com a kodaros" en="Talk to kodaros" />
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              <T
                pt="Conte o que precisa resolver. A conversa começa com o diagnóstico e segue para uma proposta com escopo, prazo e valor. Você fala com quem constrói e mantém o projeto."
                en="Tell me what needs solving. The conversation starts with a diagnosis and moves to a proposal with scope, timeline and price. You speak with the person who builds and maintains the project."
              />
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Dois caminhos, sem fila de chat" en="Two ways to get in touch, no chat queue" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Use o canal que for mais cômodo. Os dois chegam à mesma caixa de entrada e recebem a mesma atenção."
                en="Use whichever channel works best for you. Both reach the same inbox and get the same attention."
              />
            </Lead>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Panel>
                <PanelTitle>
                  <T pt="E-mail" en="Email" />
                </PanelTitle>
                <PanelText>
                  <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-muted underline-offset-4">
                    kodaros01@gmail.com
                  </a>
                </PanelText>
                <PanelText>
                  <T
                    pt="Bom para descrições mais longas, anexos e qualquer material que precise ficar registrado na conversa."
                    en="Good for longer descriptions, attachments, and any material you want on the record."
                  />
                </PanelText>
                <PanelMeta>
                  <T pt="Resposta em até 24h úteis" en="Reply within 24 business hours" />
                </PanelMeta>
              </Panel>
              <Panel>
                <PanelTitle>WhatsApp</PanelTitle>
                <PanelText>
                  <a
                    href="https://wa.me/5591920945044"
                    target="_blank"
                    rel="noopener"
                    className="text-fg underline decoration-muted underline-offset-4"
                  >
                    +55 91 92094 5044
                  </a>
                </PanelText>
                <PanelText>
                  <T
                    pt="Bom para uma primeira conversa rápida, quando o problema ainda cabe em poucas linhas e você quer só confirmar por onde começar."
                    en="Good for a quick first conversation, when the problem still fits in a few lines and you just want to confirm where to start."
                  />
                </PanelText>
                <PanelMeta>
                  <T
                    pt="Mesmo contato dos projetos anteriores"
                    en="The same contact used on previous projects"
                  />
                </PanelMeta>
              </Panel>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <Eyebrow>
              <T pt="Formulário" en="Form" />
            </Eyebrow>
            <SectionTitle>
              <T pt="Escreva pelo formulário" en="Write through the form" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="O formulário abaixo apenas abre seu aplicativo de e-mail com o endereço preenchido. Descreva o projeto no corpo da mensagem que aparecerá."
                en="The form below simply opens your email app with the address filled in. Describe your project in the body of the message that appears."
              />
            </Lead>
            <form
              action="mailto:kodaros01@gmail.com?subject=Contato%20pelo%20site"
              method="post"
              encType="text/plain"
              className="flex max-w-[620px] flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              <label htmlFor="contato-email" className="sr-only">
                <T pt="Seu e-mail" en="Your email" />
              </label>
              <input
                id="contato-email"
                name="body"
                type="email"
                placeholder="voce@empresa.com"
                autoComplete="email"
                required
                className="min-h-12 min-w-0 flex-1 rounded-card border border-line bg-transparent px-4 py-3 text-fg placeholder:text-muted"
              />
              <Button type="submit">
                <T pt="Abrir e-mail" en="Open email" />
              </Button>
            </form>
            <p className="mt-3 text-[0.8125rem] text-muted">
              <T
                pt="Aviso honesto: esta página não tem backend. Nenhuma informação é enviada ou armazenada por aqui. O envio depende do aplicativo de e-mail configurado no seu dispositivo."
                en="Straightforward notice: this page has no backend. No information is sent or stored through it. Sending depends on the email app set up on your device."
              />
            </p>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="O que acontece depois" en="What happens next" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="A primeira resposta vem em até 24h úteis e não cria compromisso de orçamento."
                en="The first reply comes within 24 business hours and creates no obligation around a budget."
              />
            </Lead>
            <div className="prose-copy mb-8 max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                <T
                  pt="Na primeira troca, o objetivo é entender o processo como ele funciona hoje. Perguntamos qual tarefa consome tempo, quem revisa o resultado, quais sistemas estão envolvidos e que tipo de erro seria inaceitável. Essas respostas definem se o caso pede uma automação, um bot, um agente ou um sistema sob medida."
                  en="In the first exchange, the goal is to understand how the process works today. We ask which task takes up time, who reviews the result, which systems are involved and what kind of error would be unacceptable. Those answers show whether the case calls for an automation, a bot, an agent or a custom system."
                />
              </p>
              <p>
                <T
                  pt="Se fizer sentido seguir, o diagnóstico aponta o primeiro projeto e o que precisa estar pronto antes dele. A proposta escrita traz entregáveis, prazo e valor. O que fica de fora também aparece, para que o escopo não mude no meio do trabalho."
                  en="If it makes sense to move forward, the diagnosis identifies the first project and what needs to be ready before it. The written proposal sets out deliverables, timeline and price. What stays out of scope is stated too, so the scope does not change halfway through the work."
                />
              </p>
              <p>
                <T
                  pt="Quando o projeto envolve agentes, a conversa inclui desde o início os limites de permissão e o ponto de revisão humana. Um agente que pode chamar ferramentas capazes de mudar dados precisa de uma regra clara sobre o que ele faz sozinho e o que espera uma pessoa. Definir isso cedo evita retrabalho e decisões tomadas por acidente durante a implementação."
                  en="When a project involves agents, the conversation covers permission limits and the point of human review from the start. An agent that can call tools capable of changing data needs a clear rule for what it does on its own and what waits for a person. Defining that early prevents rework and decisions made by accident during implementation."
                />
              </p>
              <p>
                <T
                  pt={
                    <>
                      Se o assunto for apenas acompanhar o ecossistema, não é preciso escrever. A{" "}
                      <Link href="/newsletter" className="text-fg underline decoration-muted underline-offset-4">
                        newsletter O Sinal Semanal
                      </Link>{" "}
                      reúne a coleta diária feita por agentes e bots, a checagem de cada fonte e a edição publicada aos
                      sábados. O Capítulo 0 explica o formato e pode ser lido sem cadastro.
                    </>
                  }
                  en={
                    <>
                      If you only want to follow the ecosystem, there is no need to write. The{" "}
                      <Link href="/newsletter" className="text-fg underline decoration-muted underline-offset-4">
                        newsletter O Sinal Semanal
                      </Link>{" "}
                      brings together the daily collection done by agents and bots, the checking of each source and the
                      edition published on Saturdays. Chapter 0 explains the format and can be read without signing up.
                    </>
                  }
                />
              </p>
            </div>
            <nav aria-label="Leituras relacionadas" className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/servicos" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">
                <T pt="Ver serviços" en="See services" />
              </Link>
              <Link href="/skills" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">
                <T pt="Ver skills operacionais" en="View operational skills" />
              </Link>
              <Link href="/agentes" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">
                <T pt="Entrar na área de agentes" en="Go to the agents area" />
              </Link>
              <Link href="/newsletter" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">
                <T pt="Assinar O Sinal Semanal" en="Subscribe to O Sinal Semanal" />
              </Link>
            </nav>
            <Callout className="mt-10 text-[0.9375rem]">
              <p>
                <T
                  pt={
                    <>
                      Para assuntos de privacidade, escreva para{" "}
                      <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-muted underline-offset-4">
                        kodaros01@gmail.com
                      </a>{" "}
                      com o assunto indicado na política de privacidade. Para projetos, o assunto pode ser simplesmente
                      Contato pelo site.
                    </>
                  }
                  en={
                    <>
                      For privacy matters, write to{" "}
                      <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-muted underline-offset-4">
                        kodaros01@gmail.com
                      </a>{" "}
                      using the subject line indicated in the privacy policy. For projects, the subject can simply be
                      Contact through the website.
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
