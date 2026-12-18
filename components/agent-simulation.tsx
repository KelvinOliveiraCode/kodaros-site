"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useLang } from "@/components/language";
import { mascotById, type MascotId } from "@/lib/cats";
import { cn } from "@/components/cn";

type WorkflowStep = {
  id: string;
  mascotId: MascotId;
  titlePt: string;
  titleEn: string;
  detailPt: string;
  detailEn: string;
  inputPt: string;
  inputEn: string;
  outputPt: string;
  outputEn: string;
};

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    id: "coleta",
    mascotId: "green",
    titlePt: "Coleta",
    titleEn: "Collection",
    detailPt:
      "A entrada é reunida, a fonte é aberta e o que não abre fica de fora com o motivo registrado.",
    detailEn:
      "The input is gathered, the source is opened, and what does not open stays out with the reason recorded.",
    inputPt: "Solicitação do cliente, links brutos e arquivos do ambiente.",
    inputEn: "Client request, raw links, and environment files.",
    outputPt: "Pacote validado de fontes abertas e itens descartados anotados.",
    outputEn: "Validated packet of opened sources and logged exclusions.",
  },
  {
    id: "execucao",
    mascotId: "crimson",
    titlePt: "Execução",
    titleEn: "Execution",
    detailPt:
      "A tarefa roda com as ferramentas permitidas. Cada chamada de ferramenta deixa rastro.",
    detailEn:
      "The task runs with the allowed tools. Each tool call leaves a trace.",
    inputPt: "Contrato de entrada estruturado e permissões de leitura/escrita.",
    inputEn: "Structured input contract and read/write permissions.",
    outputPt: "Rascunho funcional, código ou resposta pronta para checagem.",
    outputEn: "Working draft, code, or response ready for review.",
  },
  {
    id: "revisao",
    mascotId: "orange",
    titlePt: "Revisão",
    titleEn: "Review",
    detailPt:
      "Uma pessoa confere o resultado contra o critério de aceite antes de qualquer entrega.",
    detailEn:
      "A person checks the result against the acceptance criterion before any delivery.",
    inputPt: "Saída candidata, lista de ferramentas acionadas e limites.",
    inputEn: "Candidate output, called tool log, and permission limits.",
    outputPt: "Aprovação explícita ou pedido de ajuste antes da publicação.",
    outputEn: "Explicit approval or adjustment note prior to release.",
  },
  {
    id: "entrega",
    mascotId: "yellow",
    titlePt: "Entrega",
    titleEn: "Delivery",
    detailPt:
      "O que foi feito, o que ficou pendente e o link da evidência entram no registro.",
    detailEn:
      "What was done, what is still pending, and the evidence link go into the record.",
    inputPt: "Artefato revisado e checklist final aprovado.",
    inputEn: "Reviewed artifact and approved final checklist.",
    outputPt: "Entrega publicada no canal final com histórico auditável.",
    outputEn: "Deliverable published to the final channel with auditable history.",
  },
];

export function AgentSimulation() {
  const lang = useLang();
  const isEn = lang === "en";
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % WORKFLOW_STEPS.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeStep = WORKFLOW_STEPS[activeIndex] ?? WORKFLOW_STEPS[0];
  const activeMascot = mascotById(activeStep.mascotId);
  const progressRatio = (activeIndex + 1) / WORKFLOW_STEPS.length;

  return (
    <div className="rounded-card border border-line bg-surface p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            style={{
              backgroundColor: `${activeMascot.accentHex}1A`,
              borderColor: `${activeMascot.accentHex}55`,
            }}
            className="flex h-10 w-10 items-center justify-center rounded-card border p-1"
          >
            <Image
              src={activeMascot.image}
              alt={activeMascot.name}
              width={36}
              height={36}
              className="h-full w-full rounded-card object-contain transition-transform duration-200"
            />
          </div>
          <div>
            <p className="font-mono text-xs text-muted">
              {isEn ? `Step ${activeIndex + 1} of ${WORKFLOW_STEPS.length} · ` : `Etapa ${activeIndex + 1} de ${WORKFLOW_STEPS.length} · `}
              <span style={{ color: activeMascot.accentHex }} className="font-bold">
                {activeMascot.name}
              </span>
            </p>
            <p className="font-mono text-sm font-bold text-fg">
              {isEn ? activeStep.titleEn : activeStep.titlePt}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((value) => !value)}
            className="inline-flex min-h-10 items-center gap-2 rounded-card border border-line bg-bg px-3.5 font-mono text-xs text-fg transition-colors hover:border-accent hover:bg-surface-strong"
          >
            {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
            <span>
              {isPlaying
                ? isEn
                  ? "Pause cycle"
                  : "Pausar ciclo"
                : isEn
                  ? "Play cycle"
                  : "Simular ciclo"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIndex(0);
            }}
            aria-label={isEn ? "Reset simulation" : "Reiniciar simulação"}
            className="inline-flex min-h-10 w-10 items-center justify-center rounded-card border border-line bg-bg text-muted transition-colors hover:border-accent hover:text-fg"
          >
            <RotateCcw size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-bg">
        <div
          className="h-full w-full origin-left rounded-full transition-transform duration-300 ease-out"
          style={{
            transform: `scaleX(${progressRatio})`,
            backgroundColor: activeMascot.accentHex,
          }}
        />
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {WORKFLOW_STEPS.map((step, index) => {
          const mascot = mascotById(step.mascotId);
          const selected = index === activeIndex;
          return (
            <li key={step.id}>
              <button
                type="button"
                aria-current={selected ? "step" : undefined}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex(index);
                }}
                style={{
                  borderColor: selected ? mascot.accentHex : `${mascot.accentHex}38`,
                  borderTopColor: mascot.accentHex,
                  borderTopWidth: "2px",
                  backgroundColor: selected ? `${mascot.accentHex}16` : undefined,
                }}
                className={cn(
                  "flex h-full w-full flex-col rounded-card border p-5 text-left transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5",
                  selected
                    ? "-translate-y-0.5"
                    : "bg-bg/75 hover:bg-surface-strong/60",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs tabular-nums text-muted">
                    {isEn ? `Step ${index + 1}` : `Etapa ${index + 1}`}
                  </p>
                  <Image
                    src={mascot.image}
                    alt=""
                    width={30}
                    height={30}
                    className={cn(
                      "h-7 w-7 rounded-card object-contain transition-transform duration-200",
                      selected && "scale-110",
                    )}
                  />
                </div>
                <h3 className="mt-3 text-[1.0625rem] font-bold leading-snug text-fg">
                  {isEn ? step.titleEn : step.titlePt}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {isEn ? step.detailEn : step.detailPt}
                </p>
                <p
                  style={{ color: mascot.accentHex }}
                  className="mt-auto pt-4 font-mono text-[0.72rem] font-semibold"
                >
                  {mascot.name}
                </p>
              </button>
            </li>
          );
        })}
      </ol>

      <div
        key={activeStep.id}
        style={{ borderTopColor: activeMascot.accentHex, borderTopWidth: "2px" }}
        className="scene-enter mt-4 grid gap-4 rounded-card border border-line bg-bg p-5 sm:grid-cols-2"
      >
        <div>
          <p className="font-mono text-xs text-muted">
            {isEn ? "Stage input" : "Entrada da etapa"}
          </p>
          <p className="mt-1.5 text-sm text-fg">
            {isEn ? activeStep.inputEn : activeStep.inputPt}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs text-muted">
            {isEn ? "Verifiable output" : "Saída verificável"}
          </p>
          <p className="mt-1.5 text-sm text-fg">
            {isEn ? activeStep.outputEn : activeStep.outputPt}
          </p>
        </div>
      </div>
    </div>
  );
}
