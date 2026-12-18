---
title: "Salesforce Flow Security in Winter '27: Understanding User Context and System Context"
slug: salesforce-flow-security-user-context-system-context
excerpt: "What Trailhead confirms about the Winter '27 Flow option User Context—Enforces User Permissions, and which API version claims were removed because Help did not render. Test the Flow as a restricted user in a sandbox."
category: Security & Access
tags:
  - Flow
  - Security
  - Permissions
  - Sharing
  - Winter 27
  - Access
author_name: Sameera Polapragada
seo_title: "Salesforce Flow Security: User and System Contexts"
seo_description: "Trailhead documents a Flow option that keeps the running user's access. Test that option as a restricted user before you rely on the result."
primary_keyword: Salesforce Flow security
secondary_keywords:
  - Salesforce Flow user context
  - Salesforce Flow system context
  - Salesforce Flow permissions
  - Salesforce Flow execution context
  - Salesforce record access
  - Salesforce field-level security
  - Salesforce permission sets
  - Salesforce Winter 27 Flow
long_tail_keywords:
  - Difference between Salesforce Flow user context and system context
  - How Salesforce Flow respects user permissions
  - Salesforce Flow security best practices
search_intent: Technical education and security troubleshooting
reading_time_minutes: 4
cover_image_url: /images/blog/salesforce-flow-security-user-context-system-context.webp
cover_image_alt: "Separate user and system automation pathways with conceptual permission gates."
related_service_id: security-access-review
related_articles:
  - salesforce-flow-test-mode-testing-best-practices
  - salesforce-guardian-mcp-security-ai-agents
  - salesforce-ai-generated-code-governance
is_featured: false
status: draft
last_reviewed: "2026-12-18"
sources:
  - title: "Set Flow Run Context"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_mode.htm&language=en_US&type=5"
  - title: "Jen's Top Winter '27 Release Features For Admins"
    organization: Salesforce
    date: "2026-10-05"
    url: "https://admin.salesforce.com/blog/2026/jens-top-winter-27-release-features-for-admins"
  - title: "Flow Metadata API"
    organization: Salesforce
    date: ""
    url: "https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm"
  - title: "Platform sharing and visibility updates for Winter '27"
    organization: Salesforce
    date: ""
    url: "https://trailhead.salesforce.com/content/learn/modules/salesforce-architect-certification-maintenance-winter-27/discover-whats-new-with-platform-sharing-and-visibility-for-winter-27"
---

Salesforce Flow security depends on the run context, because the same element can either honor the running user or ignore that user's object permissions. Before Winter '27, a Flow set to user context could still inherit system context from the Flow or Apex that called it. The running user then appeared to "have" access they did not have on a screen.

Winter '27 adds an option Trailhead names User Context—Enforces User Permissions. Trailhead does not say every Flow type received it.

## What Trailhead confirms

Trailhead's Winter '27 architect module says that, previously, a Flow set to user context inherited system context when Apex or another Flow in system context called it. The new option is User Context—Enforces User Permissions. Trailhead's steps are: open the Flow, click Save, click Show Advanced, and under How to Run the Flow select that option. Trailhead says the Flow then runs with the running user's access and does not inherit the caller's elevated permissions.

The Help page that describes the other run-context choices, which Flow types offer the new option, and whether API 68.0 is required did not render on December 18, 2026. The Metadata API page that would confirm `runInMode` also returned 403. This article does not repeat those limits as facts. Open the Flow you intend to change and read the dropdown that is actually there. Do not assume a record-triggered, schedule-triggered, or platform-event Flow offers the new option.

## What that option does not settle

Trailhead says the new option uses the running user's access. It does not say a Flow is secure, and it does not describe field-level security for system context with sharing. A second Flow later in the same transaction can still change the record. The October 5, 2026 admin post that restated object access and sharing rules could not be retrieved on December 18, 2026, so this revision does not rely on it.

## A restricted-record example

Suppose an autolaunched Flow updates Contact.Email when an Account is edited. A support user can edit the Account and cannot edit Contact email. This is a hypothetical. It is not a log from an org.

Do not predict that the email update fails, or that it succeeds, until you run the Flow as that user. The earlier version of this article said the update should fail on API 68.0. That API version was not in the Trailhead page that was read.

## Design choices

Prefer the enforced user-context option when a person is the reason the record changes and the Flow offers the option. Treat system context as something you can name a reason for, the same way you would name a reason for an Apex class declared without sharing. Include the Flow in [deployment review](/blog/salesforce-ai-generated-code-governance). The [Flow testing](/blog/salesforce-flow-test-mode-testing-best-practices) article's setup steps were not re-verified on this audit date.

Agents and external tools add another caller. A Flow that is appropriate for a sales user is not automatically appropriate when an agent runs it. See [MCP security](/blog/salesforce-guardian-mcp-security-ai-agents). Least privilege still means a permission set for the job.

## Mistakes that survive a demo

- Testing only as an administrator.
- Assuming every Flow type shows the new dropdown.
- Assuming an API version that you have not checked on the Flow.
- Using a broader context because a fault was annoying.

## Frequently asked questions

### Does Winter '27 change every Flow?

Trailhead documents one new option, User Context—Enforces User Permissions, so a Flow does not inherit a caller's system context. It does not say every Flow type gained that option. Look at the Flow in front of you.

### Does system context with sharing enforce field-level security?

This article does not answer that. The Help page that distinguished record access from field-level security did not render on December 18, 2026. Test the field with a user who cannot see it.

### Should user-context Flows still be tested?

Yes. Context selects whose access is evaluated. It does not prove the permission set is correct. Run the Flow as the restricted user and write down the result.

## References

- [Set Flow Run Context](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_mode.htm&language=en_US&type=5), Salesforce Help.
- [Jen's Top Winter '27 Release Features For Admins](https://admin.salesforce.com/blog/2026/jens-top-winter-27-release-features-for-admins), Salesforce, October 5, 2026.
- [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm), Metadata API Developer Guide, Salesforce.
- [Platform sharing and visibility updates for Winter '27](https://trailhead.salesforce.com/content/learn/modules/salesforce-architect-certification-maintenance-winter-27/discover-whats-new-with-platform-sharing-and-visibility-for-winter-27), Trailhead.
