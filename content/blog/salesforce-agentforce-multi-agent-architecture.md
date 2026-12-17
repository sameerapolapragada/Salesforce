---
title: "Salesforce Agentforce Multi-Agent Architecture: How Enterprise AI Agents Work Together"
slug: salesforce-agentforce-multi-agent-architecture
excerpt: "What Salesforce made generally available for multi-agent solutions in Winter '27, where Agent Script and MCP tool exposure fit, and which orchestration patterns remain your design rather than a product feature. Test the handoff before you scale it."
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
seo_description: "Winter '27 made Agentforce multi-agent solutions generally available. Separate that fact from orchestration patterns you still have to design."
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
cover_image_url: /images/blog/salesforce-agentforce-multi-agent-architecture.jpg
cover_image_alt: "Editorial illustration of a central node connected to several smaller agent nodes."
related_service_id: flow-automation
related_articles:
  - aiforce-headless-salesforce-crm-architecture
  - salesforce-guardian-mcp-security-ai-agents
  - salesforce-data-360-rag-evaluation-ai-accuracy
is_featured: false
status: draft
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

Salesforce Agentforce architecture is the set of agents, instructions, actions, and data each agent is allowed to use. A multi-agent design splits that work. One agent qualifies a lead. Another answers a case. A third may only retrieve policy. Salesforce's developer guide to Winter '27, published October 5, 2026, says multi-agent solutions are generally available in that release, along with further Agent Script language features. It also says agents built with Agent Script Builder can be exposed as MCP tools, and that legacy agents need to be upgraded before that exposure works.

General availability of multi-agent solutions does not mean Salesforce ships a finished sales-and-service pair for your org. You still decide the responsibilities.

## One agent or several

A single agent is easier to test and easier to blame. It also tends to collect unrelated instructions until the prompt is a manual. Several agents keep each instruction set smaller. The cost is handoff: which agent speaks next, what context moves with the conversation, and what happens when both could answer.

The following split is a conceptual pattern, not a Salesforce feature name. A sales agent may see opportunities and products. A service agent may see cases and knowledge. An orchestration step, which might be another agent or a Flow, chooses between them. If that orchestration is not a documented Agentforce object in your org, label it as your design.

## What Winter '27 actually added

The developer guide says Agent Script gained language features so more logic can live in the script without an extra action or a prompt workaround. It points to an open-source Agent Script repository for the grammar and linter. Deployment of the agent definition, version, authoring bundle, and Apex action class is described for orgs on API version 68.0. Until production is on that version, the guide says to keep the previous metadata types when deploying from a Winter '27 sandbox.

Exposing an agent as an MCP tool is limited to agents built in Agent Script Builder. The agent's required inputs become the tool schema. That is a precise constraint. A diagram that shows every agent calling every other agent is not supported by that sentence.

## A hypothetical handoff

A customer asks about a delayed order and then asks for a discount on the renewal. A service agent can retrieve the order and the case. A sales agent can draft the renewal quote. The handoff should carry the account ID, the case ID, and the fact that a person has not approved a discount. It should not carry the service agent's entire transcript into a quote email.

This is a hypothetical. It is not an implementation report. Ground the service answer with a retriever you can score, as discussed in [RAG evaluation](/blog/salesforce-data-360-rag-evaluation-ai-accuracy). Keep external tools behind the controls in [MCP security](/blog/salesforce-guardian-mcp-security-ai-agents). If the same work is started from ChatGPT or Gemini, read [headless Salesforce](/blog/aiforce-headless-salesforce-crm-architecture) before you assume the Agentforce identity model is the one in use.

## Operations

Give each agent the minimum objects and actions. Log the agent identity on the record change. Define a human path for refunds, discounts, and outbound email. Decide the timeout when a second agent does not respond, and what the user sees. More agents can add latency and more than one model call. Salesforce's agent pricing notes in the AIforce announcement say packaging can change and that enterprise agents may be metered. Do not publish a cost estimate from that sentence alone.

Monitor answers you can grade. A fluent handoff can still cite the wrong policy.

## Frequently asked questions

### Are multi-agent solutions generally available?

Salesforce's October 5, 2026 developer guide says Winter '27 makes multi-agent solutions generally available. Confirm the feature in your org's release.

### Can any agent be an MCP tool?

The same guide says only agents built with Agent Script Builder can be exposed that way, after legacy agents are upgraded.

### Is a supervisor agent a Salesforce feature?

Not by that name in the sources used here. If you add an agent whose only job is routing, call it your design and test the route.

## References

- [The Salesforce Developer's Guide to the Winter '27 Release](https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release), Salesforce, October 5, 2026.
- [Salesforce Expands AIforce](https://www.salesforce.com/news/stories/aiforce-ecosystem-announcement/), Salesforce, December 3, 2026.
- [Monitor MCP Server Configurations in Security Center (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_mcp_servers.htm&release=264&type=5), Salesforce Help.
