import { T } from "@/components/t";

const steps = [
  {
    title: "Coleta",
    titleEn: "Collection",
    detail: "A entrada é reunida, a fonte é aberta e o que não abre fica de fora com o motivo registrado.",
    detailEn: "The input is gathered, the source is opened, and what does not open stays out with the reason recorded.",
  },
  {
    title: "Execução",
    titleEn: "Execution",
    detail: "A tarefa roda com as ferramentas permitidas. Cada chamada de ferramenta deixa rastro.",
    detailEn: "The task runs with the allowed tools. Each tool call leaves a trace.",
  },
  {
    title: "Revisão",
    titleEn: "Review",
    detail: "Uma pessoa confere o resultado contra o critério de aceite antes de qualquer entrega.",
    detailEn: "A person checks the result against the acceptance criterion before any delivery.",
  },
  {
    title: "Entrega",
    titleEn: "Delivery",
    detail: "O que foi feito, o que ficou pendente e o link da evidência entram no registro.",
    detailEn: "What was done, what is still pending, and the evidence link go into the record.",
  },
];

export function AgentSimulation() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="rounded-card bg-surface p-5">
          <p className="font-mono text-sm text-muted">
            <T pt={"Etapa " + (index + 1)} en={"Step " + (index + 1)} />
          </p>
          <h3 className="mt-2 text-[1.0625rem] font-bold leading-snug">
            <T pt={step.title} en={step.titleEn} />
          </h3>
          <p className="mt-2 text-sm text-muted">
            <T pt={step.detail} en={step.detailEn} />
          </p>
        </li>
      ))}
    </ol>
  );
}
