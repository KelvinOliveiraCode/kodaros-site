import Link from "next/link";
import { Wrap } from "@/components/wrap";
import { T } from "@/components/t";

export default function NotFound() {
  return (
    <section className="pb-24 pt-16 sm:pt-24">
      <Wrap>
        <p className="mb-4 text-sm text-muted">404</p>
        <h1 className="mb-6 max-w-[18ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          <T pt="Esta página não existe" en="This page does not exist" />
        </h1>
        <p className="mb-10 max-w-[52ch] text-muted">
          <T
            pt="O endereço pode ter mudado ou o link pode estar incompleto. O catálogo e a newsletter continuam no ar."
            en="The address may have changed or the link may be incomplete. The catalog and the newsletter are still up."
          />
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink">
            <T pt="Voltar ao início" en="Back to home" />
          </Link>
          <Link href="/skills" className="inline-flex min-h-11 items-center rounded-card border border-line px-5 text-sm text-fg">
            <T pt="Ver skills" en="See skills" />
          </Link>
        </div>
      </Wrap>
    </section>
  );
}
