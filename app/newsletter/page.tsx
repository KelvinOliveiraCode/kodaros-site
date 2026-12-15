import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import { formatEditionDate, listEditions } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "O Sinal Semanal",
  description:
    "O Sinal Semanal is the Kodaros newsletter about AI agents, with daily research, verified sources and Saturday publication.",
};

export default function NewsletterPage() {
  const editions = listEditions();
  const [featured, ...rest] = editions;

  return (
    <>
      <section className="pb-10 pt-10 sm:pb-16 sm:pt-16">
        <Wrap>
          <p className="mb-4 text-sm text-muted">
            <T pt="Newsletter da Kodaros" en="Kodaros newsletter" />
          </p>
          <h1 className="mb-6 max-w-[16ch] text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.045em]">
            <T pt="O Sinal Semanal" en="The Weekly Signal" />
          </h1>
          <p className="max-w-[64ch] text-[1.0625rem] text-muted">
            <T
              pt="O que mudou no ecossistema de agentes de IA, com o link de cada afirmação. A pesquisa acontece durante a semana, por agentes e bots, e a edição é revisada e publicada no site todo sábado."
              en="What changed in the AI agent ecosystem, with a link for every claim. Research runs during the week with agents and bots, and the edition is reviewed and published on the site every Saturday."
            />
          </p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5 text-sm">
            <div>
              <dt className="text-muted"><T pt="Pesquisa" en="Research" /></dt>
              <dd className="mt-1 font-bold text-fg">
                <T pt="Diária, durante a semana" en="Daily, during the week" />
              </dd>
            </div>
            <div>
              <dt className="text-muted"><T pt="Publicação" en="Publication" /></dt>
              <dd className="mt-1 font-bold text-fg">
                <T pt="Todos os sábados" en="Every Saturday" />
              </dd>
            </div>
            <div>
              <dt className="text-muted"><T pt="Regra" en="Rule" /></dt>
              <dd className="mt-1 font-bold text-fg">
                <T pt="Link aberto antes de entrar" en="Every link opened before it runs" />
              </dd>
            </div>
          </dl>
        </Wrap>
      </section>

      {featured ? (
        <section className="py-8 sm:py-12">
          <Wrap>
            <article className="rounded-card bg-surface p-6 sm:p-10">
              <p className="text-sm text-muted">
                {featured.kind === "capitulo" ? (
                  <T pt="Comece por aqui" en="Start here" />
                ) : (
                  <T pt="Última edição" en="Latest edition" />
                )}
              </p>
              <h2 className="mt-3 max-w-[26ch] text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.03em]">
                <T pt={featured.title} en={featured.titleEn} />
              </h2>
              <p className="mt-4 max-w-[62ch] text-muted">
                <T pt={featured.summary} en={featured.summaryEn} />
              </p>
              <p className="mt-5 text-sm text-muted">
                <T
                  pt={formatEditionDate(featured.publishedAt, "pt")}
                  en={formatEditionDate(featured.publishedAt, "en")}
                />
              </p>
              <Link
                href={"/newsletter/" + featured.slug}
                className="mt-7 inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink"
              >
                <T pt="Ler agora" en="Read now" />
              </Link>
            </article>
          </Wrap>
        </section>
      ) : null}

      {rest.length > 0 ? (
        <section className="py-8 sm:py-12">
          <Wrap>
            <h2 className="mb-6 text-[1.375rem] font-bold tracking-[-0.03em]">
              <T pt="Edições anteriores" en="Previous editions" />
            </h2>
            <ul className="flex flex-col">
              {rest.map((edition) => (
                <li key={edition.slug}>
                  <Link
                    href={"/newsletter/" + edition.slug}
                    className="flex min-h-11 flex-col gap-1 py-5 text-fg hover:text-muted"
                  >
                    <span className="text-[1.0625rem] font-bold">
                      <T pt={edition.title} en={edition.titleEn} />
                    </span>
                    <span className="text-sm text-muted">
                      <T
                        pt={formatEditionDate(edition.publishedAt, "pt")}
                        en={formatEditionDate(edition.publishedAt, "en")}
                      />
                    </span>
                    <span className="max-w-[68ch] text-sm text-muted">
                      <T pt={edition.summary} en={edition.summaryEn} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      ) : null}

      <section className="py-12 sm:py-20">
        <Wrap>
          <h2 className="mb-4 text-[1.375rem] font-bold tracking-[-0.03em]">
            <T pt="Aviso de nova edição" en="New edition alert" />
          </h2>
          <p className="mb-6 max-w-[62ch] text-muted">
            <T
              pt="A edição sai no site aos sábados. Deixe seu e-mail para entrar na lista de aviso. O envio automático entra no ar quando o provedor de e-mail for configurado. A leitura continua aberta, sem cadastro."
              en="The edition goes live on the site every Saturday. Leave your email to join the alert list. Automatic sending starts when the email provider is configured. Reading stays open, no account needed."
            />
          </p>
          <NewsletterSignup />
        </Wrap>
      </section>
    </>
  );
}
