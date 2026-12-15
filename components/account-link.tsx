"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function AccountLink({ className }: { className?: string }) {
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

  return (
    <Link href={email ? "/conta" : "/entrar"} className={className}>
      {email ? "Conta" : "Entrar"}
    </Link>
  );
}
