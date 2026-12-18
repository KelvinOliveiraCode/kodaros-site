"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/language";
import { apiMessage } from "@/lib/api-messages";

export type PurchasedSkill = {
  skillId: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  grantedAt: string;
};

type State = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string };

export function AccountSkillList({ purchases }: { purchases: readonly PurchasedSkill[] }) {
  const lang = useLang();
  const [states, setStates] = useState<Record<string, State>>({});
  const [links, setLinks] = useState<Record<string, string>>({});

  async function handleDownload(skillId: string) {
    setStates((current) => ({ ...current, [skillId]: { kind: "loading" } }));

    try {
      const tokenResponse = await fetch("/api/account/download-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skillId }),
      });
      const tokenData = (await tokenResponse.json().catch(() => null)) as
        | { token?: string; message?: string }
        | null;

      if (!tokenResponse.ok || !tokenData?.token) {
        throw new Error(
          apiMessage(tokenData?.message, lang) ??
            (lang === "pt"
              ? "Não foi possível liberar o download."
              : "Could not enable the download."),
        );
      }

      const downloadResponse = await fetch(
        "/api/download?skillId=" + encodeURIComponent(skillId),
        { headers: { "x-download-token": tokenData.token } },
      );
      const downloadData = (await downloadResponse.json().catch(() => null)) as
        | { url?: string; error?: string }
        | null;

      if (!downloadResponse.ok || !downloadData?.url) {
        throw new Error(
          apiMessage(downloadData?.error, lang) ??
            (lang === "pt"
              ? "Não foi possível gerar o link de download."
              : "Could not generate the download link."),
        );
      }

      setLinks((current) => ({ ...current, [skillId]: downloadData.url as string }));
      setStates((current) => ({ ...current, [skillId]: { kind: "idle" } }));
    } catch (cause) {
      setStates((current) => ({
        ...current,
        [skillId]: {
          kind: "error",
          message:
            cause instanceof Error
              ? cause.message
              : lang === "pt"
                ? "Falha no download."
                : "Download failed.",
        },
      }));
    }
  }

  if (purchases.length === 0) {
    return (
      <p className="max-w-[58ch] text-muted">
        {lang === "pt" ? (
          <>
            Nenhuma skill vinculada a este e-mail ainda. Se você comprou com outro endereço, entre
            com ele ou fale com a Kodaros.{" "}
            <Link href="/skills" className="font-semibold text-[#C84B52] transition-opacity hover:opacity-80">
              Ver o catálogo de skills
            </Link>
            .
          </>
        ) : (
          <>
            No skill linked to this email yet. If you bought with another address, sign in with it
            or talk to Kodaros.{" "}
            <Link href="/skills" className="font-semibold text-[#C84B52] transition-opacity hover:opacity-80">
              See the skills catalog
            </Link>
            .
          </>
        )}
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-8">
      {purchases.map((purchase) => {
        const state = states[purchase.skillId] ?? { kind: "idle" };
        const link = links[purchase.skillId];
        return (
          <li key={purchase.skillId}>
            <h2 className="text-[1.0625rem] font-bold">{lang === "pt" ? purchase.name : purchase.nameEn}</h2>
            <p className="mt-1 max-w-[62ch] text-sm text-muted">{lang === "pt" ? purchase.description : purchase.descriptionEn}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {link ? (
                <a
                  href={`${link}&lang=${lang}`}
                  download={`${purchase.skillId}-kodaros-skill.md`}
                  className="inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-4 text-sm font-bold text-ink"
                >
                  {lang === "pt" ? "Baixar pacote da skill" : "Download skill package"}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleDownload(purchase.skillId)}
                  disabled={state.kind === "loading"}
                  className="inline-flex min-h-11 items-center rounded-card border border-line px-4 text-sm text-fg disabled:opacity-50"
                >
                  {state.kind === "loading"
                    ? lang === "pt"
                      ? "Preparando..."
                      : "Preparing..."
                    : lang === "pt"
                      ? "Preparar download"
                      : "Prepare download"}
                </button>
              )}
            </div>
            {state.kind === "error" ? (
              <p role="alert" className="mt-3 text-sm text-fg">
                {state.message}
              </p>
            ) : null}
            {link ? (
              <p className="mt-3 text-sm text-muted">
                {lang === "pt"
                  ? "O link expira em menos de um minuto. Abra agora ou gere outro."
                  : "The link expires in less than a minute. Open it now or generate another."}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
