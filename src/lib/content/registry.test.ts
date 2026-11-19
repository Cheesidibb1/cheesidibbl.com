import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import { renderMarkdown } from "@/lib/markdown";
import { clearContentCache, getPosts } from "./registry";

const originalFetch = globalThis.fetch;
const env = process.env as Record<string, string | undefined>;
const originalNodeEnv = env.NODE_ENV;

afterEach(() => {
  clearContentCache();
  globalThis.fetch = originalFetch;
  env.NODE_ENV = originalNodeEnv;
});

test("getPosts refreshes remote markdown posts during development", async () => {
  env.NODE_ENV = "development";

  let callCount = 0;

  globalThis.fetch = async () => {
    callCount += 1;

    const posts = callCount === 1
      ? [{
          slug: "alpha",
          title: "First post",
          excerpt: "One",
          content: "# One",
          publishedAt: "2026-01-01",
          category: "Notes",
          author: "Test",
          tags: ["one"],
        }]
      : [{
          slug: "beta",
          title: "Second post",
          excerpt: "Two",
          content: "# Two",
          publishedAt: "2026-01-02",
          category: "Notes",
          author: "Test",
          tags: ["two"],
        }];

    return {
      ok: true,
      json: async () => posts,
    } as Response;
  };

  const first = await getPosts();
  const second = await getPosts();

  assert.ok(callCount > 1);
  assert.ok(first.some((post) => post.slug === "alpha"));
  assert.ok(second.some((post) => post.slug === "beta"));
});

test("renderMarkdown converts markdown and keeps image sources intact", () => {
  const html = renderMarkdown("# Hello\n\n![Cover](https://example.com/cover.jpg)");

  assert.match(html, /<h1>Hello<\/h1>/);
  assert.match(html, /<img[^>]*src="https:\/\/example\.com\/cover\.jpg"/);
});
