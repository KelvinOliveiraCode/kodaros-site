import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterEdition } from "@/components/newsletter-edition";
import { Reveal } from "@/components/reveal";
import { Rich } from "@/components/rich-text";
import { Wrap } from "@/components/wrap";
import { Button } from "@/components/ui/button";
import { Panel, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";
import { agentesTopics } from "@/lib/content";

export const metadata: Metadata = {
  title: "O Sinal Semanal",
  description:
    "O Sinal Semanal é a curadoria técnica da kodaros sobre agentes de IA, operada pelo Hermes e revisada por humanos.",
};

export default function NewsletterPage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <Eyebrow>Curadoria técnica</Eyebrow>
            <h1 className="mx-auto mb-6 font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
              O Sinal Semanal
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              Uma curadoria técnica sobre o ecossistema de agentes de IA, operada pelo nosso bot
              Hermes e revisada por humanos. Cada edição aponta o que mudou no trabalho com agentes e
              o que isso exige de quem decide, constrói ou opera.
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Como a curadoria é feita</SectionTitle>
            <Lead className="mb-8">
              O Hermes faz a primeira passagem sobre o material público e separa o que tem relação
              com operação de agentes. A seleção não vira texto de forma automática. Um revisor
              humano lê cada item, confere a fonte original e decide se o tema entra na edição.
            </Lead>
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                O volume de material sobre agentes cresce depressa, e uma parte repetida anuncia a
                mesma coisa com palavras diferentes. O Hermes lê esse volume e tira o que é
                repetição. A revisão humana decide o que merece explicação. Quando a fonte não
                confirma uma afirmação, o tema fica de fora.
              </p>
              <p>
                O resultado é uma leitura curta, voltada para quem coloca agente em produção. Os
                assuntos costumam passar por permissões, ferramentas, avaliação, guardrails e pontos
                de revisão. São pontos que aparecem em qualquer projeto sério, independentemente do
                modelo escolhido ou do fornecedor contratado.
              </p>
              <p>
                A newsletter não substitui documentação e não promete resultado. Ela organiza o que
                já existe em fontes verificáveis e mostra onde a decisão ainda precisa de uma pessoa.
                Se um tema não pode ser conferido, ele não entra. Essa regra é mais simples do que
                parece, e evita que uma edição vire uma lista de anúncios sem contexto.
              </p>
            </div>
            <Button asChild variant="secondary" className="mt-8">
              <Link href="/skills">Ver as skills operacionais</Link>
            </Button>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <Eyebrow>Assinatura</Eyebrow>
            <SectionTitle>Receba a próxima edição</SectionTitle>
            <Lead className="mb-8">
              A assinatura acontece por e-mail enquanto a plataforma da newsletter não entra no ar.
              Você envia seu endereço e nós registramos o contato. Não há login, senha ou painel neste
              momento.
            </Lead>
            <form
              action="mailto:kodaros01@gmail.com?subject=Assinar%20O%20Sinal%20Semanal"
              method="post"
              encType="text/plain"
              className="flex max-w-[620px] flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              <label htmlFor="signup-email" className="sr-only">
                Seu e-mail
              </label>
              <input
                id="signup-email"
                name="body"
                type="email"
                placeholder="voce@empresa.com"
                autoComplete="email"
                required
                className="min-h-12 min-w-0 flex-1 rounded-card border border-line bg-transparent px-4 py-3 text-fg placeholder:text-muted"
              />
              <Button type="submit">Assinar pelo e-mail</Button>
            </form>
            <p className="mt-3 text-[0.8125rem] text-muted">
              Assinatura enviada por e-mail enquanto a plataforma da newsletter não entra no ar. O
              envio abre seu aplicativo de e-mail, com o endereço preenchido.
            </p>
          </Reveal>
        </Wrap>
      </section>

      <NewsletterEdition />

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Temas recorrentes</SectionTitle>
            <Lead className="mb-8">
              As seis áreas abaixo aparecem com frequência na curadoria e servem de referência para
              ler qualquer edição.
            </Lead>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {agentesTopics.map((topic) => (
                <Panel key={topic.title}>
                  <PanelTitle href={topic.href}>{topic.title}</PanelTitle>
                  {topic.text ? (
                    <PanelText>
                      <Rich value={topic.text} />
                    </PanelText>
                  ) : null}
                </Panel>
              ))}
            </div>
            <Callout className="mt-10 text-[0.9375rem]">
              <p>
                Para receber a próxima edição, use o formulário acima. Para falar sobre um projeto
                de agentes, escreva para{" "}
                <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-muted underline-offset-4">
                  kodaros01@gmail.com
                </a>{" "}
                ou abra a{" "}
                <Link href="/contato" className="text-fg underline decoration-muted underline-offset-4">
                  página de contato
                </Link>
                .
              </p>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
