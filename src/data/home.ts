import type { ExpertiseArea, ImpactMetric } from "@/types/content";

/**
 * Home page content.
 * Impact metrics, expertise tags, and cloud areas are edited here.
 */

export const homeHero = {
  eyebrow: "Salesforce Consultant",
  headlineLead: "Transforming Business with",
  headlineAccent: "Salesforce",
  description:
    "10+ years of experience delivering scalable, secure and business-focused Salesforce solutions across Financial Services, Public Sector and Enterprise organizations.",
  tags: [
    "Implementation",
    "Automation",
    "Integration",
    "Reports & Dashboards",
    "CPQ",
    "Public Sector",
  ],
  workLabel: "Explore My Work",
  workHref: "/projects",
  image: {
    src: "/images/home-hero.webp",
    alt: "A laptop on a light wood desk showing a simple analytics dashboard, beside a plant in soft daylight.",
    width: 1152,
    height: 864,
  },
} as const;

export const impactMetrics: ImpactMetric[] = [
  {
    id: "experience",
    value: "10+",
    label: "Years of Salesforce Experience",
    icon: "calendar",
  },
  {
    id: "mfa",
    value: "700",
    label: "Users — MFA Implementation",
    icon: "shield",
  },
  {
    id: "lightning",
    value: "1,000",
    label: "Users — Lightning Migration",
    icon: "zap",
  },
  {
    id: "workflows",
    value: "40+",
    label: "Automated Workflows",
    icon: "workflow",
  },
  {
    id: "hours",
    value: "~3,500",
    label: "Hours Saved Annually",
    icon: "clock",
  },
];

export const cloudExpertise: ExpertiseArea[] = [
  { id: "sales-cloud", title: "Sales Cloud", icon: "layers" },
  { id: "service-cloud", title: "Service Cloud", icon: "lifebuoy" },
  { id: "marketing-cloud", title: "Marketing Cloud", icon: "megaphone" },
  {
    id: "pardot",
    title: "Pardot / Account Engagement",
    icon: "mail",
  },
  { id: "cpq", title: "Salesforce CPQ", icon: "calculator" },
];
