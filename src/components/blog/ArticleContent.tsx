"use client";

import { useState, type ReactNode } from "react";
import "highlight.js/styles/github-dark.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import { headingSlug } from "@/lib/blog/query";

const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [...(defaultSchema.attributes?.code ?? []), ["className"]],
    span: [...(defaultSchema.attributes?.span ?? []), ["className"]],
    pre: [...(defaultSchema.attributes?.pre ?? []), ["className"]],
  },
};

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return "";
}

function CopyCode({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="relative my-6">
      <button
        type="button"
        className="absolute top-3 right-3 cursor-pointer border border-white/20 px-2 py-1 text-[11px] tracking-wide text-white"
        onClick={async (event) => {
          const pre = event.currentTarget.parentElement?.querySelector("pre");
          try {
            await navigator.clipboard.writeText(pre?.innerText ?? "");
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="overflow-x-auto bg-ink p-4 pr-20 text-sm leading-relaxed text-canvas">{children}</pre>
    </div>
  );
}

export function ArticleContent({ markdown }: { markdown: string }) {
  return (
    <div className="article text-base leading-relaxed text-ink">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeSanitize, schema], rehypeHighlight]}
        components={{
          h2: ({ children }) => (
            <h2 id={headingSlug(textOf(children))} className="mt-12 font-serif text-3xl text-ink">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 id={headingSlug(textOf(children))} className="mt-8 font-serif text-2xl text-ink">
              {children}
            </h3>
          ),
          p: ({ children }) => <p className="mt-5 text-[17px] leading-8 text-ink">{children}</p>,
          a: ({ href, children }) => (
            <a href={href} className="text-accent underline decoration-line underline-offset-4">
              {children}
            </a>
          ),
          ul: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-5">{children}</ul>,
          ol: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-5">{children}</ol>,
          blockquote: ({ children }) => (
            <blockquote className="mt-6 border-l border-accent pl-4 text-muted">{children}</blockquote>
          ),
          img: ({ src, alt }) =>
            typeof src === "string" && src.startsWith("https://") ? (
              // eslint-disable-next-line @next/next/no-img-element -- Markdown images may use any https URL stored with the article.
              <img src={src} alt={alt ?? ""} className="mt-6 w-full border border-line" />
            ) : null,
          table: ({ children }) => (
            <div className="mt-6 overflow-x-auto border border-line">
              <table className="w-full border-collapse text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="border-b border-line bg-canvas-muted px-3 py-2 text-left">{children}</th>,
          td: ({ children }) => <td className="border-b border-line px-3 py-2 align-top">{children}</td>,
          pre: ({ children }) => <CopyCode>{children}</CopyCode>,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
