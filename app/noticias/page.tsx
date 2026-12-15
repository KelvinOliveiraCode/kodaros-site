import type { Metadata } from "next";
import Link from "next/link";
import { NewsList } from "@/components/news-list";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import { listNews } from "@/lib/news";

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "Items collected daily by Kodaros agents and bots, with the source opened and a technical summary. The reviewed edition comes out on Saturdays.",
};

export default function NoticiasPage() {
  const itemsPt = listNews("pt");
  const itemsEn = listNews("en");

  return (
    <>
      <section className="pb-10 pt-10 sm:pb-16 sm:pt-16">
        <Wrap>
          <p className="mb-4 text-sm text-muted">
            <T pt="Coleta diária" en="Daily collection" />
          </p>
          <h1 className="mb-6 max-w-[18ch] text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.045em]">
            <T pt="Notícias com fonte aberta" en="News with an open source" />
          </h1>
          <p className="max-w-[64ch] text-[1.0625rem] text-muted">
            <T
              pt={
                <>
                  Cada item abaixo foi aberto e resumido durante a coleta da semana. A edição revisada,
                  com contexto e critério de seleção, sai no sábado em{" "}
                  <Link href="/newsletter" className="text-fg underline decoration-line underline-offset-4">
                    O Sinal Semanal
                  </Link>
                  .
                </>
              }
              en={
                <>
                  Every item below was opened and summarized during the week's collection. The reviewed
                  edition, with context and selection criteria, comes out on Saturday in{" "}
                  <Link href="/newsletter" className="text-fg underline decoration-line underline-offset-4">
                    The Weekly Signal
                  </Link>
                  .
                </>
              }
            />
          </p>
        </Wrap>
      </section>

      <section className="py-8 sm:py-12">
        <Wrap>
          <T block pt={<NewsList items={itemsPt} lang="pt" />} en={<NewsList items={itemsEn} lang="en" />} />
        </Wrap>
      </section>
    </>
  );
}
