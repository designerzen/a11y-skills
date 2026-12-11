# Changelog

## 1.0 — 2026-12-11

- Initial release, split out of `create-standards-tests` v1.4 so violations can be located without generating tests or reports.
- Moved the discovery workflow (upfront scoping, safety guardrails, Pass A automated scan, Pass B keyboard-only and Accessibility Tree simulation, classification, and clustering) into `SKILL.md`.
- Moved the standards matrix, safety guidance, environment matrix, keyboard protocol, and findings JSON schema into `REFERENCE.md`, and added the downstream-fields table and finding-title convention.
- Moved `templates/a11y-helpers.ts` from `create-standards-tests`.
- Added standalone and called-by-parent invocation modes, a standalone chat summary format, `EXAMPLES.md`, and `evals/evals.json`.
