"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/language";
import { AGENT_MASCOTS } from "@/lib/cats";
import { Button } from "@/components/ui/button";
import { Wrap } from "@/components/wrap";

const columns = [
  {
    title: { pt: "Produto", en: "Product" },
    accent: "#DEB04A",
    links: [
      { href: "/", pt: "Início", en: "Home" },
      { href: "/skills", pt: "Skills", en: "Skills" },
      { href: "/newsletter", pt: "Newsletter", en: "Newsletter" },
      { href: "/agentes", pt: "Agentes", en: "Agents" },
    ],
  },
  {
    title: { pt: "Aprendizado", en: "Learning" },
    accent: "#57AE87",
    links: [
      { href: "/agentes/conceitos", pt: "Conceitos", en: "Concepts" },
      { href: "/agentes/termos", pt: "Termos", en: "Glossary" },
      { href: "/agentes/aplicacoes", pt: "Aplicações", en: "Applications" },
      { href: "/agentes/ferramentas", pt: "Ferramentas", en: "Tools" },
      { href: "/agentes/guardrails", pt: "Guardrails", en: "Guardrails" },
      { href: "/agentes/avaliacao", pt: "Avaliação", en: "Evaluation" },
    ],
  },
  {
    title: { pt: "Empresa", en: "Company" },
    accent: "#D17042",
    links: [
      { href: "/servicos", pt: "Serviços", en: "Services" },
      { href: "/sobre", pt: "Sobre", en: "About" },
      { href: "/entrar", pt: "Entrar", en: "Sign in" },
      { href: "/contato", pt: "Contato", en: "Contact" },
    ],
  },
  {
    title: { pt: "Recursos", en: "Resources" },
    accent: "#C84B52",
    links: [
      { href: "/skills", pt: "Catálogo de skills", en: "Skills catalog" },
      { href: "/noticias", pt: "Notícias", en: "News" },
      { href: "/newsletter", pt: "Newsletter Semanal", en: "Weekly Newsletter" },
      { href: "https://kodarosmostruario.vercel.app", pt: "Mostruário de sites", en: "Website showcase" },
    ],
  },
];

export function SiteFooter() {
  const lang = useLang();
  const isEn = lang === "en";
  const t = (value: { pt: string; en: string }) => (isEn ? value.en : value.pt);

  return (
    <footer className="pt-16 sm:pt-24">
      <Wrap>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(300px,1.6fr)_repeat(4,minmax(0,1fr))] lg:gap-16">
          <div className="max-w-[44ch]">
            <Link
              href="/"
              className="group mb-8 inline-flex items-center gap-2.5 font-mono text-xl font-bold tracking-[-0.06em]"
            >
              <Image
                src="/logo.png"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 object-contain transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
              />
              kodaros
            </Link>
            <p className="mb-8 font-mono text-[clamp(1.25rem,2.4vw,1.875rem)] font-medium leading-[1.22] tracking-[-0.05em]">
              {isEn
                ? "Agents that do real work. We build, publish and operate them."
                : "Agentes que fazem trabalho real. Construímos, publicamos e operamos."}
            </p>
            <Button asChild variant="primary">
              <Link href="/contato">{isEn ? "Talk to Kodaros" : "Falar com a kodaros"}</Link>
            </Button>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/kodaros01/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={isEn ? "Kodaros on Instagram" : "Instagram da kodaros"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-card border border-line bg-surface transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-[#D17042]"
              >
                <Image src="/assets/svg/instagram.svg" alt="" width={20} height={20} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61592338983040"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={isEn ? "Kodaros on Facebook" : "Facebook da kodaros"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-card border border-line bg-surface transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-[#38A3B8]"
              >
                <Image src="/assets/svg/facebook.svg" alt="" width={20} height={20} />
              </a>
            </div>
            <p className="mt-4 text-sm">
              <a
                href="mailto:kodaros01@gmail.com"
                className="font-mono font-semibold text-[#D17042] transition-opacity hover:opacity-80"
              >
                kodaros01@gmail.com
              </a>
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title.pt} aria-label={t(column.title)} className="flex flex-col items-start">
              <h2
                style={{ color: column.accent }}
                className="mb-4 font-mono text-xs font-bold tracking-[0.02em]"
              >
                {t(column.title)}
              </h2>
              {column.links.map((link) => (
                <Link
                  key={link.href + column.title.pt}
                  href={link.href}
                  className="inline-flex min-h-[34px] items-center text-sm text-muted transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-fg"
                >
                  {t(link)}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-8 text-xs text-muted sm:mt-20">
          <div className="flex flex-wrap items-center gap-2">
            {AGENT_MASCOTS.map((mascot) => (
              <Link
                key={mascot.id}
                href={mascot.serviceHref}
                aria-label={isEn ? `${mascot.name}: ${mascot.roleEn}` : `${mascot.name}: ${mascot.rolePt}`}
                style={{
                  borderColor: `${mascot.accentHex}55`,
                  backgroundColor: `${mascot.accentHex}16`,
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-card border p-1 transition-[transform,border-color] duration-200 hover:-translate-y-1"
              >
                <Image
                  src={mascot.image}
                  alt=""
                  width={24}
                  height={24}
                  className="h-full w-full rounded-card object-contain"
                />
              </Link>
            ))}
          </div>
          <p>© 2026 kodaros. {isEn ? "All rights reserved." : "Todos os direitos reservados."}</p>
          <p>{isEn ? "Made by kodaros" : "Feito pela kodaros"}</p>
        </div>
      </Wrap>
    </footer>
  );
}
