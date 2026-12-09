---
name: create-standards-tests
description: Audit web accessibility against selectable standards (defaulting to WCAG 2.2 Level AA, with options for WCAG 2.2 A/AAA, WCAG 2.1 A/AA/AAA, Section 508, EN 301 549, ADA/EAA mappings, and best practices) using Playwright MCP and replayable @playwright/test suites. Discovers violations across user-directed journeys and interactions across desktop, mobile reflow (320px), dark mode, forced colours, and reduced motion; generates one red-to-green regression test per unique violation titled after the violation; runs a second keyboard-only and Accessibility Tree (screen-reader simulation) pass; and produces concise, accessible HTML reports with standard links, annotated screenshots, and fixes. Use when asked to audit a website for accessibility, generate Playwright accessibility tests, check WCAG or Section 508 or EN 301 549 compliance, or test keyboard and screen-reader barriers.
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "1.4"
---

# Create Standards Tests

Audit a website for accessibility barriers and turn every finding into a replayable Playwright regression test and a concise, accessible HTML report.

This skill supports accessibility work; it does not certify legal or standards conformance. Automated tools and Accessibility Tree checks catch real barriers quickly, but they never replace manual verification or testing with disabled people using real assistive technology.

## Essential principles

- **Confirm scope and steps upfront.** Before opening a browser or writing files, ask the user to confirm the target URL, standard, credentials handling, crawl limits, and which steps they want to run. Once confirmed, execute the selected steps without extra pauses unless blocked.
- **Default to WCAG 2.2 Level AA.** Always let the user choose from the supported standards menu, defaulting to the latest stable **WCAG 2.2 Level AA** when they do not specify one.
- **Be concise.** Keep reports, test titles, descriptions, and remediation notes tight, scannable, and free of filler. Every line should help someone understand, reproduce, or fix a barrier.
- **Never fabricate evidence.** Tool outputs and behavioral checks are **evidence, not conformance decisions**. Distinguish `● confirmed` (deterministic and reproducible for the tested instance), `◐ automated-indicator` (flagged; needs a human call), `○ human-required` (needs assistive technology or lived experience), `◐ cant-tell`, and `✕ test-error`. When a finding stacks a deterministic DOM fact onto an interpretive judgment (for example colour-only meaning), assign the **lower** grade (`◐`) and attach the deterministic fact as evidence. State honestly whether you ran a **single-page scan**, a **directed journey audit**, or a **sampled site audit** — never let an unexercised criterion silently read as a pass.
- **Describe the barrier before the standard.** State what user task fails and under what conditions without assuming a medical diagnosis or treating any disability group as a monolith. Cluster shared-component defects (such as a broken header across 20 pages) under one probable root-cause cluster instead of flooding reports with duplicates.
- **Protect secrets and live sites.** Never hardcode passwords, tokens, or personal data in `.spec.ts` files, traces, JSON findings, or HTML reports. Stay read-only unless the user explicitly approves form submissions or state-changing actions.
- **Make the audit output accessible.** Generated HTML reports must target WCAG 2.2 Level AAA (with Level AA as the minimum floor), including semantic landmarks, high contrast, dark/light/forced-colours support, keyboard operability, and descriptive image `alt` text.

## Step 0: Upfront confirmation checklist

Before beginning any audit work, present a concise upfront checklist and wait for the user's choices:

1. **Target and journey:** Confirm the starting URL, same-origin scope, page cap (default **20 pages**), and any specific user flows (for example, sign in, open dashboard, complete search).
2. **Standard (default: WCAG 2.2 Level AA):** Let the user select one or more from:
   - `WCAG 2.2` — Level A, **Level AA (default)**, or Level AAA
   - `WCAG 2.1` — Level A, Level AA, or Level AAA
   - `Section 508` (US Revised 508)
   - `EN 301 549` (EU ICT standard; maps to WCAG 2.1/2.2 AA plus non-web/document notes)
   - `ADA Title II / III` and `European Accessibility Act (EAA)` (mapped to WCAG 2.1/2.2 AA)
   - `Best practice` (WAI-ARIA Authoring Practices and semantic best practices)
3. **Authentication and safety:** Confirm whether credentials are needed, confirm whether the target is staging or production, and confirm read-only mode (no destructive clicks such as delete, purchase, cancel, or send). If login is required, instruct the user **not** to paste passwords in chat — offer either:
   - **Option A (safest — zero-secret interactive login):** User runs `npx playwright codegen --save-storage=a11y-audit/.auth/user.json <login-url>`, signs in manually (supports MFA/SSO/CAPTCHA), and closes the browser.
   - **Option B (headless CI / repeatable setup):** User writes a dedicated least-privilege staging account into a gitignored `a11y-audit/.env` (`A11Y_USER`, `A11Y_PASS`) and runs `tests/auth.setup.ts` locally so secrets stay out of chat and MCP tool calls.
4. **Steps to run (ask the user to confirm each):**
   - [ ] **Step 1 — Automated discovery and scan:** Explore the site via Playwright MCP across the default environment matrix (desktop `1280×800`, mobile reflow `320×568`, dark mode, forced colours, and reduced motion).
   - [ ] **Step 2 — Replayable Playwright regression tests:** Scaffold a self-contained audit folder (`a11y-audit/`), save shared auth (`storageState`), generate one failing red-to-green `test()` per unique violation per page/state titled after the violation, and run `npx playwright test` to verify failures reproduce.
   - [ ] **Step 3 — Automated HTML report:** Capture redacted, highlighted screenshots and generate `index.html` plus per-page HTML files with standard links, test references, and concise fixes.
   - [ ] **Step 4 — Keyboard-only and Accessibility Tree (screen-reader simulation) round:** Navigate every flow using keyboard controls only and inspect the Accessibility Tree / ARIA snapshots as a blind-navigation simulation, generating replayable regression tests for each barrier found.
   - [ ] **Step 5 — Keyboard and screen-reader HTML index:** Generate `assistive-tech.html` and linked per-page logs in the exact same concise format as the automated report, including human assistive-technology verification notes.

After the user confirms their choices, run all selected steps straight through without pausing again unless you hit a blocker (such as MFA, a CAPTCHA, a missing dependency, or an unexpected destructive action).

## Safety, credentials, and crawl guardrails

Read [safety and credential hygiene](./REFERENCE.md#2-safety-credentials-and-crawl-boundaries) before testing authenticated or live sites.

- **Credentials and MCP safety:** Never ask the user to paste passwords into chat, and **never pass passwords through Playwright MCP tool calls** (`browser_fill_form` / `browser_type`), because tool arguments enter the conversation transcript. Prefer zero-secret interactive login (`npx playwright codegen --save-storage=a11y-audit/.auth/user.json <login-url>`) or local `tests/auth.setup.ts` reading `process.env` from a gitignored `.env` file. Keep `trace: "off"` and `video: "off"` during auth, add `.env` and `.auth/` to `.gitignore`, and remind the user to delete `.auth/user.json` after the audit. Never echo secrets in chat, `.spec.ts` files, `findings.json`, or HTML reports.
- **CAPTCHA, MFA, and SSO:** Never bypass CAPTCHAs, anti-bot gates, or MFA. Pause and ask the user to authenticate interactively or supply a staging test account/session.
- **Read-only by default:** Never click controls that create, modify, publish, pay, cancel, or delete real data unless the user explicitly approves those actions on a test or staging environment.
- **Crawl bounds:** Stay on the target origin, deduplicate URLs by normalised path (ignoring volatile query parameters unless route-significant), and stop at the agreed page cap (default 20 pages). Log skipped URLs honestly.
- **Screenshot redaction:** Mask password fields, tokens, emails, and visible personal data before taking screenshots.

## Step 1: Automated discovery and scan

Use **Playwright MCP** (`browser_navigate`, `browser_snapshot`, `browser_click`, `browser_fill_form`, `browser_evaluate`, `browser_resize`, `browser_take_screenshot`) as the primary discovery tool (if **Chrome DevTools MCP** is also active, check native browser accessibility issues via `list_console_messages` with `types: ["issue"]`). If Playwright MCP is unavailable, state this clearly and fall back to local Playwright CLI scripts in the audit folder.

1. **Verify page readiness first:** Before running any scan, call `assertPageReadyForAudit()` (expected URL + visible application-owned selector) so blank pages, error pages, skeletons, or auth redirects never pass `axe-core` silently.
2. **Follow the user's journey first**, recording every route, modal, tab panel, accordion, drawer, validation state, and interactive transition encountered along the way.
3. **If asked to review every page**, discover internal same-origin navigation links from the entry and post-login pages up to the page cap, avoiding logout links and destructive actions. Label `meta.auditScope` honestly (`single-page-scan`, `journey-audit`, or `sampled-site-audit`).
4. **Test the full default environment matrix on every audited page/state:**
   - Desktop (`1280×800`, light scheme)
   - Mobile reflow (`320×568`, checking WCAG 1.4.10 horizontal overflow, clipped text, and target spacing)
   - Dark mode (`prefers-color-scheme: dark`)
   - Forced colours (`forced-colors: active` / Windows High Contrast)
   - Reduced motion (`prefers-reduced-motion: reduce`, checking whether animations/auto-play honour the preference)
5. **Run standards checks and extended Playwright checks:**
   - Pin `@axe-core/playwright` to an exact version in `package.json`, run `runAxeForRule()` (which rejects 0-rule scans as a `test-error`), and preserve raw `violations`, `incomplete`, `passes`, and `inapplicable` counts. Exclude third-party widgets you do not own only with a documented tracking note, or pin their known violating rule IDs (`getViolatingRuleIds()`) so new regressions still fail.
   - Harvest `axe-core` `results.incomplete` items (for example contrast over gradients/images or ambiguous ARIA) directly into **Needs human review** with exact selectors rather than discarding them.
   - Run the extended programmatic checks in [`templates/a11y-helpers.ts`](./templates/a11y-helpers.ts) to catch barriers `axe-core` misses:
     - **Reflow (`WCAG 1.4.10`) vs. Resize Text (`WCAG 1.4.4`):** run `checkReflowRisk()` at `320px` (RTL-safe, after layout stabilization; report overflow as `automated-indicator` because automation cannot verify SC 1.4.10 2D exceptions) and `findResizeTextClipping()` at 200% text size separately — never conflate the two criteria.
     - **Target size and spacing (`WCAG 2.5.8` AA `24×24` / `2.5.5` AAA `44×44`):** undersized interactive controls (excluding inline prose links).
     - **Paste-blocking inputs (`WCAG 3.3.8`):** password, email, or text fields calling `preventDefault()` on `paste` events.
     - **Text spacing clipping (`WCAG 1.4.12`):** containers that clip text when WCAG text-spacing overrides are applied.
     - **Reduced motion (`WCAG 2.3.3`) and forced colours:** active animations under `prefers-reduced-motion: reduce` and lost control boundaries under `forced-colors: active`.
     - **Layout stability (CLS), broken images, and console errors:** unexpected layout shifts (`CLS > 0.1` without user input), visible `<img>` elements with `naturalWidth === 0`, and uncaught runtime errors during interaction.
6. **Track non-automatable criteria:** Combine harvested `axe-core` `incomplete` entries with standard-specific manual criteria under **Needs human review** (and group unexercised criteria by shared reason in `criterionLedger`) instead of marking them passed. Never reduce an audit to a 0–100 Lighthouse-style score.

## Step 2: Generate replayable Playwright regression tests

Scaffold a self-contained audit folder (default `a11y-audit/`) so the user's application repository stays clean. Start from [`templates/playwright.config.ts`](./templates/playwright.config.ts) and [`templates/a11y-helpers.ts`](./templates/a11y-helpers.ts).

1. **Shared authentication (`storageState`):** When login is required, create a `setup` project (`tests/auth.setup.ts`) that reads credentials from `process.env`, signs in once, and writes `.auth/user.json` (gitignored). All audit projects reuse this `storageState`.
2. **One regression test per unique violation per page/state:**
   - Group tests by page or journey (`tests/automated/<page-slug>.spec.ts`).
   - Give every `test()` a title that **is the violation itself**, prefixed with the standard criterion:
     ```ts
     test('WCAG 1.4.3 — Insufficient colour contrast on Submit button', async ({ page }) => { ... });
     ```
   - Write each test as a **red-to-green regression test**: it navigates to the exact URL/state (applying the relevant viewport/emulation), targets the failing rule or condition, and asserts the accessible expectation so it **fails today** and **passes once the barrier is fixed**.
   - Avoid brittle selectors (`nth-child`, auto-generated CSS hashes). Prefer accessible locators (`getByRole`, `getByLabel`, `getByText`) when present, or stable semantic/ID/attribute selectors when missing labels are the violation itself.
   - **Shared components:** When the same barrier comes from a shared shell component (such as a site-wide header or footer), record one representative regression test for that component and tag the finding with `rootCauseCluster` and `affectedInstances` rather than duplicating identical tests on every page.
3. **Verify replayability:** Run `npx playwright test` (or report clearly if installation/network is blocked) to confirm the generated tests execute cleanly and reproduce the logged failures. Never report a test as run if you did not execute it.

## Step 3: Capture annotated screenshots and build the automated HTML report

1. **Annotated screenshots:** For each logged violation, use `captureAnnotatedIssue()` from [`templates/a11y-helpers.ts`](./templates/a11y-helpers.ts) (or equivalent Playwright MCP evaluation):
   - Mask sensitive inputs and PII before capture.
   - Scroll the element into view, apply a temporary high-contrast highlight outline and badge, capture a cropped element-plus-context PNG under `a11y-audit/report/assets/`, and remove the temporary overlay immediately.
   - Generate concise, descriptive `alt` text explaining what the screenshot shows and where the barrier is (never generic `"screenshot"`).
2. **Write structured findings:** Save findings to `a11y-audit/findings-automated.json` matching the schema in [REFERENCE.md](./REFERENCE.md#7-findings-json-schema).
3. **Generate HTML reports (with optional baseline diff):** Run the bundled generator script (Node 18+, zero dependencies). When re-running after fixes, pass `--baseline <previous-findings.json>` to surface `+new · -fixed · unchanged` regressions at the top of the report:
   ```sh
   node scripts/generate-report.mjs \
     --automated a11y-audit/findings-automated.json \
     [--baseline a11y-audit/findings-automated.prev.json] \
     --out a11y-audit/report
   ```
   This produces:
   - `a11y-audit/report/index.html` — concise automated audit index
   - `a11y-audit/report/pages/<page-slug>.html` — concise per-page violation logs
4. **Conciseness bar for every violation entry:**
   - **Title:** Identical to the Playwright `test()` title.
   - **Classification:** Severity (user impact), `evidenceStatus` (`confirmed`, `automated-indicator`, `cant-tell`, or `test-error`), `decisionState` (`auto-fixable`, `human-confirmation-needed`, `cross-role-decision-needed`, or `user-research-needed`), and `rootCauseCluster` when shared across pages.
   - **Standard link:** Exact official criterion URL (W3C WCAG Understanding doc, Section 508, or EN 301 549 reference).
   - **Description:** 1–2 plain sentences stating the **user barrier first**, then the technical cause.
   - **Evidence:** Affected selector, environment tags (for example `320px`, `dark`, `forced-colors`), and annotated screenshot with descriptive `alt` text.
   - **Fix:** 1–3 tight bullets or a minimal code change.
   - **Replay test:** Exact test file path, test title, and copy-paste `npx playwright test -g "..."` command.

## Step 4: Keyboard-only and Accessibility Tree (screen-reader simulation) round

Playwright cannot natively drive NVDA, JAWS, or VoiceOver speech output, and no AI or checklist can simulate lived experience or represent all disabled people as a monolith. Frame this pass honestly as a **real keyboard-only test + Accessibility Tree / ARIA snapshot simulation** identifying probable and reproducible barriers, paired with human assistive-technology verification notes.

Execute every audited page and user journey **without using a pointer** (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Arrow` keys, `Escape`) while inspecting the Accessibility Tree (`browser_snapshot` / ARIA snapshot):

1. **Skip links and landmarks:** Confirm a working skip link is the first focusable control, landmarks (`banner`, `navigation`, `main`, `contentinfo`) are distinct, and `<main>` receives focus cleanly.
2. **Reading and focus order:** Verify `Tab` order matches logical reading order, every interactive element is reachable (including through open shadow roots), no invisible or inert elements trap focus, and focus never disappears (`body` fallback) after closing modals, menus, or changing routes.
3. **Visible and unobscured focus indicator:** Run `checkFocusVisibleRegionDiff()` (real `Tab` press + region-scoped focused vs. unfocused screenshot diff) to flag missing focus changes (`WCAG 2.4.7`), and verify focus is never obscured by sticky headers/footers (`WCAG 2.4.11`). Note that a pixel change still requires contrast (`1.4.11`) and size (`2.4.13`) review.
4. **Programmatic semantics and voice control (`WCAG 2.5.3`):** Using the Accessibility Tree alone (ignoring visual cues), verify that every control has an accurate accessible name, role, and state (`aria-expanded`, `aria-checked`, `aria-current`, `aria-invalid`); run `findLabelInNameMismatches()` so visible labels remain intact inside accessible names for speech-recognition users (Dragon, Voice Control, Voice Access); verify headings form a logical outline with one `<h1>`; and check that form errors and status messages use `aria-describedby` / `aria-errormessage` or live regions (`role="alert"` / `aria-live`).
5. **Interactive widgets, high-risk APG patterns, and SPA route changes:** Check dialogs (focus enters, traps cleanly, `Escape` closes, focus returns to trigger), menus, tabs, disclosures, and comboboxes against WAI-ARIA Authoring Practices Guide (APG) keyboard expectations. For high-risk widgets (**drag-and-drop, rich-text editors, tree views, data grids, custom comboboxes, carousels, heavy toast/live-region UIs**), verify deterministic DOM/keyboard checks (`●`/`◐`) and emit a structured `○ humanAtHandoffs` entry naming the functional ability, assistive technology, and exercised flow — never invent synthetic personas or speculate about how a user "would feel". On single-page apps, verify internal navigation updates `document.title` and moves focus (or announces via a live region) instead of stranding focus on `body` (`WCAG 2.4.2`, `2.4.3`).
6. **Generate replayable Playwright tests:** Save one red-to-green regression `test()` per barrier under `tests/assistive-tech/<page-slug>.spec.ts`, titled after the violation, and run them to verify reproducibility.

## Step 5: Build the keyboard and screen-reader HTML index

1. Save Round 2 findings to `a11y-audit/findings-assistive-tech.json` (with `"round": "assistive-tech"`), including a concise `humanAtNotes` list noting what still requires verification in NVDA, VoiceOver, JAWS, TalkBack, or Orca.
2. Regenerate the report with both rounds so both index pages cross-link cleanly and share the exact same layout and styling:
   ```sh
   node scripts/generate-report.mjs \
     --automated a11y-audit/findings-automated.json \
     --assistive-tech a11y-audit/findings-assistive-tech.json \
     --out a11y-audit/report
   ```
   This adds `a11y-audit/report/assistive-tech.html` and linked `pages/at-<page-slug>.html` files alongside `index.html`.

## Final check before finishing

Before summarising results for the user, confirm:

- Only user-approved steps were executed, and the chosen standard (default WCAG 2.2 AA) was applied consistently.
- No credentials, tokens, or PII appear in `.spec.ts`, JSON findings, screenshots, or HTML reports.
- Every violation title matches its generated Playwright `test()` title, links to the official standard criterion, includes a concise fix, and has an annotated screenshot with descriptive `alt` text (or explicitly states why a screenshot was not applicable).
- All five environment checks (desktop `1280×800`, mobile `320×568`, dark mode, forced colours, reduced motion) were run or any skipped environment is explicitly reported.
- Automated results, simulated Accessibility Tree / keyboard findings, and **Needs human review** items are kept clearly separate, with zero fabricated conformance claims.

Read [REFERENCE.md](./REFERENCE.md) for the complete standards matrix, official criterion links, test patterns, and JSON schema. Read [EXAMPLES.md](./EXAMPLES.md) for worked end-to-end examples.
