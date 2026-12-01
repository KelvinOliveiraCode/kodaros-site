import Link from "next/link";
import type { RichText } from "@/lib/content";

export function Rich({ value, className }: { value: RichText; className?: string }) {
  return (
    <span className={className}>
      {value.map((segment, index) => {
        if (typeof segment === "string") {
          return <span key={index}>{segment}</span>;
        }

        if (/^(https?:|mailto:)/.test(segment.href)) {
          return (
            <a
              key={index}
              href={segment.href}
              className="text-fg underline decoration-muted underline-offset-4 hover:decoration-fg"
            >
              {segment.text}
            </a>
          );
        }

        return (
          <Link
            key={index}
            href={segment.href}
            className="text-fg underline decoration-muted underline-offset-4 hover:decoration-fg"
          >
            {segment.text}
          </Link>
        );
      })}
    </span>
  );
}
