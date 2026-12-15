import type { MetadataRoute } from "next";
import { agentesPages } from "@/lib/content";
import { SKILL_CATALOG } from "@/lib/skills";
import { listEditions } from "@/lib/newsletter";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/skills",
    "/newsletter",
    "/noticias",
    "/agentes",
    "/servicos",
    "/sobre",
    "/contato",
    "/entrar",
  ];

  return [
    ...routes.map((route) => ({
      url: base + route,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...SKILL_CATALOG.map((skill) => ({
      url: base + "/skills/" + skill.id,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...Object.keys(agentesPages).map((slug) => ({
      url: base + "/agentes/" + slug,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...listEditions().map((edition) => ({
      url: base + "/newsletter/" + edition.slug,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
