---
title: "Salesforce-to-Salesforce Retirement: Migration Options and a Spring '27 Readiness Checklist"
slug: salesforce-to-salesforce-retirement-migration-guide
excerpt: "Salesforce-to-Salesforce retires in Spring '27. How to inventory existing connections, compare official alternatives such as Partner Cloud and Salesforce Connect, and test the cutover so records are not duplicated. This is not every org-to-org integration."
category: Integration & Data
tags:
  - Integration
  - Salesforce-to-Salesforce
  - Spring 27
  - Data
  - Migration
  - Architecture
author_name: Sameera Polapragada
seo_title: "Salesforce-to-Salesforce Retirement Migration Guide"
seo_description: "Salesforce-to-Salesforce retires in Spring '27. Review the official timeline, replacement options, and a checklist for a controlled migration."
primary_keyword: Salesforce to Salesforce retirement
secondary_keywords:
  - Salesforce S2S retirement
  - Salesforce Spring 27 retirement
  - Salesforce integration alternatives
  - Salesforce org to org integration
  - Salesforce REST API
  - Salesforce data synchronization
  - Salesforce middleware
  - Salesforce integration migration
long_tail_keywords:
  - How to migrate from Salesforce to Salesforce
  - Alternatives to Salesforce to Salesforce integration
  - Salesforce S2S retirement migration checklist
search_intent: Practical problem solving and migration planning
reading_time_minutes: 4
cover_image_url: /images/blog/salesforce-to-salesforce-retirement-migration-guide.webp
cover_image_alt: "Legacy cloud integration transitioning to modern data synchronization and migration pathways."
related_service_id: salesforce-administration
related_articles:
  - salesforce-spring-27-release-readiness-checklist
  - salesforce-data-360-snowflake-zero-copy-integration
is_featured: false
status: draft
last_reviewed: "2026-12-18"
sources:
  - title: "Salesforce-to-Salesforce Retirement"
    organization: Salesforce
    date: "2026-11-25"
    url: "https://help.salesforce.com/s/articleView?id=005103355&language=en_US&type=1"
  - title: "Salesforce to Salesforce Is Being Retired (Release Update)"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_salesforce_to_salesforce_retiring_ru.htm&language=en_US&release=264&type=5"
  - title: "Salesforce to Salesforce"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=business_network_intro.htm&language=en_US&type=5"
  - title: "Replace Salesforce to Salesforce Before Its Spring '27 Retirement"
    organization: Salesforce
    date: "2026-11-20"
    url: "https://www.salesforce.com/blog/salesforce-to-salesforce-replacement-architecture/"
  - title: "Salesforce Active Product & Feature Retirements"
    organization: Salesforce
    date: "2026-12-14"
    url: "https://help.salesforce.com/s/articleView?id=000381744&language=en_US&type=1"
---

Salesforce-to-Salesforce is a specific Classic feature that shares records with another Salesforce org, often a partner, and accepts updates to those shared records. It is not a general name for every integration between two orgs. A REST call, a middleware flow, or a [Snowflake share](/blog/salesforce-data-360-snowflake-zero-copy-integration) can move Salesforce data and still have nothing to do with this product.

Salesforce's architecture blog says Salesforce retires Salesforce-to-Salesforce with the Spring '27 release and that you should look up the instance upgrade date on Salesforce Trust and finish the production cutover several weeks earlier. The Help pages that previously supplied the Spring '26 and Summer '26 phase dates, the edition list, and a February 2027 label did not render on December 18, 2026. Do not treat those phases as confirmed until you can read the Help retirement article. Confirm the instance date as part of [Spring '27 readiness](/blog/salesforce-spring-27-release-readiness-checklist).

## What the architecture article does confirm

Salesforce-to-Salesforce is a declarative feature that shares records between two Salesforce orgs. Retiring it does not retire every integration between orgs. The same article says no single replacement copies S2S exactly, and it sorts the options into a partner-facing path or a platform integration. If you only live in Lightning, still search Setup. A Classic feature can remain enabled underneath.

## Find what will break

Search for Salesforce-to-Salesforce in Setup. Export connections, published objects, subscribed objects, and field mappings. Ask each partner org whether it still accepts those records. A connection with no traffic for a year can still be a contract obligation.

Then classify each connection:

- The other party is a partner who can work in your org.
- The other party is a partner who must keep a copy.
- Both orgs are yours, and you need combined reporting.
- Both orgs are yours, and you only need to read records.
- The mapping is custom enough that none of the packaged options fit.

## Official alternatives

Salesforce's Help article maps use cases to products. These are recommendations from Salesforce, and several have license impact. Salesforce says to ask your account executive about cost. This article does not add prices.

| Need | Salesforce's stated option |
| --- | --- |
| A partner resells your offerings | Partner Cloud |
| Several of your orgs, shared reporting, source orgs keep their records | Data Cloud One |
| Read another org you own, without a second copy | Salesforce Connect cross-org adapter |
| A custom or multi-system copy | MuleSoft Anypoint, or MuleSoft for Flow |

Salesforce's architecture article adds Experience Cloud when partners can work in your org, and Partner Connect (Beta) on Partner Cloud when they need their own copy. As of the Winter '27 description in that article, Partner Connect supports accounts, contacts, leads, opportunities, and cases, and not every field type. Beta is not a promise of the final field list.

A custom REST or platform-event design remains possible. It is your integration, not an official S2S replacement. If you build it, define authentication, a shared external ID, what happens when the other org is down, and how you retry without creating a second lead. Reconciliation is a job: compare counts and a sample of fields after every load.

## Cutover checklist

- Inventory connections and the business owner of each one.
- Pick the replacement and confirm the license conversation separately from the design.
- Test in a sandbox where Salesforce-to-Salesforce is not configured. Salesforce warns that running both can duplicate data.
- Include a rejected record, a child arriving before its parent, and an unavailable target org.
- Finish production cutover weeks before your instance's Spring '27 upgrade, not the night before.
- Keep a rollback that stops the new sync. You cannot roll the retirement back after Spring '27.

## Frequently asked questions

### Will Salesforce-to-Salesforce keep working if we do nothing?

Only until your org receives the Spring '27 upgrade. After that, Salesforce says it no longer functions.

### Does this retire every org-to-org integration?

No. It retires the Salesforce-to-Salesforce product. Other APIs and middleware are separate, and some of the recommended replacements are themselves org-to-org tools.

### Can we run the old and new connections together in production?

Salesforce says it is possible and that duplicates are likely. Prefer a sandbox test with Salesforce-to-Salesforce turned off.

## References

- [Salesforce-to-Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&language=en_US&type=1), Salesforce, published November 25, 2026, updated November 22, 2026.
- [Salesforce to Salesforce Is Being Retired](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_salesforce_to_salesforce_retiring_ru.htm&language=en_US&release=264&type=5), Salesforce Help.
- [Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=business_network_intro.htm&language=en_US&type=5), Salesforce Help.
- [Replace Salesforce to Salesforce Before Its Spring '27 Retirement](https://www.salesforce.com/blog/salesforce-to-salesforce-replacement-architecture/), Salesforce, November 20, 2026.
- [Salesforce Active Product & Feature Retirements](https://help.salesforce.com/s/articleView?id=000381744&language=en_US&type=1), Salesforce, updated December 14, 2026.
