import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { Wrap } from "@/components/wrap";
import { formatEditionDate, listEditions } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "O Sinal Semanal",
  description:
    "O Sinal Semanal é a newsletter da Kodaros sobre agentes de IA, com pesquisa diária, fontes verificadas e publicação aos sábados.",
};

export default function NewsletterPage() {
  const editions = listEditions();
  const [featured, ...rest] = editions;

  return (
    <>
      <section className="pb-10 pt-10 sm:pb-16 sm:pt-16">
        <Wrap>
          <p className="mb-4 text-sm text-muted">Newsletter da Kodaros</p>
          <h1 className="mb-6 max-w-[16ch] text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.045em]">
            O Sinal Semanal
          </h1>
          <p className="max-w-[64ch] text-[1.0625rem] text-muted">
            O que mudou no ecossistema de agentes de IA, com o link de cada afirmação. A pesquisa
            acontece durante a semana, por agentes e bots, e a edição é revisada e publicada no site
            todo sábado.
          </p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5 text-sm">
            <div>
              <dt className="text-muted">Pesquisa</dt>
              <dd className="mt-1 font-bold text-fg">Diária, durante a semana</dd>
            </div>
            <div>
              <dt className="text-muted">Publicação</dt>
              <dd className="mt-1 font-bold text-fg">Todos os sábados</dd>
            </div>
            <div>
              <dt className="text-muted">Regra</dt>
              <dd className="mt-1 font-bold text-fg">Link aberto antes de entrar</dd>
            </div>
          </dl>
        </Wrap>
      </section>

      {featured ? (
        <section className="py-8 sm:py-12">
          <Wrap>
            <article className="rounded-card bg-surface p-6 sm:p-10">
              <p className="text-sm text-muted">
                {featured.kind === "capitulo" ? "Comece por aqui" : "Última edição"}
              </p>
              <h2 className="mt-3 max-w-[26ch] text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.03em]">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-[62ch] text-muted">{featured.summary}</p>
              <p className="mt-5 text-sm text-muted">{formatEditionDate(featured.publishedAt)}</p>
              <Link
                href={"/newsletter/" + featured.slug}
                className="mt-7 inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink"
              >
                Ler agora
              </Link>
            </article>
          </Wrap>
        </section>
      ) : null}

      {rest.length > 0 ? (
        <section className="py-8 sm:py-12">
          <Wrap>
            <h2 className="mb-6 text-[1.375rem] font-bold tracking-[-0.03em]">Edições anteriores</h2>
            <ul className="flex flex-col">
              {rest.map((edition) => (
                <li key={edition.slug}>
                  <Link
                    href={"/newsletter/" + edition.slug}
                    className="flex min-h-11 flex-col gap-1 py-5 text-fg hover:text-muted"
                  >
                    <span className="text-[1.0625rem] font-bold">{edition.title}</span>
                    <span className="text-sm text-muted">{formatEditionDate(edition.publishedAt)}</span>
                    <span className="max-w-[68ch] text-sm text-muted">{edition.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      ) : null}

      <section className="py-12 sm:py-20">
        <Wrap>
          <h2 className="mb-4 text-[1.375rem] font-bold tracking-[-0.03em]">Aviso de nova edição</h2>
          <p className="mb-6 max-w-[62ch] text-muted">
            A edição sai no site aos sábados. Deixe seu e-mail para entrar na lista de aviso. O envio
            automático entra no ar quando o provedor de e-mail for configurado. A leitura continua
            aberta, sem cadastro.
          </p>
          <NewsletterSignup />
        </Wrap>
      </section>
    </>
  );
}
