import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadArticles, validateArticles } from "../scripts/import-blog-posts.ts";

describe("blog drafts", () => {
  it("accepts the fifteen draft articles", () => {
    const articles = loadArticles();
    assert.deepEqual(validateArticles(articles), []);
    assert.equal(articles.length, 15);
    assert.equal(new Set(articles.map((article) => article.slug)).size, 15);
  });
});
