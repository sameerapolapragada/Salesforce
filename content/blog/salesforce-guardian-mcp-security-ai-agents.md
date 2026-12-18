---
title: "Salesforce Guardian and MCP Security: Protecting Enterprise AI Agents"
slug: salesforce-guardian-mcp-security-ai-agents
excerpt: "What Salesforce documents about MCP server risk scores in Security Center, why the Winter '27 metric is beta, and a practical allowlist for third-party tools that a score does not replace. Guardian is not a complete security guarantee."
category: Security & Access
tags:
  - Security
  - MCP
  - Agentforce
  - Guardian
  - Governance
  - AI
author_name: Sameera Polapragada
seo_title: "Salesforce MCP Security: Guardian Risk Score Guide"
seo_description: "Security Center can score third-party MCP servers, and the metric is beta. Use the score as a review signal, not as a complete security guarantee."
primary_keyword: Salesforce MCP security
secondary_keywords:
  - Salesforce Guardian
  - Model Context Protocol
  - MCP server security
  - Agentforce security
  - Enterprise AI governance
  - AI agent permissions
  - Prompt injection
  - Salesforce data protection
long_tail_keywords:
  - How Salesforce Guardian evaluates MCP security risks
  - Salesforce Agentforce MCP security best practices
  - How to secure third-party MCP servers
search_intent: Technical security education and enterprise risk management
reading_time_minutes: 4
cover_image_url: /images/blog/salesforce-guardian-mcp-security-ai-agents.webp
cover_image_alt: "AI agent and external tools connected through a conceptual security gateway."
related_service_id: security-access-review
related_articles:
  - salesforce-agentforce-multi-agent-architecture
  - salesforce-ai-generated-code-governance
  - salesforce-data-360-rag-evaluation-ai-accuracy
is_featured: false
status: draft
last_reviewed: "2026-12-18"
sources:
  - title: "Monitor MCP Server Configurations in Security Center (Beta)"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_mcp_servers.htm&release=264&type=5"
  - title: "Winter '27 Release: Top Development and Security Features"
    organization: Salesforce
    date: "2026-10-13"
    url: "https://www.salesforce.com/blog/platform-winter-27-release/"
  - title: "Unlocking Trust and Security with AIforce in Salesforce Guardian"
    organization: Salesforce
    date: "2026-11-17"
    url: "https://admin.salesforce.com/blog/2026/unlocking-trust-security-with-aiforce-in-salesforce-guardian"
  - title: "Explore New Features in Headless 360 Platform Development"
    organization: Salesforce
    date: ""
    url: "https://trailhead.salesforce.com/content/learn/modules/winter-27-release-highlights/see-whats-new-headless-360-platform-developer-and-salesforce-guardian"
---

Model Context Protocol is a way for an AI client to discover tools and call them. A third-party MCP server is another trust boundary. The model will read the tool's name, description, and schema as instructions about what the tool does. A poisoned description can steer the agent. A server that changes its tools after you approved them can do something else at runtime.

Salesforce MCP security, in the Winter '27 material, is a way to see and score those servers. It is not a guarantee that an agent is safe.

## What is documented

The Help release note titled as a beta, including the edition list, the Security Center license, and the mid-September 2026 date, did not render on December 18, 2026. This article does not repeat those availability limits as facts.

The metric is there to check risk scores, look for suspicious server URLs, and audit who configured a server and when. Changes are tracked when servers are added, removed, or modified. An All-Data view color-codes servers Low, Medium, or High. Opening the tool count shows tool-level detail.

Salesforce's October 13, 2026 platform blog describes the same Low, Medium, or High score, scanned at registration and monitored for change, so admins can block high-risk servers. The November 17, 2026 admin post also calls MCP Security part of Security Center and currently in beta, and says scores are surfaced so admins can block threats before they reach agents. Trailhead's Winter '27 unit uses that same registration-scan description.

The platform blog says all features in that post are generally available unless otherwise noted, and it describes the score. The Help page that would confirm or remove a beta label did not render. Do not call the metric generally available, or beta, from this article. Review the server yourself either way.

## What the score is not

A Low score is not a penetration test. The release note does not publish a formula, a list of every attack the score detects, or a promise that prompt injection in a user message will be stopped. Tool poisoning, excessive permissions, and data leaving the org are related risks. The score is one signal about the server configuration Security Center can see.

Do not present Salesforce Guardian as a complete security program. Pair the score with an allowlist, least privilege, and a person for high-impact actions. Those last items are recommendations, not extra product features.

## A practical allowlist

1. Name the business reason for each MCP server.
2. Record the URL, the owner, and the date in the same place Security Center audits.
3. Read every tool description in a plain-text editor before you accept it.
4. Grant the agent the fewest Salesforce objects that tool needs. See [Flow context](/blog/salesforce-flow-security-user-context-system-context) if the tool runs a Flow.
5. Require a person to approve refunds, outbound customer email, and permission changes.
6. Re-review when Security Center shows a modification. A changed tool is a new decision.
7. Keep the conversation and the record ID so you can trace an action. [Code review](/blog/salesforce-ai-generated-code-governance) does not replace this log.

[Agent architecture](/blog/salesforce-agentforce-multi-agent-architecture) still matters. An agent with a narrow job and a dangerous tool is more exposed than an agent with a broad prompt and no tools. Retrieval quality is a separate problem, covered in [RAG evaluation](/blog/salesforce-data-360-rag-evaluation-ai-accuracy).

Re-check the Help label when you enable the metric. Beta terms can limit support and can change the screen. If Security Center is not in the org, the score does not exist, and the allowlist above is the control you actually have.

## Frequently asked questions

### Is the MCP Servers metric generally available?

Unknown. The platform blog describes the score and says features in that post are generally available unless noted. The Help note that would confirm a beta label, a license, or an edition list did not render. Confirm the screen in the org.

### Does a High score block the server by itself?

The platform blog says administrators can block high-risk servers and also uses the phrase "automatically." Those sentences are not the same instruction. Verify the control on the screen. Do not assume a score blocks a server.

### Is Guardian enough for regulated data?

No. It is one control. Your retention, access reviews, and approval rules still have to exist outside the score.

## References

- [Monitor MCP Server Configurations in Security Center (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_mcp_servers.htm&release=264&type=5), Salesforce Help, Winter '27.
- [Winter '27 Release: Top Development and Security Features](https://www.salesforce.com/blog/platform-winter-27-release/), Salesforce, October 13, 2026.
- [Unlocking Trust and Security with AIforce in Salesforce Guardian](https://admin.salesforce.com/blog/2026/unlocking-trust-security-with-aiforce-in-salesforce-guardian), Salesforce, November 17, 2026.
- [Explore New Features in Headless 360 Platform Development](https://trailhead.salesforce.com/content/learn/modules/winter-27-release-highlights/see-whats-new-headless-360-platform-developer-and-salesforce-guardian), Trailhead.
