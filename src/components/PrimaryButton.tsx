import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Common = {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  size?: "sm" | "md";
};

type AsLink = Common & {
  href: string;
  external?: boolean;
  type?: never;
  onClick?: () => void;
  disabled?: never;
};

type AsButton = Common & {
  href?: undefined;
  external?: never;
  type?: "button" | "submit";
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
};

function buttonClass(size: "sm" | "md" | undefined, className?: string, disabled?: boolean) {
  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 bg-accent font-medium text-white transition-colors duration-200 hover:bg-accent-hover",
    size === "sm" ? "px-4 py-2.5 text-[13px]" : "px-5 py-3 text-sm",
    disabled && "cursor-not-allowed opacity-60 hover:bg-accent",
    className,
  );
}

export function PrimaryButton(props: AsLink | AsButton) {
  const className = buttonClass(props.size, props.className, "disabled" in props && props.disabled);
  const content = (
    <>
      {props.icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {props.icon}
        </span>
      ) : null}
      {props.children}
    </>
  );

  if (props.href) {
    const opensNewTab = Boolean(props.external) && !props.href.startsWith("mailto:");

    if (props.external || props.href.startsWith("mailto:")) {
      return (
        <a
          href={props.href}
          className={className}
          onClick={props.onClick}
          {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={props.href} className={className} onClick={props.onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={className}
      onClick={props.onClick}
      disabled={"disabled" in props ? props.disabled : undefined}
    >
      {content}
    </button>
  );
}
