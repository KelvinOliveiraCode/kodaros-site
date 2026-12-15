import type { ReactNode } from "react";
import { cn } from "@/components/cn";

export function Reveal({
  children,
  className,
  delay: _delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={cn(className)}>{children}</div>;
}
