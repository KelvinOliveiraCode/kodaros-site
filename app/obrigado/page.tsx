import type { Metadata } from "next";
import Link from "next/link";
import { Wrap } from "@/components/wrap";

export const metadata: Metadata = {
  title: "Compra recebida",
  description: "Próximos passos depois da compra de uma skill.",
};

export default function ObrigadoPage() {
  return (
    <section className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <p className="mb-4 text-sm text-muted">Pedido</p>
        <h1 className="mb-6 max-w-[20ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          Compra recebida
        </h1>
        <p className="mb-10 max-w-[62ch] text-[1.0625rem] text-muted">
          O acesso é liberado no site assim que o pagamento é confirmado pela Hotmart. O prazo de
          confirmação depende do meio de pagamento, e o e-mail da compra é o que liga a sua conta à
          skill.
        </p>

        <ol className="mb-10 flex max-w-[62ch] flex-col gap-6">
          <li>
            <h2 className="text-[1.0625rem] font-bold">1. Use o mesmo e-mail da compra</h2>
            <p className="mt-1 text-muted">
              Crie a conta ou entre com o endereço que você informou no checkout da Hotmart.
            </p>
          </li>
          <li>
            <h2 className="text-[1.0625rem] font-bold">2. Abra a área da conta</h2>
            <p className="mt-1 text-muted">
              A skill aparece em Minha conta assim que o pagamento for processado. De lá você
              prepara o download quando quiser.
            </p>
          </li>
          <li>
            <h2 className="text-[1.0625rem] font-bold">3. Se algo não aparecer</h2>
            <p className="mt-1 text-muted">
              Espere alguns minutos e recarregue. Se continuar, escreva para{" "}
              <a href="mailto:kodaros01@gmail.com" className="text-fg underline decoration-line underline-offset-4">
                kodaros01@gmail.com
              </a>{" "}
              com o e-mail e o código da transação.
            </p>
          </li>
        </ol>

        <div className="flex flex-wrap gap-3">
          <Link href="/entrar" className="inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink">
            Entrar ou criar conta
          </Link>
          <Link href="/conta" className="inline-flex min-h-11 items-center rounded-card border border-muted px-5 text-sm text-fg">
            Minha conta
          </Link>
        </div>
      </Wrap>
    </section>
  );
}
