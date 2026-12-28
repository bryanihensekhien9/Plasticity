import test from "node:test";
import assert from "node:assert/strict";
import { ITEMS, TEMPERATURES, PURPOSES, LIFECYCLES, makeGuidance } from "../decision-engine.js";

const valid = (item, temperature, lifecycle) =>
  makeGuidance(item, temperature, ITEMS[item].purpose, lifecycle);

test("all supported combinations return complete, explainable guidance", () => {
  let count = 0;
  for (const item of Object.keys(ITEMS)) {
    for (const temperature of TEMPERATURES) {
      for (const purpose of PURPOSES) {
        for (const lifecycle of LIFECYCLES) {
          const result = makeGuidance(item, temperature, purpose, lifecycle);
          assert.ok(["caution", "alternative"].includes(result.status));
          assert.ok(result.ruleId);
          assert.ok(result.title);
          assert.ok(result.explanation);
          assert.ok(result.action);
          assert.ok(Array.isArray(result.evidenceIds));
          assert.ok(result.evidenceIds.length > 0);
          assert.ok(Array.isArray(result.limitations));
          count++;
        }
      }
    }
  }
  assert.equal(count, 7 * 3 * 3 * 2);
});

test("all mismatched intended purposes are explicitly flagged", () => {
  for (const item of Object.keys(ITEMS)) {
    for (const purpose of PURPOSES.filter(p => p !== ITEMS[item].purpose)) {
      const result = makeGuidance(item, "cold", purpose, "reusable");
      assert.equal(result.ruleId, "PURPOSE-MISMATCH", item + " / " + purpose);
      assert.equal(result.status, "alternative");
    }
  }
});

test("hot single-use combinations recommend an alternative where no higher-priority guardrail applies", () => {
  for (const item of ["bottle", "cup", "plate"]) {
    const result = valid(item, "hot", "single");
    assert.equal(result.ruleId, "HOT-SINGLE-USE", item);
    assert.equal(result.status, "alternative");
  }
});

test("infant-feeding cases always defer to authoritative instructions", () => {
  for (const temperature of TEMPERATURES) {
    for (const lifecycle of LIFECYCLES) {
      const result = valid("baby", temperature, lifecycle);
      assert.equal(result.ruleId, "INFANT-FEEDING-DEFER");
      assert.match(result.action, /Do not use this prototype to determine formula preparation temperatures/);
    }
  }
});

test("unknown item and invalid or missing answers fail safely", () => {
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
    assert.ok(result.action);
  }
});

test("sachet reuse is never represented as ordinary reusable guidance", () => {
  const result = valid("sachet", "cold", "reusable");
  assert.equal(result.ruleId, "DISPOSABLE-REUSE");
  assert.equal(result.status, "alternative");
});

test("takeaway packaging marked reusable gets a specific cautionary alternative", () => {
  const result = valid("takeaway", "cold", "reusable");
  assert.equal(result.ruleId, "TAKEAWAY-REUSE");
  assert.equal(result.status, "alternative");
});

test("bucket guidance warns against assuming food-contact suitability", () => {
  const result = valid("bucket", "cold", "reusable");
  assert.equal(result.ruleId, "BUCKET-FOOD-CONTACT");
  assert.match(result.action, /Never reuse a container that held chemicals/);
});

test("all referenced evidence IDs exist in the source register", async () => {
  const { readFile } = await import("node:fs/promises");
  const register = JSON.parse(await readFile(new URL("../guidance-sources.json", import.meta.url), "utf8"));
  const known = new Set(register.sources.map(source => source.id));
  for (const item of Object.keys(ITEMS)) {
    for (const temperature of TEMPERATURES) {
      for (const purpose of PURPOSES) {
        for (const lifecycle of LIFECYCLES) {
          const result = makeGuidance(item, temperature, purpose, lifecycle);
          for (const id of result.evidenceIds) assert.ok(known.has(id), "Unknown evidence ID: " + id);
        }
      }
    }
  }
});
