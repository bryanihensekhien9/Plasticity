# Plasticity V0 — Implementation Notes

## Release status

This branch contains the first working web implementation of the three-screen V0 concept:

1. Identify the container.
2. Select temperature, intended use and single-use/reusable status.
3. Receive deterministic guidance and a practical next step.

The application is a static HTML, CSS and JavaScript web app. It has no backend, account system, analytics, AI model or external runtime dependency. A service worker caches the core application files for repeat offline use after the first successful load on HTTPS or localhost.

## Decision-engine limits

The decision engine is intentionally conservative. It does not identify polymer/resin codes, additives, coatings, contamination, food-contact certification, actual chemical migration or measured exposure. It cannot certify that a particular item is safe.

The output labels are guidance prompts, not toxicological risk classifications. The app avoids declaring any container categorically safe based only on its shape, temperature or reuse status.

## Scientific basis used in V0

- Health Canada, Safe use of cookware and bakeware: use plastic products according to their intended purpose and instructions; avoid heating or storing food in plastic containers not intended for that purpose; avoid visibly damaged, stained or unpleasant-smelling containers.
  https://www.canada.ca/en/health-canada/services/household-products/safe-use-cookware.html
- U.S. FDA, Food Packaging & Other Substances that Come in Contact with Food: food-contact materials are regulated for defined intended uses.
  https://www.fda.gov/food/food-ingredients-packaging/food-packaging-other-substances-come-contact-food-information-consumers
- U.S. FDA, Microplastics and Nanoplastics in Foods: current evidence does not demonstrate that levels detected in foods pose a human-health risk; scientific methods and evidence remain developing.
  https://www.fda.gov/food/environmental-contaminants-food/microplastics-and-nanoplastics-foods

These sources support general intended-use and uncertainty messaging. They do not validate every individual message or every container/use combination in the app.

## Known limitations before public testing

- Infant-feeding guidance is deliberately deferred to manufacturer and public-health instructions. The app must not be used to determine formula preparation or sterilisation procedures.
- The current purpose choices are generic. A later version should constrain valid purpose choices by item type and make “unknown” explicit.
- The current logic is a transparent ruleset, not a scientifically validated 42-row risk model.
- No user research, usability study, formal test suite, accessibility audit or independent scientific review has yet been completed.
- Offline caching is enabled only after the app is hosted over HTTPS or run on localhost.

## Next engineering tasks

1. Add automated unit tests for all decision branches and invalid combinations.
2. Add a structured, versioned guidance dataset with source IDs, evidence notes, confidence and review dates.
3. Improve purpose choices so they are appropriate to each item.
4. Conduct independent scientific review before any public-health claims.
5. Run usability testing with a small group of families and document findings.
6. Deploy a preview build and verify offline behaviour on mobile devices.
