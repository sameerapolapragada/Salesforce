import type { EngagementStep, Service } from "@/types/content";

/**
 * Services and starting prices.
 * This is the only catalog. Do not add hours, delivery timelines,
 * retainers, or services that are not listed here.
 */
export const services: Service[] = [
  {
    id: "reports-dashboards",
    name: "Reports & Dashboards",
    price: "$299",
    icon: "chart",
    summary:
      "Transform Salesforce data into actionable insights with customized reports and dashboards.",
    included: [
      "Business reporting requirements assessment",
      "Custom report configuration",
      "Filters, groupings and formulas",
      "Business KPI configuration",
      "Dashboard design",
      "Report folder and access setup",
    ],
    deliverables: [
      "Up to 5 custom Salesforce reports",
      "1 interactive dashboard",
      "Configured filters and visualizations",
      "Report and dashboard access setup",
      "Usage and maintenance guide",
      "Client walkthrough",
    ],
  },
  {
    id: "salesforce-administration",
    name: "Salesforce Administration",
    price: "$799",
    icon: "settings",
    summary:
      "Configure and optimize your Salesforce environment to support evolving business requirements.",
    included: [
      "Business requirements assessment",
      "User setup and management",
      "Profiles and permission sets",
      "Custom objects and fields",
      "Lightning record pages",
      "Page layouts and record types",
      "Validation rules",
      "List views and application configuration",
    ],
    deliverables: [
      "Agreed Salesforce configurations",
      "Configured objects and fields",
      "Customized Lightning pages",
      "Updated permissions and access",
      "Configuration testing and validation",
      "Deployment to agreed environment",
      "Configuration documentation",
      "Administrator handover guide",
    ],
  },
  {
    id: "flow-automation",
    name: "Flow & Process Automation",
    price: "$499",
    icon: "workflow",
    summary: "Reduce manual tasks and streamline business processes using Salesforce Flow.",
    included: [
      "Business process assessment",
      "Automation requirements gathering",
      "Salesforce Flow solution design",
      "Record-triggered, screen or scheduled Flow configuration",
      "Business logic and decision rules",
      "Basic error handling",
      "Sandbox testing and deployment",
    ],
    deliverables: [
      "1 functional Salesforce Flow",
      "Business process diagram",
      "Flow configuration documentation",
      "Test scenarios and results",
      "Deployment to agreed environment",
      "Maintenance instructions",
      "Solution walkthrough",
    ],
  },
  {
    id: "security-access-review",
    name: "Security & Access Review",
    price: "$399",
    icon: "shield",
    summary:
      "Identify potential security configuration gaps and improve Salesforce access governance.",
    included: [
      "User access assessment",
      "Profiles and permission set review",
      "Role hierarchy assessment",
      "Organization-wide defaults review",
      "Sharing rules assessment",
      "MFA and authentication review",
      "Excessive permissions identification",
      "Session security review",
    ],
    deliverables: [
      "Security assessment report",
      "User access findings",
      "Identified permission gaps",
      "Security risk and priority matrix",
      "Recommended configuration changes",
      "Security improvement checklist",
      "Findings walkthrough",
    ],
    note: "Security remediation is scoped and quoted separately. This service is not a penetration test or compliance certification.",
  },
];

export const engagementProcess: EngagementStep[] = [
  {
    title: "Consult",
    description: "Discuss business requirements.",
  },
  {
    title: "Define",
    description: "Agree on scope, deliverables and final pricing.",
  },
  {
    title: "Execute",
    description: "Perform agreed configuration, implementation or assessment.",
  },
  {
    title: "Deliver",
    description: "Provide results, documentation and handover.",
  },
];

export const pricingDisclaimer =
  "All prices are starting prices for clearly defined Salesforce requirements. Final scope and pricing are confirmed following consultation. Additional requirements, complex customizations, integrations and ongoing support are quoted separately. Salesforce licenses and third-party subscription costs are not included.";

export function getService(id: string) {
  return services.find((service) => service.id === id);
}

export const inquiryOptions = [
  ...services.map((service) => ({ id: service.id, label: service.name })),
  { id: "general-inquiry", label: "General Inquiry" },
] as const;

export function serviceLabel(id: string) {
  return inquiryOptions.find((option) => option.id === id)?.label ?? id;
}

export function inquiryOptionLabel(option: { id: string; label: string }) {
  const service = services.find((item) => item.id === option.id);
  if (!service) return option.label;
  return `${service.name} — ${service.price} starting price`;
}
