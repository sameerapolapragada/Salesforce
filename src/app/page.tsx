import type { Metadata } from "next";
import { CertificationBadge } from "@/components/CertificationBadge";
import { Container } from "@/components/Container";
import { ExpertiseCard } from "@/components/ExpertiseCard";
import { FadeIn } from "@/components/FadeIn";
import { HeroSection } from "@/components/HeroSection";
import { MetricCard } from "@/components/MetricCard";
import { SectionHeading } from "@/components/SectionHeading";
import { certifications } from "@/data/certifications";
import { cloudExpertise, impactMetrics } from "@/data/home";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

const homeDescription =
  "Salesforce consultant with 10+ years of experience in implementation, automation, integration, and reporting for financial services, public sector, and enterprise organizations.";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} · ${siteConfig.role}`,
  },
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} · ${siteConfig.role}`,
    description: homeDescription,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · ${siteConfig.role}`,
    description: homeDescription,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="border-t border-line" aria-labelledby="impact-heading">
        <Container className="py-16 md:py-24">
          <FadeIn>
            <SectionHeading id="impact-heading" title="Professional impact" size="compact" />
            <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {impactMetrics.map((metric) => (
                <li
                  key={metric.id}
                  className={cn(
                    "border-t border-line py-8 first:border-t-0 sm:border-l sm:px-6 sm:nth-[2n+1]:border-l-0 sm:nth-[-n+2]:border-t-0 md:nth-[2n+1]:border-l md:nth-[3n+1]:border-l-0 md:nth-[-n+3]:border-t-0 lg:border-l lg:nth-[3n+1]:border-l lg:nth-[5n+1]:border-l-0 lg:border-t-0 lg:px-7 lg:py-2",
                  )}
                >
                  <MetricCard metric={metric} />
                </li>
              ))}
            </ul>
          </FadeIn>
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-28">
        <Container>
          <div className="grid items-stretch gap-16 lg:grid-cols-2 lg:gap-20">
            <FadeIn className="h-full">
              <div className="flex h-full flex-col">
                <SectionHeading
                  id="certifications-heading"
                  title="Salesforce Certifications"
                  description="My Salesforce certifications validate my expertise and commitment to the platform."
                  size="compact"
                />
                <ul className="mt-8 flex flex-1 flex-col gap-4" aria-labelledby="certifications-heading">
                  {certifications.map((certification) => (
                    <li key={certification.id} className="flex-1">
                      <CertificationBadge certification={certification} />
                    </li>
                  ))}
                </ul>
                {siteConfig.trailblazerUrl ? (
                  <a
                    href={siteConfig.trailblazerUrl}
                    className="mt-6 inline-flex text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Trailblazer certification profile
                  </a>
                ) : null}
              </div>
            </FadeIn>

            <FadeIn className="h-full">
              <div className="flex h-full flex-col">
                <SectionHeading
                  id="cloud-heading"
                  title="Cloud Expertise"
                  description="Specialized experience across key Salesforce clouds and solutions."
                  size="compact"
                />
                <ul className="mt-8 flex flex-1 flex-col gap-4" aria-labelledby="cloud-heading">
                  {cloudExpertise.map((area) => (
                    <li key={area.id} className="flex-1">
                      <ExpertiseCard area={area} />
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
