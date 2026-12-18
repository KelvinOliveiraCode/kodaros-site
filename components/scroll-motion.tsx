"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/components/cn";

export function ScrollMotion({
  children,
  className,
  yRange = [0, 0],
  xRange = [0, 0],
  scaleRange = [1, 1],
  rotateRange = [0, 0],
  clampToCenter = false,
}: {
  children: ReactNode;
  className?: string;
  yRange?: readonly [number, number];
  xRange?: readonly [number, number];
  scaleRange?: readonly [number, number];
  rotateRange?: readonly [number, number];
  clampToCenter?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const [x0, x1] = xRange;
  const [y0, y1] = yRange;
  const [s0, s1] = scaleRange;
  const [r0, r1] = rotateRange;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const update = () => {
      rafId = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = vh + rect.height;
      // 0 when top hits bottom of viewport, 0.5 around middle, 1 when bottom leaves top
      const raw = total > 0 ? (vh - rect.top) / total : 0.5;
      const clamped = Math.max(0, Math.min(1, raw));
      const t = clampToCenter ? Math.min(1, clamped * 2) : clamped;

      const x = lerp(x0, x1, t);
      const y = lerp(y0, y1, t);
      const s = lerp(s0, s1, t);
      const r = lerp(r0, r1, t);

      node.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)}) rotate(${r.toFixed(2)}deg)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [x0, x1, y0, y1, s0, s1, r0, r1, clampToCenter]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
