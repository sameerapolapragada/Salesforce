---
title: "Salesforce Spring '27 Release: The Complete Readiness Checklist for Administrators"
slug: salesforce-spring-27-release-readiness-checklist
excerpt: "A Spring '27 checklist for administrators. Use your own instance date on Salesforce Trust, review release updates after preview, and test Flows, permissions, and integrations. Features that are not in the release notes are omitted."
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
seo_description: "Prepare for Salesforce Spring '27 using the instance date on Salesforce Trust. Confirm that maintenance date before any sandbox preview refresh."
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
cover_image_url: /images/blog/salesforce-spring-27-release-readiness-checklist.webp
cover_image_alt: "Salesforce seasonal release calendar, readiness checklist and development sandbox illustration."
related_service_id: salesforce-administration
related_articles:
  - salesforce-to-salesforce-retirement-migration-guide
  - salesforce-flow-test-mode-testing-best-practices
  - salesforce-flow-security-user-context-system-context
  - salesforce-web-console-vs-developer-console
is_featured: true
status: draft
last_reviewed: "2026-12-18"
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

The Salesforce Spring 27 release is the next seasonal platform upgrade, not a single feature you can turn on in one afternoon. Spring '27 is the name of one of those releases. On December 18, 2026, the Admin blog countdown that listed pre-release, sandbox-preview, and production dates could not be retrieved. Do not refresh a sandbox, or promise a production weekend, from the dates that previously appeared in this article.

## What you can confirm yourself

1. Open Salesforce Trust, find the instance, and read the maintenance tab. Trailhead's Winter '27 sharing unit tells administrators to do that for the date a release update is enforced. It does not publish a universal production calendar.
2. Read the release notes after Salesforce posts them. Until those notes name a feature, do not add it to a test plan because a summary mentioned it.
3. Salesforce's architecture blog says Salesforce-to-Salesforce retires with the Spring '27 release. That is a product retirement, not the full Spring '27 feature list. See the [migration guide](/blog/salesforce-to-salesforce-retirement-migration-guide).

A pre-release Developer Edition, when Salesforce offers one, is a separate org. It does not contain your objects, Flows, or integrations. A sandbox preview is where those customizations meet the new release. Refresh a sandbox only after you have confirmed, on Trust or in Salesforce's own preview instructions, that the refresh is required. Refreshing copies production data and metadata according to the sandbox type.

## Prepare the preview environment

After the preview org is available, open Setup and search for Release Updates. Note items that need action, items that are overdue, and items that Salesforce has archived. Archived updates are not open tasks. One Winter '27 example that Trailhead says will be enforced in Spring '27 is asynchronous sharing recalculation after large group or role changes. That is one update, not a description of the whole release.

## What to regression test

Do not try to click every Setup page. Test the paths that break business work.

- Record-triggered and autolaunched Flows that create or update records, especially those called by other automation. The [Flow testing](/blog/salesforce-flow-test-mode-testing-best-practices) and [Flow security](/blog/salesforce-flow-security-user-context-system-context) articles cover two Winter '27 changes that may already be in your org before Spring '27 arrives.
- Apex tests in a non-production org. Do not treat a browser editor as permission to change production Apex. The Web Console article's feature list could not be re-read on December 18, 2026.
- Named credentials, connected apps, and outbound callouts. A preview sandbox should not point at a production endpoint unless that integration is designed for it.
- Permission sets and sharing for a restricted user, not only for a system administrator.
- Any Salesforce-to-Salesforce connection. That product is scheduled for full retirement in Spring '27. See the [migration guide](/blog/salesforce-to-salesforce-retirement-migration-guide).

Write the expected result before you run the test. "The lead was assigned" is weaker than "the lead owner is the queue named Enterprise Inbound."

## Communicate the release

Tell stakeholders the production window, what you will test, and what should stay unchanged. Invite process owners to user-acceptance testing only when a screen, email, or approval changes.

## Administrator checklist

Before preview:

- Record the production and sandbox instance names.
- If a pre-release org is actually available, use it only to learn. It is not a copy of your metadata.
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

Spring '27 readiness is your instance's Trust date plus a test list. The feature list has to come from the release notes. This article does not repeat calendar dates that could not be re-read on December 18, 2026.

## Frequently asked questions

### Has Salesforce published every Spring '27 feature?

Do not assume that from this article. Use the release notes Salesforce posts for your clouds. A countdown page that could not be opened on December 18, 2026 is not evidence that the notes are or are not complete.

### Does every org upgrade on the same day?

No. Trailhead tells administrators to look up the instance maintenance date on Salesforce Trust. This article does not list production weekends.

### Is a pre-release org enough for testing?

No, when Salesforce provides one. It is a separate org. Test your metadata in a sandbox that contains your configuration.

## References

- [Admin Release Countdown: Get Ready for Spring '27](https://admin.salesforce.com/blog/2026/admin-release-countdown-get-ready-for-spring-27), Salesforce, December 14, 2026.
- [Salesforce Active Product & Feature Retirements](https://help.salesforce.com/s/articleView?id=000381744&language=en_US&type=1), Salesforce, updated December 14, 2026.
- [Salesforce Trust](https://status.salesforce.com/), Salesforce. Use the maintenance calendar for your instance.