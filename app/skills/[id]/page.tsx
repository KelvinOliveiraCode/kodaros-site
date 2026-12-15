import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SkillPurchase } from "@/components/skill-purchase";
import { Wrap } from "@/components/wrap";
import { T } from "@/components/t";
import { SKILL_BY_ID, SKILL_CATALOG, SKILLS_COMING_SOON } from "@/lib/skills";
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

  const related = SKILL_CATALOG.filter(
    (item) => item.category === skill.category && item.id !== skill.id,
  ).slice(0, 3);

  return (
    <article className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <Link href="/skills" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg">
          <T pt="Catálogo de skills" en="Skills catalog" />
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div>
            <p className="text-sm text-muted"><T pt={skill.category} en={CATEGORY_EN[skill.category] ?? skill.category} /></p>
            <h1 className="mt-3 max-w-[24ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
              <T pt={skill.name} en={SKILL_EN[skill.id]?.name ?? skill.name} />
            </h1>
            <p className="mt-6 max-w-[62ch] text-[1.0625rem] text-muted"><T pt={skill.description} en={SKILL_EN[skill.id]?.description ?? skill.description} /></p>
            <p className="mt-4 max-w-[62ch] text-muted"><T pt={skill.outcome} en={SKILL_EN[skill.id]?.outcome ?? skill.outcome} /></p>

            <section className="mt-12 max-w-[62ch]">
              <h2 className="text-[1.375rem] font-bold tracking-[-0.03em]"><T pt="Como a entrega vai funcionar" en="How delivery will work" /></h2>
              <ol className="mt-5 flex list-decimal flex-col gap-3 pl-5 text-muted">
                <li><T pt="O pagamento passa pela Hotmart ou pela Stripe." en="Payment goes through Hotmart or Stripe." /></li>
                <li><T pt="O acesso é ligado ao e-mail informado na compra." en="Access is linked to the email provided at purchase." /></li>
                <li><T pt="Você entra na conta com esse mesmo e-mail e baixa o pacote quando quiser." en="You sign in with that same email and download the package whenever you want." /></li>
              </ol>
              <p className="mt-5 text-sm text-muted">
                <T
                  pt="Quando as vendas abrirem, o download será um pacote digital. O link assinado expira em menos de um minuto e pode ser gerado de novo na área da conta."
                  en="When sales open, the download will be a digital package. The signed download link expires in less than a minute and can be generated again in the account area."
                />
              </p>
            </section>
          </div>

          <aside className="rounded-card bg-surface p-5 sm:p-7">
            <SkillPurchase skill={skill} />
            {SKILLS_COMING_SOON ? (
              <>
                <p className="mt-5 text-sm text-muted">
                  <T
                    pt="As vendas ainda não abriram. A newsletter avisa quando o catálogo entrar no ar."
                    en="Sales have not opened yet. The newsletter will let you know when the catalog goes live."
                  />
                </p>
                <Link
                  href="/newsletter"
                  className="mt-3 inline-flex min-h-11 items-center text-sm text-fg underline decoration-line underline-offset-4"
                >
                  <T pt="Acompanhar a newsletter" en="Follow the newsletter" />
                </Link>
              </>
            ) : (
              <>
                <p className="mt-5 text-sm text-muted">
                  <T
                    pt="Depois da compra, crie a conta com o mesmo e-mail do pagamento para acessar de novo."
                    en="After purchase, create your account with the same email used for payment to access it again."
                  />
                </p>
                <Link
                  href="/entrar"
                  className="mt-3 inline-flex min-h-11 items-center text-sm text-fg underline decoration-line underline-offset-4"
                >
                  <T pt="Já tenho conta" en="I already have an account" />
                </Link>
              </>
            )}
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-16">
            <h2 className="mb-6 text-[1.375rem] font-bold tracking-[-0.03em]"><T pt="Na mesma categoria" en="In the same category" /></h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <Link href={"/skills/" + item.id} className="flex min-h-11 flex-col gap-1 rounded-card bg-surface p-5 hover:bg-surface-strong">
                    <span className="font-bold"><T pt={item.name} en={SKILL_EN[item.id]?.name ?? item.name} /></span>
                    <span className="text-sm text-muted"><T pt={item.description} en={SKILL_EN[item.id]?.description ?? item.description} /></span>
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
