"use client";

import { useRouter } from "next/navigation";
import { useLang } from "@/components/language";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const lang = useLang();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="inline-flex min-h-11 items-center rounded-card border border-line px-4 text-sm text-fg disabled:opacity-50"
    >
      {loading ? (lang === "pt" ? "Saindo..." : "Signing out...") : lang === "pt" ? "Sair da conta" : "Sign out"}
    </button>
  );
}
