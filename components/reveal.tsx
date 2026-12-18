"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/components/cn";

type RevealDirection = "up" | "left" | "right" | "scale";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setState("shown");
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.86) {
      setState("shown");
      return;
    }

    setState("hidden");
  }, []);

  useEffect(() => {
    if (state !== "hidden") return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("shown");
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -64px 0px",
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [state]);

  const revealAttr = state === "idle" ? undefined : state;

  return (
    <div
      ref={ref}
      data-reveal={revealAttr}
      data-direction={direction}
      style={
        delay > 0 && state === "shown"
          ? { transitionDelay: `${Math.round(delay * 1000)}ms` }
          : undefined
      }
      className={cn("scroll-reveal", className)}
    >
      {children}
    </div>
  );
}
