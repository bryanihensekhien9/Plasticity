# Plasticity V0 — Working Prototype

**An early-warning companion for healthier everyday living**

Plasticity V0 is a small, offline-capable web prototype exploring how people can receive cautious, explainable guidance about everyday plastic-container use.

## Current implementation (28 December 2026)

The working prototype is a static, three-screen HTML/CSS/JavaScript application:

1. Select a recognised container category.
2. Enter temperature, intended purpose and single-use/reusable status.
3. Receive deterministic guidance with a rule identifier, explanation, practical action, evidence identifiers and limitations.

The decision engine uses explicit rule precedence and safe handling of unsupported or incomplete inputs. It does **not** identify polymer types, additives, contamination or food-contact approvals, and it does not certify that an item is safe.

**This is a deterministic rule-based prototype, not an AI or machine-learning system.**

## Implemented components

- `index.html`, `styles.css`, `app.js`: three-screen web interface.
- `decision-engine.js`: deterministic decision logic.
- `guidance-sources.json`: external source references and internal editorial guardrails.
- `tests/decision-engine.test.js`: Node.js automated tests.
- `.github/workflows/verify-v0.yml`: GitHub Actions verification workflow.
- `manifest.webmanifest` and `service-worker.js`: installability metadata and repeat-load caching.

Offline use requires an initial successful load over HTTPS or localhost so the service worker can cache the application files.

## Run locally

Requirements: Node.js 20 or later.

```sh
npm test
```

To serve the static application locally, run a local HTTP server from the repository root (for example, `python -m http.server 8000`) and open `http://localhost:8000` in a browser.

## Verification scope

The input space contains 7 item categories × 3 temperature choices × 3 purpose choices × 2 lifecycle choices = 126 possible input tuples. Of these, 42 are purpose-matched to the item's configured intended purpose and 84 are purpose mismatches. Tests distinguish these groups; the 84 mismatches are not described as valid-use combinations.

Automated tests check output structure, purpose-mismatch handling, expected rule precedence across the 42 purpose-matched combinations, invalid-input fallbacks and evidence-ID integrity. Passing software tests establish only that the programmed behaviour matches the assertions. They do not establish scientific validity, product safety, user comprehension or real-world effectiveness.

See [V0 Verification Plan](docs/V0-VERIFICATION-PLAN.md) and [V0 Implementation Notes](docs/V0-IMPLEMENTATION-NOTES.md).

## Evidence and limitations

The source register distinguishes public regulator information from Plasticity-authored editorial rules. External sources provide general context about intended use and food-contact materials; they do not independently validate every decision rule. Source review dates and limitations are recorded in `guidance-sources.json`.

No independent scientific review or user study is claimed. Infant-feeding guidance is deliberately deferred to manufacturers and current public-health instructions.

## Roadmap

The broader Plasticity mission, future research tracks and unimplemented concepts are documented in [Plasticity Roadmap](docs/Plasticity-Roadmap.md). Ideas such as photo-based identification, environmental mapping and community reporting are future concepts, not features of this V0 prototype.

## Repository

Maintained by Bryan Ihensekhien. The repository's commit history currently lists Bryan as its sole named contributor. This repository record does not, by itself, establish the origin of every line of code or whether AI-assisted tools were used; authorship and tool use should be described accurately when asked.

**Version:** V0 prototype  
**Current scope:** deterministic guidance, transparent rule identifiers, source traceability and basic offline caching.
