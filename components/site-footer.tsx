"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/language";
import { Button } from "@/components/ui/button";
import { Wrap } from "@/components/wrap";

const columns = [
  {
    title: { pt: "Produto", en: "Product" },
    links: [
      { href: "/", pt: "Início", en: "Home" },
      { href: "/skills", pt: "Skills", en: "Skills" },
      { href: "/newsletter", pt: "Newsletter", en: "Newsletter" },
      { href: "/agentes", pt: "Agentes", en: "Agents" },
    ],
  },
  {
    title: { pt: "Aprendizado", en: "Learning" },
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
    links: [
      { href: "/servicos", pt: "Serviços", en: "Services" },
      { href: "/sobre", pt: "Sobre", en: "About" },
      { href: "/entrar", pt: "Entrar", en: "Sign in" },
      { href: "/contato", pt: "Contato", en: "Contact" },
    ],
  },
  {
    title: { pt: "Recursos", en: "Resources" },
    links: [
      { href: "/skills", pt: "Catálogo de skills", en: "Skills catalog" },
      { href: "/noticias", pt: "Notícias", en: "News" },
      { href: "/newsletter", pt: "O Sinal Semanal", en: "The Weekly Signal" },
    ],
  },
];

export function SiteFooter() {
  const lang = useLang();
  const t = (value: { pt: string; en: string }) => (lang === "pt" ? value.pt : value.en);

  return (
    <footer className="pt-16 sm:pt-28">
      <Wrap>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(300px,1.6fr)_repeat(4,minmax(0,1fr))] lg:gap-16">
          <div className="max-w-[44ch]">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2.5 font-mono text-xl font-bold tracking-[-0.06em]"
            >
              <Image src="/logo.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
              kodaros
            </Link>
            <p className="mb-8 font-mono text-[clamp(1.25rem,2.4vw,1.875rem)] font-medium leading-[1.22] tracking-[-0.05em]">
              {lang === "pt"
                ? "Agentes que fazem trabalho real. Construímos, publicamos e operamos."
                : "Agents that do real work. We build, publish and operate them."}
            </p>
            <Button asChild variant="primary">
              <Link href="/contato">{lang === "pt" ? "Falar com a kodaros" : "Talk to Kodaros"}</Link>
            </Button>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/kodaros01/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === "pt" ? "Instagram da kodaros" : "Kodaros on Instagram"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-card border border-line transition-colors duration-150 hover:border-accent"
              >
                <Image src="/assets/svg/instagram.svg" alt="" width={20} height={20} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61592338983040"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === "pt" ? "Facebook da kodaros" : "Kodaros on Facebook"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-card border border-line transition-colors duration-150 hover:border-accent"
              >
                <Image src="/assets/svg/facebook.svg" alt="" width={20} height={20} />
              </a>
            </div>
            <p className="mt-4 text-xs text-muted">
              <a href="mailto:kodaros01@gmail.com" className="hover:text-fg">
                kodaros01@gmail.com
              </a>
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title.pt} aria-label={t(column.title)} className="flex flex-col items-start">
              <h2 className="mb-4 font-mono text-xs font-semibold tracking-[0.02em]">{t(column.title)}</h2>
              {column.links.map((link) => (
                <Link
                  key={link.href + column.title.pt}
                  href={link.href}
                  className="inline-flex min-h-[34px] items-center text-sm text-muted transition-colors duration-150 hover:text-fg"
                >
                  {t(link)}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-xs text-muted sm:mt-24">
          <p>© 2026 kodaros. {lang === "pt" ? "Todos os direitos reservados." : "All rights reserved."}</p>
          <p>{lang === "pt" ? "Feito pela kodaros" : "Made by kodaros"}</p>
        </div>
      </Wrap>
    </footer>
  );
}
