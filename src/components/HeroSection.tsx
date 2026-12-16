import { Calendar } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/Container";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SecondaryButton } from "@/components/SecondaryButton";
import { homeHero } from "@/data/home";
import { siteConfig } from "@/data/site";
import { getConsultationLink } from "@/lib/consultation";

export function HeroSection() {
  const consultation = getConsultationLink();

  return (
    <section className="pt-16 pb-16 md:pt-24 md:pb-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)] lg:gap-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
              {homeHero.eyebrow}
            </p>
            <h1 className="mt-5 max-w-xl font-serif text-[2.65rem] leading-[1.08] text-ink sm:text-5xl lg:text-[3.45rem]">
              {homeHero.headlineLead}{" "}
              <span className="text-accent">{homeHero.headlineAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {homeHero.description}
            </p>
            <ul className="mt-8 flex max-w-xl flex-wrap gap-2" aria-label="Expertise">
              {homeHero.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line bg-card px-3 py-1.5 text-xs tracking-wide text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <SecondaryButton href={homeHero.workHref} className="w-full sm:w-auto">
                {homeHero.workLabel}
              </SecondaryButton>
              <PrimaryButton
                href={consultation.href}
                external={consultation.external}
                className="w-full sm:w-auto"
                icon={<Calendar size={16} strokeWidth={1.5} />}
              >
                {siteConfig.bookingLabel}
              </PrimaryButton>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
            <div className="overflow-hidden border border-line bg-canvas-muted shadow-[0_1px_2px_rgba(23,26,35,0.04)]">
              <Image
                src={homeHero.image.src}
                alt={homeHero.image.alt}
                width={homeHero.image.width}
                height={homeHero.image.height}
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="h-auto w-full"
              />
            </div>
          </figure>
        </div>
      </Container>
    </section>
  );
}
