"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AccountLink } from "@/components/account-link";
import { LangToggle, useLang } from "@/components/language";
import { cn } from "@/components/cn";
import { Button } from "@/components/ui/button";
import { Wrap } from "@/components/wrap";

const links = [
  { href: "/newsletter", pt: "Newsletter", en: "Newsletter" },
  { href: "/skills", pt: "Skills", en: "Skills" },
  { href: "/agentes", pt: "Agentes", en: "Agents" },
  { href: "/servicos", pt: "Serviços", en: "Services" },
  { href: "/sobre", pt: "Sobre", en: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const lang = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && open) setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLinkClass = (href: string) =>
    cn(
      "inline-flex min-h-10 items-center px-1.5 font-mono text-[0.8125rem] tracking-[-0.02em] text-muted transition-colors duration-150 hover:text-fg aria-[current=page]:text-fg",
      pathname === href && "text-fg",
    );

  const label = (item: { pt: string; en: string }) => (lang === "pt" ? item.pt : item.en);

  return (
    <header id="topo" className="py-4 sm:py-6">
      <Wrap>
        <div className="flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-3 py-1.5 sm:px-4">
          <Link
            href="/"
            aria-label={lang === "pt" ? "kodaros, início" : "kodaros, home"}
            className="inline-flex min-h-11 items-center gap-3 whitespace-nowrap font-mono text-base font-bold tracking-[-0.06em]"
          >
            <Image src="/logo.png" alt="" width={30} height={30} className="h-[30px] w-[30px] object-contain" />
            <span>kodaros</span>
          </Link>

          <nav
            aria-label={lang === "pt" ? "Navegação principal" : "Main navigation"}
            className="hidden items-center gap-1 lg:flex"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={navLinkClass(link.href)}
              >
                {label(link)}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <LangToggle className="inline-flex min-h-10 min-w-10 items-center justify-center font-mono text-[0.8125rem] text-muted hover:text-fg" />
            <AccountLink className={navLinkClass("/entrar")} />
            <Button asChild variant="cta">
              <Link href="/contato">{lang === "pt" ? "Falar com a kodaros" : "Talk to Kodaros"}</Link>
            </Button>
          </div>

          <button
            type="button"
            aria-label={
              open
                ? lang === "pt"
                  ? "Fechar menu"
                  : "Close menu"
                : lang === "pt"
                  ? "Abrir menu"
                  : "Open menu"
            }
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-card border border-line bg-surface lg:hidden"
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </Wrap>

      <nav id="mobile-menu" aria-label={lang === "pt" ? "Menu mobile" : "Mobile menu"} hidden={!open} className="wrap pb-5 pt-3">
        <div className="flex flex-col">
          <LangToggle className="flex min-h-11 items-center font-mono text-sm text-muted hover:text-fg" />
          <AccountLink className="flex min-h-11 items-center font-mono text-sm text-muted transition-colors duration-150 hover:text-fg" />
          {[...links, { href: "/contato", pt: "Contato", en: "Contact" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center font-mono text-sm text-muted transition-colors duration-150 hover:text-fg aria-[current=page]:text-fg"
            >
              {label(link)}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
