import type { ReactNode } from "react";

const TOKENS = /((?<![^\s])\/\/.*$)|("[^"]*")|\b(import|export|from|const|interface|await|type(?!:))\b|\b(true|false|\d+)\b/gm;

function highlight(source: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let end = 0;
  for (const match of source.matchAll(TOKENS)) {
    const [text, comment, string, keyword] = match;
    nodes.push(source.slice(end, match.index));
    const color = comment
      ? "text-[#a39385]"
      : string
        ? "text-[#a9cba0]"
        : keyword
          ? "text-[#f0a274]"
          : "text-[#e6c37a]";
    nodes.push(
      <span key={match.index} className={color}>
        {text}
      </span>,
    );
    end = match.index + text.length;
  }
  nodes.push(source.slice(end));
  return nodes;
}

export function Code({
  title,
  source,
  action,
  className = "",
}: {
  title: string;
  source: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`min-w-0 overflow-hidden rounded-lg border border-night-line bg-night text-[#f3ebe2] ${className}`}>
      <figcaption className="flex min-h-11 items-center justify-between border-b border-night-line pl-4 font-mono text-[0.8125rem] text-night-muted">
        {title}
        {action}
      </figcaption>
      <pre
        tabIndex={0}
        className="overflow-x-auto p-4 font-mono text-xs leading-[1.75] md:text-[0.8125rem] -outline-offset-2 sm:p-5"
      >
        <code>{highlight(source)}</code>
      </pre>
    </figure>
  );
}
