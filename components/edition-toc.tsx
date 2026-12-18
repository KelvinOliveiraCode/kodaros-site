"use client";

import { useEffect, useState } from "react";
import { cn } from "@/components/cn";

export function EditionToc({
  headings,
  title,
  ariaLabel,
}: {
  headings: Array<{ id: string; title: string }>;
  title: string;
  ariaLabel: string;
}) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav aria-label={ariaLabel} className="rounded-card border border-line bg-surface p-5">
      <h2 className="mb-3 font-mono text-xs font-bold tracking-[0.02em] text-[#DEB04A]">{title}</h2>
      <ul className="flex flex-col gap-1">
        {headings.map((heading, index) => {
          const isActive = activeId === heading.id;
          return (
            <li key={heading.id + index}>
              <a
                href={"#" + heading.id}
                className={cn(
                  "flex min-h-9 items-center rounded-card px-2 py-1.5 text-sm transition-colors duration-150",
                  isActive ? "bg-surface-strong font-bold text-[#DEB04A]" : "text-muted hover:text-fg",
                )}
              >
                {heading.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
