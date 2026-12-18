import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/components/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("mb-5 font-mono text-[0.75rem] tracking-[-0.03em] text-muted", className)}>
      {children}
    </p>
  );
}

export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "mb-6 font-mono text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.055em]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("max-w-[62ch] text-muted", className)}>{children}</p>;
}

export function Callout({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <aside
      style={style}
      className={cn(
        "max-w-[72ch] rounded-card bg-surface p-5 text-muted sm:p-7",
        className,
      )}
    >
      {children}
    </aside>
  );
}
