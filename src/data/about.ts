import type { EngagementStep } from "@/types/content";

export type AboutIcon = "calendar" | "layers" | "landmark" | "briefcase" | "building";

export const aboutContent = {
  eyebrow: "About me",
  title: "Hi, I'm Sameera Polapragada",
  subheading: "Senior Salesforce Consultant",
  paragraphs: [
    "I am a Salesforce professional with over 10 years of experience designing, implementing and optimizing Salesforce solutions across Financial Services, Public Sector and Enterprise organizations.",
    "My experience spans platform configuration, business process automation, data migration, enterprise security, marketing automation and quote-to-cash transformation. I enjoy understanding complex business requirements and translating them into practical, scalable and maintainable Salesforce solutions.",
    "My approach combines technical expertise with business process understanding, helping organizations simplify operations and get more value from their Salesforce investment.",
  ],
  highlightsTitle: "Professional highlights",
  highlights: [
    {
      id: "experience",
      label: "10+ Years of Salesforce Experience",
      icon: "calendar",
    },
    {
      id: "clouds",
      label: "Multi-Cloud Expertise",
      icon: "layers",
    },
    {
      id: "industries",
      label: "Multi-Industry Experience",
      icon: "landmark",
    },
    {
      id: "solutions",
      label: "Business-Driven Solutions",
      icon: "briefcase",
    },
  ] satisfies Array<{ id: string; label: string; icon: AboutIcon }>,
  approachTitle: "My Approach",
  steps: [
    {
      title: "Understand",
      description:
        "Understand business requirements, operational challenges, existing systems and user needs.",
    },
    {
      title: "Implement",
      description:
        "Design and configure practical, secure and maintainable Salesforce solutions aligned with business objectives.",
    },
    {
      title: "Optimize",
      description:
        "Improve processes, automation, platform adoption and long-term maintainability through continuous refinement.",
    },
  ] satisfies EngagementStep[],
  industriesTitle: "Domains & Industries",
  industries: [
    { id: "financial-services", title: "Financial Services", icon: "briefcase" },
    { id: "public-sector", title: "Public Sector", icon: "landmark" },
    { id: "enterprise", title: "Enterprise Organizations", icon: "building" },
  ] satisfies Array<{ id: string; title: string; icon: AboutIcon }>,
  ctaTitle: "Let's build Salesforce solutions that work for your business.",
};
