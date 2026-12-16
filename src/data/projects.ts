import type { Project } from "@/types/content";

/**
 * Anonymized Salesforce initiatives.
 * Client names, dates, percentages, and outcomes that are not listed here
 * should not be added.
 */
export const projects: Project[] = [
  {
    id: "okta-mfa",
    title: "Okta MFA Implementation",
    category: "Enterprise Security",
    icon: "shield",
    points: [
      "Implemented Okta multi-factor authentication for a Salesforce user base of 700 users.",
      "Integrated enterprise identity management with Salesforce authentication.",
      "Supported user enrollment, authentication configuration and rollout.",
      "Strengthened enterprise authentication and access security.",
    ],
    highlights: [{ value: "700", label: "Users" }],
    tags: ["Okta", "MFA", "Salesforce Security", "Identity Management"],
  },
  {
    id: "lightning-migration",
    title: "Salesforce Classic to Lightning Migration",
    category: "Platform Modernization",
    icon: "zap",
    points: [
      "Transitioned 1,000 users from Salesforce Classic to Lightning Experience.",
      "Supported modernization of existing Salesforce functionality and user interfaces.",
      "Addressed migration readiness, compatibility and user adoption requirements.",
      "Enabled a modern and consistent Salesforce user experience.",
    ],
    highlights: [{ value: "1,000", label: "Users Migrated" }],
    tags: ["Lightning Experience", "Migration", "Change Management"],
  },
  {
    id: "enterprise-data",
    title: "Enterprise Data Migration & Integration",
    category: "Data & Integration",
    icon: "database",
    points: [
      "Consolidated data from multiple backend databases and diverse source formats.",
      "Supported data transformation and consolidation into the Snowflake data warehouse.",
      "Migrated consolidated enterprise data from Snowflake into Salesforce.",
      "Focused on data consistency, integrity and migration readiness.",
    ],
    tags: ["Snowflake", "Data Migration", "ETL", "Salesforce Integration"],
  },
  {
    id: "account-engagement",
    title: "Pardot / Account Engagement Implementation",
    category: "Marketing Automation",
    icon: "megaphone",
    points: [
      "Implemented end-to-end Salesforce Account Engagement functionality.",
      "Configured prospect management, segmentation and lead nurturing.",
      "Established email marketing, campaign workflows and marketing automation.",
      "Aligned marketing and sales processes through Salesforce integration.",
    ],
    tags: ["Pardot", "Account Engagement", "Marketing Automation", "Campaigns"],
  },
  {
    id: "government-cloud",
    title: "Salesforce Government Cloud Configuration",
    category: "Public Sector",
    icon: "landmark",
    points: [
      "Configured Salesforce Government Cloud to support public sector operations.",
      "Aligned platform functionality with organizational and security requirements.",
      "Supported access management, business processes and platform configuration.",
      "Focused on secure and maintainable capabilities for government operations.",
    ],
    tags: ["Government Cloud", "Public Sector", "Access Management"],
  },
  {
    id: "customer-onboarding",
    title: "Customer Onboarding Automation",
    category: "Process Automation",
    icon: "users",
    points: [
      "Supported Salesforce-based customer onboarding across nine business units.",
      "Automated more than 40 manual workflows.",
      "Implemented workflow automation, exception handling and operational processes.",
      "Contributed to approximately 3,500 hours in annual operational savings.",
    ],
    highlights: [
      { value: "40+", label: "Workflows" },
      { value: "9", label: "Business Units" },
      { value: "3,500", label: "Hours Saved Annually" },
    ],
    tags: ["Service Cloud", "Flow", "Process Automation", "Onboarding"],
  },
  {
    id: "quote-to-cash",
    title: "Quote-to-Cash CPQ Transformation",
    category: "Revenue Operations",
    icon: "layers",
    points: [
      "Supported Salesforce CPQ implementation and quote-to-cash transformation.",
      "Configured product offerings, pricing rules and discount controls.",
      "Streamlined quote generation, approval routing and commercial workflows.",
      "Aligned sales automation with business and governance requirements.",
    ],
    tags: ["Salesforce CPQ", "Quote-to-Cash", "Pricing", "Approvals"],
  },
];
