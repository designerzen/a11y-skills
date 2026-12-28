# Changelog

## 1.2 — 2026-12-28

- Fixed `templates/a11y-helpers.ts`. Every fix is covered by a new browser test in `tests/browser`:
  - `runAxeForRule()` passes when a fix makes a named rule inapplicable. It used to throw, so those tests could never go green.
  - `checkResizeTextRisk()` and `findTextSpacingClipping()` ignore screen-reader-only text, compare the page before and after, and work under a strict Content-Security-Policy. The resize check scales to a true 200% on a `62.5%` root, reports `unscaledText` and `alreadyClipped`, and no longer grades a clean result as `confirmed`.
  - `checkFocusedElementObscuration()` handles open shadow roots, reports `off-screen` focus, and ignores the control's own label.
  - `findLabelInNameMismatches()` no longer skips buttons whose class mentions icons or visually hidden checkboxes, and no longer flags underlined access keys, selects nested in labels, or combobox values.
  - `findPasteBlockingInputs()` no longer reports fields that insert the pasted text themselves.
  - `captureAnnotatedIssue()` masks emails in every input, measures the target after masking, and restores the page even when a step fails.
- **Changed:** the `en301549` preset now covers v3.2.1 (WCAG 2.1 AA). Use the new `en301549-v4` preset for v4.1.1 (WCAG 2.2 AA).
- Removed the `wcag22a` tag added in 1.1, because `axe-core` has no such tag.
- Added an optional `id` to `needsHumanReview` entries, so baseline reports do not count undecided findings as fixed.
- Added Understanding links for 2.2.2, 2.4.12, 2.5.7, 3.2.6, and 3.3.7.
- Shortened the description to fit the 1,024-character limit.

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
