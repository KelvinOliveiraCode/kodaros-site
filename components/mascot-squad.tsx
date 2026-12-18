"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/language";
import { ScrollParallax } from "@/components/scroll-parallax";
import { AGENT_MASCOTS, type MascotId } from "@/lib/cats";
import { cn } from "@/components/cn";

export function MascotSquad({
  imageSrc = "/assets/img/mascot-squad-workshop.jpg",
}: {
  imageSrc?: string;
}) {
  const lang = useLang();
  const isEn = lang === "en";
  const [selectedId, setSelectedId] = useState<MascotId>("orange");

  const active = AGENT_MASCOTS.find((item) => item.id === selectedId) ?? AGENT_MASCOTS[0];

  return (
    <div className="grid gap-6 rounded-card border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch lg:gap-8">
      <ScrollParallax
        speed={30}
        className="relative min-h-[240px] rounded-card border border-line bg-bg lg:min-h-[390px]"
      >
        <Image
          src={imageSrc}
          alt={
            isEn
              ? "Kodaros cat mascots gathered around the engineering workbench"
              : "Mascotes da Kodaros reunidos ao redor da mesa de engenharia"
          }
          width={1280}
          height={720}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <p className="font-mono text-sm font-bold text-fg">
            {isEn
              ? "Each mascot owns a discipline, a scope, and clear limits"
              : "Cada mascote assume uma disciplina, um escopo e limites claros"}
          </p>
        </div>
      </ScrollParallax>

      <div className="flex flex-col justify-between gap-5">
        <div
          role="tablist"
          aria-label={isEn ? "Kodaros agent roles" : "Papéis dos agentes Kodaros"}
          className="grid grid-cols-4 gap-2 sm:grid-cols-7"
        >
          {AGENT_MASCOTS.map((mascot) => {
            const selected = mascot.id === active.id;
            return (
              <button
                key={mascot.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedId(mascot.id)}
                style={{
                  borderColor: selected ? mascot.accentHex : `${mascot.accentHex}38`,
                  backgroundColor: selected ? `${mascot.accentHex}1C` : undefined,
                }}
                className={cn(
                  "group flex flex-col items-center gap-1.5 rounded-card border px-1.5 py-2.5 text-center transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5",
                  selected ? "-translate-y-0.5" : "bg-bg hover:bg-surface-strong/60",
                )}
              >
                <Image
                  src={mascot.image}
                  alt=""
                  width={44}
                  height={44}
                  className={cn(
                    "h-9 w-9 rounded-card object-contain transition-transform duration-200 sm:h-10 sm:w-10",
                    selected ? "scale-105" : "group-hover:scale-105",
                  )}
                />
                <span
                  style={selected ? { color: mascot.accentHex } : undefined}
                  className="w-full truncate font-mono text-[0.7rem] font-medium text-fg"
                >
                  {mascot.name}
                </span>
              </button>
            );
          })}
        </div>

        <div
          key={active.id}
          role="tabpanel"
          style={{ borderTopColor: active.accentHex, borderTopWidth: "2px" }}
          className="scene-enter flex flex-1 flex-col justify-between rounded-card border border-line bg-bg p-5 sm:p-6"
        >
          <div>
            <div className="flex items-center gap-3.5">
              <div
                style={{
                  backgroundColor: `${active.accentHex}18`,
                  borderColor: `${active.accentHex}50`,
                }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card border p-1"
              >
                <Image
                  src={active.image}
                  alt={active.name}
                  width={48}
                  height={48}
                  className="h-full w-full rounded-card object-contain"
                />
              </div>
              <div>
                <p style={{ color: active.accentHex }} className="font-mono text-sm font-bold">
                  {active.name}
                </p>
                <h3 className="mt-0.5 font-mono text-lg font-bold tracking-[-0.03em] text-fg">
                  {isEn ? active.roleEn : active.rolePt}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {isEn ? active.bioEn : active.bioPt}
            </p>

            <div className="mt-5 rounded-card bg-surface p-3.5 text-xs">
              <p style={{ color: active.accentHex }} className="font-mono font-semibold">
                {isEn ? "Operating contract" : "Contrato de operação"}
              </p>
              <p className="mt-1 text-fg">
                {isEn ? active.contractEn : active.contractPt}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="font-mono text-xs text-muted">
              {isEn ? active.deliverableEn : active.deliverablePt}
            </span>
            <div className="flex flex-wrap gap-4">
              <Link
                href={active.skillsHref}
                className="inline-flex min-h-10 items-center font-mono text-xs font-semibold text-[#DEB04A] transition-opacity hover:opacity-80"
              >
                {isEn ? "Related area" : "Ver área ligada"}
              </Link>
              <Link
                href={active.serviceHref}
                style={{ color: active.accentHex }}
                className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs font-bold transition-opacity hover:opacity-80"
              >
                <span>{isEn ? active.actionEn : active.actionPt}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
