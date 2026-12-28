# Plasticity V0 — Verification Plan

**Plan snapshot:** 28 December 2026  
**Implementation branch:** `v0-working-prototype`

## Purpose and boundary

This verification layer checks deterministic software behaviour, input handling, expected rule precedence, output structure and evidence-register integrity. It does not establish toxicological validity, product safety, regulatory compliance, user comprehension or public-health endorsement.

## Commands

Requires Node.js 20 or later.

```sh
npm test
```

No third-party test dependency is required; tests use Node's built-in test runner.

## Input-space accounting

The full combinatorial input space is:

- 7 item categories
- 3 temperature choices
- 3 intended-purpose choices
- 2 lifecycle choices

Total: **126 possible input tuples**.

The item catalogue assigns one expected purpose to each item. Therefore:
- **42 purpose-matched tuples:** 7 items × 3 temperatures × 2 lifecycle choices.
- **84 purpose-mismatched tuples:** 7 items × 3 temperatures × 2 lifecycle choices × 2 non-matching purposes.

The 84 mismatches are syntactically accepted input tuples used to test the mismatch guardrail. They must not be described as valid-use combinations.

## Assertions

The automated suite checks:
1. All 126 tuples return a complete, explainable result structure.
2. All 84 purpose-mismatched tuples trigger `PURPOSE-MISMATCH`.
3. All 42 purpose-matched tuples select the expected rule according to the current precedence.
4. The nine current purpose-matched rule identifiers are exercised: infant-feeding deferral; disposable single-use; disposable reuse; takeaway reuse; bucket food-contact caution; hot single-use; hot reusable check; other single-use; general reusable instructions.
5. Infant-feeding cases explicitly defer formula-preparation temperatures to authoritative instructions.
6. Unknown, missing and unsupported inputs return `UNKNOWN-INPUT`.
7. Every evidence identifier emitted by the engine exists in the source register.

The `GENERAL-INTENDED-USE` default branch remains a defensive fallback for a future recognised item without a more specific branch. It is not reached by the current seven-item catalogue and is not counted as currently exercised branch coverage.

## Decision precedence

The current priority is:

1. Unknown item or invalid/missing answer → safe fallback.
2. Intended-purpose mismatch → alternative.
3. Baby bottle → defer infant-feeding specifics to authoritative instructions.
4. Sachet / food bag → single-use or non-reuse message.
5. Reused takeaway container → alternative.
6. Bucket / pail → confirm suitability for drinking-water storage.
7. Hot single-use item → alternative.
8. Hot reusable item → check manufacturer heat instructions.
9. Other single-use item → use only as directed.
10. General reusable item → follow manufacturer instructions and avoid visibly damaged items.
11. General intended-use default → defensive fallback for future catalogue entries.

A higher-priority rule takes precedence over later temperature or lifecycle messaging. Tests encode this ordering for the current item catalogue.

## Evidence register

`guidance-sources.json` records source identifiers, publisher, source type, jurisdiction, title, URL, what the source supports, limitations and the date of desk review. External regulator pages are distinguished from Plasticity-authored editorial guardrails.

A documented desk review is not an independent scientific review. The source register does not prove that every individual message is supported by each listed source.

## Known product questions

- Purpose choices are generic and are not yet dynamically constrained by item.
- The interface's food-contact / temperature label notice is explanatory only; it does not collect a yes/no/unknown response.
- The interface does not ask about visible damage, previous contents or cleaning conditions.
- Temperature is user-reported, not measured.
- Manufacturer instructions remain the controlling source for item-specific use.

## Release gate

Do not describe the prototype as public-health validated. Before any public pilot:

1. Obtain qualified food-contact materials / public-health review of each rule and source mapping.
2. Record reviewer credentials, date, version and disposition for each rule.
3. Verify intended-use claims against current sources and applicable local context.
4. Test on target mobile browsers, including first-load and repeat-load offline paths.
5. Test keyboard and screen-reader interaction.
6. Conduct a documented usability pilot using non-clinical language.
