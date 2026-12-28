# Plasticity V0 — Implementation Notes

**Implementation snapshot:** 28 December 2026  
**Branch:** `v0-working-prototype`

## Implemented release scope

This branch contains a working static web implementation of the three-screen V0 concept:

1. Select a recognised container category.
2. Select temperature, intended purpose and single-use/reusable status.
3. Receive deterministic guidance, a rule identifier, explanation, practical action, evidence identifiers and limitations.

The application uses HTML, CSS and JavaScript. It has no backend, account system, analytics, AI model or external runtime dependency.

## Decision-engine behaviour

The decision engine is a deterministic ordered ruleset. It validates supported inputs, applies explicit rule precedence and returns a safe fallback for unknown or incomplete inputs.

It does not identify polymer/resin codes, additives, coatings, contamination, food-contact certification, actual chemical migration or measured exposure. It cannot certify that a particular item is safe. Output labels are guidance prompts, not toxicological risk classifications.

## Automated verification

A Node.js test suite exists at `tests/decision-engine.test.js` and runs with `npm test` on Node.js 20 or later. GitHub Actions is configured in `.github/workflows/verify-v0.yml`.

The input space contains 126 possible tuples:
- 7 item categories
- 3 temperature choices
- 3 intended-purpose choices
- 2 lifecycle choices

Only 42 tuples are purpose-matched to the configured intended purpose of each item. The remaining 84 tuples are purpose mismatches and are tested separately as mismatch cases. Tests also assert expected rule selection across all 42 purpose-matched combinations, invalid-input fallbacks and evidence-ID integrity.

Passing tests establish only that code behaviour matches the assertions. They do not establish scientific validity, public-health safety, usability or real-world effectiveness.

## Evidence and source limitations

The source register separates public regulator pages from Plasticity-authored editorial guardrails. Health Canada and U.S. FDA sources provide general context about intended use and food-contact materials. They do not validate every individual rule or every container/use combination. The FDA microplastics page is contextual information and is not used as proof that a particular container is safe or unsafe.

The external sources are Canadian and U.S. sources. They are not a substitute for review against applicable Nigerian or other local requirements.

## Offline behaviour

A web manifest and service worker are implemented. The service worker caches core application files after an initial successful load over HTTPS or localhost. Offline operation should be checked on each target browser/device; the presence of a service worker alone is not proof of every offline scenario.

## Not yet completed

- Independent scientific / food-contact materials review of every rule and source mapping.
- User research or usability testing with families.
- Accessibility audit, including keyboard and screen-reader testing.
- Formal validation of guidance outcomes against real products or measured exposure.
- Local regulatory review for intended deployment jurisdictions.

## Next engineering and validation tasks

1. Obtain qualified review of each guidance rule and its evidence mapping.
2. Record reviewer credentials, date, version and disposition for each rule.
3. Review local regulatory context before deployment outside Canada/U.S.
4. Test first-load and repeat-load offline behaviour on target mobile browsers.
5. Test keyboard and screen-reader interaction.
6. Conduct a documented, non-clinical usability pilot before public release.
