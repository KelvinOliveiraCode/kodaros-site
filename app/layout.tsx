import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans_Thai } from "next/font/google";
import "./globals.css";
import { SkipLink } from "@/components/skip-link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const sans = IBM_Plex_Sans_Thai({
  subsets: ["latin", "thai"],
  weight: ["400", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "kodaros | agentes que fazem trabalho real",
    template: "%s | kodaros",
  },
  description:
    "A kodaros constrói, publica e opera agentes de IA. Skills operacionais, serviços e a newsletter O Sinal Semanal.",
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#15161A",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={sans.variable + " " + mono.variable}>
      <body className="min-h-screen bg-bg font-sans text-fg antialiased">
        <script dangerouslySetInnerHTML={{ __html: "(function () {\n  try {\n    var param = new URLSearchParams(window.location.search).get(\"lang\");\n    var saved = window.localStorage.getItem(\"kodaros-lang\");\n    var lang = param === \"en\" || param === \"pt\" ? param : saved === \"en\" ? \"en\" : \"pt\";\n    document.documentElement.dataset.lang = lang;\n    document.documentElement.lang = lang === \"pt\" ? \"pt-BR\" : \"en-US\";\n  } catch (error) {\n    document.documentElement.dataset.lang = \"pt\";\n  }\n})();" }} />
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
