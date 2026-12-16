"use client";

import { useState } from "react";

export function ShareArticle({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const linkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const email = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap gap-4 text-sm">
      <a href={linkedIn} className="text-ink underline decoration-line underline-offset-4 hover:text-accent" target="_blank" rel="noopener noreferrer">
        Share on LinkedIn
      </a>
      <a href={email} className="text-ink underline decoration-line underline-offset-4 hover:text-accent">
        Share by email
      </a>
      <button
        type="button"
        className="cursor-pointer text-ink underline decoration-line underline-offset-4 hover:text-accent"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
