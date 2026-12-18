import type { ContentPage, ContentSection } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { Rich } from "@/components/rich-text";
import { Wrap } from "@/components/wrap";
import { Callout, Lead, SectionTitle } from "@/components/ui/typography";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { VIBRANT_MASCOT_ACCENTS } from "@/lib/cats";
import { cn } from "@/components/cn";

function SectionView({ section, sectionIndex }: { section: ContentSection; sectionIndex: number }) {
  if (section.kind === "prose") {
    return (
      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            {section.title ? <SectionTitle>{section.title}</SectionTitle> : null}
            <div className="prose-copy max-w-[72ch] text-[0.9375rem] text-muted">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>
                  <Rich value={paragraph} />
                </p>
              ))}
            </div>
          </Reveal>
        </Wrap>
      </section>
    );
  }

  if (section.kind === "panels") {
    return (
      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>{section.title}</SectionTitle>
            {section.lead ? (
              <Lead className="mb-8">
                <Rich value={section.lead} />
              </Lead>
            ) : null}
            <div
              className={cn(
                "grid grid-cols-1 gap-3 sm:grid-cols-2",
                section.columns === 3 && "lg:grid-cols-3",
              )}
            >
              {section.items.map((item, index) => {
                const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
                return (
                  <Panel
                    key={index}
                    style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                    className="h-full border border-line hover:border-accent/70"
                  >
                    <PanelTitle href={item.href}>{item.title}</PanelTitle>
                    {item.text ? (
                      <PanelText>
                        <Rich value={item.text} />
                      </PanelText>
                    ) : null}
                    {item.blocks?.map((block, blockIndex) => (
                      <div key={blockIndex}>
                        <PanelMeta style={{ color: accentHex }} className="mb-1 mt-0 font-semibold">
                          {block.label}
                        </PanelMeta>
                        <PanelText>{block.text}</PanelText>
                      </div>
                    ))}
                    {item.meta ? (
                      <PanelMeta style={{ color: accentHex }} className="font-semibold">
                        {item.meta}
                      </PanelMeta>
                    ) : null}
                  </Panel>
                );
              })}
            </div>
          </Reveal>
        </Wrap>
      </section>
    );
  }

  const calloutAccent = VIBRANT_MASCOT_ACCENTS[sectionIndex % VIBRANT_MASCOT_ACCENTS.length];

  return (
    <section className="py-12 sm:py-20">
      <Wrap>
        <Reveal>
          <Callout
            style={{ borderTopColor: calloutAccent, borderTopWidth: "2px" }}
            className="border border-line"
          >
            <div className="prose-copy text-[0.9375rem]">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>
                  <Rich value={paragraph} />
                </p>
              ))}
            </div>
          </Callout>
        </Reveal>
      </Wrap>
    </section>
  );
}

export function ContentPageView({ data }: { data: ContentPage }) {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <h1 className="mx-auto mb-6 max-w-[24ch] font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em] wrap-anywhere">
              {data.title}
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              <Rich value={data.lead} />
            </Lead>
          </Reveal>
        </Wrap>
      </section>
      {data.sections.map((section, index) => (
        <SectionView key={index} section={section} sectionIndex={index} />
      ))}
    </>
  );
}
