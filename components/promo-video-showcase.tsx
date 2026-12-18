"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useLang } from "@/components/language";
import { PROMO_VIDEO_CONFIG } from "@/lib/editorial";
import { cn } from "@/components/cn";

type ReelChapter = {
  id: string;
  accentHex: string;
  labelPt: string;
  labelEn: string;
  titlePt: string;
  titleEn: string;
  summaryPt: string;
  summaryEn: string;
  image: string;
  href: string;
};

const REEL_CHAPTERS: readonly ReelChapter[] = [
  {
    id: "studio",
    accentHex: "#D17042",
    labelPt: "Serviços técnicos",
    labelEn: "Engineering services",
    titlePt: "Agentes, bots e sistemas desenhados para operação real",
    titleEn: "Agents, bots, and systems built for real operations",
    summaryPt:
      "Construímos tecnologia sob medida combinando interfaces web rápidas, automações confiáveis e revisão humana onde a decisão importa.",
    summaryEn:
      "We build tailored technology combining fast web interfaces, reliable automations, and human review where decisions matter.",
    image: PROMO_VIDEO_CONFIG.posterSrc,
    href: "/servicos",
  },
  {
    id: "squad",
    accentHex: "#57AE87",
    labelPt: "Equipe de agentes",
    labelEn: "Agent team",
    titlePt: "Cada agente tem escopo, ferramenta e limite definido",
    titleEn: "Each agent has a defined scope, toolset, and boundary",
    summaryPt:
      "Bento, Sora, Otto, Luma, Kira, Téo e Nilo representam nossas frentes práticas: sistemas seguros, bots, automações, interfaces, skills, curadoria e arquitetura.",
    summaryEn:
      "Bento, Sora, Otto, Luma, Kira, Téo, and Nilo represent our practical tracks: safe systems, bots, automations, interfaces, skills, curation, and architecture.",
    image: "/assets/img/mascot-squad-workshop.jpg",
    href: "/agentes",
  },
  {
    id: "skills",
    accentHex: "#C84B52",
    labelPt: "Skills modulares",
    labelEn: "Modular skills",
    titlePt: "Unidades de trabalho prontas para executar no seu time",
    titleEn: "Work units ready to run inside your team",
    summaryPt:
      "Pacotes digitais com contrato de entrada, protocolo e critérios de aceite verificáveis, disponíveis via contato direto por WhatsApp ou e-mail.",
    summaryEn:
      "Digital packages with input contracts, protocols, and verifiable acceptance criteria, available via direct WhatsApp or email contact.",
    image: "/assets/img/skills-cat-modular.jpg",
    href: "/skills",
  },
  {
    id: "newsletter",
    accentHex: "#DEB04A",
    labelPt: "Newsletter Semanal",
    labelEn: "Weekly Newsletter",
    titlePt: "Curadoria editorial com fontes abertas todo sábado",
    titleEn: "Editorial curation with opened sources every Saturday",
    summaryPt:
      "Coleta diária durante a semana e edição técnica preparada para leitores e patrocinadores de tecnologia.",
    summaryEn:
      "Daily collection throughout the week and a technical edition built for readers and technology sponsors.",
    image: "/assets/img/newsletter-cat-editorial.jpg",
    href: "/newsletter",
  },
];

export function PromoVideoShowcase() {
  const lang = useLang();
  const isEn = lang === "en";
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);

  const chapter = REEL_CHAPTERS[activeIndex] ?? REEL_CHAPTERS[0];
  const hasVideo = PROMO_VIDEO_CONFIG.videoSrc.trim() !== "";

  useEffect(() => {
    if (!autoplay || hasVideo) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setAutoplay(false);
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % REEL_CHAPTERS.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [autoplay, hasVideo]);

  return (
    <div
      style={{ borderTopColor: chapter.accentHex, borderTopWidth: "2px" }}
      className="rounded-card border border-line bg-surface p-4 transition-colors duration-300 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={isEn ? "Showcase chapters" : "Capítulos da apresentação"}
          className="flex flex-wrap gap-2"
        >
          {REEL_CHAPTERS.map((item, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveIndex(idx);
                  setAutoplay(false);
                }}
                style={{
                  borderColor: active ? item.accentHex : `${item.accentHex}38`,
                  backgroundColor: active ? `${item.accentHex}1A` : undefined,
                  color: active ? item.accentHex : undefined,
                }}
                className={cn(
                  "min-h-9 rounded-card border px-3 font-mono text-xs font-semibold transition-colors whitespace-nowrap",
                  active ? "" : "bg-bg text-muted hover:text-fg",
                )}
              >
                {isEn ? item.labelEn : item.labelPt}
              </button>
            );
          })}
        </div>

        <p style={{ color: chapter.accentHex }} className="font-mono text-xs font-bold tabular-nums">
          {activeIndex + 1} / {REEL_CHAPTERS.length}
        </p>
      </div>

      <div className="overflow-hidden rounded-card border border-line bg-bg sm:relative sm:aspect-video">
        {hasVideo ? (
          <video
            src={PROMO_VIDEO_CONFIG.videoSrc}
            poster={PROMO_VIDEO_CONFIG.posterSrc}
            controls
            playsInline
            preload="metadata"
            className="aspect-video h-full w-full object-cover"
          />
        ) : (
          <>
            <div className="relative aspect-video w-full sm:h-full">
              <Image
                key={chapter.id}
                src={chapter.image}
                alt={isEn ? chapter.titleEn : chapter.titlePt}
                width={1280}
                height={720}
                className="scene-enter h-full w-full object-cover"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            </div>
            <div className="flex flex-col gap-3 p-4 sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div key={chapter.id + "-copy"} className="scene-enter max-w-[62ch]">
                <h3 className="font-mono text-lg font-bold leading-snug tracking-[-0.03em] text-fg sm:text-2xl">
                  {isEn ? chapter.titleEn : chapter.titlePt}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {isEn ? chapter.summaryEn : chapter.summaryPt}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setAutoplay((value) => !value)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-card border border-fg bg-fg px-4 text-sm font-bold text-ink transition-colors hover:bg-[#FFFFFF]"
                >
                  {autoplay ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                  <span>
                    {autoplay
                      ? isEn
                        ? "Pause reel"
                        : "Pausar cenas"
                      : isEn
                        ? "Play reel"
                        : "Reproduzir cenas"}
                  </span>
                </button>
                <Link
                  href={chapter.href}
                  style={{ borderColor: chapter.accentHex, color: chapter.accentHex }}
                  className="inline-flex min-h-11 items-center rounded-card border bg-surface/95 px-4 text-sm font-bold transition-colors hover:bg-surface-strong"
                >
                  {isEn ? "Explore" : "Explorar"}
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
