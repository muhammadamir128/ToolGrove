import { test } from "node:test";
import assert from "node:assert/strict";
import { blogPath, categoryPath, parsePath, returnPath, toolPath } from "../src/lib/routes";
import { blogArticles } from "../src/lib/blog-data";
import { allTools, categories } from "../src/lib/tools-data";

test("every tool and category path resolves", () => {
  for (const tool of allTools) assert.equal(parsePath(toolPath(tool.id))?.toolId, tool.id);
  for (const c of categories) assert.equal(parsePath(categoryPath(c.id))?.categoryId, c.id);
});

test("static and directory pages resolve", () => {
  assert.equal(parsePath("/")?.view, "home");
  for (const view of [
    "tools",
    "search",
    "favorites",
    "recent",
    "stats",
    "blog",
    "compare",
    "contact",
    "request-tool",
    "about",
    "privacy",
    "terms",
    "cookies",
    "admin",
  ]) {
    assert.equal(parsePath(`/${view}`)?.view, view, `/${view}`);
  }
});

test("every blog article path resolves", () => {
  for (const article of blogArticles) {
    const parsed = parsePath(blogPath(article.id));
    assert.equal(parsed?.view, "blog");
    assert.equal(parsed?.blogSlug, article.id);
  }
  assert.equal(parsePath("/blog/new-db-article")?.blogSlug, "new-db-article");
  assert.equal(parsePath("/blog/Bad_Slug!"), null);
});

test("unknown paths are rejected", () => {
  for (const path of ["/nope", "/tools/nope", "/category/nope", "/search/extra", "/tools/a/b", "/blog/a/b"]) {
    assert.equal(parsePath(path), null, path);
  }
});

test("auth pages resolve", () => {
  for (const view of ["login", "register", "logout", "forgot-password", "reset-password", "account"]) {
    assert.equal(parsePath(`/${view}`)?.view, view);
  }
});

test("after sign-in, visitors are only sent to real pages of this site", () => {
  for (const path of ["/", "/tools", "/about", "/account", "/admin", "/search?q=pdf", "/blog/pdf-conversion-guide"]) {
    assert.equal(returnPath(path), path);
  }
  const unsafe = [
    null,
    "",
    "https://evil.com",
    "//evil.com",
    "//blog",
    "/\\evil.com",
    "/nope",
    "/login",
    "/logout",
    "/forgot-password",
    "/reset-password",
  ];
  for (const path of unsafe) assert.equal(returnPath(path), null, String(path));
});
