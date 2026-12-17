import type { Certification } from "@/types/content";

/**
 * Home page certifications.
 * Badge files are the official artwork published on the Trailhead
 * credential pages and stored locally. Do not redraw them.
 */

export const certifications: Certification[] = [
  {
    id: "administrator",
    name: "Salesforce Certified Administrator",
    description:
      "Validates core Salesforce platform knowledge, configuration, user management, security and administration expertise.",
    placeholder: false,
    image: {
      src: "/images/certifications/administrator.png",
      alt: "Salesforce Certified Platform Administrator badge",
      width: 1893,
      height: 1855,
    },
  },
  {
    id: "platform-developer-i",
    name: "Salesforce Certified Platform Developer I",
    description:
      "Demonstrates foundational expertise in developing custom applications, business logic and automation on the Salesforce platform.",
    placeholder: false,
    image: {
      src: "/images/certifications/platform-developer-i.png",
      alt: "Salesforce Certified Platform Developer badge",
      width: 1892,
      height: 1855,
    },
  },
];
