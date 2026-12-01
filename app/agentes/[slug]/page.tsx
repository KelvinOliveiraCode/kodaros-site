import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/content-page";
import { agentesPages } from "@/lib/content";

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
  const page = agentesPages[slug];

  if (!page) {
    notFound();
  }

  return <ContentPageView data={page} />;
}
