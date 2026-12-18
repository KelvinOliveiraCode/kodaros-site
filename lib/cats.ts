import type { SkillCategory } from "./skills";

export type MascotId =
  | "orange"
  | "green"
  | "yellow"
  | "purple"
  | "crimson"
  | "teal"
  | "blue";

export type AgentMascot = {
  id: MascotId;
  image: string;
  accentHex: string;
  name: string;
  rolePt: string;
  roleEn: string;
  bioPt: string;
  bioEn: string;
  contractPt: string;
  contractEn: string;
  deliverablePt: string;
  deliverableEn: string;
  actionPt: string;
  actionEn: string;
  serviceHref: string;
  skillsHref: string;
  category: SkillCategory;
};

export const AGENT_MASCOTS: readonly AgentMascot[] = [
  {
    id: "orange",
    image: "/assets/img/cat-orange.png",
    accentHex: "#D17042",
    name: "Bento",
    rolePt: "Sistemas e guardrails",
    roleEn: "Systems and guardrails",
    bioPt:
      "Define limites de permissão, valida entradas em APIs e garante revisão humana antes de qualquer ação irreversível.",
    bioEn:
      "Defines permission boundaries, validates API inputs, and enforces human review before any irreversible action.",
    contractPt: "Menor privilégio, registro de falhas e ponto de aprovação.",
    contractEn: "Least privilege, failure logs, and explicit approval gates.",
    deliverablePt: "Softwares sob medida e segurança",
    deliverableEn: "Custom software and security",
    actionPt: "Ver sistemas",
    actionEn: "See systems",
    serviceHref: "/servicos#sistemas",
    skillsHref: "/agentes/guardrails",
    category: "Segurança e confiabilidade",
  },
  {
    id: "green",
    image: "/assets/img/cat-green.png",
    accentHex: "#57AE87",
    name: "Sora",
    rolePt: "Bots e pesquisa de campo",
    roleEn: "Bots and field research",
    bioPt:
      "Opera bots de atendimento durante a semana, confere cada link na origem e separa evidência verificada de ruído.",
    bioEn:
      "Runs support bots throughout the week, verifies every source link directly, and separates checked evidence from noise.",
    contractPt: "Entrada validada, regras de canal e encaminhamento humano.",
    contractEn: "Validated input, channel rules, and human escalation.",
    deliverablePt: "Bots de atendimento e coleta",
    deliverableEn: "Support bots and collection",
    serviceHref: "/servicos#bots",
    actionPt: "Ver bots",
    actionEn: "See bots",
    skillsHref: "/noticias",
    category: "Pesquisa e estratégia",
  },
  {
    id: "yellow",
    image: "/assets/img/cat-yellow.png",
    accentHex: "#DEB04A",
    name: "Otto",
    rolePt: "Automações e integrações",
    roleEn: "Automations and integrations",
    bioPt:
      "Conecta planilhas, CRMs, webhooks e pagamentos em rotinas previsíveis com tratamento claro de falhas.",
    bioEn:
      "Connects spreadsheets, CRMs, webhooks, and payments in predictable routines with clear failure recovery.",
    contractPt: "Rotina monitorada, reenvio seguro e alertas reais.",
    contractEn: "Monitored routine, safe retries, and actionable alerts.",
    deliverablePt: "Automações e fluxos internos",
    deliverableEn: "Automations and workflows",
    actionPt: "Ver automações",
    actionEn: "See automations",
    serviceHref: "/servicos#automacoes",
    skillsHref: "/skills",
    category: "Conteúdo e redação",
  },
  {
    id: "purple",
    image: "/assets/img/cat-purple.png",
    accentHex: "#8D76BD",
    name: "Luma",
    rolePt: "Sites e interfaces",
    roleEn: "Websites and interfaces",
    bioPt:
      "Transforma fluxos complexos em sites rápidos, landing pages diretas e interfaces limpas com revisão visual cuidadosa.",
    bioEn:
      "Turns complex workflows into fast websites, direct landing pages, and clean interfaces with careful visual review.",
    contractPt: "Layout responsivo, copy objetiva e zero ruído visual.",
    contractEn: "Responsive layout, direct copy, and zero visual clutter.",
    deliverablePt: "Sites, landing pages e design",
    deliverableEn: "Websites, landing pages, and UI",
    actionPt: "Ver sites",
    actionEn: "See websites",
    serviceHref: "/servicos#sites",
    skillsHref: "/skills",
    category: "Design e interface",
  },
  {
    id: "crimson",
    image: "/assets/img/cat-crimson.png",
    accentHex: "#C84B52",
    name: "Kira",
    rolePt: "Skills e decisão operacional",
    roleEn: "Skills and operational decisions",
    bioPt:
      "Estrutura pacotes reutilizáveis de trabalho com entrada definida, protocolo claro e critério de aceite verificável.",
    bioEn:
      "Structures reusable work packages with defined inputs, clear protocols, and verifiable acceptance criteria.",
    contractPt: "Entrada enxuta, saída previsível e aceite testado.",
    contractEn: "Lean inputs, predictable outputs, and tested acceptance.",
    deliverablePt: "Skills prontas para o time",
    deliverableEn: "Ready-to-use team skills",
    actionPt: "Explorar skills",
    actionEn: "Explore skills",
    serviceHref: "/skills",
    skillsHref: "/skills",
    category: "Trabalho e decisão",
  },
  {
    id: "teal",
    image: "/assets/img/cat-teal.png",
    accentHex: "#38A3B8",
    name: "Téo",
    rolePt: "Curadoria e Newsletter Semanal",
    roleEn: "Curation and Weekly Newsletter",
    bioPt:
      "Consolida a pesquisa da semana, reabre cada fonte publicada e fecha a edição revisada de sábado da Newsletter Semanal.",
    bioEn:
      "Consolidates weekly research, reopens every cited source, and closes Saturday's reviewed Weekly Newsletter edition.",
    contractPt: "Fato separado de inferência e zero fonte sem abertura.",
    contractEn: "Facts separated from inference and zero unverified links.",
    deliverablePt: "Edição de sábado e mentoria",
    deliverableEn: "Saturday edition and mentoring",
    actionPt: "Ler newsletter",
    actionEn: "Read newsletter",
    serviceHref: "/newsletter",
    skillsHref: "/servicos#mentoria",
    category: "Engenharia e plataforma",
  },
  {
    id: "blue",
    image: "/assets/img/cat-blue.png",
    accentHex: "#4B78B8",
    name: "Nilo",
    rolePt: "Arquitetura de agentes",
    roleEn: "Agent architecture",
    bioPt:
      "Desenha o loop de execução, define quais ferramentas podem ser chamadas e mantém cada passo rastreável do início à entrega.",
    bioEn:
      "Designs the execution loop, defines which tools may be called, and keeps every step traceable from start to delivery.",
    contractPt: "Objetivo claro, memória operacional e critério explícito de parada.",
    contractEn: "Clear goal, operational memory, and explicit stopping criteria.",
    deliverablePt: "Agentes sob medida e plataforma",
    deliverableEn: "Custom agents and platform",
    actionPt: "Ver agentes",
    actionEn: "See agents",
    serviceHref: "/servicos#agentes",
    skillsHref: "/skills",
    category: "Engenharia e plataforma",
  },
] as const;

export const CATEGORY_CAT_MAP: Record<SkillCategory, string> = {
  "Conteúdo e redação": "/assets/img/cat-yellow.png",
  "Pesquisa e estratégia": "/assets/img/cat-green.png",
  "Design e interface": "/assets/img/cat-purple.png",
  "Engenharia e plataforma": "/assets/img/cat-teal.png",
  "Segurança e confiabilidade": "/assets/img/cat-orange.png",
  "Trabalho e decisão": "/assets/img/cat-crimson.png",
};

export const CATEGORY_ACCENT_MAP: Record<SkillCategory, string> = {
  "Conteúdo e redação": "#DEB04A",
  "Pesquisa e estratégia": "#57AE87",
  "Design e interface": "#8D76BD",
  "Engenharia e plataforma": "#38A3B8",
  "Segurança e confiabilidade": "#D17042",
  "Trabalho e decisão": "#C84B52",
};

export const VIBRANT_MASCOT_ACCENTS = [
  "#D17042",
  "#57AE87",
  "#DEB04A",
  "#8D76BD",
  "#C84B52",
  "#38A3B8",
] as const;

export function catForCategory(category: SkillCategory): string {
  return CATEGORY_CAT_MAP[category] ?? "/assets/img/cat-orange.png";
}

export function accentForCategory(category: SkillCategory): string {
  return CATEGORY_ACCENT_MAP[category] ?? "#D17042";
}

export function mascotById(id: MascotId): AgentMascot {
  return AGENT_MASCOTS.find((item) => item.id === id) ?? AGENT_MASCOTS[0];
}
