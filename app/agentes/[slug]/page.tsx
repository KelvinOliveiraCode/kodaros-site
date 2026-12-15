import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/content-page";
import { T } from "@/components/t";
import { agentesPages } from "@/lib/content";
import { agentesPagesEn } from "@/lib/content.en";

const slugs = Object.keys(agentesPages);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = agentesPages[slug];
  return { title: page ? page.title : "Agentes" };
}

export default async function AgentesSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pt = agentesPages[slug];

  if (!pt) {
    notFound();
  }

  const en = agentesPagesEn[slug] ?? pt;

  return (
    <T block pt={<ContentPageView data={pt} />} en={<ContentPageView data={en} />} />
  );
}
