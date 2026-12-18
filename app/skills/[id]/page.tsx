import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SkillPurchase } from "@/components/skill-purchase";
import { Wrap } from "@/components/wrap";
import { T } from "@/components/t";
import { accentForCategory, catForCategory } from "@/lib/cats";
import { SKILL_BY_ID, SKILL_CATALOG } from "@/lib/skills";
import { CATEGORY_EN, SKILL_EN } from "@/lib/skills.en";

export function generateStaticParams() {
  return SKILL_CATALOG.map((skill) => ({ id: skill.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const skill = SKILL_BY_ID.get(id);
  if (!skill) return { title: "Skill" };
  return { title: skill.name, description: skill.description };
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = SKILL_BY_ID.get(id);
  if (!skill) notFound();

  const accentHex = accentForCategory(skill.category);
  const related = SKILL_CATALOG.filter(
    (item) => item.category === skill.category && item.id !== skill.id,
  ).slice(0, 3);

  return (
    <article className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <Link href="/skills" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#C84B52] transition-opacity hover:opacity-80">
          <T pt="Catálogo de skills" en="Skills catalog" />
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div>
            <div className="flex items-center gap-3">
              <div
                style={{
                  backgroundColor: `${accentHex}1A`,
                  borderColor: `${accentHex}50`,
                }}
                className="flex h-10 w-10 items-center justify-center rounded-card border p-1"
              >
                <Image
                  src={catForCategory(skill.category)}
                  alt=""
                  width={34}
                  height={34}
                  className="h-full w-full rounded-card object-contain"
                />
              </div>
              <p style={{ color: accentHex }} className="font-mono text-sm font-semibold">
                <T pt={skill.category} en={CATEGORY_EN[skill.category] ?? skill.category} />
              </p>
            </div>
            <h1 className="mt-4 max-w-[24ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em] text-balance">
              <T pt={skill.name} en={SKILL_EN[skill.id]?.name ?? skill.name} />
            </h1>
            <p className="mt-6 max-w-[62ch] text-[1.0625rem] text-muted">
              <T pt={skill.description} en={SKILL_EN[skill.id]?.description ?? skill.description} />
            </p>
            <p className="mt-4 max-w-[62ch] text-muted">
              <T pt={skill.outcome} en={SKILL_EN[skill.id]?.outcome ?? skill.outcome} />
            </p>

            <section className="mt-12 max-w-[62ch] pt-2">
              <h2 className="text-[1.375rem] font-bold tracking-[-0.03em]">
                <T pt="Como funciona a compra e a entrega" en="How purchase and delivery work" />
              </h2>
              <ul className="mt-5 flex list-disc flex-col gap-3 pl-5 text-muted">
                <li>
                  <T
                    pt="Clique em Comprar para abrir a janela com nossos contatos diretos de WhatsApp (+55 91 92094 5044) e e-mail (kodaros01@gmail.com)."
                    en="Click Buy to open our direct contact window with WhatsApp (+55 91 92094 5044) and email (kodaros01@gmail.com)."
                  />
                </li>
                <li>
                  <T
                    pt="Você combina o pagamento diretamente pelo canal escolhido e recebe o pacote completo da skill por lá."
                    en="Arrange payment directly through your chosen channel and receive the complete skill package there."
                  />
                </li>
                <li>
                  <T
                    pt="O pacote inclui contrato de entrada, protocolo de execução, limites e critérios de aceite prontos para uso."
                    en="The package includes input contract, execution protocol, guardrails, and acceptance criteria ready to use."
                  />
                </li>
              </ul>
            </section>
          </div>

          <aside
            style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
            className="rounded-card border border-line bg-surface p-5 sm:p-7"
          >
            <SkillPurchase skill={skill} />
            <div className="mt-5 pt-2 text-sm text-muted">
              <p>
                <T
                  pt="Pagamento e envio feitos diretamente com nossa equipe enquanto preparamos o checkout automático."
                  en="Payment and delivery are handled directly with our team while we prepare automated checkout."
                />
              </p>
              <p className="mt-3 font-mono text-xs text-fg">
                WhatsApp: +55 91 92094 5044
                <br />
                E-mail: kodaros01@gmail.com
              </p>
            </div>
            <Link
              href="/contato?assunto=skills"
              style={{ color: accentHex }}
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold transition-opacity hover:opacity-80"
            >
              <T pt="Abrir página de contato" en="Open contact page" />
            </Link>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-16">
            <h2 className="mb-6 text-[1.375rem] font-bold tracking-[-0.03em]">
              <T pt="Na mesma categoria" en="In the same category" />
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    href={"/skills/" + item.id}
                    style={{ borderTopColor: accentHex, borderTopWidth: "2px" }}
                    className="flex min-h-11 flex-col gap-1 rounded-card border border-line bg-surface p-5 transition-colors hover:border-accent hover:bg-surface-strong"
                  >
                    <span className="font-bold">
                      <T pt={item.name} en={SKILL_EN[item.id]?.name ?? item.name} />
                    </span>
                    <span className="text-sm text-muted">
                      <T pt={item.description} en={SKILL_EN[item.id]?.description ?? item.description} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Wrap>
    </article>
  );
}
