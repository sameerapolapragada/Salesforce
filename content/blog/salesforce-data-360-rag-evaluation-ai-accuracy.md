---
title: "Salesforce Data 360 RAG Evaluation: How to Measure AI Accuracy and Retrieval Quality"
slug: salesforce-data-360-rag-evaluation-ai-accuracy
excerpt: "How Retriever Playground and Data 360 quality metrics score retrieval separately from the written answer, how to build a small service test set, and why this article does not report a benchmark result. No score in the article was measured."
category: Agentforce & AI
tags:
  - Data 360
  - RAG
  - Agentforce
  - Evaluation
  - Retriever
  - Accuracy
author_name: Sameera Polapragada
seo_title: "Salesforce Data 360 RAG Evaluation: A Practical Guide"
seo_description: "Measure retriever context precision and faithfulness in Data 360 before you judge the agent's answer. These metrics are not a finished accuracy score."
primary_keyword: Salesforce RAG evaluation
secondary_keywords:
  - Salesforce Data 360 RAG
  - Retrieval augmented generation
  - Agentforce RAG
  - AI accuracy evaluation
  - RAG faithfulness
  - AI retrieval relevance
  - Salesforce Retriever Playground
  - Enterprise AI evaluation
long_tail_keywords:
  - How to evaluate Salesforce RAG performance
  - How to measure Agentforce retrieval accuracy
  - Salesforce Data 360 retriever evaluation metrics
search_intent: Technical education and AI engineering
reading_time_minutes: 4
cover_image_url: /images/blog/salesforce-data-360-rag-evaluation-ai-accuracy.jpg
cover_image_alt: "Editorial illustration of a question, retrieved documents, and a simple score panel."
related_service_id: general-inquiry
related_articles:
  - salesforce-data-360-snowflake-zero-copy-integration
  - salesforce-agentforce-multi-agent-architecture
  - salesforce-guardian-mcp-security-ai-agents
is_featured: false
status: draft
sources:
  - title: "The Salesforce Developer's Guide to the Winter '27 Release"
    organization: Salesforce
    date: "2026-10-05"
    url: "https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release"
  - title: "Billing Considerations for Testing Retrievers"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=data.c360_a_retriever_testing_billing.htm&type=5"
  - title: "About Salesforce Data 360"
    organization: Salesforce
    date: ""
    url: "https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US"
---

Retrieval-augmented generation answers a question from documents you supply, then asks a model to write from those documents. Salesforce RAG evaluation is the habit of scoring the search and the sentence separately. A fluent answer can still cite the wrong article. A correct article can still be summarized badly.

Salesforce's developer guide to Winter '27, published October 5, 2026, describes Retriever Playground Advanced Mode. You provide a question and a reference answer. The playground reports context precision, retrieval response time, and the chunks that came back. Context precision, in that description, reflects whether relevant chunks rank above irrelevant ones. The same release stores quality rows in the data model object `ssot__AiRetrieverQualityMetric__dlm`, including context precision, answer relevancy, faithfulness, the user utterance, and the retrieved context IDs. The guide shows a query that averages those scores for the last seven days by retriever API name.

Those names are Salesforce fields. Research papers use similar words with different formulas. Do not treat a blog's faithfulness definition as the Data 360 calculation unless Help says so.

## Why the split matters

Retrieval answers "did we fetch the right passages?" Generation answers "did the model stay inside them?" If you only read the final email, you cannot tell which half failed. An agent that misses the return policy will keep missing it until the knowledge article or the retriever changes. An agent that fetches the policy and then invents a 90-day window has a grounding problem.

Testing consumes credits. Salesforce documents billing considerations for retriever tests. Run a small set on purpose. This article does not report an experiment. No score below is a result from a tenant.

## A hypothetical service set

A knowledge base has articles for returns, shipping, and warranty. A useful test row has the question, the article that should rank first, and a short reference answer a reviewer accepts. Ten rows are enough to find a broken filter. They are not a certification.

| Question | What "good retrieval" means here | What you still judge by hand |
| --- | --- | --- |
| How long is the return window? | The returns article outranks shipping | The stated number matches the article |
| Can I return a final-sale item? | The exception is in the chunk, not only the title | The answer does not soften a hard rule |
| Where is my order? | Order data, if it is in scope, not a generic FAQ | The answer does not invent a tracking number |

Outdated articles fail both columns. If the policy changed and the index did not, faithfulness to the old article is the wrong success. Refresh the source, then re-run the same questions. [Snowflake or another warehouse](/blog/salesforce-data-360-snowflake-zero-copy-integration) may be where the source table lives. Federation does not update a knowledge index by itself.

## A workflow you can repeat

1. Write questions from real cases, with the source article named.
2. Run them in Retriever Playground Advanced Mode when that feature is in the org.
3. Record context precision and the chunk list. If the right article is missing, stop. Do not grade the sentence.
4. Read faithfulness and answer relevancy on the rows that retrieved the right context.
5. Send failures to the article owner or the retriever filter, not to a prompt that says "be more accurate."
6. Query `ssot__AiRetrieverQualityMetric__dlm` on a schedule only after you know the fields match your org. Names can change. Check the object before you build a dashboard.

[Agent design](/blog/salesforce-agentforce-multi-agent-architecture) decides which retriever an agent may call. [Tool security](/blog/salesforce-guardian-mcp-security-ai-agents) decides which external server may join the conversation. A high faithfulness score does not authorize a tool.

## Limits

The playground does not prove the agent is safe, current, or complete. It scores the tests you wrote. Add a question every time a customer gets a wrong answer. Keep a person on refunds and policy exceptions. Monitoring is the ongoing version of the same sheet, not a one-time project.

## Frequently asked questions

### Are these the same metrics as an academic RAG paper?

No. Use the Salesforce field names and the playground definitions. A paper's formula can differ even when the word faithfulness matches.

### Does a passing playground run mean the agent is accurate?

It means those questions retrieved and scored as configured. New questions and stale articles are outside that run.

### Do retriever tests cost anything?

Salesforce documents billing considerations for testing retrievers. Check that page and your contract before a large batch.

## References

- [The Salesforce Developer's Guide to the Winter '27 Release](https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release), Salesforce, October 5, 2026.
- [Billing Considerations for Testing Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_retriever_testing_billing.htm&type=5), Salesforce Help.
- [About Salesforce Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US), Salesforce Help.
