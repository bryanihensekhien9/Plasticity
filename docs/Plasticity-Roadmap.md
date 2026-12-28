# Plasticity Roadmap

**An Early-Warning Companion for Healthier Everyday Living**  
**Roadmap status reviewed:** 28 December 2026

> **Mission:** Help one ordinary family live a little more safely.  
> **Operating principle:** Evidence before certainty; usefulness before scale.

## 1. Where we begin

Plasticity begins with everyday decisions involving food, water and household materials. The first product scope is everyday plastic-container use. This is a practical starting point, not a claim that all plastic exposure is harmful.

## 2. Product philosophy

**Observe → Investigate → Verify → Communicate → Test**

Plasticity should explain what is known, what is uncertain and what practical action is supported. It must not manufacture certainty or present a rule-based prompt as a safety certification.

## 3. V0 — current implementation status

**Implemented in the `v0-working-prototype` branch (December 2026):**
- Three-screen static web application.
- Deterministic JavaScript decision engine with explicit rule precedence.
- Input validation, rule identifiers, source identifiers and limitations in outputs.
- Versioned source register distinguishing external sources from editorial guardrails.
- Node.js automated test suite and GitHub Actions workflow.
- Web manifest and service-worker caching for repeat offline access after initial HTTPS/localhost load.

**Not established by the current implementation:**
- Scientific validation of every guidance rule.
- Identification of polymer type, additives, contamination or food-contact approval.
- User comprehension, usability or behaviour change.
- Independent expert review or local regulatory compliance.

## 4. Trust and scientific evidence

Every material guidance statement should eventually have:

**Claim → Source → Intended-use context → Limitations → Review date → Version**

Health Canada and U.S. FDA sources currently provide general background about intended use and food-contact materials. They do not directly validate every Plasticity rule. Internal editorial guardrails must remain labelled as editorial decisions, not external scientific findings.

## 5. Discovery and field learning

Future discovery should investigate how households use containers, how people interpret guidance, and whether recommendations are practical. Observation and consent should precede any user study. Do not collect sensitive household or health data unnecessarily.

## 6. Future research tracks — not V0 features

Potential future directions include:
- Photo-based material or product identification (requires validated scope and safeguards).
- Community environmental observations and mapping.
- Water-safety information.
- Air-quality and household exposure information.
- Educational alerts and community learning.

These are roadmap concepts only. They are not implemented V0 capabilities, and no AI-based identification feature is currently claimed.

## 7. Validation milestones

- [x] Mission and initial product scope documented.
- [x] V0 three-screen prototype implemented.
- [x] Deterministic decision engine implemented.
- [x] Initial source register created.
- [x] Automated Node.js tests added.
- [x] GitHub Actions verification workflow configured.
- [x] Basic PWA manifest and service-worker caching added.
- [ ] Qualified independent review of every rule and source mapping.
- [ ] Local regulatory-context review for intended deployment locations.
- [ ] Mobile-browser offline verification and accessibility audit.
- [ ] Documented usability pilot with informed participants.
- [ ] Revise guidance based on review and pilot evidence.

## 8. Release discipline

The current repository is an engineering prototype. Do not describe it as scientifically validated, clinically validated, regulator-approved or proven to reduce exposure. Expansion should follow evidence, expert review and observed user needs—not feature volume.

**Plasticity — Observe reality. Understand uncertainty. Support a practical next step.**
