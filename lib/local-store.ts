import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { SKILL_BY_ID, type SkillId } from "./skills";
import { SKILL_EN } from "./skills.en";
import { normalizeEmail } from "./security";

export const LOCAL_ENTITLEMENTS_COOKIE = "kodaros_entitlements";

export type LocalUser = {
  id: string;
  email: string;
  passwordHash: string;
};

export type LocalPurchase = {
  email: string;
  skillId: SkillId;
  grantedAt: string;
  provider: "direct" | "stripe" | "hotmart";
  externalId: string;
};

type LocalStoreState = {
  secret: string;
  users: Map<string, LocalUser>;
  subscribers: Set<string>;
  purchases: Map<string, LocalPurchase[]>;
};

const globalForLocal = globalThis as unknown as {
  __kodarosLocalStore?: LocalStoreState;
};

function getStore(): LocalStoreState {
  if (!globalForLocal.__kodarosLocalStore) {
    globalForLocal.__kodarosLocalStore = {
      secret: process.env.SESSION_SECRET || randomBytes(32).toString("hex"),
      users: new Map(),
      subscribers: new Set(),
      purchases: new Map(),
    };
  }
  return globalForLocal.__kodarosLocalStore;
}

export function signPayload(payload: unknown): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = createHmac("sha256", getStore().secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySignedPayload<T>(token: string | undefined | null): T | null {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expected = createHmac("sha256", getStore().secret).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function findLocalUser(email: string): LocalUser | null {
  return getStore().users.get(normalizeEmail(email)) ?? null;
}

export function createLocalUser(email: string, passwordHash: string): LocalUser {
  const normalized = normalizeEmail(email);
  const user: LocalUser = {
    id: crypto.randomUUID(),
    email: normalized,
    passwordHash,
  };
  getStore().users.set(normalized, user);
  return user;
}

export function addLocalSubscriber(email: string): void {
  const store = getStore();
  if (store.subscribers.size >= 10_000) {
    store.subscribers.clear();
  }
  store.subscribers.add(normalizeEmail(email));
}

export function addLocalPurchase(entry: LocalPurchase): void {
  const store = getStore();
  const normalized = normalizeEmail(entry.email);
  const list = store.purchases.get(normalized) ?? [];
  const exists = list.some((item) => item.skillId === entry.skillId);
  if (!exists) {
    store.purchases.set(normalized, [{ ...entry, email: normalized }, ...list]);
  }
}

export function listLocalPurchases(email: string): LocalPurchase[] {
  const normalized = normalizeEmail(email);
  return getStore().purchases.get(normalized) ?? [];
}

export function buildSkillPackageMarkdown(skillId: SkillId, lang: "pt" | "en" = "pt"): string {
  const skill = SKILL_BY_ID.get(skillId);
  const en = SKILL_EN[skillId];
  const name = lang === "en" ? (en?.name ?? skill?.name ?? skillId) : (skill?.name ?? skillId);
  const description = lang === "en"
    ? (en?.description ?? skill?.description ?? "")
    : (skill?.description ?? "");
  const outcome = lang === "en" ? (en?.outcome ?? skill?.outcome ?? "") : (skill?.outcome ?? "");
  const category = skill?.category ?? "Kodaros";

  if (lang === "en") {
    return `# ${name}

Identifier: ${skillId}
Category: ${category}
Publisher: Kodaros

## Purpose
${description}

## Expected Deliverable
${outcome}

## Input Contract
1. Define the real context, target artifact, and constraints before running.
2. Attach only verified files, links, or structured data needed for the task.
3. State which actions require human approval before modifying external systems.

## Execution Protocol
1. Inspect the provided input and list any missing facts or ambiguities before acting.
2. Produce the deliverable strictly grounded in verified inputs without inventing claims or numbers.
3. Run a self-check against the acceptance criteria below before final handoff.

## Operational Guardrails
- Do not fabricate URLs, file paths, metrics, or execution logs.
- Separate verified observations from hypotheses or next steps.
- Pause and request confirmation whenever an action mutates production data or external state.

## Acceptance Criteria
- Output matches the requested deliverable: ${outcome}
- Every factual statement references its source input or verified observation.
- Scope boundaries and unresolved edge cases are explicitly listed.
`;
  }

  return `# ${name}

Identificador: ${skillId}
Categoria: ${category}
Publicador: Kodaros

## Objetivo
${description}

## Entrega Esperada
${outcome}

## Contrato de Entrada
1. Defina o contexto real, o artefato alvo e as restrições antes de executar.
2. Anexe apenas arquivos, links ou dados estruturados necessários para a tarefa.
3. Declare quais ações exigem aprovação humana antes de alterar sistemas externos.

## Protocolo de Execução
1. Inspecione a entrada recebida e aponte fatos ausentes ou ambiguidades antes de agir.
2. Produza a entrega estritamente apoiada nas fontes e nos dados fornecidos, sem inventar métricas ou afirmações.
3. Execute a checagem nos critérios de aceite abaixo antes de entregar o resultado.

## Limites Operacionais
- Não invente URLs, caminhos de arquivo, estatísticas ou registros de execução.
- Separe o que foi verificado do que é hipótese ou próximo passo.
- Interrompa e peça confirmação humana sempre que uma ação alterar dados de produção ou sistemas externos.

## Critérios de Aceite
- A saída corresponde exatamente à entrega esperada: ${outcome}
- Cada afirmação factual aponta para sua fonte de entrada ou observação verificada.
- Limites de escopo e casos não cobertos ficam registrados de forma explícita.
`;
}
