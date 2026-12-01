"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/cn";

const steps = [
  { avatar: "/assets/img/cat-orange.png", who: "Koda-Prospect", message: "Enriquecendo leads B2B" },
  { avatar: "/assets/img/cat-blue.png", who: "Hermes-Sync", message: "Abrindo canal com a equipe" },
  { avatar: "/assets/img/cat-purple.png", who: "Deep-Refactor", message: "Revisando o pipeline" },
  { avatar: "/assets/img/cat-green.png", who: "Revisão humana", message: "Aprovando a entrega" },
  { avatar: "/assets/img/cat-yellow.png", who: "Koda-Scribe", message: "Escrevendo o resumo da entrega" },
];

export function AgentSimulation() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(-1);
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));
  const [state, setState] = useState("Prontidão");
  const [running, setRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const run = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setDone(steps.map(() => false));
    setActive(-1);

    if (reduced) {
      setDone(steps.map(() => true));
      setState("Entrega revisada");
      setRunning(false);
      return;
    }

    setRunning(true);
    let index = 0;

    const advance = () => {
      if (index >= steps.length) {
        setActive(-1);
        setState("Entrega revisada");
        setRunning(false);
        return;
      }

      const currentIndex = index;
      setActive(currentIndex);
      setState("Etapa " + (currentIndex + 1) + " de " + steps.length);

      timerRef.current = setTimeout(() => {
        setDone((previous) =>
          previous.map((value, position) => (position === currentIndex ? true : value)),
        );
        index += 1;
        advance();
      }, 1500);
    };

    advance();
  }, [reduced]);

  useEffect(() => {
    if (startedRef.current || !rootRef.current) {
      return;
    }

    startedRef.current = true;

    if (!("IntersectionObserver" in window)) {
      run();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [run]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div>
      <div ref={rootRef} className="rounded-xl border border-line bg-surface p-5 sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="font-mono text-[0.8125rem] tracking-[-0.03em]">Hermes-Sync</span>
          <span aria-live="polite" className="font-mono text-[0.8125rem] tracking-[-0.03em] text-muted">
            {state}
          </span>
        </div>

        <ol className="grid gap-2.5">
          {steps.map((step, index) => {
            const isActive = active === index;
            const isDone = done[index];

            return (
              <li
                key={step.who}
                className={cn(
                  "relative grid min-h-[52px] grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-lg border border-transparent px-3.5 py-3 transition-opacity duration-200 sm:grid-cols-[36px_minmax(120px,180px)_minmax(0,1fr)_auto]",
                  isActive && "border-line bg-bg opacity-100",
                  isDone && "opacity-70",
                  !isActive && !isDone && "opacity-40",
                )}
              >
                <Image
                  src={step.avatar}
                  alt=""
                  width={36}
                  height={36}
                  className="col-start-1 row-start-1 h-9 w-9 rounded-lg object-contain"
                />
                <span className="col-start-2 row-start-1 font-mono text-sm font-semibold tracking-[-0.04em]">
                  {step.who}
                </span>
                <span className="col-start-2 row-start-2 text-sm text-muted sm:col-start-3 sm:row-start-1">
                  {step.message}
                </span>
                <span className="col-start-3 row-start-1 font-mono text-xs text-muted sm:col-start-4">
                  {isDone ? "concluído" : isActive ? "executando" : "aguardando"}
                </span>
                {isActive && !reduced ? (
                  <motion.span
                    aria-hidden="true"
                    className="absolute bottom-1.5 left-3.5 right-3.5 h-0.5 origin-left bg-accent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, ease: "linear" }}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <Button type="button" variant="secondary" onClick={run} disabled={running} className="mt-8">
        Reiniciar simulação
      </Button>
    </div>
  );
}
