import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/components/cn";

export function Panel({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <article
      style={style}
      className={cn(
        "group flex min-w-0 flex-col rounded-card bg-surface p-5 transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-surface-strong sm:p-8",
        className,
      )}
    >
      {children}
    </article>
  );
}

export function PanelTitle({
  children,
  href,
  className,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  const classes = cn(
    "mb-3 font-mono text-[1.0625rem] font-semibold leading-tight tracking-[-0.05em]",
    className,
  );

  if (href) {
    return (
      <h3 className={classes}>
        <Link href={href} className="transition-colors duration-150 hover:text-muted">
          {children}
        </Link>
      </h3>
    );
  }

  return <h3 className={classes}>{children}</h3>;
}

export function PanelText({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mb-4 text-[0.9375rem] text-muted last:mb-0", className)}>{children}</p>;
}

export function PanelMeta({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <p
      style={style}
      className={cn("mt-auto font-mono text-[0.75rem] tracking-[-0.03em] text-muted", className)}
    >
      {children}
    </p>
  );
}
