---
title: "Governing AI-Generated Salesforce Code Before Production Deployment"
slug: salesforce-ai-generated-code-governance
excerpt: "A practical review path for AI-generated Apex and Flow changes. These controls cover access mode, bulk behavior, tests, and approvals. They are recommendations, not a certification of regulatory compliance. Map them to the framework your auditors already use."
category: Security & Access
tags:
  - Governance
  - Apex
  - Security
  - DevOps
  - Code review
  - AI
author_name: Sameera Polapragada
seo_title: "Govern AI-Generated Salesforce Code Before Release"
seo_description: "Review AI-generated Apex for security, bulk patterns, and tests before release. A checklist is a recommendation, not a compliance certification."
primary_keyword: Salesforce AI code governance
secondary_keywords:
  - AI-generated Apex code
  - Salesforce Apex code review
  - Salesforce DevOps
  - Salesforce deployment governance
  - Salesforce security testing
  - Salesforce change management
  - AI coding assistants
  - Salesforce compliance controls
long_tail_keywords:
  - How to review AI-generated Salesforce Apex code
  - Salesforce AI code deployment best practices
  - How to govern AI-generated code in regulated industries
search_intent: Technical governance and risk management
reading_time_minutes: 4
cover_image_url: /images/blog/salesforce-ai-generated-code-governance.webp
cover_image_alt: "Software delivery pipeline with code analysis, testing, security and human approval checkpoints."
related_service_id: security-access-review
related_articles:
  - salesforce-flow-security-user-context-system-context
  - salesforce-flow-test-mode-testing-best-practices
  - salesforce-guardian-mcp-security-ai-agents
is_featured: false
status: draft
last_reviewed: "2026-12-18"
sources:
  - title: "Set Flow Run Context"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_mode.htm&language=en_US&type=5"
  - title: "Platform sharing and visibility updates for Winter '27"
    organization: Salesforce
    date: ""
    url: "https://trailhead.salesforce.com/content/learn/modules/salesforce-architect-certification-maintenance-winter-27/discover-whats-new-with-platform-sharing-and-visibility-for-winter-27"
  - title: "Web Console FAQ"
    organization: Salesforce
    date: ""
    url: "https://developer.salesforce.com/docs/platform/webconsole/guide/faq.html"
  - title: "Flow Test Mode (Beta): The Future of Flow Testing"
    organization: Salesforce
    date: "2026-09-29"
    url: "https://admin.salesforce.com/blog/2026/flow-test-mode-beta-the-future-of-flow-testing"
---

AI coding assistants can draft Apex, a test class, or a Flow faster than a person starting from a blank file. Salesforce AI code governance is the decision to treat that draft as untrusted until a person and an automated check accept it. The practices in this article are recommendations. A checklist does not, by itself, mean an organization complies with NIST, SOX, or any other framework. Map the controls you keep to the framework your auditors already use.

## What the draft gets wrong

Generated Apex often looks finished. Typical failures are ordinary engineering failures:

- The query is not selective, or the loop contains a query.
- The class uses system mode, or omits `USER_MODE`, so object and field access depend on API version rather than an explicit choice. Trailhead's Winter '27 sharing unit says classes at API 67.0 or later default database operations to user mode unless system mode is stated, and that older classes do not. Set the mode on purpose.
- A trigger updates every related record with no bulk test.
- Sharing is ignored because the sample ran as an administrator.
- The test asserts nothing about the field the business cares about.

Flows have the same shape. [User and system context](/blog/salesforce-flow-security-user-context-system-context) decide whether the running user is real. [Flow Test Mode](/blog/salesforce-flow-test-mode-testing-best-practices) can save a scenario. Neither replaces a review of what the automation is allowed to touch. An agent that can run the code is a further caller. See [MCP security](/blog/salesforce-guardian-mcp-security-ai-agents).

## A review sequence that stays small

1. Ask the assistant for an explanation of each query and DML, then read the explanation against the code. Discard the explanation if it names a field that is not in the class.
2. Run the static analysis your pipeline already trusts. Add a rule for SOQL or DML inside loops if you do not have one.
3. Require tests that fail when sharing or field-level security hides a record. A test that only runs as a system administrator is incomplete.
4. Deploy from source control. [Web Console](/blog/salesforce-web-console-vs-developer-console) can edit a sandbox. It is not the audit trail.
5. A named reviewer approves the change. The author and the reviewer are not the same person when the change touches permissions or customer data.
6. Store the work item, the diff, and the test run. That bundle is the evidence. The model conversation is optional context, not the record.

## Regulated industries

If your policy requires segregation of duties, keep it. An assistant does not become a second employee. If your policy requires a validated system, the validation plan has to name this tool. Do not add "AI reviewed" as a status. Say which tests ran and who approved the release.

Governor limits still apply. Generated bulkification that uses a map is only real if the test inserts more than one record and does not query inside the loop. Read that test.

## What to keep when the draft is wrong

Save the diff, not the chat, as the record of what shipped. If a generated class queries inside a loop, reject it even when the explanation sounds confident. Add one test that runs as a user who cannot see the field, and one test that inserts enough rows to expose a query in a loop. If either test is awkward to write, the design is the problem. The assistant is only the source of the first draft.

## Pre-deployment checklist

- The API version and access mode are explicit.
- No query or DML sits inside a loop unless you have justified it.
- A user without the permission cannot perform the action.
- Tests assert the business outcome and a negative case.
- The diff is in source control and a person approved it.
- Production is unchanged until the pipeline says so.

## Frequently asked questions

### Should we ban AI coding tools?

Not as a blanket rule in this recommendation. Ban unreviewed changes. Allow the tool where the pipeline can still reject the diff.

### Does Winter '27 user-mode Apex make review unnecessary?

No. Trailhead says the default changed for API 67.0 and later, and that you should still set the mode explicitly. Older classes keep the old default.

### Is this checklist a compliance certification?

No. It is a recommendation. Your compliance owner has to map it to the framework you actually follow.

## References

- [Set Flow Run Context](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_mode.htm&language=en_US&type=5), Salesforce Help.
- [Platform sharing and visibility updates for Winter '27](https://trailhead.salesforce.com/content/learn/modules/salesforce-architect-certification-maintenance-winter-27/discover-whats-new-with-platform-sharing-and-visibility-for-winter-27), Trailhead.
- [Web Console FAQ](https://developer.salesforce.com/docs/platform/webconsole/guide/faq.html), Salesforce Developers.
- [Flow Test Mode (Beta): The Future of Flow Testing](https://admin.salesforce.com/blog/2026/flow-test-mode-beta-the-future-of-flow-testing), Salesforce, September 29, 2026.
