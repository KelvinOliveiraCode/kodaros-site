import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Wrap } from "@/components/wrap";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Eyebrow, Lead, SectionTitle } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Sobre a kodaros",
  description:
    "A kodaros é um ecossistema de tecnologia com landing pages, automações, bots e agentes, sistemas sob medida, ferramentas e mostruário publicados.",
};

const decisions = [
  { title: "Mostrar, não prometer", text: "O projeto vem com link, repositório ou número verificável. Não entram métricas inventadas na descrição do trabalho.", meta: "Evidência" },
  { title: "Fechar antes de começar", text: "Entregáveis, prazo e valor por escrito. O que fica de fora do escopo também fica dito desde o início.", meta: "Escopo" },
  { title: "O código é seu", text: "Repositório, arquivos e credenciais no seu nome. O projeto não cria dependência de uma única pessoa para continuar.", meta: "Propriedade" },
  { title: "Continuar depois", text: "Treinamento e suporte fazem parte da entrega. O trabalho não termina no dia em que o sistema entra no ar.", meta: "Suporte" },
];

export default function SobrePage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <Eyebrow>Quem é a kodaros</Eyebrow>
            <h1 className="mx-auto mb-6 font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
              Engenharia antes de promessa
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              A kodaros é um ecossistema de tecnologia. O trabalho cobre landing pages, automações,
              bots e agentes, sistemas sob medida, além de ferramentas e modelos publicados para uso
              aberto.
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>O que a kodaros faz</SectionTitle>
            <Lead className="mb-8">
              Um acervo de software que já roda, organizado em serviços e em material publicado. A
              mesma disciplina usada para entregar um projeto aparece nas ferramentas que qualquer
              pessoa pode abrir.
            </Lead>
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                O ecossistema reúne duas frentes. A primeira é de serviços: landing pages com copy,
                design e formulário integrado, automações de tarefas repetitivas, bots para canais
                de conversa, agentes com base de conhecimento e revisão humana, e sistemas sob medida
                que vão do banco de dados à interface. Em cada frente, o entregável é descrito antes
                do início do trabalho.
              </p>
              <p>
                A segunda frente é de material publicado. O ecossistema inclui o KodaGrid, 53
                ferramentas gratuitas, um mostruário com 50 modelos de site e o Garimpo. São projetos
                que podem ser abertos e examinados, em vez de citados como prova abstrata. A intenção
                é simples: quando uma página afirma que algo foi construído, o visitante precisa ter
                onde conferir.
              </p>
              <p>
                Da mesma forma, a área de skills reúne unidades de trabalho com entrada, saída e
                critério de aceite. Koda-Prospect, Hermes-Sync, Deep-Refactor, Koda-Scribe, RAG-Guard
                e Pix-Collect mostram como esse vocabulário é aplicado em prospecção, comunicação,
                engenharia, conteúdo, segurança e finanças. O catálogo é a ponte entre o que a
                kodaros usa internamente e o que oferece aos clientes.
              </p>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Quatro decisões que não mudam</SectionTitle>
            <Lead className="mb-8">
              Essas decisões orientam tanto um projeto pago quanto uma ferramenta gratuita publicada
              no repositório.
            </Lead>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {decisions.map((item) => (
                <Panel key={item.title}>
                  <PanelTitle>{item.title}</PanelTitle>
                  <PanelText>{item.text}</PanelText>
                  <PanelMeta>{item.meta}</PanelMeta>
                </Panel>
              ))}
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>Como isso chega aos agentes</SectionTitle>
            <Lead className="mb-8">
              A operação de agentes é a extensão natural do que já existe no ecossistema.
            </Lead>
            <div className="prose-copy mb-8 max-w-[72ch] text-[0.9375rem] text-muted">
              <p>
                Um agente só funciona bem quando o processo ao redor dele está claro. Por isso, o
                trabalho começa pelo mapeamento do fluxo real, pela definição de permissões e pela
                escolha de um ponto de revisão. Depois entram as ferramentas, a memória e os critérios
                que permitem dizer se o agente está pronto para operar.
              </p>
              <p>
                Esse mesmo raciocínio aparece na newsletter O Sinal Semanal. A curadoria é operada
                pelo Hermes e revisada por humanos, com a regra de que fonte não confirmada não entra
                na edição. A edição #042, por exemplo, trata da passagem dos prompts mágicos para a
                operação de sistemas, tema que atravessa conceitos, guardrails e avaliação.
              </p>
              <p>
                Quando uma empresa procura a kodaros, o ponto de partida é o problema concreto. Pode
                ser um fluxo manual que consome tempo, um atendimento que demora ou um sistema que
                não acompanha a operação. A resposta pode ser uma automação, um bot, um agente ou um
                sistema novo. A decisão vem do processo, não de um catálogo de soluções.
              </p>
            </div>
            <nav aria-label="Leituras relacionadas" className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/skills" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Catálogo de skills</Link>
              <Link href="/agentes" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Área de agentes</Link>
              <Link href="/servicos" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">Serviços</Link>
              <Link href="/newsletter" className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-muted hover:text-fg">O Sinal Semanal</Link>
            </nav>
            <Callout className="mt-10 text-[0.9375rem]">
              <p>
                Para ver o que foi publicado, comece pelo mostruário de modelos de site e pelas
                ferramentas gratuitas. Para conversar sobre um projeto, use a{" "}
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
