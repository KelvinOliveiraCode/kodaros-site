import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import mapping from "@/content/commerce/hotmart-products.json";
import { SKILL_BY_ID, isSkillId, type SkillId } from "./skills";

export type HotmartProduct = {
  skillId: string;
  productId?: number;
  ucode?: string;
  checkoutCode: string;
  offerCode?: string;
};

type MappingFile = { products?: unknown };

let products: HotmartProduct[] | null = null;
let bySkill: Map<string, HotmartProduct> | null = null;
let byHotmartId: Map<string, string> | null = null;

function loadProducts(): HotmartProduct[] {
  if (products) return products;
  const raw = (mapping as MappingFile).products;
  const list: HotmartProduct[] = [];

  if (Array.isArray(raw)) {
    for (const entry of raw) {
      if (
        entry &&
        typeof entry === "object" &&
        typeof (entry as HotmartProduct).skillId === "string" &&
        typeof (entry as HotmartProduct).checkoutCode === "string" &&
        SKILL_BY_ID.has((entry as HotmartProduct).skillId)
      ) {
        list.push(entry as HotmartProduct);
      }
    }
  }

  products = list;
  bySkill = new Map(list.map((item) => [item.skillId, item]));
  byHotmartId = new Map();
  for (const item of list) {
    if (item.ucode) byHotmartId.set("ucode:" + item.ucode, item.skillId);
    if (typeof item.productId === "number") byHotmartId.set("id:" + item.productId, item.skillId);
    if (item.offerCode) byHotmartId.set("offer:" + item.offerCode, item.skillId);
  }
  return products;
}

export function hotmartProductFor(skillId: string): HotmartProduct | null {
  loadProducts();
  return bySkill?.get(skillId) ?? null;
}

export function listHotmartProducts(): HotmartProduct[] {
  return [...loadProducts()];
}

export function hotmartCheckoutUrl(skillId: string): string | null {
  const product = hotmartProductFor(skillId);
  if (!product || product.checkoutCode === "") return null;
  const base = "https://pay.hotmart.com/" + encodeURIComponent(product.checkoutCode);
  return product.offerCode ? base + "?off=" + encodeURIComponent(product.offerCode) : base;
}

export function skillIdForHotmartProduct(input: {
  productId?: number;
  ucode?: string;
  offerCode?: string;
}): SkillId | null {
  loadProducts();
  const candidates = [
    input.offerCode ? byHotmartId?.get("offer:" + input.offerCode) : undefined,
    input.ucode ? byHotmartId?.get("ucode:" + input.ucode) : undefined,
    typeof input.productId === "number" ? byHotmartId?.get("id:" + input.productId) : undefined,
  ];
  const candidate = candidates.find((value) => value !== undefined);
  return isSkillId(candidate) ? candidate : null;
}

export function hasHotmartProducts(): boolean {
  return loadProducts().length > 0;
}

export function hasHotmartWebhook(): boolean {
  return Boolean(process.env.HOTMART_HOTTOK);
}

export function verifyHottok(headerValue: string | null): boolean {
  const expected = process.env.HOTMART_HOTTOK;
  if (!expected || !headerValue) return false;
  const given = Buffer.from(headerValue);
  const wanted = Buffer.from(expected);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export const hotmartWebhookSchema = z.object({
  id: z.string().min(1),
  event: z.string().min(1),
  version: z.string().optional(),
  data: z.object({
    product: z.object({
      id: z.number().optional(),
      ucode: z.string().optional(),
      name: z.string().optional(),
    }),
    buyer: z.object({ email: z.email() }),
    purchase: z.object({
      transaction: z.string().min(1),
      status: z.string().min(1),
      approved_date: z.number().optional(),
      price: z
        .object({ value: z.number(), currency_value: z.string().default("BRL") })
        .optional(),
      full_price: z
        .object({ value: z.number(), currency_value: z.string().default("BRL") })
        .optional(),
      offer: z.object({ code: z.string().optional() }).optional(),
    }),
  }),
});

export type HotmartWebhook = z.infer<typeof hotmartWebhookSchema>;

export const HOTMART_PAID_EVENTS = new Set(["PURCHASE_COMPLETE", "PURCHASE_APPROVED"]);
export const HOTMART_PAID_STATUSES = new Set(["APPROVED", "COMPLETE"]);
