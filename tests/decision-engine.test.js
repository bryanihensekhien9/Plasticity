import test from "node:test";
import assert from "node:assert/strict";
import { ITEMS, TEMPERATURES, PURPOSES, LIFECYCLES, makeGuidance } from "../decision-engine.js";

const itemNames = Object.keys(ITEMS);
const matched = (item, temperature, lifecycle) =>
  makeGuidance(item, temperature, ITEMS[item].purpose, lifecycle);

const assertComplete = (result) => {
  assert.ok(["caution", "alternative"].includes(result.status));
  assert.equal(typeof result.ruleId, "string");
  assert.ok(result.ruleId.length > 0);
  assert.ok(result.title);
  assert.ok(result.explanation);
  assert.ok(result.action);
  assert.ok(Array.isArray(result.evidenceIds));
  assert.ok(result.evidenceIds.length > 0);
  assert.ok(Array.isArray(result.limitations));
  assert.ok(result.limitations.length > 0);
};

function expectedMatchedRule(item, temperature, lifecycle) {
  if (item === "baby") return "INFANT-FEEDING-DEFER";
  if (item === "sachet") {
    return lifecycle === "reusable" ? "DISPOSABLE-REUSE" : "DISPOSABLE-SINGLE-USE";
  }
  if (item === "takeaway" && lifecycle === "reusable") return "TAKEAWAY-REUSE";
  if (item === "bucket") return "BUCKET-FOOD-CONTACT";
  if (temperature === "hot" && lifecycle === "single") return "HOT-SINGLE-USE";
  if (temperature === "hot" && lifecycle === "reusable") return "HOT-REUSABLE-CHECK";
  if (lifecycle === "single") return "SINGLE-USE-REPEAT";
  return "REUSABLE-INSTRUCTIONS";
}

test("all 126 possible input tuples return complete, explainable output", () => {
  let count = 0;
  for (const item of itemNames) {
    for (const temperature of TEMPERATURES) {
      for (const purpose of PURPOSES) {
        for (const lifecycle of LIFECYCLES) {
          assertComplete(makeGuidance(item, temperature, purpose, lifecycle));
          count++;
        }
      }
    }
  }
  assert.equal(count, 126);
});

test("all 84 purpose-mismatched tuples trigger the mismatch rule", () => {
  let count = 0;
  for (const item of itemNames) {
    for (const temperature of TEMPERATURES) {
      for (const purpose of PURPOSES.filter(value => value !== ITEMS[item].purpose)) {
        for (const lifecycle of LIFECYCLES) {
          const result = makeGuidance(item, temperature, purpose, lifecycle);
          assert.equal(result.ruleId, "PURPOSE-MISMATCH", item + " / " + temperature + " / " + purpose + " / " + lifecycle);
          assert.equal(result.status, "alternative");
          count++;
        }
      }
    }
  }
  assert.equal(count, 84);
});

test("all 42 purpose-matched tuples exercise the expected decision rule", () => {
  const observedRules = new Set();
  let count = 0;
  for (const item of itemNames) {
    for (const temperature of TEMPERATURES) {
      for (const lifecycle of LIFECYCLES) {
        const result = matched(item, temperature, lifecycle);
        const expected = expectedMatchedRule(item, temperature, lifecycle);
        assert.equal(result.ruleId, expected, item + " / " + temperature + " / " + lifecycle);
        assertComplete(result);
        observedRules.add(result.ruleId);
        count++;
      }
    }
  }
  assert.equal(count, 42);
  assert.deepEqual([...observedRules].sort(), [
    "BUCKET-FOOD-CONTACT",
    "DISPOSABLE-REUSE",
    "DISPOSABLE-SINGLE-USE",
    "HOT-REUSABLE-CHECK",
    "HOT-SINGLE-USE",
    "INFANT-FEEDING-DEFER",
    "REUSABLE-INSTRUCTIONS",
    "SINGLE-USE-REPEAT",
    "TAKEAWAY-REUSE"
  ].sort());
});

test("infant-feeding cases defer preparation and sterilisation decisions", () => {
  for (const temperature of TEMPERATURES) {
    for (const lifecycle of LIFECYCLES) {
      const result = matched("baby", temperature, lifecycle);
      assert.equal(result.ruleId, "INFANT-FEEDING-DEFER");
      assert.match(result.action, /Do not use this prototype to determine formula preparation temperatures/);
    }
  }
});

test("unknown items and invalid or missing answers fail safely", () => {
  for (const args of [
    ["not-an-item", "cold", "food", "single"],
    ["bottle", "boiling", "drink", "single"],
    ["bottle", "cold", "unknown", "single"],
    ["bottle", "cold", "drink", "unknown"],
    [null, "cold", "drink", "single"],
    ["bottle", null, "drink", "single"]
  ]) {
    const result = makeGuidance(...args);
    assert.equal(result.ruleId, "UNKNOWN-INPUT");
    assert.equal(result.status, "caution");
    assertComplete(result);
  }
});

test("purpose-matched item-specific precedence remains stable", () => {
  assert.equal(matched("sachet", "cold", "single").ruleId, "DISPOSABLE-SINGLE-USE");
  assert.equal(matched("sachet", "cold", "reusable").ruleId, "DISPOSABLE-REUSE");
  assert.equal(matched("takeaway", "cold", "reusable").ruleId, "TAKEAWAY-REUSE");
  assert.equal(matched("bucket", "hot", "single").ruleId, "BUCKET-FOOD-CONTACT");
  assert.equal(matched("bottle", "hot", "single").ruleId, "HOT-SINGLE-USE");
  assert.equal(matched("bottle", "hot", "reusable").ruleId, "HOT-REUSABLE-CHECK");
  assert.equal(matched("bottle", "cold", "single").ruleId, "SINGLE-USE-REPEAT");
  assert.equal(matched("bottle", "cold", "reusable").ruleId, "REUSABLE-INSTRUCTIONS");
});

test("every evidence ID emitted by the engine exists in the source register", async () => {
  const { readFile } = await import("node:fs/promises");
  const register = JSON.parse(await readFile(new URL("../guidance-sources.json", import.meta.url), "utf8"));
  const known = new Set(register.sources.map(source => source.id));
  for (const item of itemNames) {
    for (const temperature of TEMPERATURES) {
      for (const purpose of PURPOSES) {
        for (const lifecycle of LIFECYCLES) {
          const result = makeGuidance(item, temperature, purpose, lifecycle);
          for (const id of result.evidenceIds) {
            assert.ok(known.has(id), "Unknown evidence ID: " + id);
          }
        }
      }
    }
  }
});
