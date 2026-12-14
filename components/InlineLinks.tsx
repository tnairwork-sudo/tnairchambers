import type { ReactNode } from "react";
import Link from "next/link";

const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
const termPattern = /(C-Corp|S\.à r\.l\.|SOPARFI)/g;

function withTerms(text: string, keyPrefix: string) {
  const parts = text.split(termPattern);
  return parts.map((part, index) =>
    part === "C-Corp" || part === "S.à r.l." || part === "SOPARFI" ? (
      <span key={`${keyPrefix}-t-${index}`} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <span key={`${keyPrefix}-s-${index}`}>{part}</span>
    )
  );
}

const linkClass =
  "text-parchment underline decoration-antique underline-offset-4";

export default function InlineLinks({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  const pattern = new RegExp(linkPattern.source, "g");

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(
        <span key={`t-${key}`}>{withTerms(text.slice(last, match.index), `p-${key}`)}</span>
      );
      key += 1;
    }
    const label = match[1];
    const href = match[2];
    const external = href.startsWith("http") || href.endsWith(".pdf");
    if (external) {
      nodes.push(
        <a
          key={`a-${key}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {withTerms(label, `a-${key}`)}
        </a>
      );
    } else {
      nodes.push(
        <Link key={`l-${key}`} href={href} className={linkClass}>
          {withTerms(label, `l-${key}`)}
        </Link>
      );
    }
    key += 1;
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    nodes.push(
      <span key={`t-${key}`}>{withTerms(text.slice(last), `e-${key}`)}</span>
    );
  }

  return <>{nodes}</>;
}
