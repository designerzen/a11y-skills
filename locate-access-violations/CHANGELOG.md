# Changelog

## 1.1 — 2026-12-25

- Clarified the hybrid **Playwright MCP + local Playwright runner** workflow in `SKILL.md` and `REFERENCE.md` so `@axe-core/playwright` (CSP-safe) and 5-environment media emulation (`dark-mode`, `forced-colors`, `reduced-motion`) run cleanly via `a11y-helpers.ts`.
- Fixed bugs in `templates/a11y-helpers.ts`:
  - Added `"wcag22a"` to `STANDARD_TAGS`.
  - Fixed WCAG 2.5.8 spacing-exception geometry in `findUndersizedTargets()` to check both circle-to-target and circle-to-circle overlap between adjacent undersized targets, and excluded `aria-hidden` / `inert` subtrees.
  - Added `checkResizeTextRisk()` to verify body font-size scaling under 200% resize and return `cant-tell` on fixed-`px` stylesheets instead of silently passing.
  - Updated `checkFocusVisibleRegionDiff()` with `animations: "disabled"`, menu/listbox blur protection, and consistent `no-visible-change-detected` / `automated-indicator` verdicts.
  - Expanded `findLabelInNameMismatches()` to cover labelled form controls, ignore `.sr-only` and `aria-hidden` icon ligatures, and emit valid CSS selectors.
  - Added 5-point `checkFocusedElementObscuration()` to distinguish `fully-obscured` (WCAG 2.4.11 AA) from `partially-obscured` (WCAG 2.4.12 AAA).
  - Updated `captureAnnotatedIssue()` to mask visible email addresses (plus optional `redactSelectors`), avoid strict-mode multi-match errors, and flip the badge below the box when near the top edge.
- Fixed WCAG 2.4.7 level typo (`(A)` → `(AA)`) in `REFERENCE.md`, trimmed `SKILL.md` duplication, and added explicit negative triggering boundaries and `should_trigger: false` evals.

## 1.0 — 2026-12-11

- Initial release, split out of `create-standards-tests` v1.4 so violations can be located without generating tests or reports.
- Moved the discovery workflow (upfront scoping, safety guardrails, Pass A automated scan, Pass B keyboard-only and Accessibility Tree simulation, classification, and clustering) into `SKILL.md`.
- Moved the standards matrix, safety guidance, environment matrix, keyboard protocol, and findings JSON schema into `REFERENCE.md`, and added the downstream-fields table and finding-title convention.
- Moved `templates/a11y-helpers.ts` from `create-standards-tests`.
- Added standalone and called-by-parent invocation modes, a standalone chat summary format, `EXAMPLES.md`, and `evals/evals.json`.
