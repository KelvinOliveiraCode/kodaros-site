import fs from "node:fs";
import path from "node:path";

export type Lang = "pt" | "en";

const issuesDir = path.join(process.cwd(), "content", "newsletter", "issues");

type EditionMetaFile = {
  slug: string;
  title: string;
  titleEn?: string;
  summary: string;
  summaryEn?: string;
  publishedAt: string;
  kind?: "capitulo" | "edicao";
  label?: string;
  labelEn?: string;
};

export type NewsletterEdition = {
  slug: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  publishedAt: string;
  kind: "capitulo" | "edicao";
  label: string;
  labelEn: string;
  readingMinutes: number;
  readingMinutesEn: number;
  sourceCount: number;
  sourceCountEn: number;
  translated: boolean;
};

export type NewsletterEditionWithBody = NewsletterEdition & { body: string; bodyEn: string };

type StoredEdition = NewsletterEditionWithBody;

let cache: StoredEdition[] | null = null;

function parseMeta(folder: string): EditionMetaFile | null {
  try {
    const raw = fs.readFileSync(path.join(issuesDir, folder, "meta.json"), "utf8");
    const parsed = JSON.parse(raw) as EditionMetaFile;
    if (!parsed.slug || !parsed.title || !parsed.summary || !parsed.publishedAt) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function readBody(folder: string, file: string): string | null {
  try {
    const text = fs.readFileSync(path.join(issuesDir, folder, file), "utf8").trim();
    return text === "" ? null : text;
  } catch {
    return null;
  }
}

function minutes(body: string): number {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function sources(body: string): number {
  return (body.match(/\]\(https?:/g) ?? []).length;
}

function loadEditions(): StoredEdition[] {
  if (cache) return cache;

  let folders: string[] = [];
  try {
    folders = fs
      .readdirSync(issuesDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
  } catch {
    cache = [];
    return cache;
  }

  const editions: StoredEdition[] = [];
  for (const folder of folders) {
    const meta = parseMeta(folder);
    if (!meta) continue;

    const body = readBody(folder, "final.md");
    if (!body) continue;
    const bodyEn = readBody(folder, "final.en.md");
    const english = bodyEn ?? body;

    editions.push({
      slug: meta.slug,
      title: meta.title,
      titleEn: meta.titleEn ?? meta.title,
      summary: meta.summary,
      summaryEn: meta.summaryEn ?? meta.summary,
      publishedAt: meta.publishedAt,
      kind: meta.kind ?? "edicao",
      label: meta.label ?? folder,
      labelEn: meta.labelEn ?? meta.label ?? folder,
      readingMinutes: minutes(body),
      readingMinutesEn: minutes(english),
      sourceCount: sources(body),
      sourceCountEn: sources(english),
      translated: bodyEn !== null,
      body,
      bodyEn: english,
    });
  }

  editions.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0));
  cache = editions;
  return cache;
}

export function listEditions(): NewsletterEdition[] {
  return loadEditions().map(({ body: _body, bodyEn: _bodyEn, ...meta }) => meta);
}

export function getEdition(slug: string): NewsletterEditionWithBody | null {
  return loadEditions().find((edition) => edition.slug === slug) ?? null;
}

export function getLatestEdition(): NewsletterEdition | null {
  return listEditions()[0] ?? null;
}

export function editionNeighbours(slug: string): {
  previous: NewsletterEdition | null;
  next: NewsletterEdition | null;
} {
  const list = listEditions();
  const index = list.findIndex((edition) => edition.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: list[index + 1] ?? null,
    next: list[index - 1] ?? null,
  };
}

export function formatEditionDate(isoDate: string, lang: Lang = "pt"): string {
  const date = new Date(isoDate + "T12:00:00-03:00");
  return new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-US", {
    dateStyle: "long",
    timeZone: "America/Sao_Paulo",
  }).format(date);
}

export function pickEdition(edition: NewsletterEdition, lang: Lang) {
  return lang === "pt"
    ? {
        title: edition.title,
        summary: edition.summary,
        label: edition.label,
        readingMinutes: edition.readingMinutes,
        sourceCount: edition.sourceCount,
      }
    : {
        title: edition.titleEn,
        summary: edition.summaryEn,
        label: edition.labelEn,
        readingMinutes: edition.readingMinutesEn,
        sourceCount: edition.sourceCountEn,
      };
}
