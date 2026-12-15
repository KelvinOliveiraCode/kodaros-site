import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";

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
            <Eyebrow>Canais diretos</Eyebrow>
            <h1 className="mx-auto mb-6 font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
              Fale com a kodaros
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              Conte o que precisa resolver. A conversa começa com o diagnóstico e segue para uma
              proposta com escopo, prazo e valor. Você fala com quem constrói e mantém o projeto.
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Dois caminhos, sem fila de chat</SectionTitle>
            <Lead className="mb-8">
              Use o canal que for mais cômodo. Os dois chegam à mesma caixa de entrada e recebem a
              mesma atenção.
            </Lead>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Panel>
                <PanelTitle>E-mail</PanelTitle>
                <PanelText>
                  <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-muted underline-offset-4">
                    kodaros01@gmail.com
                  </a>
                </PanelText>
                <PanelText>
                  Bom para descrições mais longas, anexos e qualquer material que precise ficar
                  registrado na conversa.
                </PanelText>
                <PanelMeta>Resposta em até 24h úteis</PanelMeta>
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
                  Bom para uma primeira conversa rápida, quando o problema ainda cabe em poucas
                  linhas e você quer só confirmar por onde começar.
                </PanelText>
                <PanelMeta>Mesmo contato dos projetos anteriores</PanelMeta>
              </Panel>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <Eyebrow>Formulário</Eyebrow>
            <SectionTitle>Escreva pelo formulário</SectionTitle>
            <Lead className="mb-8">
              O formulário abaixo apenas abre seu aplicativo de e-mail com o endereço preenchido.
              Descreva o projeto no corpo da mensagem que aparecerá.
            </Lead>
            <form
              action="mailto:kodaros01@gmail.com?subject=Contato%20pelo%20site"
              method="post"
              encType="text/plain"
              className="flex max-w-[620px] flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              <label htmlFor="contato-email" className="sr-only">
                Seu e-mail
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
              <Button type="submit">Abrir e-mail</Button>
            </form>
            <p className="mt-3 text-[0.8125rem] text-muted">
              Aviso honesto: esta página não tem backend. Nenhuma informação é enviada ou armazenada
              por aqui. O envio depende do aplicativo de e-mail configurado no seu dispositivo.
            </p>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>O que acontece depois</SectionTitle>
            <Lead className="mb-8">
              A primeira resposta vem em até 24h úteis e não cria compromisso de orçamento.
            </Lead>
            <div className="prose-copy mb-8 max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                Na primeira troca, o objetivo é entender o processo como ele funciona hoje.
                Perguntamos qual tarefa consome tempo, quem revisa o resultado, quais sistemas estão
                envolvidos e que tipo de erro seria inaceitável. Essas respostas definem se o caso
                pede uma automação, um bot, um agente ou um sistema sob medida.
              </p>
              <p>
                Se fizer sentido seguir, o diagnóstico aponta o primeiro projeto e o que precisa
                estar pronto antes dele. A proposta escrita traz entregáveis, prazo e valor. O que
                fica de fora também aparece, para que o escopo não mude no meio do trabalho.
              </p>
              <p>
                Quando o projeto envolve agentes, a conversa inclui desde o início os limites de
                permissão e o ponto de revisão humana. Um agente que pode chamar ferramentas capazes
                de mudar dados precisa de uma regra clara sobre o que ele faz sozinho e o que espera
                uma pessoa. Definir isso cedo evita retrabalho e decisões tomadas por acidente durante
                a implementação.
              </p>
              <p>
                Se o assunto for apenas acompanhar o ecossistema, não é preciso escrever. A{" "}
                <Link href="/newsletter" className="text-fg underline decoration-muted underline-offset-4">
                  newsletter O Sinal Semanal
                </Link>{" "}
                reúne a coleta diária feita por agentes e bots, a checagem de cada fonte e a edição
                publicada aos sábados. O Capítulo 0 explica o formato e pode ser lido sem cadastro.
              </p>
            </div>
            <nav aria-label="Leituras relacionadas" className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/servicos" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Ver serviços</Link>
              <Link href="/skills" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Ver skills operacionais</Link>
              <Link href="/agentes" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Entrar na área de agentes</Link>
              <Link href="/newsletter" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Assinar O Sinal Semanal</Link>
            </nav>
            <Callout className="mt-10 text-[0.9375rem]">
              <p>
                Para assuntos de privacidade, escreva para{" "}
                <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-muted underline-offset-4">
                  kodaros01@gmail.com
                </a>{" "}
                com o assunto indicado na política de privacidade. Para projetos, o assunto pode ser
                simplesmente Contato pelo site.
              </p>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
