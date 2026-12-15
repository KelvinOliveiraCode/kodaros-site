"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/components/language";

export function AccountLink({ className }: { className?: string }) {
  const lang = useLang();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data: { user?: { email?: string } | null }) => {
        if (active && data.user?.email) setEmail(data.user.email);
      })
      .catch(() => null);
    return () => {
      active = false;
    };
  }, []);

  const text =
    lang === "pt" ? (email ? "Conta" : "Entrar") : email ? "Account" : "Sign in";

  return (
    <Link href={email ? "/conta" : "/entrar"} className={className}>
      {text}
    </Link>
  );
}
