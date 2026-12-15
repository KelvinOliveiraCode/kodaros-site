import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { T } from "@/components/t";
import { Wrap } from "@/components/wrap";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Entre na sua conta Kodaros para acessar as skills compradas.",
};

export default function EntrarPage() {
  return (
    <section className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <p className="mb-4 text-sm text-muted">
          <T pt="Área da conta" en="Account area" />
        </p>
        <h1 className="mb-6 max-w-[20ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          <T pt="Entre para baixar suas skills" en="Sign in to download your skills" />
        </h1>
        <p className="mb-12 max-w-[58ch] text-[1.0625rem] text-muted">
          <T
            pt="A compra fica ligada ao e-mail usado no pagamento. Entre com o mesmo e-mail para ver o que já comprou e baixar de novo quando precisar."
            en="The purchase is linked to the email used for payment. Sign in with the same email to see what you already bought and download again when you need to."
          />
        </p>
        <AuthForm />
      </Wrap>
    </section>
  );
}
