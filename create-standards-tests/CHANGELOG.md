# Changelog

## 2.2 — 2026-12-28

- Fixed `templates/playwright.config.ts` so the saved login and `.env` load from any starting folder. With `-c a11y-audit` from the project root, tests used to run logged out without warning.
- `scripts/generate-report.mjs`:
  - The baseline comparison lists a finding as fixed only when its page was audited again and it does not need human review. Others appear under **Not confirmed as fixed**.
  - **Changed:** unknown severities and missing titles now stop the report with a list of problems. An unknown severity used to become Moderate.
  - Baselines made before version 2.0 load again, without their undecided items.
  - Tables are named groups instead of duplicate landmarks (`landmark-unique`).
- Pinned `@playwright/test` and `dotenv` to exact versions, and updated `@axe-core/playwright` to 4.14.1. A newer `axe-core` can report new findings.
- Documented that test commands run from `a11y-audit/`, and narrowed the resize-text example to the affected element.
- Shortened the description to fit the 1,024-character limit.

## 2.1 — 2026-12-25

- Fixed Option A authentication in `templates/playwright.config.ts`: now detects an existing `.auth/user.json` via `existsSync` independently of `A11Y_USER`/`A11Y_PASS` so zero-secret interactive logins are loaded by all projects.
- Added `templates/package.json` with an exact pinned `@axe-core/playwright`.
- Improved `scripts/generate-report.mjs`:
  - Disambiguated multi-state page slugs and baseline fingerprints so multiple states of the same page never overwrite each other.
  - Deduplicated violation heading IDs per page and rejected non-violation `evidenceStatus` values (`human-required`, `cant-tell`, `test-error`) inside `pages[].violations`.
  - Made `.table-wrap` keyboard-focusable (`tabindex="0"`, `role="region"`), removed unannounced `target="_blank"` links (WCAG 3.2.5 AAA), stopped repeating identical `alt` text inside `<figcaption>`, and omitted redundant single-item `<nav>` on single-round index pages.
- Documented regex escaping for Playwright `-g` replay commands in `SKILL.md` and `REFERENCE.md`, added explicit negative triggering boundaries and `should_trigger: false` evals, and updated `EXAMPLES.md` for `checkResizeTextRisk`, `checkFocusedElementObscuration`, and `no-visible-change-detected`.

## 2.0 — 2026-12-11

- **Breaking:** Discovery moved into the new [`locate-access-violations`](../locate-access-violations/SKILL.md) skill, which must now be installed alongside. Steps 1 and 4 run its Pass A and Pass B in called-by-parent mode, so the user still confirms scope only once.
- Moved `templates/a11y-helpers.ts`, the standards matrix, safety guidance, environment matrix, keyboard protocol, and findings JSON schema to `locate-access-violations`. `REFERENCE.md` now covers test conventions, the evidence-status-to-test mapping, the fields this skill adds to findings (`testFile`, `replayCommand`, `screenshot`, `screenshotAlt`), and report targets.
- Added rules for clustered findings (one representative test), tests that pass before any fix (re-check, never force), and a missing sub-skill (stop and ask the user to install it).
- Moved discovery evals to `locate-access-violations/evals/evals.json` and added evals for delegation, a missing sub-skill, and evidence-status mapping.

## 1.4 — 2026-12-09

- Integrated best practices reviewed from leading community accessibility skills (`accesslint/skills`, `petrkindlmann/qa-skills`, `chromedevtools/chrome-devtools-mcp`, `addyosmani/web-quality-skills`, and `owl-listener/accessibility-test-plan`):
  - Added `assertPageReadyForAudit()`, a non-zero-rules guard inside `runAxeForRule()`, third-party `exclude` support, and `getViolatingRuleIds()` known-gap baseline helper to `templates/a11y-helpers.ts`, plus guidance to pin `@axe-core/playwright` to an exact version.
  - Added `--baseline` and `--assistive-tech-baseline` regression diffing (`+new · -fixed · unchanged`), fill-shape evidence badges (`●`, `◐`, `○`, `✕`), compact per-criterion conformance ledgers (`criterionLedger`), explicit evaluation scope (`single-page-scan` / `journey-audit` / `sampled-site-audit`), and structured functional-ability AT handoffs (`humanAtHandoffs`) to `scripts/generate-report.mjs` and `templates/report.css`.
  - Added stacked-finding lower-grade rule, high-risk WAI-ARIA APG widget handoff guidance, optional Chrome DevTools MCP native `issue` capture, and eval `#11`.

## 1.3 — 2026-12-08

- Strengthened authentication and secret hygiene across `SKILL.md`, `REFERENCE.md`, `EXAMPLES.md`, `README.md`, and `evals/evals.json`:
  - Added zero-secret interactive login (`npx playwright codegen --save-storage=a11y-audit/.auth/user.json <login-url>`) as the safest default for MFA, SSO, CAPTCHA, and zero password exposure.
  - Added explicit guardrail against passing passwords through Playwright MCP tool calls (`browser_fill_form` / `browser_type`), keeping `trace: "off"`/`video: "off"` during auth, and deleting `.auth/user.json` after the audit.
  - Added a step-by-step **Signing in safely** user guide to `README.md`.

## 1.2 — 2026-12-08

- Adopted behavioral and reporting lessons informed by [`mgifford/accessibility-skills`](https://github.com/mgifford/accessibility-skills):
  - Added `evidenceStatus` (`confirmed`, `automated-indicator`, `cant-tell`, `test-error`), `decisionState` (`auto-fixable` through `user-research-needed`), raw `axeCounts`, and `rootCauseCluster` / `affectedInstances` grouping to the findings schema and `scripts/generate-report.mjs`.
  - Added `waitForLayoutStability`, `getDeepActiveElementInfo` (open shadow-root traversal), `checkReflowRisk` (RTL-safe scroll delta + `automated-indicator` verdict), `findResizeTextClipping` (distinct WCAG 1.4.4 200% text resize check), `checkFocusVisibleRegionDiff` (WCAG 2.4.7 real `Tab` region screenshot diff), `findLabelInNameMismatches` (WCAG 2.5.3 speech recognition / voice control), and `summarizeAxeCounts` to `templates/a11y-helpers.ts`.
  - Refined `SKILL.md` and `REFERENCE.md` for barrier-first reporting and non-monolithic framing of disabled users.
  - Added eval `#10` covering evidence status separation, root-cause clustering, and WCAG 2.5.3 voice-control mismatches.

## 1.1 — 2026-12-08

- Added seven Lighthouse-inspired programmatic issue-catching helpers directly into `templates/a11y-helpers.ts` (avoiding Lighthouse's smaller `axe-core` subset and misleading 0–100 score):
  - `findPasteBlockingInputs` (WCAG 3.3.8 Accessible Authentication)
  - `findUndersizedTargets` (WCAG 2.5.8 AA `24×24` with spacing exception and WCAG 2.5.5 AAA `44×44`)
  - `extractIncompleteForReview` (exports `axe-core` `results.incomplete` items into `needsHumanReview` instead of dropping them)
  - `findTextSpacingClipping` (WCAG 1.4.12 text-spacing overrides and overflow clipping detection)
  - `checkSpaRouteTransition` (WCAG 2.4.2 / 2.4.3 SPA `<title>` and focus management checks)
  - `measureLayoutShift` (unexpected CLS layout-shift detection for low-vision, magnifier, cognitive, and motor barriers)
  - `findBrokenImages` and `attachConsoleErrorCollector` (broken visible images and runtime console/page errors during interaction)
- Updated `SKILL.md`, `REFERENCE.md`, `EXAMPLES.md`, `README.md`, and `evals/evals.json` for v1.1.

## 1.0 — 2026-12-08

- Initial release of `create-standards-tests` Agent Skill.
- Added selectable standards menu defaulting to WCAG 2.2 Level AA, with WCAG 2.2 A/AAA, WCAG 2.1 A/AA/AAA, Section 508, EN 301 549, ADA/EAA mappings, best-practice rules, and explicit **Needs human review** tracking.
- Added single upfront confirmation checklist for scope, standard, safety, credentials, and opt-in steps.
- Added default five-environment matrix: desktop (`1280×800`), mobile reflow (`320×568`), dark mode, forced colours, and reduced motion.
- Added Playwright MCP discovery workflow with Playwright CLI fallback, shared `storageState` auth, strict secret/read-only safety guardrails, and red-to-green regression test templates (`templates/playwright.config.ts`, `templates/a11y-helpers.ts`).
- Added keyboard-only and Accessibility Tree (screen-reader simulation) round with honest simulation disclosures and human assistive-technology verification notes.
- Added zero-dependency WCAG 2.2 AAA-targeted HTML report generator (`scripts/generate-report.mjs` and `templates/report.css`) producing `index.html`, `assistive-tech.html`, and per-page violation logs with annotated screenshots.
- Added `EXAMPLES.md`, `README.md`, and `evals/evals.json`.
