# Plasticity V0 — Verification Layer

## Purpose

This verification layer checks deterministic behaviour, input validation, branch coverage, explainability fields and evidence-register integrity. It does not establish toxicological validity, product safety or public-health endorsement.

## Commands

Requires Node.js 20 or later.

\`\`\`sh
npm test
\`\`\`

No third-party test dependency is required. Tests use Node's built-in test runner.

## Coverage model

The initial decision matrix contains:

- 7 item categories
- 3 temperature choices
- 3 intended-use choices
- 2 lifecycle choices

Total: **126 valid-input combinations**, plus invalid and unknown-input cases.

The tests assert that every supported input combination returns a known status, rule identifier, title, explanation, practical action, evidence ID and limitations. Specific higher-priority rules are tested separately.

## Decision precedence

The rules are intentionally ordered. The current priority is:

1. Unknown item or invalid/missing answer → safe fallback.
2. Intended-purpose mismatch → alternative.
3. Baby bottle → defer infant-feeding specifics to authoritative instructions.
4. Sachet / food bag → intended single-use or explicit non-reuse message.
5. Reused takeaway container → alternative.
6. Bucket / pail → confirm suitability for drinking-water storage.
7. Hot single-use item → alternative.
8. Hot reusable item → check manufacturer heat instructions.
9. Other single-use item → use only as directed.
10. General reusable item → follow manufacturer instructions and avoid visibly damaged items.

A higher-priority rule may take precedence over temperature messaging. This precedence must remain explicit in both implementation and tests.

## Evidence register

\`guidance-sources.json\` stores source identifiers, publisher, title, URL, what the source supports, limitations and a review-date field. A null review date means the source has not yet undergone documented review for this release.

The source register is not a substitute for a qualified scientific review. In particular, it does not prove that every individual branch is supported by each listed source.

## Known unresolved product questions

- Purpose choices are generic and are not yet dynamically constrained by item.
- The existing UI's food-contact / temperature label notice is explanatory only; it does not collect a yes/no/unknown response.
- The interface does not yet ask about visible damage, previous contents or cleaning conditions.
- The temperature category is user-reported, not measured.
- Manufacturer instructions remain the controlling source for item-specific use.

## Release gate

Do not label the prototype public-health validated. Before a public pilot:

1. Have a qualified food-contact materials / public-health reviewer inspect each rule and source mapping.
2. Record reviewer identity/credentials, date, version and disposition for each rule.
3. Verify intended-use claims against current sources and relevant Nigerian context.
4. Test on current mobile browsers, including first-load and repeat-load offline paths.
5. Test keyboard and screen-reader interaction.
6. Conduct a documented usability pilot using non-clinical language.
