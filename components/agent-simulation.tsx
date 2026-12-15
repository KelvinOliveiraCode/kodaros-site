const steps = [
  {
    title: "Coleta",
    detail: "A entrada é reunida, a fonte é aberta e o que não abre fica de fora com o motivo registrado.",
  },
  {
    title: "Execução",
    detail: "A tarefa roda com as ferramentas permitidas. Cada chamada de ferramenta deixa rastro.",
  },
  {
    title: "Revisão",
    detail: "Uma pessoa confere o resultado contra o critério de aceite antes de qualquer entrega.",
  },
  {
    title: "Entrega",
    detail: "O que foi feito, o que ficou pendente e o link da evidência entram no registro.",
  },
];

export function AgentSimulation() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="rounded-card bg-surface p-5">
          <p className="font-mono text-sm text-muted">Etapa {index + 1}</p>
          <h3 className="mt-2 text-[1.0625rem] font-bold leading-snug">{step.title}</h3>
          <p className="mt-2 text-sm text-muted">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}
