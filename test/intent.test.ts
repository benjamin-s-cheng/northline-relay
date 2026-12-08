import assert from "node:assert/strict";
import test from "node:test";
import { classify, relay } from "../src/intent/intent.ts";

test("billing does not promise money", () => {
  const result = relay("I was charged twice on the April invoice");
  assert.equal(result.intent, "billing");
  assert.match(result.reply, /can't move money/);
});

test("weather stays other", () => {
  assert.equal(classify("what is the weather in the shop"), "other");
});
