import assert from "node:assert/strict";
import test from "node:test";

import { deepMerge } from "./deepmerge.ts";

test("merges nested objects without dropping siblings", () => {
  const target = { a: { b: { c: 1, d: 2 } } };
  const source = { a: { b: { d: 3, e: 4 } } };

  assert.deepEqual(deepMerge(target, source), { a: { b: { c: 1, d: 3, e: 4 } } });
});

test("source values win and the inputs are not mutated", () => {
  const target = { n: 1, list: [1, 2] };
  const source = { n: 2, list: [3] };

  const merged = deepMerge(target, source);

  assert.deepEqual(merged, { n: 2, list: [3] });
  assert.deepEqual(target, { n: 1, list: [1, 2] });
});
