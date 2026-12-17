import Image from "next/image";
import type { Certification } from "@/types/content";

export function CertificationBadge({ certification }: { certification: Certification }) {
  const image = certification.image;

  return (
    <article className="flex h-full items-center gap-5 border border-line bg-card p-5 md:gap-6 md:p-6">
      {image ? (
        <div className="w-[120px] shrink-0 md:w-[132px]">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="132px"
            className="h-auto w-full object-contain"
          />
        </div>
      ) : null}
      <span aria-hidden="true" className="w-px self-stretch bg-line" />
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">Salesforce Certification</p>
        <h3 className="mt-2 font-serif text-xl leading-snug text-ink">{certification.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{certification.description}</p>
      </div>
    </article>
  );
}
