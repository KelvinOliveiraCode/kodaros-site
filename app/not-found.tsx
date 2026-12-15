import Link from "next/link";
import { Wrap } from "@/components/wrap";

export default function NotFound() {
  return (
    <section className="pb-24 pt-16 sm:pt-24">
      <Wrap>
        <p className="mb-4 text-sm text-muted">404</p>
        <h1 className="mb-6 max-w-[18ch] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          Esta página não existe
        </h1>
        <p className="mb-10 max-w-[52ch] text-muted">
          O endereço pode ter mudado ou o link pode estar incompleto. O catálogo e a newsletter
          continuam no ar.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-card border border-fg bg-fg px-5 text-sm font-bold text-ink">
            Voltar ao início
          </Link>
          <Link href="/skills" className="inline-flex min-h-11 items-center rounded-card border border-line px-5 text-sm text-fg">
            Ver skills
          </Link>
        </div>
      </Wrap>
    </section>
  );
}
