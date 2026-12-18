import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { T } from "@/components/t";
import { NEWSLETTER_AD_SLOTS } from "@/lib/editorial";
import { cn } from "@/components/cn";

export function EditorialAdSlot({
  variant,
  className,
}: {
  variant: "cover" | "inline" | "sidebar";
  className?: string;
}) {
  const slot = NEWSLETTER_AD_SLOTS[variant];
  const sponsor = slot.activeSponsor;

  if (sponsor) {
    const linkProps = sponsor.external
      ? { target: "_blank", rel: "sponsored noopener noreferrer" }
      : {};

    return (
      <aside
        aria-label="Patrocínio"
        data-ad-slot={variant}
        style={{ borderTopColor: "#DEB04A", borderTopWidth: "2px" }}
        className={cn(
          "rounded-card border border-line bg-surface p-5 sm:p-6",
          variant === "inline" && "my-10",
          className,
        )}
      >
        <h3 className="font-mono text-base font-bold tracking-[-0.03em] text-fg">
          <T pt={sponsor.titlePt} en={sponsor.titleEn} />
        </h3>
        <p className="mt-2 text-sm text-muted">
          <T pt={sponsor.bodyPt} en={sponsor.bodyEn} />
        </p>
        <a
          href={sponsor.href}
          {...linkProps}
          className="mt-4 inline-flex min-h-10 items-center gap-1.5 font-mono text-sm font-bold text-[#DEB04A] transition-opacity hover:opacity-80"
        >
          <T pt={sponsor.ctaPt} en={sponsor.ctaEn} />
          {sponsor.external ? <ArrowUpRight size={14} aria-hidden="true" /> : null}
        </a>
      </aside>
    );
  }

  if (variant === "sidebar") {
    return (
      <aside
        aria-label="Espaço para anunciantes"
        data-ad-slot="sidebar"
        style={{ borderTopColor: "#DEB04A", borderTopWidth: "2px" }}
        className={cn("rounded-card border border-line bg-surface p-5", className)}
      >
        <p className="text-sm font-bold text-fg">
          <T pt="Sua marca nesta edição" en="Your brand in this issue" />
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          <T
            pt="Espaço editorial reservado para anúncios de tecnologia, ferramentas e serviços para desenvolvedores."
            en="Editorial space reserved for developer tools, software, and engineering sponsors."
          />
        </p>
        <Link
          href="/contato?assunto=patrocinio"
          className="mt-4 inline-flex min-h-10 items-center font-mono text-xs font-bold text-[#DEB04A] transition-opacity hover:opacity-80"
        >
          <T pt="Anunciar na newsletter" en="Sponsor this newsletter" />
        </Link>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Espaço editorial de patrocínio"
      data-ad-slot={variant}
      style={{ borderTopColor: "#DEB04A", borderTopWidth: "2px" }}
      className={cn(
        "rounded-card border border-line bg-surface p-5 sm:p-7",
        variant === "inline" && "my-10",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div className="max-w-[58ch]">
          <h3 className="font-mono text-base font-bold tracking-[-0.03em] text-fg">
            <T
              pt="Apresente seu produto técnico na Newsletter Semanal"
              en="Feature your technical product in the Weekly Newsletter"
            />
          </h3>
          <p className="mt-1.5 text-sm text-muted">
            <T
              pt="Inventário editorial para patrocínio direto de edições e blocos nativos lidos por engenheiros e decisores de software."
              en="Editorial inventory for direct issue sponsorships and native placements read by engineers and software leaders."
            />
          </p>
        </div>
        <Link
          href="/contato?assunto=patrocinio"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-card border border-[#DEB04A]/60 bg-bg px-4 font-mono text-sm font-bold text-[#DEB04A] transition-colors hover:border-[#DEB04A] hover:bg-surface-strong"
        >
          <T pt="Reservar espaço" en="Reserve ad slot" />
        </Link>
      </div>
    </aside>
  );
}
