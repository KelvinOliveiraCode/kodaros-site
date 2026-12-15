import fs from "node:fs";
import path from "node:path";

const issuesDir = path.join(process.cwd(), "content", "newsletter", "issues");

type EditionMetaFile = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  kind?: "capitulo" | "edicao";
  label?: string;
};

export type NewsletterEdition = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  kind: "capitulo" | "edicao";
  label: string;
  readingMinutes: number;
  sourceCount: number;
};

export type NewsletterEditionWithBody = NewsletterEdition & { body: string };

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

    let body = "";
    try {
      body = fs.readFileSync(path.join(issuesDir, folder, "final.md"), "utf8").trim();
    } catch {
      continue;
    }
    if (body === "") continue;

    const words = body.split(/\s+/).filter(Boolean).length;
    const sourceCount = (body.match(/\]\(https?:/g) ?? []).length;

    editions.push({
      slug: meta.slug,
      title: meta.title,
      summary: meta.summary,
      publishedAt: meta.publishedAt,
      kind: meta.kind ?? "edicao",
      label: meta.label ?? folder,
      readingMinutes: Math.max(1, Math.round(words / 220)),
      sourceCount,
      body,
    });
  }

  editions.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0));
  cache = editions;
  return cache;
}

export function listEditions(): NewsletterEdition[] {
  return loadEditions().map(({ body: _body, ...meta }) => meta);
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

export function formatEditionDate(isoDate: string): string {
  const date = new Date(isoDate + "T12:00:00-03:00");
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeZone: "America/Sao_Paulo",
  }).format(date);
}
