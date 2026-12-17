---
title: "Salesforce Spring '27 Release: The Complete Readiness Checklist for Administrators"
slug: salesforce-spring-27-release-readiness-checklist
excerpt: "A practical Spring '27 readiness checklist for administrators. It covers the pre-release org, sandbox preview dates, release notes, release updates, Flow and integration testing, permissions review, and how to communicate the production windows. Unannounced features are omitted."
category: Salesforce Administration
tags:
  - Salesforce release
  - Spring 27
  - Sandbox preview
  - Release updates
  - Change management
  - Administration
author_name: Sameera Polapragada
seo_title: "Salesforce Spring '27 Release Readiness for Admins"
seo_description: "Prepare for Salesforce Spring '27 with verified dates, sandbox preview steps, release-update review, and a practical administrator testing checklist."
primary_keyword: Salesforce Spring 27 release
secondary_keywords:
  - Salesforce Spring 27 release notes
  - Salesforce Spring 27 release date
  - Salesforce release readiness
  - Salesforce sandbox preview
  - Salesforce seasonal release
  - Salesforce administrator checklist
  - Salesforce Spring 2027 updates
long_tail_keywords:
  - How to prepare for Salesforce Spring 27 release
  - Salesforce Spring 27 sandbox preview dates
  - Salesforce release readiness checklist for administrators
search_intent: Informational and practical implementation guidance
reading_time_minutes: 5
cover_image_url: /images/blog/salesforce-spring-27-release-readiness-checklist.svg
cover_image_alt: "Editorial illustration of a release calendar and checklist on a warm ivory background with dark teal marks."
related_service_id: salesforce-administration
related_articles:
  - salesforce-to-salesforce-retirement-migration-guide
  - salesforce-flow-test-mode-testing-best-practices
  - salesforce-flow-security-user-context-system-context
  - salesforce-web-console-vs-developer-console
is_featured: true
status: draft
sources:
  - title: "Admin Release Countdown: Get Ready for Spring '27"
    organization: Salesforce
    date: "2026-12-14"
    url: "https://admin.salesforce.com/blog/2026/admin-release-countdown-get-ready-for-spring-27"
  - title: "Salesforce Active Product & Feature Retirements"
    organization: Salesforce
    date: "2026-12-14"
    url: "https://help.salesforce.com/s/articleView?id=000381744&language=en_US&type=1"
  - title: "Salesforce Trust"
    organization: Salesforce
    date: ""
    url: "https://status.salesforce.com/"
---

The Salesforce Spring 27 release is the next seasonal platform upgrade, not a single feature you can turn on in one afternoon. Salesforce delivers three major releases a year. Spring '27 follows that pattern: some behavior changes automatically, some updates require an administrator to review them, and a few products retire on the release boundary.

Salesforce has published the preparation calendar. It has not yet published a complete list of every Spring '27 feature in the source used for this article. Treat feature lists that appear only in unofficial roundups as unverified until they are in the release notes.

## What is already scheduled

Salesforce's Admin blog, published December 14, 2026, gives these milestones:

1. December 17, 2026: sign up for a pre-release Developer Edition, or sign back into a Winter '27 pre-release org.
2. December 21, 2026: review the release notes for the products your organization uses.
3. January 7, 2027, before 6 p.m. Pacific Time: refresh a sandbox if it is not already scheduled for preview.
4. January 8, 2027: sandbox preview begins. Confirm the upgrade window for your sandbox instance on Salesforce Trust.
5. January 15, February 5, and February 20, 2027: production rollout windows. Your instance uses one of those dates. Confirm it on the maintenance calendar rather than assuming the first date.
6. January 20, 2027: Salesforce plans to publish an admin-focused feature roundup. That post is a guide, not a substitute for the notes.

Specific Spring '27 product features are not listed here because they were not available in that countdown. Add them to your test plan only after the December 21 notes, or a later official update, name them.

## Prepare the preview environment

A pre-release org is a separate Developer Edition. It is useful for learning. It does not contain your objects, Flows, permission sets, or integrations.

Sandbox preview is where those customizations meet the new release. Use the Sandbox Preview instructions to see whether an instance stays on the current release or moves to preview. If you need early access and the sandbox is not on the preview instance, refresh it before the January 7 cutoff. Refreshing copies production data and metadata according to the sandbox type, so warn anyone using that sandbox.

After preview starts, open Setup and search for Release Updates. Note items that need action, items that are overdue, and items that Salesforce has archived. Archived updates are not open tasks.

## What to regression test

Do not try to click every Setup page. Test the paths that break business work.

- Record-triggered and autolaunched Flows that create or update records, especially those called by other automation. The [Flow testing](/blog/salesforce-flow-test-mode-testing-best-practices) and [Flow security](/blog/salesforce-flow-security-user-context-system-context) articles cover two Winter '27 changes that may already be in your org before Spring '27 arrives.
- Apex tests in a non-production org. Production Apex stays read-only, including in [Web Console](/blog/salesforce-web-console-vs-developer-console).
- Named credentials, connected apps, and outbound callouts. A preview sandbox should not point at a production endpoint unless that integration is designed for it.
- Permission sets and sharing for a restricted user, not only for a system administrator.
- Any Salesforce-to-Salesforce connection. That product is scheduled for full retirement in Spring '27. See the [migration guide](/blog/salesforce-to-salesforce-retirement-migration-guide).

Write the expected result before you run the test. "The lead was assigned" is weaker than "the lead owner is the queue named Enterprise Inbound."

## Communicate the release

Tell stakeholders the production window, what you will test, and what should stay unchanged. Invite process owners to user-acceptance testing only when a screen, email, or approval changes.

## Administrator checklist

Before preview:

- Record the production and sandbox instance names.
- Sign in to a pre-release org.
- List business-critical Flows, Apex, and integrations.
- Identify whether Salesforce-to-Salesforce is enabled.

During preview:

- Read the release notes for the clouds you use.
- Review Release Updates and retirement notices.
- Run the critical-path tests with a restricted user.
- Log defects with the release name, the org, and the steps.

After production upgrades:

- Repeat the smoke test in production with data you are allowed to use.
- Confirm scheduled jobs and integrations resumed.
- Close or retest any preview defect.
- Tell users what changed and what did not.

Spring '27 readiness is a calendar plus a test list. The dates above are the verified milestones. The feature list still has to come from the release notes.

## Frequently asked questions

### Has Salesforce published every Spring '27 feature?

Not in the December 14, 2026 countdown. That post schedules the release notes for December 21, 2026. Use the notes, not a secondary summary, before you promise a feature to users.

### Does every org upgrade on January 15, 2027?

No. Salesforce listed January 15, February 5, and February 20, 2027 as rollout windows. Match your instance on Salesforce Trust.

### Is a pre-release org enough for testing?

No. It is a separate Developer Edition. Test your metadata in a sandbox preview.

## References

- [Admin Release Countdown: Get Ready for Spring '27](https://admin.salesforce.com/blog/2026/admin-release-countdown-get-ready-for-spring-27), Salesforce, December 14, 2026.
- [Salesforce Active Product & Feature Retirements](https://help.salesforce.com/s/articleView?id=000381744&language=en_US&type=1), Salesforce, updated December 14, 2026.
- [Salesforce Trust](https://status.salesforce.com/), Salesforce. Use the maintenance calendar for your instance.