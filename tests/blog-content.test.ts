import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadLocalArticles } from "../src/lib/blog/local-posts.ts";
import { loadArticles, validateArticles } from "../scripts/import-blog-posts.ts";

describe("blog drafts", () => {
  it("accepts the fifteen draft articles", () => {
    const articles = loadArticles();
    assert.deepEqual(validateArticles(articles), []);
    assert.equal(articles.length, 15);
    assert.equal(new Set(articles.map((article) => article.slug)).size, 15);
  });

  it("loads the same articles for the public site", () => {
    const articles = loadLocalArticles();
    assert.equal(articles.length, 15);
    assert.equal(articles.filter((article) => article.is_featured).length, 1);
    assert.equal(articles.every((article) => article.content.includes("## ")), true);
    assert.equal(articles.every((article) => article.category), true);
  });
});
