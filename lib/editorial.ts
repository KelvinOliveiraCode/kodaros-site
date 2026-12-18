export type EditorialAdSlotConfig = {
  id: "cover" | "inline" | "sidebar";
  activeSponsor: {
    sponsorName: string;
    titlePt: string;
    titleEn: string;
    bodyPt: string;
    bodyEn: string;
    ctaPt: string;
    ctaEn: string;
    href: string;
    external?: boolean;
  } | null;
};

// Configure patrocinios ativos ou deixe null para exibir o convite comercial padrao de midia.
export const NEWSLETTER_AD_SLOTS: Record<"cover" | "inline" | "sidebar", EditorialAdSlotConfig> = {
  cover: {
    id: "cover",
    activeSponsor: null,
  },
  inline: {
    id: "inline",
    activeSponsor: null,
  },
  sidebar: {
    id: "sidebar",
    activeSponsor: null,
  },
};

export const PROMO_VIDEO_CONFIG = {
  // Quando exportar o video final no Hyperframes ou Blender, coloque em /public/media/kodaros-promo.mp4 e aponte aqui.
  videoSrc: "",
  posterSrc: "/assets/img/promo-cat-studio.jpg",
  titlePt: "Engenharia Kodaros em movimento",
  titleEn: "Kodaros engineering in motion",
  captionPt:
    "Espaço preparado para os vídeos institucionais e campanhas produzidas em Hyperframes e Blender.",
  captionEn:
    "Showcase space ready for institutional films and campaigns rendered in Hyperframes and Blender.",
};

export type EditionHighlight = {
  id: string;
  section: string;
  excerpt: string;
};

function headingId(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function extractSectionHighlights(markdown: string, limit = 6): EditionHighlight[] {
  const blocks = markdown.split(/\n{2,}/);
  const items: EditionHighlight[] = [];
  let currentSection: string | null = null;

  for (const raw of blocks) {
    const block = raw.trim();
    if (!block) continue;

    if (block.startsWith("## ")) {
      const title = block.slice(3).trim();
      if (title.toLowerCase() !== "conclusões" && title.toLowerCase() !== "conclusions") {
        currentSection = title;
      } else {
        currentSection = null;
      }
      continue;
    }

    if (currentSection && !block.startsWith("#") && !block.startsWith("-") && !block.startsWith("*")) {
      const plain = block
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1")
        .replace(/[*_`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      const firstSentence = /^.*?[.!?](?:\s|$)/.exec(plain)?.[0]?.trim() ?? plain;
      const excerpt =
        firstSentence.length > 170 ? firstSentence.slice(0, 167).trimEnd() + "..." : firstSentence;

      items.push({
        id: headingId(currentSection),
        section: currentSection,
        excerpt,
      });
      currentSection = null;
      if (items.length >= limit) break;
    }
  }

  return items;
}

export function splitMarkdownForAd(markdown: string): { before: string; after: string } {
  const lines = markdown.split("\n");
  const sectionIndices: number[] = [];

  lines.forEach((line, index) => {
    if (/^##\s+/.test(line.trim())) {
      sectionIndices.push(index);
    }
  });

  if (sectionIndices.length < 3) {
    return { before: markdown, after: "" };
  }

  const splitAt = sectionIndices[Math.floor(sectionIndices.length / 2)];
  return {
    before: lines.slice(0, splitAt).join("\n").trim(),
    after: lines.slice(splitAt).join("\n").trim(),
  };
}
