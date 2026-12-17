---
title: "Salesforce Flow Security in Winter '27: Understanding User Context and System Context"
slug: salesforce-flow-security-user-context-system-context
excerpt: "How Salesforce Flow user context differs from system context with or without sharing, what the Winter '27 user-context option requires at API 68.0, and which Flow types do not offer that setting. Test the path as a restricted user."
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
seo_description: "Winter '27 lets some Flows enforce the running user's permissions. See which Flow types and API versions qualify, and where system context still applies."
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
cover_image_url: /images/blog/salesforce-flow-security-user-context-system-context.jpg
cover_image_alt: "Editorial illustration of a shield layered over an automation path, in ivory and dark teal."
related_service_id: security-access-review
related_articles:
  - salesforce-flow-test-mode-testing-best-practices
  - salesforce-guardian-mcp-security-ai-agents
  - salesforce-ai-generated-code-governance
is_featured: false
status: draft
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

Winter '27 adds a fourth choice for some Flows. It does not make every Flow type identical.

## The four contexts

Salesforce Help documents How to Run the Flow:

- User or System Context. The launch method decides.
- User Context—Enforces User Permissions. The Flow uses the running user's access even when the caller is in system context. Help says this option is for screen Flows and autolaunched Flows on API version 68.0 or later.
- System Context with Sharing. Record access follows org-wide defaults, roles, sharing rules, teams, and territories. Object permissions, field-level security, and other user permissions are not enforced.
- System Context without Sharing. The Flow can access all data.

If the dropdown is missing, Help says you cannot change context for that Flow type. Do not assume a record-triggered Flow, a schedule-triggered Flow, or a platform-event Flow offers the new user-context option. Open that Flow and look.

In Metadata API, the enforced user option is `runInMode` value `UserMode`, available in API 68.0 and later. `SystemModeWithSharing` and `SystemModeWithoutSharing` are the system values. The API version is stored on the Flow version. Saving a different Flow at 68.0 does not change this one.

## What "enforced" covers

Jennifer W. Lee's October 5, 2026 admin post describes the Winter '27 option as always running with the running user's object-level access and sharing rules, including when Apex or another Flow in system context is the caller. Trailhead's Winter '27 architect maintenance module uses the same boundary: the option exists so a Flow does not inherit elevated permissions.

That is narrower than "the Flow is secure." A user with Modify All Data still passes a user-context check. A system-context Flow elsewhere in the transaction can still change the record after this Flow finishes. Field-level security matters on the system-context path because that path is documented as not honoring it.

## A restricted-record example

Suppose an autolaunched Flow updates Contact.Email when an Account is edited. A support user can edit the Account and cannot edit Contact email.

If the Flow runs in system context without sharing, the email can change even though the user cannot edit that field. If the Flow is a screen or autolaunched Flow on API 68.0 and is set to User Context—Enforces User Permissions, the update should fail or skip in line with that user's access. The should is the product claim. Prove it in a sandbox with that user, not with your own administrator login.

This is an illustration, not a log from an org I administer.

## Design choices

Prefer the enforced user context when a person is the reason the record changes and the Flow type allows it. Use system context with sharing only when you can name the records that must move and the user who must not need access to all of them. System context without sharing is an administrative tool. Review it like code that uses "without sharing," and include it in [Flow tests](/blog/salesforce-flow-test-mode-testing-best-practices) and in [deployment review](/blog/salesforce-ai-generated-code-governance).

Agents and external tools add another caller. A Flow that is safe for a sales user is not automatically safe when an agent runs it. See [MCP security](/blog/salesforce-guardian-mcp-security-ai-agents) for the extra trust boundary. Least privilege still means a permission set for the job, not a cloned administrator profile.

## Mistakes that survive a demo

- Testing only as an administrator.
- Assuming every Flow type shows the new dropdown.
- Leaving the Flow on an API version before 68.0 and expecting the new behavior.
- Using system context without sharing because a fault was annoying.
- Forgetting that system context with sharing still bypasses field-level security.

## Frequently asked questions

### Does Winter '27 change every Flow?

No. Salesforce documents User Context—Enforces User Permissions for screen and autolaunched Flows on API 68.0 or later. Other types may not offer the dropdown.

### Does system context with sharing enforce field-level security?

No. Help says it enforces record-level access and does not enforce object permissions or field-level access.

### Should user-context Flows still be tested?

Yes. Context selects whose access is evaluated. It does not prove the permission set is correct. Run the Flow as the restricted user.

## References

- [Set Flow Run Context](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_mode.htm&language=en_US&type=5), Salesforce Help.
- [Jen's Top Winter '27 Release Features For Admins](https://admin.salesforce.com/blog/2026/jens-top-winter-27-release-features-for-admins), Salesforce, October 5, 2026.
- [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm), Metadata API Developer Guide, Salesforce.
- [Platform sharing and visibility updates for Winter '27](https://trailhead.salesforce.com/content/learn/modules/salesforce-architect-certification-maintenance-winter-27/discover-whats-new-with-platform-sharing-and-visibility-for-winter-27), Trailhead.
