import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditionToc } from "@/components/edition-toc";
import { EditorialAdSlot } from "@/components/editorial-ad-slot";
import { Markdown, sectionHeadings } from "@/components/markdown";
import { ReadingProgress } from "@/components/reading-progress";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import { splitMarkdownForAd } from "@/lib/editorial";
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

export default async function NewsletterEditionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const edition = getEdition(slug);
  if (!edition) notFound();

  const { previous, next } = editionNeighbours(slug);
  const ptBody = stripTitle(edition.body);
  const enBody = stripTitle(edition.bodyEn);
  const ptHeadings = sectionHeadings(edition.body);
  const enHeadings = sectionHeadings(edition.bodyEn);
  const ptSplit = splitMarkdownForAd(ptBody);
  const enSplit = splitMarkdownForAd(enBody);

  return (
    <>
      <ReadingProgress />
      <article className="pb-16 pt-10 sm:pt-14">
        <Wrap>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
            <Link
              href="/newsletter"
              className="inline-flex min-h-10 items-center font-mono text-xs font-semibold text-[#DEB04A] transition-opacity hover:opacity-80"
            >
              <T pt="Newsletter Semanal" en="Weekly Newsletter" />
            </Link>
            <p className="font-mono text-xs tabular-nums text-muted">
              <T
                pt={`${edition.label} · ${formatEditionDate(edition.publishedAt, "pt")} · ${edition.readingMinutes} min de leitura`}
                en={`${edition.labelEn} · ${formatEditionDate(edition.publishedAt, "en")} · ${edition.readingMinutesEn} min read`}
              />
            </p>
          </div>

          <header className="mt-10 max-w-[72ch]">
            <h1 className="text-[clamp(2.125rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.04em] text-balance">
              <T pt={edition.title} en={edition.titleEn} />
            </h1>
            <p className="mt-6 text-[1.125rem] leading-relaxed text-muted">
              <T pt={edition.summary} en={edition.summaryEn} />
            </p>
            <p className="mt-6 font-mono text-xs tabular-nums text-muted">
              <T
                pt={`${edition.sourceCount > 0 ? edition.sourceCount + " links de fonte verificados · " : ""}Publicação semanal da Kodaros`}
                en={`${edition.sourceCountEn > 0 ? edition.sourceCountEn + " verified source links · " : ""}Kodaros weekly publication`}
              />
            </p>
            {!edition.translated ? (
              <p className="mt-4 text-sm text-muted">
                <T
                  pt="Esta edição está disponível apenas em português."
                  en="This edition is only available in Portuguese."
                />
              </p>
            ) : null}
          </header>

          <div className="mt-10 grid gap-12 pt-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
            <div className="min-w-0">
              <T
                block
                pt={
                  <>
                    <Markdown source={ptSplit.before} leadDropCap />
                    {ptSplit.after ? (
                      <>
                        <EditorialAdSlot variant="inline" />
                        <Markdown source={ptSplit.after} />
                      </>
                    ) : (
                      <EditorialAdSlot variant="inline" />
                    )}
                  </>
                }
                en={
                  <>
                    <Markdown source={enSplit.before} leadDropCap />
                    {enSplit.after ? (
                      <>
                        <EditorialAdSlot variant="inline" />
                        <Markdown source={enSplit.after} />
                      </>
                    ) : (
                      <EditorialAdSlot variant="inline" />
                    )}
                  </>
                }
              />

              <div className="mt-12 pt-6">
                <T
                  block
                  pt={
                    <nav aria-label="Outras edições" className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                      {previous ? (
                        <Link
                          href={"/newsletter/" + previous.slug}
                          className="inline-flex min-h-11 items-center text-sm font-semibold text-[#38A3B8] transition-opacity hover:opacity-80"
                        >
                          Anterior: {previous.title}
                        </Link>
                      ) : (
                        <span />
                      )}
                      {next ? (
                        <Link
                          href={"/newsletter/" + next.slug}
                          className="inline-flex min-h-11 items-center text-sm font-semibold text-[#DEB04A] transition-opacity hover:opacity-80"
                        >
                          Próxima: {next.title}
                        </Link>
                      ) : null}
                    </nav>
                  }
                  en={
                    <nav aria-label="Other editions" className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                      {previous ? (
                        <Link
                          href={"/newsletter/" + previous.slug}
                          className="inline-flex min-h-11 items-center text-sm font-semibold text-[#38A3B8] transition-opacity hover:opacity-80"
                        >
                          Previous: {previous.titleEn}
                        </Link>
                      ) : (
                        <span />
                      )}
                      {next ? (
                        <Link
                          href={"/newsletter/" + next.slug}
                          className="inline-flex min-h-11 items-center text-sm font-semibold text-[#DEB04A] transition-opacity hover:opacity-80"
                        >
                          Next: {next.titleEn}
                        </Link>
                      ) : null}
                    </nav>
                  }
                />
              </div>
            </div>

            <aside className="flex flex-col gap-8 lg:sticky lg:top-24">
              {ptHeadings.length >= 2 || enHeadings.length >= 2 ? (
                <T
                  block
                  pt={
                    <EditionToc
                      headings={ptHeadings}
                      title="Nesta edição"
                      ariaLabel="Seções desta edição"
                    />
                  }
                  en={
                    <EditionToc
                      headings={enHeadings}
                      title="In this issue"
                      ariaLabel="Sections of this issue"
                    />
                  }
                />
              ) : null}

              <EditorialAdSlot variant="sidebar" />
            </aside>
          </div>
        </Wrap>
      </article>
    </>
  );
}
