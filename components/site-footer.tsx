import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Wrap } from "@/components/wrap";

const columns = [
  {
    label: "Navegação do produto",
    title: "Produto",
    links: [
      { href: "/", label: "Landing" },
      { href: "/skills", label: "Skills" },
      { href: "/newsletter", label: "Newsletter" },
      { href: "/agentes", label: "Agentes" },
    ],
  },
  {
    label: "Aprendizado",
    title: "Aprendizado",
    links: [
      { href: "/agentes/conceitos", label: "Conceitos" },
      { href: "/agentes/termos", label: "Termos" },
      { href: "/agentes/aplicacoes", label: "Aplicações" },
      { href: "/agentes/ferramentas", label: "Ferramentas" },
      { href: "/agentes/guardrails", label: "Guardrails" },
      { href: "/agentes/avaliacao", label: "Avaliação" },
    ],
  },
  {
    label: "Empresa",
    title: "Empresa",
    links: [
      { href: "/servicos", label: "Serviços" },
      { href: "/sobre", label: "Sobre" },
      { href: "/contato", label: "Contato" },
    ],
  },
  {
    label: "Recursos",
    title: "Recursos",
    links: [
      { href: "/skills", label: "Catálogo de skills" },
      { href: "/newsletter", label: "Sinal Semanal" },
    ],
  },
];

export function SiteFooter() {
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
              Agentes que fazem trabalho real. Construímos, publicamos e operamos.
            </p>
            <Button asChild variant="primary">
              <Link href="/contato">Falar com a kodaros</Link>
            </Button>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/kodaros01/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da kodaros"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors duration-150 hover:border-accent"
              >
                <Image src="/assets/svg/instagram.svg" alt="" width={20} height={20} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61592338983040"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da kodaros"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors duration-150 hover:border-accent"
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
            <nav key={column.label} aria-label={column.label} className="flex flex-col items-start">
              <h2 className="mb-4 font-mono text-xs font-semibold tracking-[0.02em]">{column.title}</h2>
              {column.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[34px] items-center text-sm text-muted transition-colors duration-150 hover:text-fg"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line py-6 text-xs text-muted sm:mt-24">
          <p>© 2026 kodaros. Todos os direitos reservados.</p>
          <p className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="inline-block h-[7px] w-[7px] rounded-full bg-status" />
            Operando agentes em produção
          </p>
          <p>Feito pela kodaros</p>
        </div>
      </Wrap>
    </footer>
  );
}
