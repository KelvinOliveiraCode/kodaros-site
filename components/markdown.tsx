import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

export function headingId(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function Markdown({
  source,
  leadDropCap = false,
}: {
  source: string;
  leadDropCap?: boolean;
}) {
  return (
    <div className={leadDropCap ? "prose-newsletter prose-newsletter-lead" : "prose-newsletter"}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1>{children}</h1>,
          h2: ({ children }) => {
            const text = textOf(children);
            return <h2 id={headingId(text)}>{children}</h2>;
          },
          h3: ({ children }) => {
            const text = textOf(children);
            return <h3 id={headingId(text)}>{children}</h3>;
          },
          a: ({ href, children }) => {
            const target = href ?? "";
            if (/^https?:/.test(target)) {
              return (
                <a href={target} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              );
            }
            return <a href={target}>{children}</a>;
          },
          hr: () => <div className="my-6" aria-hidden="true" />,
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}

export function sectionHeadings(source: string): Array<{ id: string; title: string }> {
  const headings: Array<{ id: string; title: string }> = [];
  for (const line of source.split("\n")) {
    const match = /^##\s+(.+)$/.exec(line.trim());
    if (match) {
      const title = match[1].trim();
      headings.push({ id: headingId(title), title });
    }
  }
  return headings;
}
