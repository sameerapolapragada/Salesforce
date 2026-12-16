import type { ExpertiseArea } from "@/types/content";

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "sales-cloud",
    title: "Sales Cloud",
    description:
      "Opportunity stages, forecast categories, and the fields a sales team will keep current because they match the real motion of a deal.",
    icon: "layers",
  },
  {
    id: "service-cloud",
    title: "Service Cloud",
    description:
      "Case models, console layouts, and a short list of automation that follows the way a support day actually unfolds.",
    icon: "lifebuoy",
  },
  {
    id: "data-reporting",
    title: "Data and reporting",
    description:
      "Objects, relationships, and a maintained set of reports, each one attached to a decision someone makes.",
    icon: "chart",
  },
  {
    id: "adoption",
    title: "Adoption and handover",
    description:
      "Permission sets, written decisions, and time with the administrator who will own the org after the engagement ends.",
    icon: "book",
  },
];
