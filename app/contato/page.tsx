import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { Wrap } from "@/components/wrap";
import { Panel, PanelMeta, PanelText, PanelTitle } from "@/components/ui/panel";
import { Callout, Lead, SectionTitle } from "@/components/ui/typography";
import { T } from "@/components/t";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a kodaros pelo e-mail kodaros01@gmail.com ou pelo WhatsApp +55 91 92094 5044 para projetos de agentes, bots, sites, sistemas, automações e patrocínios.",
};

export default function ContatoPage() {
  return (
    <>
      <section className="pb-10 pt-10 text-center sm:pb-16 sm:pt-16">
        <Wrap>
          <Reveal>
            <h1 className="mx-auto mb-6 font-mono text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
              <T pt="Fale com a kodaros" en="Talk to kodaros" />
            </h1>
            <Lead className="mx-auto text-[clamp(1rem,0.95rem+0.3vw,1.1875rem)]">
              <T
                pt="Conte o que precisa construir, automatizar ou anunciar. A conversa começa com um diagnóstico claro e segue para proposta com escopo, prazo e valor."
                en="Tell us what you need to build, automate, or sponsor. The conversation starts with a clear diagnosis and moves to a proposal with scope, timeline, and price."
              />
            </Lead>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Dois caminhos, sem fila de chat" en="Two ways to get in touch, no chat queue" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Use o canal que for mais cômodo. Os dois chegam à mesma caixa de entrada e recebem a mesma atenção."
                en="Use whichever channel works best for you. Both reach the same inbox and get the same attention."
              />
            </Lead>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Reveal delay={0.04} className="h-full">
                <Panel
                  style={{ borderTopColor: "#D17042", borderTopWidth: "2px" }}
                  className="h-full border border-line hover:border-accent/70"
                >
                  <PanelTitle>
                    <T pt="E-mail" en="Email" />
                  </PanelTitle>
                  <PanelText>
                    <a href="mailto:kodaros01@gmail.com" className="font-semibold text-[#D17042] transition-opacity hover:opacity-80">
                      kodaros01@gmail.com
                    </a>
                  </PanelText>
                  <PanelText>
                    <T
                      pt="Bom para descrições detalhadas, anexos técnicos e propostas de patrocínio."
                      en="Good for detailed descriptions, technical attachments, and sponsorship inquiries."
                    />
                  </PanelText>
                  <PanelMeta style={{ color: "#D17042" }} className="font-semibold">
                    <T pt="Resposta em até 24h úteis" en="Reply within 24 business hours" />
                  </PanelMeta>
                </Panel>
              </Reveal>
              <Reveal delay={0.1} className="h-full">
                <Panel
                  style={{ borderTopColor: "#57AE87", borderTopWidth: "2px" }}
                  className="h-full border border-line hover:border-accent/70"
                >
                  <PanelTitle>WhatsApp</PanelTitle>
                  <PanelText>
                    <a
                      href="https://wa.me/5591920945044"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#57AE87] transition-opacity hover:opacity-80"
                    >
                      +55 91 92094 5044
                    </a>
                  </PanelText>
                  <PanelText>
                    <T
                      pt="Bom para uma primeira conversa rápida sobre bots, sites, sistemas ou agentes."
                      en="Good for a quick first chat about bots, websites, systems, or agents."
                    />
                  </PanelText>
                  <PanelMeta style={{ color: "#57AE87" }} className="font-semibold">
                    <T
                      pt="Atendimento direto com quem constrói"
                      en="Direct contact with the builders"
                    />
                  </PanelMeta>
                </Panel>
              </Reveal>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <SectionTitle>
              <T pt="Monte seu pedido de contato" en="Prepare your inquiry" />
            </SectionTitle>
            <Lead className="mb-8">
              <T
                pt="Selecione a frente desejada e preencha seu e-mail para abrir a mensagem estruturada no seu aplicativo de e-mail ou no WhatsApp."
                en="Select the track you need and enter your email to open a structured message in your email client or WhatsApp."
              />
            </Lead>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
            <p className="mt-4 text-[0.8125rem] text-muted">
              <T
                pt="Aviso transparente: os dados preenchidos montam a mensagem localmente no navegador e não ficam gravados em servidor."
                en="Transparent notice: fields compose the message locally in your browser and are not stored on a server."
              />
            </p>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-12 sm:py-20">
        <Wrap>
          <Reveal>
            <Callout
              style={{ borderTopColor: "#38A3B8", borderTopWidth: "2px" }}
              className="border border-line text-[0.9375rem]"
            >
              <p>
                <T
                  pt={
                    <>
                      Quer testar primeiro uma entrega pronta? Veja as{" "}
                      <Link href="/skills" className="font-semibold text-[#C84B52] transition-opacity hover:opacity-80">
                        skills operacionais com envio direto
                      </Link>{" "}
                      ou leia a edição mais recente de{" "}
                      <Link href="/newsletter" className="font-semibold text-[#DEB04A] transition-opacity hover:opacity-80">
                        Newsletter Semanal
                      </Link>
                      .
                    </>
                  }
                  en={
                    <>
                      Want to try a ready-to-use deliverable first? Browse{" "}
                      <Link href="/skills" className="font-semibold text-[#C84B52] transition-opacity hover:opacity-80">
                        operational skills with direct delivery
                      </Link>{" "}
                      or read the latest issue of{" "}
                      <Link href="/newsletter" className="font-semibold text-[#DEB04A] transition-opacity hover:opacity-80">
                        Weekly Newsletter
                      </Link>
                      .
                    </>
                  }
                />
              </p>
            </Callout>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
