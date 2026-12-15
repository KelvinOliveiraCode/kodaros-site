import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown, sectionHeadings } from "@/components/markdown";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import {
  editionNeighbours,
  formatEditionDate,
  getEdition,
  listEditions,
} from "@/lib/newsletter";

export function generateStaticParams() {
  return listEditions().map((edition) => ({ slug: edition.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const edition = getEdition(slug);
  if (!edition) return { title: "Newsletter" };
  return { title: edition.title, description: edition.summary };
}

function stripTitle(body: string): string {
  return body.replace(/^#\s+[^\n]+\n+/, "");
}

function Toc({
  headings,
  ariaLabel,
}: {
  headings: Array<{ id: string; title: string }>;
  ariaLabel: string;
}) {
  return (
    <nav aria-label={ariaLabel}>
      <h2 className="mb-3 text-sm font-bold text-fg">
        <T pt="Nesta edição" en="In this edition" />
      </h2>
      <ol className="flex flex-col gap-1">
        {headings.map((heading, index) => (
          <li key={heading.id + index}>
            <a
              href={"#" + heading.id}
              className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg"
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default async function NewsletterEditionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const edition = getEdition(slug);
  if (!edition) notFound();

  const { previous, next } = editionNeighbours(slug);
  const ptHeadings = sectionHeadings(edition.body);
  const enHeadings = sectionHeadings(edition.bodyEn);

  return (
    <article className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <Link href="/newsletter" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg">
          <T pt="O Sinal Semanal" en="The Weekly Signal" />
        </Link>

        <header className="mt-6 max-w-[68ch]">
          <p className="text-sm text-muted">
            <T pt={edition.label} en={edition.labelEn} />
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.04em]">
            <T pt={edition.title} en={edition.titleEn} />
          </h1>
          <p className="mt-5 text-[1.0625rem] text-muted">
            <T pt={edition.summary} en={edition.summaryEn} />
          </p>
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
            <div>
              <dt className="sr-only"><T pt="Publicado em" en="Published on" /></dt>
              <dd>
                <T
                  pt={formatEditionDate(edition.publishedAt, "pt")}
                  en={formatEditionDate(edition.publishedAt, "en")}
                />
              </dd>
            </div>
            <div>
              <dt className="sr-only"><T pt="Tempo de leitura" en="Reading time" /></dt>
              <dd>
                <T
                  pt={edition.readingMinutes + " min de leitura"}
                  en={edition.readingMinutesEn + " min read"}
                />
              </dd>
            </div>
            {edition.sourceCount > 0 ? (
              <div>
                <dt className="sr-only"><T pt="Links de fonte" en="Source links" /></dt>
                <dd>
                  <T
                    pt={edition.sourceCount + " links de fonte"}
                    en={edition.sourceCountEn + " source links"}
                  />
                </dd>
              </div>
            ) : null}
          </dl>
          {!edition.translated ? (
            <p className="mt-4 text-sm text-muted">
              <T
                pt="Esta edição está disponível apenas em português."
                en="This edition is only available in Portuguese."
              />
            </p>
          ) : null}
        </header>

        {ptHeadings.length >= 3 || enHeadings.length >= 3 ? (
          <div className="mt-12 max-w-[68ch]">
            <T
              block
              pt={<Toc headings={ptHeadings} ariaLabel="Seções desta edição" />}
              en={<Toc headings={enHeadings} ariaLabel="Sections of this edition" />}
            />
          </div>
        ) : null}

        <div className="mt-12">
          <T
            block
            pt={<Markdown source={stripTitle(edition.body)} />}
            en={<Markdown source={stripTitle(edition.bodyEn)} />}
          />
        </div>

        <div className="mt-16 max-w-[68ch]">
          <T
            block
            pt={
              <nav aria-label="Outras edições" className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                {previous ? (
                  <Link href={"/newsletter/" + previous.slug} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg">
                    Anterior: {previous.title}
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link href={"/newsletter/" + next.slug} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg">
                    Próxima: {next.title}
                  </Link>
                ) : null}
              </nav>
            }
            en={
              <nav aria-label="Other editions" className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                {previous ? (
                  <Link href={"/newsletter/" + previous.slug} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg">
                    Previous: {previous.titleEn}
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link href={"/newsletter/" + next.slug} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg">
                    Next: {next.titleEn}
                  </Link>
                ) : null}
              </nav>
            }
          />
        </div>
      </Wrap>
    </article>
  );
}
