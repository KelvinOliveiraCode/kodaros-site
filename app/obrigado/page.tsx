import type { Metadata } from "next";
import Link from "next/link";
import { Wrap } from "@/components/wrap";
import { T } from "@/components/t";

export const metadata: Metadata = {
  title: "Compra recebida",
  description: "Próximos passos depois da compra de uma skill.",
};

export default function ObrigadoPage() {
  return (
    <section className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <p className="mb-4 text-sm text-muted">
          <T pt="Pedido" en="Order" />
        </p>
        <h1 className="mb-6 max-w-[20ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          <T pt="Compra recebida" en="Purchase received" />
        </h1>
        <p className="mb-10 max-w-[62ch] text-[1.0625rem] text-muted">
          <T
            pt="O acesso é liberado no site assim que o pagamento é confirmado pela Hotmart. O prazo de confirmação depende do meio de pagamento, e o e-mail da compra é o que liga a sua conta à skill."
            en="Access is granted on the site as soon as payment is confirmed by Hotmart. Confirmation time depends on the payment method, and the purchase email is what links your account to the skill."
          />
        </p>

        <ol className="mb-10 flex max-w-[62ch] flex-col gap-6">
          <li>
            <h2 className="text-[1.0625rem] font-bold">
              <T pt="1. Use o mesmo e-mail da compra" en="1. Use the same email as the purchase" />
            </h2>
            <p className="mt-1 text-muted">
              <T
                pt="Crie a conta ou entre com o endereço que você informou no checkout da Hotmart."
                en="Create an account or sign in with the address you gave at Hotmart checkout."
              />
            </p>
          </li>
          <li>
            <h2 className="text-[1.0625rem] font-bold">
              <T pt="2. Abra a área da conta" en="2. Open the account area" />
            </h2>
            <p className="mt-1 text-muted">
              <T
                pt="A skill aparece em Minha conta assim que o pagamento for processado. De lá você prepara o download quando quiser."
                en="The skill appears in My account as soon as payment is processed. From there you can prepare the download whenever you like."
              />
            </p>
          </li>
          <li>
            <h2 className="text-[1.0625rem] font-bold">
              <T pt="3. Se algo não aparecer" en="3. If something does not appear" />
            </h2>
            <p className="mt-1 text-muted">
              <T
                pt={
                  <>
                    Espere alguns minutos e recarregue. Se continuar, escreva para{" "}
                    <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-line underline-offset-4">
                      kodaros01@gmail.com
                    </a>{" "}
                    com o e-mail e o código da transação.
                  </>
                }
                en={
                  <>
                    Wait a few minutes and reload. If it still does not appear, write to{" "}
                    <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-line underline-offset-4">
                      kodaros01@gmail.com
                    </a>{" "}
                    with your email and the transaction code.
                  </>
                }
              />
            </p>
          </li>
        </ol>

        <div className="flex flex-wrap gap-3">
          <Link href="/entrar" className="inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink">
            <T pt="Entrar ou criar conta" en="Sign in or create account" />
          </Link>
          <Link href="/conta" className="inline-flex min-h-11 items-center rounded-card border border-muted px-5 text-sm text-fg">
            <T pt="Minha conta" en="My account" />
          </Link>
        </div>
      </Wrap>
    </section>
  );
}
