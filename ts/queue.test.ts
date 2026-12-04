import assert from "node:assert/strict";
import test from "node:test";

import { Queue } from "./queue.ts";

test("pop returns values in FIFO order", () => {
  const queue = new Queue<number>();
  queue.push(1);
  queue.push(2);
  queue.push(3);

  assert.equal(queue.pop(), 1);
  assert.equal(queue.pop(), 2);
  assert.equal(queue.pop(), 3);
  assert.equal(queue.pop(), undefined);
});

test("size tracks the queue", () => {
  const queue = new Queue<string>();
  assert.equal(queue.size(), 0);
  queue.push("a");
  assert.equal(queue.size(), 1);
  queue.pop();
  assert.equal(queue.size(), 0);
});
