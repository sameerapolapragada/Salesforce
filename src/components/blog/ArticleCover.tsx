import Image from "next/image";
import { cn } from "@/lib/cn";

type ArticleCoverProps = {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
};

export function ArticleCover({ src, alt, sizes, preload = false, className }: ArticleCoverProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={675}
      sizes={sizes}
      unoptimized
      preload={preload}
      className={cn("aspect-[16/9] w-full border border-line bg-canvas-muted object-contain", className)}
    />
  );
}
