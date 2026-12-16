import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  size?: "default" | "compact";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  id,
  className,
  size = "default",
}: SectionHeadingProps) {
  const TitleTag = as;

  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <TitleTag
        id={id}
        className={cn(
          "font-serif leading-[1.12] text-ink",
          as === "h1"
            ? "text-[2.6rem] sm:text-5xl md:text-[3.35rem]"
            : size === "compact"
              ? "text-3xl md:text-[2.15rem]"
              : "text-4xl md:text-[2.75rem]",
          eyebrow && "mt-4",
        )}
      >
        {title}
      </TitleTag>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
