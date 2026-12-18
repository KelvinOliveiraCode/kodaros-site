import { Reveal } from "@/components/reveal";
import { VIBRANT_MASCOT_ACCENTS } from "@/lib/cats";
import { formatNewsDate, type NewsItem } from "@/lib/news";
import type { Lang } from "@/lib/newsletter";

export function NewsList({ items, lang = "pt" }: { items: readonly NewsItem[]; lang?: Lang }) {
  if (items.length === 0) {
    return (
      <p className="max-w-[62ch] text-muted">
        {lang === "pt"
          ? "Nenhuma notícia coletada ainda. A primeira coleta diária aparece aqui assim que for publicada."
          : "No news collected yet. The first daily collection appears here once it is published."}
      </p>
    );
  }

  return (
    <ul className="grid gap-3">
      {items.map((item, index) => {
        const accentHex = VIBRANT_MASCOT_ACCENTS[index % VIBRANT_MASCOT_ACCENTS.length];
        return (
          <li key={item.id}>
            <Reveal delay={(index % 4) * 0.05}>
              <article
                style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                className="rounded-card border border-line bg-surface p-5 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:bg-surface-strong sm:p-6"
              >
                <p style={{ color: accentHex }} className="font-mono text-xs font-semibold">
                  {formatNewsDate(item.date, lang)} · {item.source}
                </p>
                <h3 className="mt-2 max-w-[62ch] text-[1.0625rem] font-bold leading-snug text-fg">
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-muted">
                    {item.title}
                  </a>
                </h3>
                {item.summary ? (
                  <p className="mt-2 line-clamp-3 max-w-[68ch] text-sm text-muted">{item.summary}</p>
                ) : null}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: accentHex }}
                  className="mt-3 inline-flex min-h-10 items-center font-mono text-xs font-bold transition-opacity hover:opacity-80"
                >
                  {lang === "pt" ? "Abrir a fonte" : "Open the source"}
                </a>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
