"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, X } from "lucide-react";
import { useLang } from "@/components/language";
import { accentForCategory, catForCategory } from "@/lib/cats";
import { SKILL_PRICE, type Skill } from "@/lib/skills";
import { CATEGORY_EN, SKILL_EN } from "@/lib/skills.en";

const CONTACT_EMAIL = "kodaros01@gmail.com";
const WHATSAPP_NUMBER = "5591920945044";
const WHATSAPP_DISPLAY = "+55 91 92094 5044";

export function SkillCheckoutModal({
  skill,
  open,
  onClose,
}: {
  skill: Skill;
  open: boolean;
  onClose: () => void;
}) {
  const lang = useLang();
  const isEn = lang === "en";
  const titleId = useId();
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  const localizedName = isEn ? (SKILL_EN[skill.id]?.name ?? skill.name) : skill.name;
  const localizedOutcome = isEn ? (SKILL_EN[skill.id]?.outcome ?? skill.outcome) : skill.outcome;
  const localizedCategory = isEn ? (CATEGORY_EN[skill.category] ?? skill.category) : skill.category;
  const accentHex = accentForCategory(skill.category);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || !mounted) return null;

  const orderMessage = isEn
    ? `Hello Kodaros! I would like to buy the skill "${localizedName}" (${skill.id}) for ${SKILL_PRICE}. Please send payment instructions and the skill file.`
    : `Olá Kodaros! Gostaria de comprar a skill "${localizedName}" (${skill.id}) por ${SKILL_PRICE}. Pode me passar os dados para pagamento e o envio do arquivo?`;

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage)}`;
  const emailSubject = isEn
    ? `Skill order: ${localizedName} (${SKILL_PRICE})`
    : `Compra de skill: ${localizedName} (${SKILL_PRICE})`;
  const emailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(orderMessage)}`;

  async function handleCopyMessage() {
    const clipboardText = `${orderMessage}\n\nWhatsApp: ${WHATSAPP_DISPLAY}\nE-mail: ${CONTACT_EMAIL}`;
    try {
      await navigator.clipboard.writeText(clipboardText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
        className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[540px] overflow-y-auto rounded-card border border-line bg-bg p-5 text-fg shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 pb-2">
          <div className="flex items-center gap-3.5">
            <div
              style={{
                backgroundColor: `${accentHex}1A`,
                borderColor: `${accentHex}55`,
              }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card border p-1.5"
            >
              <Image
                src={catForCategory(skill.category)}
                alt=""
                width={40}
                height={40}
                className="h-full w-full rounded-card object-contain"
              />
            </div>
            <div>
              <p style={{ color: accentHex }} className="font-mono text-xs font-semibold">
                {localizedCategory}
              </p>
              <h2 id={titleId} className="mt-1 font-mono text-lg font-bold tracking-[-0.04em] text-fg">
                {localizedName}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? "Close order modal" : "Fechar janela de compra"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-fg"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4 rounded-card bg-surface px-4 py-3">
            <span className="text-sm text-muted">
              {isEn ? "Direct purchase · One-time license" : "Compra direta · Licença única"}
            </span>
            <span style={{ color: accentHex }} className="shrink-0 whitespace-nowrap font-mono text-xl font-bold tabular-nums">
              {SKILL_PRICE}
            </span>
          </div>

          <div
            style={{ borderColor: `${accentHex}55` }}
            className="rounded-card border bg-surface p-4 sm:p-5"
          >
            <p className="text-sm font-bold text-fg">
              {isEn
                ? "How payment and delivery work right now"
                : "Como funciona o pagamento e o envio agora"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {isEn
                ? "Our automated Stripe and Hotmart checkout will open on the site later. For now, choose WhatsApp or email below: you arrange payment directly with our team and receive the complete skill package right there."
                : "O checkout automático no site entrará no ar em breve. Por enquanto, escolha WhatsApp ou e-mail abaixo: você realiza o pagamento diretamente pelo atendimento e recebe o pacote completo da skill por lá."}
            </p>
            <p className="mt-3 pt-2 text-xs text-muted">
              {isEn ? "Included deliverable: " : "Entrega incluída: "}
              <span className="text-fg">{localizedOutcome}</span>
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-2 rounded-card border border-fg bg-fg p-4 text-ink transition-colors hover:bg-[#FFFFFF]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-sm font-bold">
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp</span>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <p className="font-mono text-xs tabular-nums text-ink/80">{WHATSAPP_DISPLAY}</p>
            </a>

            <a
              href={emailHref}
              className="group flex flex-col justify-between gap-2 rounded-card border border-line bg-surface p-4 text-fg transition-colors hover:border-accent hover:bg-surface-strong"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-sm font-bold">
                  <Mail size={16} style={{ color: accentHex }} aria-hidden="true" />
                  <span>{isEn ? "Email" : "E-mail"}</span>
                </span>
                <ArrowUpRight size={15} style={{ color: accentHex }} aria-hidden="true" />
              </div>
              <p className="truncate font-mono text-xs text-muted group-hover:text-fg">
                {CONTACT_EMAIL}
              </p>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex min-h-10 items-center gap-2 rounded-card border border-line bg-surface px-3.5 font-mono text-xs text-fg transition-colors hover:border-accent hover:bg-surface-strong"
            >
              {copied ? (
                <>
                  <Check size={14} style={{ color: "#57AE87" }} aria-hidden="true" />
                  <span>{isEn ? "Message & contacts copied" : "Mensagem e contatos copiados"}</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>{isEn ? "Copy order message" : "Copiar mensagem do pedido"}</span>
                </>
              )}
            </button>

            <Link
              href={`/contato?assunto=skills`}
              onClick={onClose}
              style={{ color: accentHex }}
              className="inline-flex min-h-10 items-center font-mono text-xs font-bold transition-opacity hover:opacity-80"
            >
              {isEn ? "Open contact page" : "Ir para página de contato"}
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
