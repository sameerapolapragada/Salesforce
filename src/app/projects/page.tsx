import { ConsultationCTA } from "@/components/ConsultationCTA";
import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getConsultationLink } from "@/lib/consultation";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected Salesforce initiatives across enterprise security, platform modernization, data integration, marketing automation, public sector solutions, and business process transformation.",
  path: "/projects",
});

export default function ProjectsPage() {
  const consultation = getConsultationLink();

  return (
    <>
      <section className="pt-16 pb-8 md:pt-24">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="My work"
            title="Salesforce Projects"
            description="A showcase of selected Salesforce initiatives across enterprise security, platform modernization, data integration, marketing automation, public sector solutions and business process transformation."
          />
        </Container>
      </section>

      <section className="pb-20 md:pb-28" aria-labelledby="project-list-heading">
        <Container>
          <h2 id="project-list-heading" className="sr-only">
            Selected projects
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {projects.map((project, index) => (
              <li key={project.id} className="h-full">
                <FadeIn className="h-full" delay={Math.min(index * 0.04, 0.16)}>
                  <ProjectCard
                    project={project}
                    number={String(index + 1).padStart(2, "0")}
                  />
                </FadeIn>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ConsultationCTA
        title="Looking for Salesforce expertise for your next project?"
        description=""
        showPlaceholderNote={false}
        actions={[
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
