import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { Wrap } from "@/components/wrap";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Entre na sua conta Kodaros para acessar as skills compradas.",
};

export default function EntrarPage() {
  return (
    <section className="pb-16 pt-10 sm:pt-16">
      <Wrap>
        <p className="mb-4 text-sm text-muted">Área da conta</p>
        <h1 className="mb-6 max-w-[20ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          Entre para baixar suas skills
        </h1>
        <p className="mb-12 max-w-[58ch] text-[1.0625rem] text-muted">
          A compra fica ligada ao e-mail usado no pagamento. Entre com o mesmo e-mail para ver o
          que já comprou e baixar de novo quando precisar.
        </p>
        <AuthForm />
      </Wrap>
    </section>
  );
}
