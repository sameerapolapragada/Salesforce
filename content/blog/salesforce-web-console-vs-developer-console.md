---
title: "Salesforce Web Console vs Developer Console: A Practical Guide for Salesforce Developers"
slug: salesforce-web-console-vs-developer-console
excerpt: "Winter '27 made Salesforce Web Console generally available and hid Developer Console by default. What each browser tool can do, how to turn Developer Console back on, and what still belongs in VS Code. No retirement date is stated."
category: Implementation
tags:
  - Web Console
  - Developer Console
  - Apex
  - Winter 27
  - Developer tools
  - SOQL
author_name: Sameera Polapragada
seo_title: "Salesforce Web Console and Developer Console Compared"
seo_description: "Web Console is the Winter '27 browser IDE. Developer Console can be turned back on. Compare both with VS Code before you change a team workflow."
primary_keyword: Salesforce Web Console
secondary_keywords:
  - Salesforce Developer Console
  - Salesforce Web Console Winter 27
  - Salesforce Apex development
  - Salesforce browser IDE
  - Salesforce development tools
  - Salesforce SOQL
  - Salesforce debugging
  - Salesforce developer productivity
long_tail_keywords:
  - Difference between Salesforce Web Console and Developer Console
  - How to use Salesforce Web Console
  - Is Salesforce Developer Console being replaced
search_intent: Technical education and product comparison
reading_time_minutes: 4
cover_image_url: /images/blog/salesforce-web-console-vs-developer-console.svg
cover_image_alt: "Editorial illustration of a browser window with abstract code lines, not a Salesforce product screenshot."
related_service_id: general-inquiry
related_articles:
  - salesforce-ai-generated-code-governance
  - salesforce-flow-test-mode-testing-best-practices
  - salesforce-spring-27-release-readiness-checklist
is_featured: false
status: draft
sources:
  - title: "The Salesforce Developer's Guide to the Winter '27 Release"
    organization: Salesforce
    date: "2026-10-05"
    url: "https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release"
  - title: "Web Console FAQ"
    organization: Salesforce
    date: ""
    url: "https://developer.salesforce.com/docs/platform/webconsole/guide/faq.html"
  - title: "Web Console overview"
    organization: Salesforce
    date: ""
    url: "https://developer.salesforce.com/docs/platform/webconsole/overview"
---

Salesforce Web Console is a browser IDE built into the org. Salesforce Developer Console is the older in-browser tool many teams still use for anonymous Apex, SOQL, and logs. Winter '27, documented in Salesforce's October 5, 2026 developer guide, makes Web Console generally available and stops showing Developer Console in Setup by default. That is a menu change, not a published retirement date. The FAQ says you can turn Developer Console back on.

## What Web Console does

The developer guide says you open Web Console from the Setup menu or from Edit on an Apex class or trigger. In it you can edit and save Apex, view and edit Lightning web components through Org Browser, run anonymous Apex, build SOQL and see a query plan, run Apex tests, create a trace flag, read debug logs, and retrieve or deploy metadata.

Apex in a production org stays read-only. Edit in a sandbox or another non-production org. Queries require the Use Any API Client permission. The FAQ adds Web Console User and View All Data for access, and says only an administrator can enable the tool for the org. Users cannot switch it on for themselves.

Editions in the FAQ are Developer, Enterprise, Unlimited, Performance, and Professional, with functionality that varies. Professional orgs have restricted code access. Web Console is not available on Salesforce Government Cloud yet. The overview calls the tool free and aimed at short, in-org tasks, as a step between Developer Console and a heavier desktop IDE.

Saved files deploy to the org that launched the console. The browser holds a temporary copy while you edit. Storage follows the org's residency. You cannot open one org's files from another org's My Domain.

## How to put Developer Console back

In Setup, search Development, open Web Console, and set Enable Developer Console to Active. If Web Console is Inactive, Developer Console is the default. If both are Active, both appear. Salesforce asks teams who switch back to say why. There is no date in these pages that says Developer Console will be removed.

## Where VS Code and the CLI still fit

Web Console is not feature parity with a local project. A package with many directories, a pull request, and a pipeline belongs in source control. Use the CLI or VS Code for that work, then use Web Console when you need a log, a query plan, or a small sandbox edit without installing anything. [Flow tests](/blog/salesforce-flow-test-mode-testing-best-practices) are a separate tool. [Review of generated Apex](/blog/salesforce-ai-generated-code-governance) does not change because the editor is in the browser. [Release windows](/blog/salesforce-spring-27-release-readiness-checklist) still decide when production metadata changes.

| Question | Web Console | Developer Console | Local IDE and CLI |
| --- | --- | --- | --- |
| Winter '27 default | Shown | Hidden until enabled | Unchanged |
| Production Apex edits | Read-only | Not a reason to edit production | Deploy through your pipeline |
| Government Cloud | Not available yet | Check your org | Usually the practical option |
| Source control | Not a project repo | Not a project repo | The right place |

## A first week with both tools

Enable Web Console in a sandbox and leave Developer Console Active so the team can compare the same class. Open a known Apex class, save a comment-only change, and run its test. Then run the same SOQL in both tools and compare the query plan. If the plan is missing, check Use Any API Client before you blame the editor.

Keep production edits out of both consoles. A developer who needs a log from production can open a read-only class and a debug log, then copy the finding into the work item. The change itself still goes through source control. If the org is on Government Cloud, skip Web Console until Salesforce says it is available there, and keep the local IDE as the working tool.

That comparison is enough to choose a team default. It is not a claim that every Developer Console button has a Web Console equivalent. Confirm the current FAQ before you retire a personal workflow.

## Frequently asked questions

### Is Developer Console retired?

Not in the Winter '27 sources used here. It is hidden by default and can be set back to Active. Do not quote a removal date that Salesforce has not published.

### Can I edit Apex in production with Web Console?

No. The FAQ and the developer guide say production Apex is read-only. Change a sandbox and deploy.

### Does Web Console replace VS Code?

No. It covers in-org edit, query, test, and log tasks. A packaged project still belongs in source control.

## References

- [The Salesforce Developer's Guide to the Winter '27 Release](https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release), Salesforce, October 5, 2026.
- [Frequently Asked Questions](https://developer.salesforce.com/docs/platform/webconsole/guide/faq.html), Web Console, Salesforce Developers.
- [Web Console](https://developer.salesforce.com/docs/platform/webconsole/overview), Salesforce Developers.
