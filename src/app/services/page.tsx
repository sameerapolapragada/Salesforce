import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { engagementProcess, pricingDisclaimer } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services & Pricing",
  description:
    "Focused Salesforce solutions with transparent starting prices and clearly defined deliverables. Personalized expertise without the complexity of large consulting engagements.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="pt-16 pb-8 md:pt-24">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="My services"
            title="Services & Pricing"
            description="Focused Salesforce solutions with transparent starting prices and clearly defined deliverables. Personalized expertise without the complexity of large consulting engagements."
          />
        </Container>
      </section>

      <section className="pb-16 md:pb-24" aria-labelledby="service-catalog-heading">
        <Container>
          <h2 id="service-catalog-heading" className="sr-only">
            Service catalog
          </h2>
          <FadeIn>
            <ServiceCatalog />
          </FadeIn>
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-24" aria-labelledby="process-heading">
        <Container>
          <SectionHeading id="process-heading" title="How It Works" size="compact" />
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {engagementProcess.map((step, index) => (
              <li
                key={step.title}
                className="lg:border-l lg:border-line lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
              >
                <p className="font-serif text-sm text-accent">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-serif text-2xl text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line py-12 md:py-16" aria-label="Pricing disclaimer">
        <Container>
          <p className="max-w-3xl text-sm leading-relaxed text-muted">{pricingDisclaimer}</p>
        </Container>
      </section>
    </>
  );
}
