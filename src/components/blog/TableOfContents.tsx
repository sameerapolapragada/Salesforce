import { headingSlug } from "@/lib/blog/query";

export function tableOfContents(markdown: string) {
  return markdown
    .split("\n")
    .map((line) => /^(#{2,3})\s+(.+)$/.exec(line.trim()))
    .filter((match): match is RegExpExecArray => match !== null)
    .map((match) => ({
      depth: match[1].length,
      text: match[2].replace(/[*_`]/g, "").trim(),
      id: headingSlug(match[2].replace(/[*_`]/g, "")),
    }));
}

export function TableOfContents({ markdown }: { markdown: string }) {
  const items = tableOfContents(markdown);
  if (items.length === 0) return null;

  return (
    <nav aria-label="On this page" className="border border-line bg-card p-5">
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">On this page</p>
      <ol className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "pl-3" : undefined}>
            <a href={`#${item.id}`} className="text-sm text-ink hover:text-accent">
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
