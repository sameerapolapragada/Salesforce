---
title: "Salesforce Agentforce Multi-Agent Architecture: How Enterprise AI Agents Work Together"
slug: salesforce-agentforce-multi-agent-architecture
excerpt: "Which Agentforce multi-agent claims could not be re-read on December 18, 2026, and which handoff rules remain a design choice rather than a documented product feature. Confirm the feature in your own org."
category: Agentforce & AI
tags:
  - Agentforce
  - Architecture
  - Agent Script
  - AI agents
  - Governance
  - Automation
author_name: Sameera Polapragada
seo_title: "Salesforce Agentforce Architecture for Multiple Agents"
seo_description: "The Winter '27 developer guide on multi-agent availability did not load. Keep handoff design separate from unverified product claims. Confirm it in your org."
primary_keyword: Salesforce Agentforce architecture
secondary_keywords:
  - Salesforce Agentforce multi-agent
  - Salesforce AI agents
  - Agent Script
  - Multi-agent orchestration
  - Agentforce actions
  - Enterprise AI architecture
  - Salesforce agent automation
  - AI agent governance
long_tail_keywords:
  - How Salesforce Agentforce multi-agent architecture works
  - How enterprise Salesforce AI agents collaborate
  - Salesforce Agentforce architecture best practices
search_intent: Technical education and enterprise architecture
reading_time_minutes: 4
cover_image_url: /images/blog/salesforce-agentforce-multi-agent-architecture.webp
cover_image_alt: "Conceptual network of specialized enterprise AI agents connected through an orchestration hub."
related_service_id: flow-automation
related_articles:
  - aiforce-headless-salesforce-crm-architecture
  - salesforce-guardian-mcp-security-ai-agents
  - salesforce-data-360-rag-evaluation-ai-accuracy
is_featured: false
status: draft
last_reviewed: "2026-12-18"
sources:
  - title: "The Salesforce Developer's Guide to the Winter '27 Release"
    organization: Salesforce
    date: "2026-10-05"
    url: "https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release"
  - title: "Salesforce Expands AIforce"
    organization: Salesforce
    date: "2026-12-03"
    url: "https://www.salesforce.com/news/stories/aiforce-ecosystem-announcement/"
  - title: "Monitor MCP Server Configurations in Security Center (Beta)"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_mcp_servers.htm&release=264&type=5"
---

Salesforce Agentforce architecture is the set of agents, instructions, actions, and data each agent is allowed to use. A multi-agent design splits that work. One agent qualifies a lead. Another answers a case. A third may only retrieve policy. That split is a design description. The October 5, 2026 developer guide that said multi-agent solutions are generally available, and that described Agent Script and MCP tool exposure, returned HTTP 403 on December 18, 2026. This article does not call multi-agent solutions generally available.

General availability of multi-agent solutions does not mean Salesforce ships a finished sales-and-service pair for your org. You still decide the responsibilities.

## One agent or several

A single agent is easier to test and easier to blame. It also tends to collect unrelated instructions until the prompt is a manual. Several agents keep each instruction set smaller. The cost is handoff: which agent speaks next, what context moves with the conversation, and what happens when both could answer.

The following split is a conceptual pattern, not a Salesforce feature name. A sales agent may see opportunities and products. A service agent may see cases and knowledge. An orchestration step, which might be another agent or a Flow, chooses between them. If that orchestration is not a documented Agentforce object in your org, label it as your design.

## What Winter '27 actually added

Agent Script language features, the open-source grammar, API version 68.0 deployment, and the Agent Script Builder limit on MCP tools were in that same unread guide. They are withdrawn until the page can be read. A diagram that shows every agent calling every other agent is a picture, not a documented product behavior.

## A hypothetical handoff

A customer asks about a delayed order and then asks for a discount on the renewal. A service agent can retrieve the order and the case. A sales agent can draft the renewal quote. The handoff should carry the account ID, the case ID, and the fact that a person has not approved a discount. It should not carry the service agent's entire transcript into a quote email.

This is a hypothetical. It is not an implementation report. Ground the service answer with a retriever you can score, as discussed in [RAG evaluation](/blog/salesforce-data-360-rag-evaluation-ai-accuracy). Keep external tools behind the controls in [MCP security](/blog/salesforce-guardian-mcp-security-ai-agents). If the same work is started from ChatGPT or Gemini, read [headless Salesforce](/blog/aiforce-headless-salesforce-crm-architecture) before you assume the Agentforce identity model is the one in use.

## Operations

Give each agent the minimum objects and actions. Log the agent identity on the record change. Define a human path for refunds, discounts, and outbound email. Decide the timeout when a second agent does not respond, and what the user sees. More agents can add latency and more than one model call. Salesforce's agent pricing notes in the AIforce announcement say packaging can change and that enterprise agents may be metered. Do not publish a cost estimate from that sentence alone.

Monitor answers you can grade. A fluent handoff can still cite the wrong policy.

Record which agent made the change, which action it called, and which person approved a refund, a discount, or an outbound email. Those records are a design requirement you can implement with the tools already in the org. They do not depend on the unread developer guide. If a second agent does not respond, decide the message the person sees and the record state you keep. Test that timeout with a restricted user before you add another agent to the path.

## Frequently asked questions

### Are multi-agent solutions generally available?

This article cannot answer that. The developer guide cited for general availability did not load on December 18, 2026. Check the feature in your org and in documentation you can open.

### Can any agent be an MCP tool?

The constraint that only Agent Script Builder agents can be exposed was in the same unread guide. Do not repeat it as a verified limit.

### Is a supervisor agent a Salesforce feature?

Not by that name in the sources used here. If you add an agent whose only job is routing, call it your design and test the route.

## References

- [The Salesforce Developer's Guide to the Winter '27 Release](https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release), Salesforce, October 5, 2026.
- [Salesforce Expands AIforce](https://www.salesforce.com/news/stories/aiforce-ecosystem-announcement/), Salesforce, December 3, 2026.
- [Monitor MCP Server Configurations in Security Center (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_mcp_servers.htm&release=264&type=5), Salesforce Help.
