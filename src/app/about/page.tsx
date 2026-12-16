import { Briefcase, Building2, Calendar, Landmark, Layers, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutContent, type AboutIcon } from "@/data/about";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { getConsultationLink } from "@/lib/consultation";
import { pageMetadata } from "@/lib/metadata";

const icons: Record<AboutIcon, LucideIcon> = {
  calendar: Calendar,
  layers: Layers,
  landmark: Landmark,
  briefcase: Briefcase,
  building: Building2,
};

export const metadata = pageMetadata({
  title: "About",
  description:
    "Sameera Polapragada is a senior Salesforce consultant with more than 10 years of experience across financial services, public sector, and enterprise organizations.",
  path: "/about",
});

export default function AboutPage() {
  const consultation = getConsultationLink();

  return (
    <>
      <section className="pt-16 pb-16 md:pt-24 md:pb-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(220px,0.72fr)_minmax(0,1.2fr)] lg:gap-20">
            <figure className="mx-auto w-full max-w-[280px] lg:max-w-[320px]">
              <div className="aspect-square overflow-hidden rounded-full border border-line bg-canvas-muted">
                <Image
                  src={siteConfig.profileImage.src}
                  alt={siteConfig.profileImage.alt}
                  width={siteConfig.profileImage.width}
                  height={siteConfig.profileImage.height}
                  priority
                  sizes="320px"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Profile photograph placeholder
              </figcaption>
            </figure>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                {aboutContent.eyebrow}
              </p>
              <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.1] text-ink sm:text-5xl">
                {aboutContent.title}
              </h1>
              <p className="mt-4 font-serif text-xl text-muted md:text-2xl">
                {aboutContent.subheading}
              </p>
              <div className="mt-6 max-w-xl space-y-5">
                {aboutContent.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-ink">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line" aria-labelledby="highlights-heading">
        <Container className="py-16 md:py-24">
          <FadeIn>
            <SectionHeading
              id="highlights-heading"
              title={aboutContent.highlightsTitle}
              size="compact"
            />
            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {aboutContent.highlights.map((item, index) => {
                const Icon = icons[item.icon];

                return (
                  <li
                    key={item.id}
                    className={cn(
                      "flex items-start gap-3 py-5 sm:px-6",
                      index > 0 && "border-t border-line sm:border-t-0",
                      index % 2 === 1 && "sm:border-l sm:border-line",
                      index >= 2 && "sm:border-t sm:border-line lg:border-t-0",
                      index > 0 && "lg:border-l lg:border-line",
                    )}
                  >
                    <Icon
                      className="mt-0.5 shrink-0 text-accent"
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-snug text-ink">{item.label}</p>
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-28" aria-labelledby="approach-heading">
        <Container>
          <FadeIn>
            <SectionHeading id="approach-heading" title={aboutContent.approachTitle} size="compact" />
            <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
              {aboutContent.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="md:border-l md:border-line md:pl-8 md:first:border-l-0 md:first:pl-0"
                >
                  <p className="font-serif text-sm text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-serif text-2xl text-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </FadeIn>
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-28" aria-labelledby="industries-heading">
        <Container>
          <FadeIn>
            <SectionHeading
              id="industries-heading"
              title={aboutContent.industriesTitle}
              size="compact"
            />
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {aboutContent.industries.map((industry) => {
                const Icon = icons[industry.icon];

                return (
                  <li key={industry.id}>
                    <article className="flex h-full flex-col border border-line bg-card p-8">
                      <Icon className="text-accent" size={22} strokeWidth={1.5} aria-hidden="true" />
                      <h3 className="mt-6 font-serif text-2xl text-ink">{industry.title}</h3>
                    </article>
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        </Container>
      </section>

      <ConsultationCTA
        title={aboutContent.ctaTitle}
        description=""
        showPlaceholderNote={false}
        actions={[
          {
            href: "/projects",
            label: "Explore My Work",
            variant: "secondary",
          },
          {
            href: consultation.href,
            label: siteConfig.bookingLabel,
            variant: "primary",
            external: consultation.external,
            icon: "calendar",
          },
        ]}
      />
    </>
  );
}
