import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EditorialAdSlot } from "@/components/editorial-ad-slot";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { Reveal } from "@/components/reveal";
import { ScrollParallax } from "@/components/scroll-parallax";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import { VIBRANT_MASCOT_ACCENTS } from "@/lib/cats";
import { extractSectionHighlights } from "@/lib/editorial";
import { formatEditionDate, getEdition, listEditions } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "Newsletter Semanal",
  description:
    "Newsletter semanal da Kodaros sobre agentes de IA, modelos e engenharia aplicada, com pesquisa diária, fontes verificadas e publicação aos sábados.",
};

export default function NewsletterPage() {
  const editions = listEditions();
  const [featured, ...rest] = editions;
  const featuredFull = featured ? getEdition(featured.slug) : null;
  const highlightsPt = featuredFull ? extractSectionHighlights(featuredFull.body, 6) : [];
  const highlightsEn = featuredFull ? extractSectionHighlights(featuredFull.bodyEn, 6) : [];

  return (
    <>
      <section className="pb-10 pt-10 sm:pb-14 sm:pt-16">
        <Wrap>
          <Reveal>
            <div className="pb-6">
              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                <div>
                  <h1 className="max-w-[16ch] text-[clamp(2.25rem,4.6vw,3.75rem)] font-bold leading-[1.03] tracking-[-0.045em] text-balance">
                    <T pt="Newsletter Semanal" en="Weekly Newsletter" />
                  </h1>
                  <p className="mt-5 max-w-[58ch] text-[1.0625rem] text-muted">
                    <T
                      pt="O que mudou no ecossistema de agentes de IA, modelos e engenharia, com o link aberto de cada afirmação. Pesquisa diária durante a semana e edição revisada todo sábado."
                      en="What changed across AI agents, models, and applied engineering, with an opened source link for every claim. Daily research during the week and a reviewed edition every Saturday."
                    />
                  </p>
                  <div className="mt-4">
                    <Link
                      href="/noticias"
                      className="inline-flex min-h-10 items-center font-mono text-xs font-semibold text-[#57AE87] transition-opacity hover:opacity-80"
                    >
                      <T pt="Ver coleta diária de notícias" en="Browse daily news collection" />
                    </Link>
                  </div>
                </div>
                <div>
                  <NewsletterSignup />
                </div>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </section>

      {featured ? (
        <section className="py-4 sm:py-8">
          <Wrap>
            <Reveal direction="scale">
              <article
                style={{ borderTopColor: "#DEB04A", borderTopWidth: "2px" }}
                className="grid gap-8 rounded-card border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch"
              >
                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <h2 className="max-w-[22ch] text-[clamp(1.75rem,3.4vw,2.625rem)] font-bold leading-[1.08] tracking-[-0.035em] text-balance">
                      <T pt={featured.title} en={featured.titleEn} />
                    </h2>
                    <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted">
                      <T pt={featured.summary} en={featured.summaryEn} />
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-xs tabular-nums text-muted">
                      <T
                        pt={`${formatEditionDate(featured.publishedAt, "pt")} · ${featured.readingMinutes} min de leitura · ${featured.sourceCount} fontes verificadas`}
                        en={`${formatEditionDate(featured.publishedAt, "en")} · ${featured.readingMinutesEn} min read · ${featured.sourceCountEn} verified sources`}
                      />
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link
                        href={"/newsletter/" + featured.slug}
                        className="inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink transition-colors hover:bg-[#FFFFFF]"
                      >
                        <T pt="Ler edição completa" en="Read full issue" />
                      </Link>
                      <Link
                        href="/contato?assunto=patrocinio"
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-[#DEB04A] transition-opacity hover:opacity-80"
                      >
                        <T pt="Anunciar nesta edição" en="Sponsor this issue" />
                      </Link>
                    </div>
                  </div>
                </div>

                <ScrollParallax
                  speed={28}
                  className="h-full min-h-[240px] rounded-card border border-line bg-bg"
                >
                  <Image
                    src="/assets/img/newsletter-cat-editorial.jpg"
                    alt="Mascote Kodaros junto às páginas da Newsletter Semanal"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                    priority
                  />
                </ScrollParallax>
              </article>
            </Reveal>
          </Wrap>
        </section>
      ) : null}

      <section className="py-6 sm:py-8">
        <Wrap>
          <Reveal>
            <EditorialAdSlot variant="cover" />
          </Reveal>
        </Wrap>
      </section>

      {featured && (highlightsPt.length > 0 || highlightsEn.length > 0) ? (
        <section className="py-10 sm:py-14">
          <Wrap>
            <Reveal>
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="font-mono text-xl font-bold tracking-[-0.03em]">
                  <T pt="Cadernos desta edição" en="Sections in this issue" />
                </h2>
                <Link
                  href={"/newsletter/" + featured.slug}
                  className="inline-flex min-h-10 items-center text-sm font-semibold text-[#38A3B8] transition-opacity hover:opacity-80"
                >
                  <T pt="Abrir leitura integral" en="Open full reading view" />
                </Link>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {highlightsPt.map((item, index) => {
                const enItem = highlightsEn[index] ?? item;
                const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
                return (
                  <Reveal key={item.id} delay={index * 0.05} className="h-full">
                    <Link
                      href={`/newsletter/${featured.slug}#${item.id}`}
                      style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                      className="flex h-full flex-col justify-between rounded-card border border-line bg-surface p-5 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-strong sm:p-6"
                    >
                      <div>
                        <h3 className="font-mono text-[1.0625rem] font-bold leading-snug tracking-[-0.03em] text-fg">
                          <T pt={item.section} en={enItem.section} />
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          <T pt={item.excerpt} en={enItem.excerpt} />
                        </p>
                      </div>
                      <span style={{ color: accentHex }} className="mt-5 font-mono text-xs font-semibold">
                        <T pt="Ir para o caderno" en="Jump to section" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </Wrap>
        </section>
      ) : null}

      {rest.length > 0 ? (
        <section className="py-10 sm:py-14">
          <Wrap>
            <Reveal>
              <h2 className="mb-6 font-mono text-xl font-bold tracking-[-0.03em]">
                <T pt="Arquivo editorial" en="Editorial archive" />
              </h2>
              <ul className="flex flex-col gap-3">
                {rest.map((edition, index) => {
                  const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
                  return (
                    <li key={edition.slug}>
                      <Link
                        href={"/newsletter/" + edition.slug}
                        style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                        className="grid gap-2 rounded-card border border-line bg-surface p-5 transition-[transform,border-color,background-color] duration-150 hover:-translate-y-0.5 hover:border-accent/70 hover:bg-surface-strong sm:p-6 md:grid-cols-[200px_1fr_auto] md:items-baseline md:gap-8"
                      >
                        <span className="font-mono text-xs tabular-nums text-muted">
                          <T
                            pt={formatEditionDate(edition.publishedAt, "pt")}
                            en={formatEditionDate(edition.publishedAt, "en")}
                          />
                        </span>
                        <div>
                          <span className="block text-[1.0625rem] font-bold text-fg">
                            <T pt={edition.title} en={edition.titleEn} />
                          </span>
                          <span className="mt-1.5 block max-w-[66ch] text-sm text-muted">
                            <T pt={edition.summary} en={edition.summaryEn} />
                          </span>
                        </div>
                        <span style={{ color: accentHex }} className="font-mono text-xs font-semibold tabular-nums">
                          <T
                            pt={`${edition.readingMinutes} min · ${edition.sourceCount} fontes`}
                            en={`${edition.readingMinutesEn} min · ${edition.sourceCountEn} sources`}
                          />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </Wrap>
        </section>
      ) : null}
    </>
  );
}
