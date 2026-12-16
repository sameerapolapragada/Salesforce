import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SecondaryButtonProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  external?: boolean;
};

export function SecondaryButton({
  href,
  children,
  icon,
  className,
  external = false,
}: SecondaryButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 border border-line bg-transparent px-5 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:bg-canvas-muted",
    className,
  );
  const content = (
    <>
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {icon}
        </span>
      ) : null}
      {children}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
