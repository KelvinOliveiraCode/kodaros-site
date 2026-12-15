import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SKILL_CATALOG, SKILL_PRICE_CENTS } from "../lib/skills.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const mappingPath = path.join(root, "content", "commerce", "hotmart-products.json");
const csvPath = path.join(root, "content", "commerce", "hotmart-products.csv");

const mapping = JSON.parse(readFileSync(mappingPath, "utf8"));
const entries = Array.isArray(mapping.products) ? mapping.products : [];
const bySkill = new Map(entries.map((entry) => [entry.skillId, entry]));

const unknown = entries.filter(
  (entry) => !SKILL_CATALOG.some((skill) => skill.id === entry.skillId),
);
if (unknown.length > 0) {
  console.warn("Mapeamentos sem skill no catálogo:", unknown.map((entry) => entry.skillId).join(", "));
}

function escapeCsv(value) {
  const text = String(value ?? "");
  return '"' + text.replace(/"/g, '""') + '"';
}

const rows = SKILL_CATALOG.map((skill) => {
  const entry = bySkill.get(skill.id);
  return {
    skill_id: skill.id,
    nome: skill.name,
    categoria: skill.category,
    preco_brl: (SKILL_PRICE_CENTS / 100).toFixed(2).replace(".", ","),
    descricao: skill.description,
    hotmart_product_id: entry?.productId ?? "",
    hotmart_ucode: entry?.ucode ?? "",
    checkout_code: entry?.checkoutCode ?? "",
    offer_code: entry?.offerCode ?? "",
    status: entry?.checkoutCode ? "mapeada" : "falta mapear",
  };
});

const header = Object.keys(rows[0]);
const csvContent =
  [header.join(","), ...rows.map((row) => header.map((key) => escapeCsv(row[key])).join(","))].join("\n") + "\n";
writeFileSync(csvPath, csvContent, "utf8");

const mapped = rows.filter((row) => row.status === "mapeada").length;
console.log("Skills no catálogo: " + rows.length);
console.log("Mapeadas na Hotmart: " + mapped);
console.log("Faltando mapear: " + (rows.length - mapped));
console.log("CSV: " + path.relative(root, csvPath));
