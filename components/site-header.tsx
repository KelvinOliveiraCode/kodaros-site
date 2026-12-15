"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AccountLink } from "@/components/account-link";
import { cn } from "@/components/cn";
import { Button } from "@/components/ui/button";
import { Wrap } from "@/components/wrap";

const links = [
  { href: "/newsletter", label: "Newsletter" },
  { href: "/skills", label: "Skills" },
  { href: "/agentes", label: "Agentes" },
  { href: "/servicos", label: "Serviços" },
  { href: "/sobre", label: "Sobre" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLinkClass = (href: string) =>
    cn(
      "inline-flex min-h-10 items-center px-1.5 font-mono text-[0.8125rem] tracking-[-0.02em] text-muted transition-colors duration-150 hover:text-fg aria-[current=page]:text-fg",
      pathname === href && "text-fg",
    );

  return (
    <header id="topo" className="py-4 sm:py-6">
      <Wrap>
        <div className="flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-3 py-1.5 sm:px-4">
          <Link
            href="/"
            aria-label="kodaros, início"
            className="inline-flex min-h-11 items-center gap-3 whitespace-nowrap font-mono text-base font-bold tracking-[-0.06em]"
          >
            <Image src="/logo.png" alt="" width={30} height={30} className="h-[30px] w-[30px] object-contain" />
            <span>kodaros</span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={navLinkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <AccountLink className={navLinkClass("/entrar")} />
            <Button asChild variant="cta">
              <Link href="/contato">Falar com a kodaros</Link>
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-card border border-line bg-surface lg:hidden"
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </Wrap>

      <nav id="mobile-menu" aria-label="Menu mobile" hidden={!open} className="wrap pb-5 pt-3">
        <div className="flex flex-col">
          <AccountLink className="flex min-h-11 items-center font-mono text-sm text-muted transition-colors duration-150 hover:text-fg" />
          {[...links, { href: "/contato", label: "Contato" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center font-mono text-sm text-muted transition-colors duration-150 hover:text-fg aria-[current=page]:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
