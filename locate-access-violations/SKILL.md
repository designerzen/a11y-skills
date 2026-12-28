---
name: locate-access-violations
description: Locate and classify web accessibility violations against selectable standards (default WCAG 2.2 Level AA; also other WCAG levels, Section 508, EN 301 549, ADA/EAA mappings, and best practices) using Playwright MCP, axe-core, and extended checks. Tests user journeys across desktop, 320px reflow, dark mode, forced colours, and reduced motion, runs a keyboard-only and Accessibility Tree pass, grades and clusters findings, and writes structured findings JSON plus a concise summary. Writes no tests or reports. Use when asked to find, identify, list, or triage accessibility issues or WCAG violations on a website without generating tests, or when another skill (such as create-standards-tests) needs the discovery step. Do not use when the user also asks for Playwright regression tests or HTML reports (use create-standards-tests), or for copy or language reviews (use social-model-of-disability or make-easy-to-read).
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "1.2"
---

# Locate Access Violations

Find the accessibility barriers on a website, grade each one honestly, and record them as structured findings that people and other skills can act on.

This skill identifies and classifies violations. It does not write regression tests or HTML reports: hand its findings to [`create-standards-tests`](../create-standards-tests/SKILL.md) for those. It supports accessibility work; it does not certify legal or standards conformance. Automated tools and Accessibility Tree checks catch real barriers quickly, but they never replace manual verification or testing with disabled people using real assistive technology.

## Essential principles

- **Confirm scope upfront.** Before opening a browser, confirm the target URL, standard, credentials handling, crawl limits, and which passes to run. Once confirmed, run them without extra pauses unless blocked. When a parent skill has already confirmed scope, do not ask again (see [Invocation modes](#invocation-modes)).
- **Default to WCAG 2.2 Level AA.** Let the user choose from the supported standards, defaulting to the latest stable **WCAG 2.2 Level AA** when they do not specify one.
- **Never fabricate evidence.** Tool outputs and behavioural checks are **evidence, not conformance decisions**. Distinguish `● confirmed` (deterministic and reproducible for the tested instance), `◐ automated-indicator` (flagged; needs a human call), `○ human-required` (needs assistive technology or lived experience), `◐ cant-tell`, and `✕ test-error`. When a finding stacks a deterministic DOM fact onto an interpretive judgment (for example colour-only meaning), assign the **lower** grade (`◐`) and attach the deterministic fact as evidence. State honestly whether you ran a **single-page scan**, a **directed journey audit**, or a **sampled site audit**. An unexercised criterion is never a pass.
- **Describe the barrier before the standard.** State what user task fails and under what conditions, without assuming a medical diagnosis or treating any disability group as a monolith. Cluster shared-component defects (such as a broken header across 20 pages) under one probable root cause instead of flooding the findings with duplicates.
- **Protect secrets and live sites.** Never put passwords, tokens, or personal data in tool arguments, findings JSON, or chat. Stay read-only unless the user explicitly approves form submissions or state-changing actions.
- **Be concise.** Every finding title, description, and fix should help someone understand, reproduce, or fix a barrier.

## Invocation modes

- **Standalone:** The user asks to find, list, or triage accessibility issues. Run [Step 0](#step-0-upfront-confirmation) first, then the selected passes, then [report the findings](#step-4-write-findings-and-summarise).
- **Called by a parent skill** (for example `create-standards-tests`): The parent passes the confirmed target, standard, scope label, page cap, auth method, read-only setting, and which pass to run. Skip Step 0, run only the requested pass, write findings to the path the parent names (default below), and return control without summarising to the user or offering next steps. The parent owns the user-facing summary.
  - **Pass B after Pass A:** The parent may pass the page and state list from `findings-automated.json`; use it instead of rediscovering pages.
  - **Re-check:** The parent may pass finding `id`s from an existing findings file. Re-run only the checks behind those findings and return, for each `id`, the updated finding or `resolved` with a one-line reason. Do not rewrite the file; the parent merges by `id` and keeps the fields it added. Keep each finding's `id` and `title` unchanged unless the barrier itself changed.

## Step 0: Upfront confirmation

Present one concise checklist and wait for the user's choices:

1. **Target and journey:** The starting URL, same-origin scope, page cap (default **20 pages**), and any specific user flows (for example sign in, open dashboard, complete search).
2. **Standard (default: WCAG 2.2 Level AA):** One or more of:
   - `WCAG 2.2` — Level A, **Level AA (default)**, or Level AAA
   - `WCAG 2.1` — Level A, Level AA, or Level AAA
   - `Section 508` (US Revised 508)
   - `EN 301 549` (EU ICT standard, plus non-web/document notes): v3.2.1 maps to WCAG 2.1 AA; v4.1.1 maps to WCAG 2.2 AA. Ask which version the user must meet, and see [the version note](./REFERENCE.md#en-301-549-versions)
   - `ADA Title II / III` and `European Accessibility Act (EAA)` (mapped to WCAG 2.1/2.2 AA)
   - `Best practice` (WAI-ARIA Authoring Practices and semantic best practices)
3. **Authentication and safety:** Whether credentials are needed, whether the target is staging or production, and read-only mode (no destructive clicks such as delete, purchase, cancel, or send). If login is required, tell the user **not** to paste passwords in chat and offer:
   - **Option A (safest, zero-secret interactive login):** The user runs `npx playwright codegen --save-storage=a11y-audit/.auth/user.json <login-url>`, signs in manually (supports MFA, SSO, and CAPTCHA), and closes the browser.
   - **Option B (repeatable headless setup):** The user writes a dedicated least-privilege staging account into a gitignored `a11y-audit/.env` (`A11Y_USER`, `A11Y_PASS`) and signs in through a local script, so secrets stay out of chat and MCP tool calls.
4. **Passes to run:**
   - [ ] **Pass A — Automated scan:** `axe-core` plus extended programmatic checks across the five-environment matrix.
   - [ ] **Pass B — Keyboard-only and Accessibility Tree:** Navigate every flow without a pointer and inspect the Accessibility Tree as a screen-reader simulation.

Mention that the output is findings JSON plus a short summary, and that `create-standards-tests` can turn those findings into regression tests and HTML reports.

## Safety, credentials, and crawl guardrails

Read [safety and credential hygiene](./REFERENCE.md#2-safety-credentials-and-crawl-boundaries) before testing authenticated or live sites.

- **Credentials and MCP safety:** Never ask the user to paste passwords into chat, and **never pass passwords through Playwright MCP tool calls** (`browser_fill_form` / `browser_type`), because tool arguments enter the conversation transcript. Prefer zero-secret interactive login, then load `a11y-audit/.auth/user.json` as the session. Keep traces and video off during auth, keep `.env` and `.auth/` gitignored, and remind the user to delete `.auth/user.json` afterwards.
- **CAPTCHA, MFA, and SSO:** Never bypass CAPTCHAs, anti-bot gates, or MFA. Pause and ask the user to authenticate interactively or supply a staging session.
- **Read-only by default:** Never click controls that create, modify, publish, pay, cancel, or delete real data unless the user explicitly approves those actions on a test or staging environment.
- **Crawl bounds:** Stay on the target origin, deduplicate URLs by normalised path, stop at the agreed page cap, and log skipped URLs with reasons.
- **Redaction:** Mask password fields, tokens, emails, and visible personal data before any screenshot.

## Step 1: Pass A — Automated scan

Use a **hybrid Playwright MCP + local Playwright runner** workflow (see [REFERENCE.md](./REFERENCE.md#3-playwright-mcp-discovery-vs-playwright-cli-fallback)):

- Use **Playwright MCP** (`browser_navigate`, `browser_snapshot`, `browser_click`, `browser_resize`, `browser_take_screenshot`) for interactive journey exploration and Accessibility Tree inspection. If **Chrome DevTools MCP** is also active, inspect `list_console_messages` with `types: ["issue"]`.
- Use a short local Playwright script importing [`templates/a11y-helpers.ts`](./templates/a11y-helpers.ts) to run pinned `@axe-core/playwright` (which works under strict Content-Security-Policy where inline MCP script injection fails), emulate `dark-mode`, `forced-colors`, and `reduced-motion` media features, and execute the extended helpers. If Playwright MCP is unavailable, run discovery entirely via the local Playwright script and note that in `meta.toolMode`.

1. **Verify page readiness first:** Before any scan, run `assertPageReadyForAudit()` (expected URL plus a visible application-owned selector) so blank pages, error pages, skeletons, and auth redirects never pass `axe-core` silently. A failed gate is a `test-error`, not a pass.
2. **Follow the user's journey first**, recording every route, modal, tab panel, accordion, drawer, validation state, and interactive transition.
3. **If asked to review every page**, discover same-origin navigation links from the entry and post-login pages up to the page cap, avoiding logout links and destructive actions. Label `meta.auditScope` honestly (`single-page-scan`, `journey-audit`, or `sampled-site-audit`).
4. **Test the five-environment matrix on every audited page or state:**
   - `desktop-light` (`1280×800`, light scheme)
   - `mobile-reflow` (`320×568`: WCAG 1.4.10 horizontal overflow, clipped text, target spacing)
   - `dark-mode` (`prefers-color-scheme: dark`)
   - `forced-colors` (`forced-colors: active` / Windows High Contrast)
   - `reduced-motion` (`prefers-reduced-motion: reduce`: animations and auto-play honour the preference)
5. **Run standards checks and extended checks:**
   - Run pinned `@axe-core/playwright` through `runAxeForRule()` (which rejects scans that tested nothing as a `test-error`) with the tags for the chosen standard, and keep raw `violations`, `incomplete`, `passes`, and `inapplicable` counts. Exclude third-party widgets you do not own only with a documented tracking note.
   - Harvest `axe-core` `results.incomplete` items into **Needs human review** with exact selectors rather than discarding them.
   - Run the extended checks in [`templates/a11y-helpers.ts`](./templates/a11y-helpers.ts) listed in [REFERENCE.md](./REFERENCE.md#extended-programmatic-checks-beyond-axe-core-and-lighthouse): RTL-safe 320px reflow (`checkReflowRisk`), 200% resize text (`checkResizeTextRisk` — never conflate 1.4.4 with 1.4.10, and record `cant-tell` when it lists `unscaledText`), target size (`findUndersizedTargets`, AA 24px + spacing / AAA 44px), paste-blocking inputs (`findPasteBlockingInputs`), text-spacing clipping (`findTextSpacingClipping`), active animations under reduced motion (`findActiveAnimations`), layout shift (`measureLayoutShift`), broken images (`findBrokenImages`), and console/page errors (`attachConsoleErrorCollector`).
6. **Track non-automatable criteria:** Combine harvested `incomplete` items with standard-specific manual criteria under **Needs human review**, and group unexercised criteria by shared reason in `criterionLedger`. Never reduce the result to a 0–100 Lighthouse-style score.

## Step 2: Pass B — Keyboard-only and Accessibility Tree

Playwright cannot drive NVDA, JAWS, or VoiceOver speech output, and no AI or checklist can simulate lived experience. Frame this pass honestly as a **real keyboard-only test plus an Accessibility Tree / ARIA snapshot simulation** that identifies probable and reproducible barriers, paired with human assistive-technology verification notes.

Use the page and state list from Pass A when it ran (or the list a parent passes). When Pass B runs alone, first build the list as in Pass A steps 1–3, including the readiness gate. Then work through every page and journey **without a pointer** (`Tab`, `Shift+Tab`, `Enter`, `Space`, arrow keys, `Escape`) while inspecting the Accessibility Tree (`browser_snapshot`):

1. **Skip links and landmarks:** A working skip link is the first focusable control, landmarks (`banner`, `navigation`, `main`, `contentinfo`) are distinct, and `<main>` receives focus cleanly.
2. **Reading and focus order:** `Tab` order matches reading order, every interactive element is reachable (including through open shadow roots), nothing invisible or inert takes focus, and focus never falls back to `body` after closing modals or menus or changing routes.
3. **Visible, unobscured focus:** Run `checkFocusVisibleRegionDiff()` (real `Tab` press plus a region-scoped focused vs. unfocused screenshot diff) for `WCAG 2.4.7` (AA), and `checkFocusedElementObscuration()` to distinguish fully obscured focus (`WCAG 2.4.11` AA) from partially obscured focus (`WCAG 2.4.12` AAA). An `off-screen` result means focus went somewhere the user cannot see: review it under `2.4.3` and `2.4.7`. A pixel change still needs contrast (`1.4.11`) and size (`2.4.13`) review.
4. **Semantics and voice control (`WCAG 2.5.3`):** From the Accessibility Tree alone, check every control has an accurate name, role, and state (`aria-expanded`, `aria-checked`, `aria-current`, `aria-invalid`); run `findLabelInNameMismatches()` so visible labels stay inside accessible names for speech-recognition users; check headings form a logical outline with one `<h1>`; and check that errors and status messages use `aria-describedby` / `aria-errormessage` or live regions.
5. **Widgets, high-risk APG patterns, and SPA routes:** Check dialogs (focus enters, traps cleanly, `Escape` closes, focus returns to the trigger), menus, tabs, disclosures, and comboboxes against the WAI-ARIA Authoring Practices Guide. For high-risk widgets (**drag-and-drop, rich-text editors, tree views, data grids, custom comboboxes, carousels, heavy toast or live-region UIs**), record deterministic DOM and keyboard facts (`●`/`◐`) and add a structured `○ humanAtHandoffs` entry naming the functional ability, assistive technology, and exercised flow. Never invent personas or speculate about how a user "would feel". On single-page apps, check that navigation updates `document.title` and moves focus or announces the change (`checkSpaRouteTransition()`, `WCAG 2.4.2`, `2.4.3`).

## Step 3: Classify and cluster

For every finding, set these fields as described in [REFERENCE.md](./REFERENCE.md#6-findings-json-schema). Keep the three axes separate; never infer one from another.

- **Title:** `<Standard SC> — <Concise barrier and element/context>`, for example `WCAG 1.4.3 — Insufficient colour contrast on Submit button in dark mode`. Downstream tests reuse this title verbatim, so make it unique per page and state.
- **Severity** (user impact): `critical`, `serious`, `moderate`, or `minor`.
- **Evidence status:** `confirmed`, `automated-indicator`, `human-required`, `cant-tell`, or `test-error`, applying the lower-grade rule for stacked findings.
- **Decision state:** `auto-fixable`, `human-confirmation-needed`, `cross-role-decision-needed`, `user-research-needed`, or `specialist-review-needed`.
- **Evidence:** Exact criterion and official criterion URL, a stable selector (prefer role, label, ID, or attribute over `nth-child` or hashed classes), the affected `environments`, and the user barrier first, then the technical cause, in one or two sentences.
- **Fix:** One to three short bullets or a minimal code change.
- **Deduplication:** Log a barrier once per page or state and list every environment it fails in. When a shared component causes the same barrier on many pages, log one representative finding with `rootCauseCluster` and `affectedInstances`.
- **Where each finding goes:** Only `confirmed` and `automated-indicator` findings go in `pages[].violations`. Put `cant-tell` and `human-required` items in `needsHumanReview` (criterion, criterion URL, and a note naming the page, selector, and why automation could not decide). If the item was a violation in an earlier run, keep its `id` on the entry so a baseline report does not count it as fixed. Add a `humanAtHandoffs` entry when real assistive technology is needed. Put `test-error` items (failed readiness gates, 0-rule `axe-core` runs, crashed checks) in `needsHumanReview` with the criterion `Check failed: <check name>` and a note saying what failed and that it must be re-run. Never give a failed check a severity.

## Step 4: Write findings and summarise

1. **Write findings JSON** matching the [schema](./REFERENCE.md#6-findings-json-schema):
   - Pass A: `a11y-audit/findings-automated.json` (`"round": "automated"`)
   - Pass B: `a11y-audit/findings-assistive-tech.json` (`"round": "assistive-tech"`), including `humanAtHandoffs` and `humanAtNotes`
   - Leave `testFile`, `replayCommand`, `screenshot`, and `screenshotAlt` out; `create-standards-tests` fills them in.
2. **Summarise in chat** (standalone mode only), in this order:
   - Scope label, standard, pages and states covered, environments tested, and skipped URLs.
   - Raw `axe-core` counts.
   - Root-cause clusters first, then remaining findings grouped by severity, each as title, evidence status, and one-line fix.
   - **Needs human review** and human assistive-technology handoffs.
   - A plain statement that this is not a conformance certification.
   - One line offering `create-standards-tests` to turn the findings into replayable Playwright tests and HTML reports.

## Final check before finishing

- Only confirmed passes ran, and the chosen standard (default WCAG 2.2 AA) was applied consistently.
- No credentials, tokens, or personal data appear in tool arguments, findings JSON, or chat.
- All five environments were tested, or each skipped environment is reported.
- Every finding has a unique title, criterion URL, selector, severity, evidence status, decision state, and fix.
- Automated findings, keyboard and Accessibility Tree findings, and **Needs human review** items are kept separate, with zero fabricated conformance claims.

Read [REFERENCE.md](./REFERENCE.md) for the standards matrix, official criterion links, the environment matrix, the keyboard protocol, and the findings schema. Read [EXAMPLES.md](./EXAMPLES.md) for worked examples.
