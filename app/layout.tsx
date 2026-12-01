import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SkipLink } from "@/components/skip-link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "kodaros | agentes que fazem trabalho real",
    template: "%s | kodaros",
  },
  description:
    "A kodaros constrói, publica e opera agentes de IA. Skills operacionais, ensino, serviços e newsletter técnica para empresas e criadores.",
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#15161A",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg font-sans text-fg antialiased">
        <SkipLink />
        <SiteHeader />
        <main id="conteudo" tabIndex={-1} className="pb-4">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
