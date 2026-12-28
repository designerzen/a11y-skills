# Changelog

## 1.2 — 2026-12-28

- Rewrote the examples in `SKILL.md`, `EXAMPLES.md`, and `README.md` that broke the skill's own guardrails by inventing jobs, support, equipment, or access. Rewrites now keep the source's facts, and questions for the author sit in a separate note.
- Added a section on claims to check or remove, and corrected the epilepsy and driving example, which was a safety risk.
- Added guardrails against reversing negative facts and against changing legal, medical, or safety claims, and against flagging technical uses such as *"invalid input"*.
- Corrected the replacements for *confined to*, *housebound*, *incapacitated*, *normal*, and *burden*.
- Added two evals covering these rules.
- Corrected the date of version 1.0 below.

## 1.1 — 2026-12-25

- Renamed `SKILL.MD` → `SKILL.md` and `EXAMPLES.MD` → `EXAMPLES.md` to match the Agent Skills specification on case-sensitive systems (resolving `Debt-04`).
- Fixed malformed YAML frontmatter in `SKILL.md`, removed the leftover template placeholder line, added `license` and `metadata`, and added explicit negative triggering boundaries.
- Fixed broken `./description.md` and double-nested `./social-model-of-disability/SKILL.MD` links and corrected the `EXAMPLES.md` heading hierarchy.
- Corrected terminology errors in `REFERENCE.md` (*Deaf and dumb* and *Vegetative*) and aligned autistic identity-first examples with the skill's self-identification guidance.
- Added guardrails against inventing unverified accommodations, altering verbatim quotes/clinical codes, overriding reclaimed self-identification, or over-flagging literal technical terms (*double-blind study*, vehicle *blind spot*).
- Added `evals/evals.json` (including negative trigger checks) and behavioural checks in `EXAMPLES.md`.

## 1.0 — 2026-04-25

- Initial release of `social-model-of-disability` Agent Skill with core workflow, avoid-terms list, reference guide, and rewrite examples.
