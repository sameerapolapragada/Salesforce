---
title: "Salesforce Data 360 and Snowflake: Zero-Copy Integration vs Traditional ETL"
slug: salesforce-data-360-snowflake-zero-copy-integration
excerpt: "Data Cloud is now Data 360. How Snowflake zero-copy federation differs from traditional ETL, which connection still has compute and governance cost, and when an ingested table remains the better design. Zero copy is not zero cost."
category: Integration & Data
tags:
  - Data 360
  - Snowflake
  - Integration
  - ETL
  - Governance
  - Architecture
author_name: Sameera Polapragada
seo_title: "Salesforce Snowflake Integration: Zero Copy vs ETL"
seo_description: "Compare Data 360 zero-copy Snowflake access with traditional ETL. Federation avoids a stored copy, not the compute or governance cost of querying it."
primary_keyword: Salesforce Snowflake integration
secondary_keywords:
  - Salesforce Data 360
  - Salesforce Data Cloud
  - Snowflake zero-copy integration
  - Salesforce ETL
  - Data federation
  - Enterprise data warehouse
  - Salesforce data migration
  - Federated data access
long_tail_keywords:
  - How to integrate Salesforce Data 360 with Snowflake
  - Salesforce zero-copy integration vs ETL
  - Snowflake Salesforce data integration architecture
search_intent: Technical architecture and integration evaluation
reading_time_minutes: 4
cover_image_url: /images/blog/salesforce-data-360-snowflake-zero-copy-integration.svg
cover_image_alt: "Editorial illustration of two data stores with a dashed connection between them."
related_service_id: general-inquiry
related_articles:
  - salesforce-to-salesforce-retirement-migration-guide
  - salesforce-data-360-rag-evaluation-ai-accuracy
is_featured: false
status: draft
sources:
  - title: "Data 360 Integrations"
    organization: Salesforce
    date: ""
    url: "https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-data-cloud-integrations.html"
  - title: "About Salesforce Data 360"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US"
  - title: "Snowflake Connector"
    organization: Salesforce
    date: ""
    url: "https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-snowflake-connector.html"
  - title: "Set up the Salesforce Data Cloud Zero-Copy connector"
    organization: Snowflake
    date: ""
    url: "https://docs.snowflake.com/en/user-guide/data-integration/zero-copy/salesforce/setup"
  - title: "The Salesforce Developer's Guide to the Winter '27 Release"
    organization: Salesforce
    date: "2026-10-05"
    url: "https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release"
---

Salesforce Snowflake integration usually starts because the CRM is not the only system of record. Orders, invoices, and product usage often live in other databases. A warehouse is where those copies are modeled for reporting. Salesforce Data 360, the name Salesforce has used for Data Cloud since October 14, 2025, can ingest that data or query it in place. The rename did not, by Salesforce's note, change the function.

Zero copy means Data 360 does not store a second copy for that connection. It does not mean the query is free. Snowflake still computes. Data 360 can still meter consumption. Someone still governs who can see the rows.

## ETL, in one page

Traditional ETL extracts rows, transforms them, and loads a table you own. Freshness is the schedule. Storage is yours. Identity resolution, if you do it, runs on the copy. The design is predictable and easy to reprocess. It is also late by however long the job takes, and it creates another dataset to secure.

A hypothetical company might land three billing databases into Snowflake each night, then push a curated account table into Salesforce. That pattern is still valid. It is not a description of a migration I am publishing from a former employer.

## What Salesforce documents for Snowflake

The Data 360 integration guide says you can ingest, which copies data in, or use zero-copy query or file federation, which queries Snowflake, Databricks, Redshift, or BigQuery in place. Private Connect is a network choice for several of those platforms, including Snowflake, and it is separate from the question of copying.

The Snowflake connector page says the connector is generally available and bidirectional, with zero copy through data share, file federation, and query federation. Government Cloud compliance is listed for data share and query federation. File federation is marked TBD on that page. Do not claim a FedRAMP level for file federation from that TBD.

Snowflake's own setup docs still say "Data Cloud" in places. They also say the Salesforce administrator needs the Data Cloud Architect permission set, creates a data share and a Snowflake V2 data share target, and pastes an enrollment ID. Snowflake shows the connector as connected only when its status says so. Salesforce can show a target as connected earlier. Trust the Snowflake status. Sharing an external data lake object back out to Snowflake is not supported in those steps. The enrollment ID should be treated like a credential.

Winter '27 also lets Data 360 code extensions run on zero-copy data lake or data model objects. The developer guide says the script does not need a special configuration. Query cost and freshness are still design issues.

## When each pattern fits

| Question | Lean toward ETL or ingestion | Lean toward zero-copy federation |
| --- | --- | --- |
| Data must be reshaped heavily before use | Yes | Only if the transform can run on the source or in a code extension you accept |
| The source must stay the system of record | Optional | Often the reason to federate |
| You need a point-in-time reload | Strong fit | You depend on the source's history |
| Volume is large and changes constantly | The copy may be expensive | Salesforce lists this as a federation case |
| The consumer is a Salesforce screen or agent that can tolerate source latency | Either | Possible, if the query is fast enough |

Identity resolution is a Data 360 capability on harmonized data. Do not assume a federated table is already a person match. [Retrieval evaluation](/blog/salesforce-data-360-rag-evaluation-ai-accuracy) is a later step if an agent will cite that data. [Salesforce-to-Salesforce retirement](/blog/salesforce-to-salesforce-retirement-migration-guide) is a different product. Do not replace it with a Snowflake share unless the business need is analytics, not partner record sync.

## Frequently asked questions

### Is Data 360 a different product from Data Cloud?

Salesforce says Data Cloud was rebranded to Data 360 on October 14, 2025, and that the functionality is unchanged. Older docs still say Data Cloud.

### Does zero copy remove warehouse cost?

No. It avoids storing a second copy inside Data 360 for that connection. Compute, credits, and governance remain.

### Can every Snowflake table be shared back from Data 360?

Snowflake's setup says a share that includes an external data lake object is not supported. Remove those objects before you link the share.

## References

- [Data 360 Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-data-cloud-integrations.html), Salesforce Developers.
- [About Salesforce Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US), Salesforce Help.
- [Snowflake Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-snowflake-connector.html), Salesforce Developers.
- [Set up the Salesforce Data Cloud Zero-Copy connector](https://docs.snowflake.com/en/user-guide/data-integration/zero-copy/salesforce/setup), Snowflake Documentation.
- [The Salesforce Developer's Guide to the Winter '27 Release](https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release), Salesforce, October 5, 2026.
