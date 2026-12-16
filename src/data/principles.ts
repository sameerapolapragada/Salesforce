import type { Principle } from "@/types/content";

export const principles: Principle[] = [
  {
    id: "direct",
    label: "Direct",
    description:
      "You work with the consultant who joins the conversations and does the configuration.",
  },
  {
    id: "scoped",
    label: "Scoped",
    description:
      "The process is written down and agreed before the org is changed.",
  },
  {
    id: "readable",
    label: "Readable",
    description:
      "Automation, fields, and permissions are left in a form a future administrator can follow.",
  },
  {
    id: "finished",
    label: "Finished",
    description:
      "Documentation and a handover session are part of the engagement, scheduled with the build.",
  },
];
