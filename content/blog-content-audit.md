# Salesforce Insights content audit

Generated: 2026-12-17T07:57:10.592Z

All 15 articles are drafts. Nothing in this audit publishes them, emails subscribers, or deploys the site.

## Counts

- AIforce and Headless Salesforce: Is the Traditional CRM Interface Becoming Optional?: 749 substantive words, 4 min, Agentforce & AI
- Agentforce and Marketing Cloud: The Future of Two-Way Conversational Email: 714 substantive words, 4 min, Agentforce & AI
- Salesforce Agentforce Multi-Agent Architecture: How Enterprise AI Agents Work Together: 706 substantive words, 4 min, Agentforce & AI
- Governing AI-Generated Salesforce Code Before Production Deployment: 748 substantive words, 4 min, Security & Access
- ChatGPTforce Explained: How Salesforce and OpenAI Are Transforming Enterprise CRM: 762 substantive words, 4 min, Agentforce & AI
- Salesforce CPQ vs Revenue Cloud in 2027: Should Your Business Migrate?: 757 substantive words, 4 min, CPQ
- Salesforce Data 360 RAG Evaluation: How to Measure AI Accuracy and Retrieval Quality: 752 substantive words, 4 min, Agentforce & AI
- Salesforce Data 360 and Snowflake: Zero-Copy Integration vs Traditional ETL: 719 substantive words, 4 min, Integration & Data
- Salesforce Flow Security in Winter '27: Understanding User Context and System Context: 783 substantive words, 4 min, Security & Access
- Salesforce Flow Test Mode: How to Prevent Automation Failures Before Deployment: 788 substantive words, 4 min, Flow & Automation
- Geminiforce Explained: What the Salesforce and Google AI Partnership Means for Businesses: 722 substantive words, 4 min, Agentforce & AI
- Salesforce Guardian and MCP Security: Protecting Enterprise AI Agents: 739 substantive words, 4 min, Security & Access
- Salesforce Spring '27 Release: The Complete Readiness Checklist for Administrators: 848 substantive words, 5 min, Salesforce Administration
- Salesforce-to-Salesforce Retirement: Migration Options and a Spring '27 Readiness Checklist: 717 substantive words, 4 min, Integration & Data
- Salesforce Web Console vs Developer Console: A Practical Guide for Salesforce Developers: 772 substantive words, 4 min, Implementation

## Publication readiness

Ready for editorial review as drafts. Not ready for production publication until you approve it.

The newsletter and consulting blocks are rendered by the existing article template. They are not duplicated in the Markdown, so the public page does not show two subscription forms.

Canonical URLs use NEXT_PUBLIC_SITE_URL when it is set. It is empty in the local environment, so dry-run canonicals use https://example.com. Set the production site URL before publishing.

The database trigger recalculates reading time from the full Markdown body, including references. The stored minute can differ from the substantive-word estimate by one minute.

Internal links point at the other drafts. They will not resolve for public readers until those articles are published.

Admin and developer documentation hosts returned HTTP 403 to the review client. Claims that depend on those pages are marked below and should be re-read in a browser before production publication. Help, Trailhead, Snowflake, and the Salesforce news and product pages that returned HTTP 200 were accepted as reachable.

## Suggested publication order

1. Salesforce Spring '27 readiness checklist, featured after it is published.
2. Salesforce-to-Salesforce retirement.
3. Flow Test Mode, Flow security, and Web Console.
4. CPQ compared with Revenue Cloud, then Data 360 and Snowflake.
5. AI code governance and MCP security.
6. Agentforce architecture, RAG evaluation, ChatGPTforce, Geminiforce, headless Salesforce, and conversational email.

## Unresolved technical claims

- **aiforce-headless-salesforce-crm-architecture.** December 2026 dates are expectations in the announcement. Lightning is not described as discontinued.
- **salesforce-agentforce-marketing-cloud-conversational-email.** Generally available wording is Salesforce's, for Marketing Cloud Next. Account Engagement is a different product. No conversion rate is claimed.
- **salesforce-agentforce-multi-agent-architecture.** General availability is from the Winter '27 developer guide, which returned 403 and was not re-read. A supervisor-style handoff is labeled as a design, not a feature name.
- **salesforce-ai-generated-code-governance.** The checklist is a recommendation. It is not a NIST, SOX, or other compliance certification. Confirm the Apex user-mode default on the Trailhead unit before relying on the API version.
- **salesforce-chatgptforce-openai-crm-integration.** Available-now and coming-soon items follow the December 2, 2026 press release. The release says unreleased features may be mentioned.
- **salesforce-cpq-vs-revenue-cloud-2027.** End of sale is not end of life, and no license price is stated. Salesforce does not describe a forced migration in the July 10, 2026 article.
- **salesforce-data-360-rag-evaluation-ai-accuracy.** Metric names come from the Winter '27 developer guide, which returned 403 and was not re-read. No evaluation was run for this article.
- **salesforce-data-360-snowflake-zero-copy-integration.** Zero copy is not zero cost. File federation on Government Cloud is still marked TBD in the connector notes.
- **salesforce-flow-security-user-context-system-context.** User-context enforcement is limited to the Flow types and API version in Help. Not every Flow type uses the same permissions.
- **salesforce-flow-test-mode-testing-best-practices.** Flow Test Mode is beta and limited to the Flow types Salesforce names. The admin post returned 403 and was not re-read. Passing tests are not org-wide regression proof.
- **salesforce-geminiforce-google-gemini-integration.** Salesforce in Gemini is described as beta in the December 9, 2026 story. No pricing or performance numbers are stated.
- **salesforce-guardian-mcp-security-ai-agents.** Help labels the MCP Servers metric beta. A Low score is not a security guarantee. Runtime blocking of a changed tool is not claimed.
- **salesforce-spring-27-release-readiness-checklist.** No Spring '27 feature list is invented. Milestone dates come from the December 14, 2026 admin countdown, which returned 403 to this client and was not re-read.
- **salesforce-to-salesforce-retirement-migration-guide.** Retirement follows the Help articles. The cutover is the instance's Spring '27 upgrade, not one global clock time.
- **salesforce-web-console-vs-developer-console.** No Developer Console retirement date is stated. Web Console is not available on Government Cloud in the sources used. The FAQ returned 403 and was not re-read.

## Import

`blog:validate` passed. `blog:import:dry-run` listed all 15 slugs and wrote nothing. `blog:import` stopped because `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY` are empty, so no draft rows were created. Import is idempotent by slug, writes status draft, and skips a row whose content was edited in the database unless `--overwrite` is passed. It never updates slugs that are not in `content/blog`. `blog:publish` refuses to run without `--confirm-publish` and was not run.
