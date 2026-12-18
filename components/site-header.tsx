"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AccountLink } from "@/components/account-link";
import { LangToggle, useLang } from "@/components/language";
import { cn } from "@/components/cn";

const links = [
  { href: "/newsletter", pt: "Newsletter", en: "Newsletter", color: "#DEB04A" },
  { href: "/skills", pt: "Skills", en: "Skills", color: "#C84B52" },
  { href: "/agentes", pt: "Agentes", en: "Agents", color: "#57AE87" },
  { href: "/servicos", pt: "Serviços", en: "Services", color: "#D17042" },
  { href: "/sobre", pt: "Sobre", en: "About", color: "#8D76BD" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let rafId = 0;

    function updateScroll() {
      rafId = 0;
      setScrolled(window.scrollY > 18);
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    }

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && open) setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  const label = (item: { pt: string; en: string }) => (lang === "pt" ? item.pt : item.en);
  const homeActive = isActive("/");
  const contactActive = isActive("/contato");

  return (
    <header
      id="topo"
      className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div
        className={cn(
          "pointer-events-auto mx-auto flex h-12 w-full max-w-[1200px] items-center justify-between gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-200 lg:w-fit lg:max-w-full",
          scrolled
            ? "border-white/[0.14] bg-[#14161B]/90 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            : "border-white/[0.1] bg-[#181A20]/78 shadow-[0_6px_24px_rgba(0,0,0,0.28)]",
        )}
      >
        <Link
          href="/"
          aria-current={homeActive ? "page" : undefined}
          aria-label={lang === "pt" ? "kodaros, início" : "kodaros, home"}
          className={cn(
            "group inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full pl-1.5 pr-3 font-sans text-sm font-semibold tracking-[-0.02em] transition-colors duration-150",
            homeActive
              ? "bg-white/[0.1] text-fg"
              : "text-fg/90 hover:bg-white/[0.06] hover:text-fg",
          )}
        >
          <Image
            src="/logo.png"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 rounded-full object-contain transition-transform duration-200 ease-out group-hover:scale-105 group-hover:-rotate-6"
          />
          <span>kodaros</span>
        </Link>

        <nav
          aria-label={lang === "pt" ? "Navegação principal" : "Main navigation"}
          className="hidden items-center gap-0.5 lg:flex"
        >
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                style={active ? { color: link.color } : undefined}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3.5 font-sans text-[0.875rem] tracking-[-0.01em] transition-colors duration-150",
                  active
                    ? "bg-white/[0.1] font-semibold"
                    : "font-medium text-fg/75 hover:bg-white/[0.05] hover:text-fg",
                )}
              >
                {label(link)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-0.5 pl-1 lg:flex">
          <AccountLink className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3 font-sans text-[0.875rem] font-medium text-[#38A3B8] transition-colors duration-150 hover:bg-white/[0.06] hover:text-[#56bdd2]" />
          <LangToggle className="inline-flex h-9 min-w-10 shrink-0 items-center justify-center rounded-full px-2.5 font-sans text-[0.8125rem] font-semibold text-[#DEB04A] transition-colors duration-150 hover:bg-white/[0.06] hover:text-[#f0c766]" />
          <Link
            href="/contato"
            aria-current={contactActive ? "page" : undefined}
            className="ml-1 inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-fg px-4 font-sans text-[0.8125rem] font-semibold text-ink transition-colors duration-150 hover:bg-white"
          >
            {lang === "pt" ? "Contato" : "Contact"}
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <LangToggle className="inline-flex h-9 min-w-10 items-center justify-center rounded-full px-2.5 font-sans text-xs font-semibold text-[#DEB04A] transition-colors hover:bg-white/[0.08]" />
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-fg transition-colors hover:bg-white/[0.14]"
          >
            {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={lang === "pt" ? "Menu mobile" : "Mobile menu"}
        hidden={!open}
        className="pointer-events-auto mx-auto mt-2 max-w-[1200px] lg:hidden"
      >
        <div className="flex flex-col gap-1 rounded-2xl border border-white/[0.12] bg-[#16181E]/95 p-2 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                style={active ? { color: link.color } : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-full px-4 font-sans text-sm transition-colors duration-150 hover:bg-white/[0.06]",
                  active ? "bg-white/[0.1] font-semibold" : "font-medium text-fg/80 hover:text-fg",
                )}
              >
                {label(link)}
              </Link>
            );
          })}
          <AccountLink className="flex min-h-11 items-center rounded-full px-4 font-sans text-sm font-medium text-[#38A3B8] transition-colors duration-150 hover:bg-white/[0.06]" />
          <Link
            href="/contato"
            onClick={() => setOpen(false)}
            className="mt-1 flex min-h-11 items-center justify-center rounded-full bg-fg px-4 font-sans text-sm font-semibold text-ink transition-colors hover:bg-white"
          >
            {lang === "pt" ? "Contato" : "Contact"}
          </Link>
        </div>
      </nav>
    </header>
  );
}
