import type { ReactNode } from "react";

export function T({
  pt,
  en,
  block = false,
}: {
  pt: ReactNode;
  en: ReactNode;
  block?: boolean;
}) {
  const Tag = block ? "div" : "span";
  return (
    <>
      <Tag className="lang-pt" lang="pt-BR">
        {pt}
      </Tag>
      <Tag className="lang-en" lang="en">
        {en}
      </Tag>
    </>
  );
}
