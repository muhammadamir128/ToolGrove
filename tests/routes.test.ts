import { test } from "node:test";
import assert from "node:assert/strict";
import { parsePath, returnPath, toolPath, categoryPath } from "../src/lib/routes";
import { allTools, categories } from "../src/lib/tools-data";

test("every tool and category path resolves", () => {
  for (const tool of allTools) assert.equal(parsePath(toolPath(tool.id))?.toolId, tool.id);
  for (const c of categories) assert.equal(parsePath(categoryPath(c.id))?.categoryId, c.id);
});

test("static pages resolve", () => {
  assert.equal(parsePath("/")?.view, "home");
  assert.equal(parsePath("/search")?.view, "search");
  assert.equal(parsePath("/admin")?.view, "admin");
});

test("unknown paths are rejected", () => {
  for (const path of ["/nope", "/tools", "/tools/nope", "/category/nope", "/search/extra", "/tools/a/b"]) {
    assert.equal(parsePath(path), null, path);
  }
});

test("auth pages resolve", () => {
  for (const view of ["login", "register", "logout", "account"]) assert.equal(parsePath(`/${view}`)?.view, view);
});

test("after sign-in, visitors are only sent to real pages of this site", () => {
  for (const path of ["/", "/account", "/admin", "/search?q=pdf"]) assert.equal(returnPath(path), path);
  const unsafe = [null, "", "https://evil.com", "//evil.com", "//blog", "/\\evil.com", "/nope", "/login", "/logout"];
  for (const path of unsafe) assert.equal(returnPath(path), null, String(path));
});
