import { getEdition, listEditions, type Lang } from "./newsletter";

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  section: string;
  edition: string;
  date: string;
};

const caches: Record<Lang, NewsItem[] | null> = { pt: null, en: null };

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trimEnd() + "...";
}

function parseEdition(slug: string, lang: Lang): NewsItem[] {
  const edition = getEdition(slug);
  if (!edition) return [];

  const body = lang === "pt" ? edition.body : edition.bodyEn;
  const label = lang === "pt" ? edition.label : edition.labelEn;
  const items: NewsItem[] = [];
  let section = "";

  for (const block of body.split(/\n{2,}/)) {
    const trimmed = block.trim();
    if (trimmed === "") continue;

    if (trimmed.startsWith("## ")) {
      section = trimmed.slice(3).trim();
      continue;
    }
    if (trimmed.startsWith("# ") || trimmed.startsWith("### ")) continue;

    const link = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/.exec(trimmed);
    if (!link) continue;

    const plain = trimmed
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();

    const sentence = /^.*?[.!?](?:\s|$)/.exec(plain)?.[0]?.trim() ?? plain;
    const remainder = plain.startsWith(sentence) ? plain.slice(sentence.length).trim() : plain;

    items.push({
      id: slugify(edition.publishedAt + "-" + sentence),
      title: truncate(sentence, 110),
      summary: truncate(remainder, 320),
      url: link[2],
      source: link[1],
      section,
      edition: label,
      date: edition.publishedAt,
    });
  }

  return items;
}

function loadNews(lang: Lang): NewsItem[] {
  if (caches[lang]) return caches[lang] as NewsItem[];

  const byUrl = new Map<string, NewsItem>();
  for (const edition of listEditions()) {
    if (edition.kind !== "edicao") continue;
    for (const item of parseEdition(edition.slug, lang)) {
      const existing = byUrl.get(item.url);
      if (!existing || existing.date < item.date) {
        byUrl.set(item.url, item);
      }
    }
  }

  caches[lang] = [...byUrl.values()].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title),
  );
  return caches[lang] as NewsItem[];
}

export function listNews(lang: Lang = "pt", limit?: number): NewsItem[] {
  const items = loadNews(lang);
  return typeof limit === "number" ? items.slice(0, limit) : items;
}

export function getNewsItem(id: string): NewsItem | null {
  return [...loadNews("pt"), ...loadNews("en")].find((item) => item.id === id) ?? null;
}

export function formatNewsDate(date: string, lang: Lang = "pt"): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  return new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-US", {
    day: "2-digit",
    month: "short",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(date + "T12:00:00-03:00"));
}
