import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown, sectionHeadings } from "@/components/markdown";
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

export default async function NewsletterEditionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const edition = getEdition(slug);
  if (!edition) notFound();

  const { previous, next } = editionNeighbours(slug);
  const headings = sectionHeadings(edition.body);

  return (
    <article className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <Link
          href="/newsletter"
          className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg"
        >
          O Sinal Semanal
        </Link>

        <header className="mt-6 max-w-[68ch]">
          <p className="text-sm text-muted">{edition.label}</p>
          <h1 className="mt-3 text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.04em]">
            {edition.title}
          </h1>
          <p className="mt-5 text-[1.0625rem] text-muted">{edition.summary}</p>
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
            <div>
              <dt className="sr-only">Publicado em</dt>
              <dd>{formatEditionDate(edition.publishedAt)}</dd>
            </div>
            <div>
              <dt className="sr-only">Tempo de leitura</dt>
              <dd>{edition.readingMinutes} min de leitura</dd>
            </div>
            {edition.sourceCount > 0 ? (
              <div>
                <dt className="sr-only">Links de fonte</dt>
                <dd>{edition.sourceCount} links de fonte</dd>
              </div>
            ) : null}
          </dl>
        </header>

        {headings.length >= 3 ? (
          <nav aria-label="Seções desta edição" className="mt-12 max-w-[68ch]">
            <h2 className="mb-3 text-sm font-bold text-fg">Nesta edição</h2>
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
        ) : null}

        <div className="mt-12">
          <Markdown source={edition.body.replace(/^#\s+[^\n]+\n+/, "")} />
        </div>

        <nav aria-label="Outras edições" className="mt-16 flex max-w-[68ch] flex-col gap-3 sm:flex-row sm:justify-between">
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
      </Wrap>
    </article>
  );
}
