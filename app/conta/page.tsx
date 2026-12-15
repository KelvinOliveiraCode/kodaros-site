import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AccountSkillList, type PurchasedSkill } from "@/components/account-skill-list";
import { LogoutButton } from "@/components/logout-button";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";
import { getSessionUser } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import { listPurchases } from "@/lib/entitlements";
import { SKILL_BY_ID } from "@/lib/skills";
import { SKILL_EN } from "@/lib/skills.en";

export const metadata: Metadata = { title: "Minha conta" };
export const dynamic = "force-dynamic";

export default async function ContaPage() {
  if (!isDatabaseConfigured()) {
    return (
      <section className="pb-16 pt-10 sm:pt-16">
        <Wrap>
          <h1 className="mb-6 text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
            <T pt="Minha conta" en="My account" />
          </h1>
          <p className="max-w-[58ch] text-muted">
            <T
              pt={
                <>
                  A área da conta ainda não está configurada neste ambiente. Falta a variável
                  DATABASE_URL. Se você precisa do arquivo que comprou, escreva para{" "}
                  <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-line underline-offset-4">
                    kodaros01@gmail.com
                  </a>
                  .
                </>
              }
              en={
                <>
                  The account area is not configured in this environment yet. The DATABASE_URL
                  variable is missing. If you need the file you purchased, write to{" "}
                  <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-line underline-offset-4">
                    kodaros01@gmail.com
                  </a>
                  .
                </>
              }
            />
          </p>
        </Wrap>
      </section>
    );
  }

  const user = await getSessionUser();
  if (!user) redirect("/entrar?next=/conta");

  const purchases = await listPurchases(user.email);
  const view: PurchasedSkill[] = purchases
    .map((purchase) => {
      const skill = SKILL_BY_ID.get(purchase.skillId);
      if (!skill) return null;
      const en = SKILL_EN[skill.id];
      return {
        skillId: skill.id,
        name: skill.name,
        nameEn: en?.name ?? skill.name,
        description: skill.description,
        descriptionEn: en?.description ?? skill.description,
        grantedAt: purchase.grantedAt,
      };
    })
    .filter((item): item is PurchasedSkill => item !== null);

  return (
    <section className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <p className="mb-4 text-sm text-muted">
          <T pt="Área da conta" en="Account area" />
        </p>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
              <T pt="Minha conta" en="My account" />
            </h1>
            <p className="mt-3 text-muted">{user.email}</p>
          </div>
          <LogoutButton />
        </div>

        <h2 className="mb-6 text-[1.375rem] font-bold tracking-[-0.03em]">
          <T pt="Skills compradas" en="Purchased skills" />
        </h2>
        <AccountSkillList purchases={view} />

        <p className="mt-12 max-w-[58ch] text-sm text-muted">
          <T
            pt={
              <>
                Precisa de outra skill?{" "}
                <Link href="/skills" className="text-fg underline decoration-line underline-offset-4">
                  Ver o catálogo completo
                </Link>
                .
              </>
            }
            en={
              <>
                Need another skill?{" "}
                <Link href="/skills" className="text-fg underline decoration-line underline-offset-4">
                  See the full catalog
                </Link>
                .
              </>
            }
          />
        </p>
      </Wrap>
    </section>
  );
}
