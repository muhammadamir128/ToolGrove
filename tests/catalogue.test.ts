import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allTools, categories, getToolById, searchTools } from "../src/lib/tools-data";

const dir = new URL("../src/components/tools/implementations/", import.meta.url);
const source = (name: string) => readFileSync(new URL(name, dir), "utf8");

const files: Record<string, string> = {
  calc: "calculators.tsx",
  text: "text.tsx",
  gen: "generators.tsx",
  pdf: "pdf.tsx",
};

// Read from source so the test does not need a browser or the Next.js loader.
const mapping = new Map(
  [...source("index.tsx").matchAll(/"([\w-]+)": \{ file: "(\w+)", exportName: "(\w+)" \}/g)].map(
    ([, toolType, file, exportName]) => [toolType, { file, exportName }]
  )
);

test("tool ids are unique", () => {
  assert.equal(new Set(allTools.map((t) => t.id)).size, allTools.length);
});

test("every tool belongs to a category and no category is empty", () => {
  const ids = new Set(categories.map((c) => c.id));
  assert.deepEqual(allTools.filter((t) => !ids.has(t.categoryId)), []);
  assert.deepEqual(categories.filter((c) => !allTools.some((t) => t.categoryId === c.id)), []);
});

test("every listed tool has a working implementation", () => {
  const broken = allTools.filter((tool) => {
    const entry = mapping.get(tool.toolType);
    if (!entry) return true;
    const exported = new RegExp(`(export (const|function) ${entry.exportName}\\b)|(export \\{[^}]*\\b${entry.exportName}\\b)`);
    return !exported.test(source(files[entry.file]));
  });
  assert.deepEqual(broken.map((t) => t.id), []);
});

test("lookup and search", () => {
  const [first] = allTools;
  assert.equal(getToolById(first.id), first);
  assert.ok(searchTools(first.name).includes(first));
  assert.deepEqual(searchTools("   "), []);
});
