"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/language";

const TOPICS = [
  { id: "agentes", pt: "Agentes sob medida", en: "Custom agents", accent: "#C84B52" },
  { id: "bots", pt: "Bots de atendimento e operação", en: "Support and workflow bots", accent: "#57AE87" },
  { id: "sites", pt: "Sites e landing pages", en: "Websites and landing pages", accent: "#8D76BD" },
  { id: "sistemas", pt: "Softwares e sistemas sob medida", en: "Custom software and systems", accent: "#D17042" },
  { id: "automacoes", pt: "Automações e integrações", en: "Automations and integrations", accent: "#DEB04A" },
  { id: "skills", pt: "Skills personalizadas", en: "Custom skills", accent: "#38A3B8" },
  { id: "patrocinio", pt: "Patrocínio na newsletter", en: "Newsletter sponsorship", accent: "#DEB04A" },
] as const;

export function ContactForm() {
  const lang = useLang();
  const isEn = lang === "en";
  const params = useSearchParams();
  const assuntoParam = params.get("assunto");

  const [topic, setTopic] = useState<string>("agentes");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    if (assuntoParam && TOPICS.some((item) => item.id === assuntoParam)) {
      setTopic(assuntoParam);
    }
  }, [assuntoParam]);

  const selectedTopic = TOPICS.find((item) => item.id === topic) ?? TOPICS[0];
  const topicLabel = isEn ? selectedTopic.en : selectedTopic.pt;

  function buildBody(): string {
    const lines = [
      `${isEn ? "Topic" : "Assunto"}: ${topicLabel}`,
      `${isEn ? "Contact email" : "E-mail para retorno"}: ${email}`,
      "",
      details.trim() || (isEn ? "Describe your project here." : "Descreva o projeto aqui."),
    ];
    return lines.join("\n");
  }

  function handleOpenEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`[kodaros] ${topicLabel}`);
    const body = encodeURIComponent(buildBody());
    window.location.href = `mailto:kodaros01@gmail.com?subject=${subject}&body=${body}`;
  }

  function buildWhatsAppUrl(): string {
    const text = encodeURIComponent(
      isEn
        ? `Hello Kodaros! Topic: ${topicLabel}. ${email ? `My email: ${email}. ` : ""}${details.trim()}`
        : `Olá Kodaros! Assunto: ${topicLabel}. ${email ? `Meu e-mail: ${email}. ` : ""}${details.trim()}`,
    );
    return `https://wa.me/5591920945044?text=${text}`;
  }

  return (
    <form onSubmit={handleOpenEmail} className="flex max-w-[680px] flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-bold text-fg">
          {isEn ? "What do you want to build or sponsor?" : "O que você quer construir ou anunciar?"}
        </span>
        <div role="group" aria-label={isEn ? "Project type" : "Tipo de projeto"} className="flex flex-wrap gap-2">
          {TOPICS.map((item) => {
            const active = topic === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(item.id)}
                style={{
                  borderColor: active ? item.accent : `${item.accent}40`,
                  backgroundColor: active ? `${item.accent}1A` : undefined,
                  color: active ? item.accent : undefined,
                }}
                className="min-h-10 rounded-card border bg-surface px-3.5 text-sm font-medium text-muted transition-colors hover:text-fg"
              >
                {isEn ? item.en : item.pt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contato-email" className="text-sm font-bold text-fg">
          {isEn ? "Your email" : "Seu e-mail"}
        </label>
        <input
          id="contato-email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={isEn ? "you@company.com" : "voce@empresa.com"}
          autoComplete="email"
          required
          className="min-h-12 rounded-card border border-line bg-surface px-4 py-3 text-fg placeholder:text-muted"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contato-detalhes" className="text-sm font-bold text-fg">
          {isEn ? "Context and goal" : "Contexto e objetivo"}
        </label>
        <textarea
          id="contato-detalhes"
          name="details"
          rows={4}
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder={
            isEn
              ? "Tell us what task, product, or campaign you have in mind."
              : "Conte qual tarefa, sistema, site, automação ou patrocínio você tem em mente."
          }
          className="rounded-card border border-line bg-surface px-4 py-3 text-fg placeholder:text-muted"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit">
          {isEn ? "Open email with summary" : "Abrir e-mail com resumo"}
        </Button>
        <Button asChild variant="secondary">
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            {isEn ? "Send via WhatsApp" : "Enviar pelo WhatsApp"}
          </a>
        </Button>
      </div>
    </form>
  );
}
