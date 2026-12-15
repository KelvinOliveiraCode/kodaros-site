import Link from "next/link";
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
    <ul className="flex flex-col">
      {items.map((item) => (
        <li key={item.id} className="py-6 first:pt-0 last:pb-0">
          <article>
            <p className="text-sm text-muted">
              {formatNewsDate(item.date, lang)} · {item.source}
            </p>
            <h3 className="mt-2 max-w-[62ch] text-[1.0625rem] font-bold leading-snug">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-muted">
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
              className="mt-3 inline-flex min-h-11 items-center text-sm text-fg underline decoration-line underline-offset-4 hover:decoration-fg"
            >
              {lang === "pt" ? "Abrir a fonte" : "Open the source"}
            </a>
          </article>
        </li>
      ))}
    </ul>
  );
}
