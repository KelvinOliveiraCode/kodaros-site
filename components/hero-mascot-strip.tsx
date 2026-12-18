"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/language";
import { ScrollMotion } from "@/components/scroll-motion";
import { AGENT_MASCOTS, type MascotId } from "@/lib/cats";
import { cn } from "@/components/cn";

export function HeroMascotStrip() {
  const lang = useLang();
  const isEn = lang === "en";
  const [activeId, setActiveId] = useState<MascotId>("orange");

  const active = AGENT_MASCOTS.find((item) => item.id === activeId) ?? AGENT_MASCOTS[0];

  return (
    <div className="mx-auto mt-10 max-w-[720px]">
      <div
        role="group"
        aria-label={isEn ? "Kodaros agent mascots" : "Mascotes agentes da Kodaros"}
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
      >
        {AGENT_MASCOTS.map((mascot, index) => {
          const selected = mascot.id === active.id;
          const even = index % 2 === 0;
          return (
            <ScrollMotion
              key={mascot.id}
              yRange={even ? [10, -14] : [-8, 12]}
              rotateRange={even ? [-2, 3] : [2, -3]}
            >
              <button
                type="button"
                onMouseEnter={() => setActiveId(mascot.id)}
                onFocus={() => setActiveId(mascot.id)}
                onClick={() => setActiveId(mascot.id)}
                aria-pressed={selected}
                aria-label={
                  isEn
                    ? `${mascot.name}: ${mascot.roleEn}`
                    : `${mascot.name}: ${mascot.rolePt}`
                }
                style={{
                  borderColor: selected ? mascot.accentHex : `${mascot.accentHex}45`,
                  backgroundColor: selected ? `${mascot.accentHex}1F` : `${mascot.accentHex}0C`,
                  animationDelay: `${index * 210}ms`,
                }}
                className={cn(
                  "mascot-float group relative inline-flex h-14 w-14 items-center justify-center rounded-card border p-1.5 transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-1.5 focus-visible:-translate-y-1 sm:h-16 sm:w-16",
                  selected ? "-translate-y-1 opacity-100" : "opacity-90 hover:opacity-100",
                )}
              >
                <Image
                  src={mascot.image}
                  alt={mascot.name}
                  width={52}
                  height={52}
                  className="h-full w-full rounded-card object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </button>
            </ScrollMotion>
          );
        })}
      </div>

      <div
        key={active.id}
        className="scene-enter mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-sm text-muted"
      >
        <span style={{ color: active.accentHex }} className="font-mono font-bold">
          {active.name}
        </span>
        <span aria-hidden="true">·</span>
        <span>{isEn ? active.roleEn : active.rolePt}</span>
        <span aria-hidden="true">·</span>
        <Link
          href={active.serviceHref}
          style={{ color: active.accentHex }}
          className="inline-flex items-center gap-1 font-mono text-xs font-bold transition-opacity hover:opacity-80"
        >
          <span>{isEn ? active.actionEn : active.actionPt}</span>
          <ArrowRight size={12} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
