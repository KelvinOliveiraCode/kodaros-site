import type { Metadata } from "next";
import Link from "next/link";
import { NewsList } from "@/components/news-list";
import { Wrap } from "@/components/wrap";
import { listNews } from "@/lib/news";

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "Itens coletados diariamente pelos agentes e bots da Kodaros, com fonte aberta e resumo técnico. A edição revisada sai aos sábados.",
};

export default function NoticiasPage() {
  const items = listNews();

  return (
    <>
      <section className="pb-10 pt-10 sm:pb-16 sm:pt-16">
        <Wrap>
          <p className="mb-4 text-sm text-muted">Coleta diária</p>
          <h1 className="mb-6 max-w-[18ch] text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.045em]">
            Notícias com fonte aberta
          </h1>
          <p className="max-w-[64ch] text-[1.0625rem] text-muted">
            Cada item abaixo foi aberto e resumido durante a coleta da semana. A edição revisada,
            com contexto e critério de seleção, sai no sábado em{" "}
            <Link href="/newsletter" className="text-fg underline decoration-line underline-offset-4">
              O Sinal Semanal
            </Link>
            .
          </p>
        </Wrap>
      </section>

      <section className="py-8 sm:py-12">
        <Wrap>
          <NewsList items={items} />
        </Wrap>
      </section>
    </>
  );
}
