---
name: create-standards-tests
description: Turn web accessibility findings into replayable @playwright/test regression suites and concise HTML reports, against selectable standards (default WCAG 2.2 Level AA; also other WCAG levels, Section 508, EN 301 549, ADA/EAA mappings, best practices). Runs the locate-access-violations skill to find and grade violations, then writes one red-to-green test per violation and accessible HTML reports with standard links, annotated screenshots, and fixes, including a keyboard-only and Accessibility Tree round. Requires locate-access-violations installed alongside. Use when asked for Playwright accessibility tests, accessibility audit reports, or replayable WCAG, Section 508, or EN 301 549 regression suites, including tests for keyboard and screen-reader barriers. Do not use for a triaged list of issues without tests or reports (use locate-access-violations), or for Easy Read or inclusive copy reviews (use make-easy-to-read or social-model-of-disability).
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "2.2"
---

# Create Standards Tests

Turn every accessibility barrier found on a website into a replayable Playwright regression test and a concise, accessible HTML report.

This skill has two halves. Finding and grading violations is done by the [`locate-access-violations`](../locate-access-violations/SKILL.md) skill, which this skill runs. This skill then writes the tests, captures evidence, and builds the reports. It supports accessibility work; it does not certify legal or standards conformance, and it never replaces manual verification or testing with disabled people using real assistive technology.

## Requirement

`locate-access-violations` must be installed in the same skills folder. Read its [`SKILL.md`](../locate-access-violations/SKILL.md) before Step 1. If it is not available, stop and tell the user to install it (`npx skills@latest add designerzen/a11y-skills`, choosing both skills). Do not improvise discovery without it.

## Essential principles

- **Confirm scope and steps upfront.** Ask once, in Step 0, for everything both skills need. Then run the selected steps straight through unless blocked. Never let `locate-access-violations` ask the user again.
- **Default to WCAG 2.2 Level AA.** Let the user choose from the standards menu, defaulting to **WCAG 2.2 Level AA**.
- **Findings come from discovery, not from test writing.** Every test maps to one finding in `findings-*.json`. Never invent a violation while writing tests, and never drop a finding without saying why.
- **Never fabricate evidence.** Keep the evidence status `locate-access-violations` assigned. Never report a test as run, failing, or passing unless you executed it.
- **Protect secrets and live sites.** Never hardcode passwords, tokens, or personal data in `.spec.ts` files, traces, JSON findings, screenshots, or HTML reports. Stay read-only unless the user explicitly approves state-changing actions.
- **Be concise.** Test titles, report entries, and fixes should be tight and scannable.
- **Make the audit output accessible.** Generated HTML reports target WCAG 2.2 Level AAA (Level AA as the minimum floor): semantic landmarks, high contrast, dark, light, and forced-colours support, keyboard operability, and descriptive image `alt` text.

## Step 0: Upfront confirmation checklist

Present one concise checklist and wait for the user's choices:

1. **Target and journey:** Starting URL, same-origin scope, page cap (default **20 pages**), and specific user flows.
2. **Standard (default: WCAG 2.2 Level AA):** One or more of WCAG 2.2 (A, **AA**, AAA), WCAG 2.1 (A, AA, AAA), Section 508, EN 301 549 (v3.2.1 or v4.1.1), ADA Title II / III and EAA mappings, and Best practice.
3. **Authentication and safety:** Whether credentials are needed, staging or production, and read-only mode. If login is required, tell the user **not** to paste passwords in chat and offer:
   - **Option A (safest, zero-secret interactive login):** `npx playwright codegen --save-storage=a11y-audit/.auth/user.json <login-url>`, sign in manually, close the browser.
   - **Option B (headless CI / repeatable setup):** A dedicated least-privilege staging account in a gitignored `a11y-audit/.env` (`A11Y_USER`, `A11Y_PASS`), used by `tests/auth.setup.ts` run locally.
4. **Steps to run (ask the user to confirm each):**
   - [ ] **Step 1 — Automated discovery:** `locate-access-violations` Pass A across desktop `1280×800`, mobile reflow `320×568`, dark mode, forced colours, and reduced motion.
   - [ ] **Step 2 — Replayable Playwright regression tests:** Scaffold `a11y-audit/`, save shared auth (`storageState`), generate one failing red-to-green `test()` per unique violation titled after the violation, and run `npx playwright test` to verify the failures reproduce.
   - [ ] **Step 3 — Automated HTML report:** Redacted, highlighted screenshots plus `index.html` and per-page HTML files with standard links, test references, and concise fixes.
   - [ ] **Step 4 — Keyboard-only and Accessibility Tree round:** `locate-access-violations` Pass B, then replayable regression tests for each barrier found.
   - [ ] **Step 5 — Keyboard and screen-reader HTML index:** `assistive-tech.html` and linked per-page logs in the same format as the automated report, with human assistive-technology verification notes.

After the user confirms, run all selected steps without pausing again unless you hit a blocker (MFA, a CAPTCHA, a missing dependency, or an unexpected destructive action).

## Safety and credentials

Follow [`locate-access-violations` safety and credential hygiene](../locate-access-violations/REFERENCE.md#2-safety-credentials-and-crawl-boundaries) for everything that touches the live site: no passwords in chat or Playwright MCP tool calls, no CAPTCHA or MFA bypass, read-only by default, crawl bounds, and screenshot redaction. When writing the test suite, also:

- Read credentials only from `process.env` in `tests/auth.setup.ts`, loaded from a gitignored `.env`. Never write them in a spec, config, or fixture.
- Keep `trace: "off"` and `video: "off"` for the auth setup project.
- Add `.env`, `.auth/`, `playwright-report/`, and `test-results/` to `a11y-audit/.gitignore`, and remind the user to delete `.auth/user.json` after the audit.

## Step 1: Automated discovery

With Option B login, first scaffold `a11y-audit/` and `tests/auth.setup.ts` (Step 2.1) and run `npx playwright test --project=setup` from `a11y-audit/` so `.auth/user.json` exists. Then run `locate-access-violations` **Pass A** in called-by-parent mode. Pass it the confirmed target, standard, scope label, page cap, auth method (`storageState` path), read-only setting, and output path `a11y-audit/findings-automated.json`. It returns graded, clustered findings without `testFile`, `replayCommand`, `screenshot`, or `screenshotAlt`.

Before moving on, check that every finding has a unique title, a criterion URL, a stable selector, and its environments. Send any gap back through a `locate-access-violations` **re-check** (finding `id`s only) rather than guessing.

## Step 2: Generate replayable Playwright regression tests

Scaffold a self-contained audit folder (default `a11y-audit/`) so the user's application repository stays clean. Start from [`templates/package.json`](./templates/package.json) (which pins every dependency to an exact version) and [`templates/playwright.config.ts`](./templates/playwright.config.ts), and copy [`a11y-helpers.ts`](../locate-access-violations/templates/a11y-helpers.ts) from `locate-access-violations` to `a11y-audit/helpers/a11y-helpers.ts`.

1. **Shared authentication (`storageState`):** When login is required, add a `setup` project (`tests/auth.setup.ts`) that reads credentials from `process.env`, signs in once, and writes `.auth/user.json`. All audit projects reuse this `storageState`. With Option A, reuse the session file the user already saved.
2. **One regression test per finding:**
   - Group tests by page or journey (`tests/automated/<page-slug>.spec.ts`).
   - Use the finding title **verbatim** as the `test()` title:
     ```ts
     test('WCAG 1.4.3 — Insufficient colour contrast on Submit button', async ({ page }) => { ... });
     ```
   - Write each as a **red-to-green regression test**: navigate to the exact URL and state, apply the finding's environment (viewport or emulation), target only that rule or condition, and assert the accessible expectation so it **fails today** and **passes once the barrier is fixed**.
   - Prefer accessible locators (`getByRole`, `getByLabel`, `getByText`), or the stable selector from the finding when a missing label is the violation itself. Avoid `nth-child` and hashed classes.
   - **Clustered findings:** For a finding with `rootCauseCluster`, write one representative test for the shared component, not one per affected page.
   - **Evidence status:** `pages[].violations` holds only `confirmed` and `automated-indicator` findings; write a failing test for each, and for `automated-indicator` add a comment that a human must confirm it. Items in `needsHumanReview` (`human-required`, `cant-tell`, `test-error`) get no test and appear in the report's **Needs human review** list.
   - **Third-party widgets:** For embedded widgets you do not own, pin their current violating rule IDs with `getViolatingRuleIds()` and assert against that list, so known gaps are tracked and new regressions still fail.
3. **Update the findings:** Add `testFile` (page and violation) and `replayCommand` (`npx playwright test <file> -g "<regex-escaped-title>"`) to each finding that now has a test. Because Playwright's `-g` takes a regular expression, escape regex metacharacters (`()[]{}*+?^$.|\`) and inner double quotes in `<title>` (or use a concise unique literal prefix without metacharacters) so copy-pasting the command always matches the test.
4. **Verify replayability:** Run `npx playwright test` from `a11y-audit/`, where every `testFile` and `replayCommand` path starts (or report clearly if installation or network access is blocked) and confirm each test fails for the logged reason. If a test passes today, the finding or the test is wrong: run a `locate-access-violations` re-check on that finding's `id`, merge the result by `id` (keeping `testFile` and `replayCommand`), and fix or drop the test instead of forcing it to fail. Never re-run a full pass over a findings file that already has tests; it would discard the fields you added.

## Step 3: Capture annotated screenshots and build the automated HTML report

1. **Annotated screenshots:** For each finding, use `captureAnnotatedIssue()` from `a11y-helpers.ts` (or an equivalent Playwright MCP evaluation):
   - Mask sensitive inputs and personal data before capture.
   - Scroll the element into view, apply a temporary high-contrast outline and badge, save a cropped element-plus-context PNG under `a11y-audit/report/assets/`, and remove the overlay immediately.
   - Write descriptive `alt` text saying what the screenshot shows and where the barrier is (never just `"screenshot"`). Record both as `screenshot` and `screenshotAlt` on the finding.
2. **Generate HTML reports (with optional baseline diff):** Run the bundled generator (Node 18+, zero dependencies). When re-running after fixes, pass `--baseline <previous-findings.json>` to show `+new · -fixed · unchanged · not confirmed` at the top of the report. A finding counts as fixed only when its page and state were audited again; list any finding that is now undecided in `needsHumanReview` with its original `id`. The generator stops with a list of problems if a finding has no title, an unknown severity, or an evidence status that belongs in `needsHumanReview`; correct the findings, never the generator:
   ```sh
   node scripts/generate-report.mjs \
     --automated a11y-audit/findings-automated.json \
     [--baseline a11y-audit/findings-automated.prev.json] \
     --out a11y-audit/report
   ```
   This produces `a11y-audit/report/index.html` and `a11y-audit/report/pages/<page-slug>.html`.
3. **Conciseness bar for every report entry:** Title identical to the `test()` title; severity, evidence status, decision state, and root-cause cluster as discovered; the official criterion link; one or two sentences, barrier first; selector, environments, and screenshot; a fix of one to three bullets; and the test file, title, and copy-paste replay command.

## Step 4: Keyboard-only and Accessibility Tree round

1. Run `locate-access-violations` **Pass B** in called-by-parent mode with the same settings, the page and state list from `findings-automated.json` (if Step 1 ran), and output path `a11y-audit/findings-assistive-tech.json`. It returns keyboard and Accessibility Tree findings, `humanAtHandoffs`, and `humanAtNotes`, framed honestly as a simulation, not real NVDA, JAWS, or VoiceOver output.
2. Write one red-to-green regression `test()` per finding under `tests/assistive-tech/<page-slug>.spec.ts`, following the Step 2 rules. Use real key presses (`page.keyboard.press`) and ARIA snapshot or role assertions, never pointer clicks.
3. Add `testFile` and `replayCommand` to the findings, run the tests, and capture annotated screenshots as in Step 3.

## Step 5: Build the keyboard and screen-reader HTML index

Regenerate the report with both rounds so the two index pages cross-link and share one layout:

```sh
node scripts/generate-report.mjs \
  --automated a11y-audit/findings-automated.json \
  --assistive-tech a11y-audit/findings-assistive-tech.json \
  --out a11y-audit/report
```

This adds `a11y-audit/report/assistive-tech.html` and linked `pages/at-<page-slug>.html` files alongside `index.html`.

## Summarise for the user

`locate-access-violations` does not summarise when called by this skill, so your summary must cover:

- Scope label, standard, pages and states covered, environments tested, and skipped URLs.
- Counts of findings, tests written, and tests verified failing, plus any test that could not run.
- Root-cause clusters and the most severe findings, each with its replay command.
- Every **Needs human review** item and human assistive-technology handoff, including those from Pass B even if Step 5 did not run.
- Links to the generated reports, and a plain statement that this is not a conformance certification.

## Final check before finishing

Before summarising results for the user, confirm:

- Only user-approved steps ran, and the chosen standard (default WCAG 2.2 AA) was applied consistently.
- No credentials, tokens, or personal data appear in `.spec.ts` files, JSON findings, screenshots, or HTML reports.
- Every test maps to exactly one finding, with an identical title, and every test reported as failing was actually run.
- Every report entry links to the official criterion, includes a concise fix, and has an annotated screenshot with descriptive `alt` text (or says why a screenshot did not apply).
- All five environments were tested, or each skipped one is reported.
- Automated findings, keyboard and Accessibility Tree findings, and **Needs human review** items are kept separate, with zero fabricated conformance claims.

Read [REFERENCE.md](./REFERENCE.md) for test conventions, the file layout, and report accessibility targets. The standards matrix, criterion links, and findings schema are in the [`locate-access-violations` reference](../locate-access-violations/REFERENCE.md). Read [EXAMPLES.md](./EXAMPLES.md) for worked examples.
