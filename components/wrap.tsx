import type { ReactNode } from "react";
import { cn } from "@/components/cn";

export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("wrap", className)}>{children}</div>;
}
