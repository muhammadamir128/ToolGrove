import { test } from "node:test";
import assert from "node:assert/strict";
import { parsePath, toolPath, categoryPath } from "../src/lib/routes";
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
