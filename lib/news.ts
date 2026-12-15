import { getEdition, listEditions } from "./newsletter";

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

let cache: NewsItem[] | null = null;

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

function parseEdition(slug: string): NewsItem[] {
  const edition = getEdition(slug);
  if (!edition) return [];

  const items: NewsItem[] = [];
  let section = "";

  for (const block of edition.body.split(/\n{2,}/)) {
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
      edition: edition.label,
      date: edition.publishedAt,
    });
  }

  return items;
}

function loadNews(): NewsItem[] {
  if (cache) return cache;

  const byUrl = new Map<string, NewsItem>();
  for (const edition of listEditions()) {
    if (edition.kind !== "edicao") continue;
    for (const item of parseEdition(edition.slug)) {
      const existing = byUrl.get(item.url);
      if (!existing || existing.date < item.date) {
        byUrl.set(item.url, item);
      }
    }
  }

  cache = [...byUrl.values()].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title),
  );
  return cache;
}

export function listNews(limit?: number): NewsItem[] {
  const items = loadNews();
  return typeof limit === "number" ? items.slice(0, limit) : items;
}

export function getNewsItem(id: string): NewsItem | null {
  return loadNews().find((item) => item.id === id) ?? null;
}

export function formatNewsDate(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(date + "T12:00:00-03:00"));
}
