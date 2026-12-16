import Image from "next/image";
import type { Certification } from "@/types/content";

export function CertificationBadge({ certification }: { certification: Certification }) {
  const image = !certification.placeholder ? certification.image : undefined;

  return (
    <article className="flex items-center gap-5 border border-line bg-card p-4 md:p-5">
      <div className="flex h-[4.75rem] w-[4.75rem] shrink-0 items-center justify-center border border-line bg-canvas-muted px-2">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="text-center text-[10px] font-medium uppercase leading-tight tracking-[0.14em] text-muted">
            Badge placeholder
          </span>
        )}
      </div>
      <div>
        <h3 className="font-serif text-xl leading-snug text-ink">{certification.name}</h3>
        {certification.placeholder ? (
          <p className="mt-1.5 text-sm leading-relaxed text-muted">Official badge image to be added.</p>
        ) : null}
      </div>
    </article>
  );
}
