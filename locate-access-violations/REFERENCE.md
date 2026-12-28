# Locate Access Violations — Reference Guide

Extended technical reference for [`SKILL.md`](./SKILL.md). [`create-standards-tests`](../create-standards-tests/REFERENCE.md) also relies on this guide for standards, safety, and the findings schema.

---

## 1. Standards matrix and coverage boundaries

Automated engines such as `axe-core` reliably detect programmatic failures (typically 30–57% of WCAG A/AA success criteria by volume of real-world issues, and a smaller fraction of AAA criteria). Always combine `axe-core` with targeted Playwright checks and list non-automatable criteria honestly under **Needs human review**.

### Selectable standards and `axe-core` tags

| User selection | Default | `axe-core` tags | Extra Playwright programmatic checks | Primary official reference base |
|---|---|---|---|---|
| **WCAG 2.2 Level AA** | **Yes** | `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` | Reflow at `320px` (1.4.10), target size `>=24x24` + spacing (2.5.8), paste-blocking inputs (3.3.8), text-spacing clipping (1.4.12), focus not obscured (2.4.11), dark/forced-colours/reduced-motion, CLS > 0.1, broken images, `axe` `incomplete` harvest | `https://www.w3.org/WAI/WCAG22/Understanding/` |
| **WCAG 2.2 Level A** | No | `wcag2a`, `wcag21a` | Keyboard trap, skip link, page title, lang, form labels, broken images, reduced motion, `axe` `incomplete` harvest | `https://www.w3.org/WAI/WCAG22/Understanding/` |
| **WCAG 2.2 Level AAA** | No | `wcag2a`, `wcag2aa`, `wcag2aaa`, `wcag21a`, `wcag21aa`, `wcag22aa` | All AA checks + enhanced contrast `7:1` / `4.5:1` (1.4.6), target size `>=44x44` (2.5.5), link purpose in isolation (2.4.9), focus appearance (2.4.13), focus not obscured enhanced (2.4.12), `prefers-reduced-motion` (2.3.3), line-width/alignment/no-justify (1.4.8) | `https://www.w3.org/WAI/WCAG22/Understanding/` |
| **WCAG 2.1 Level A / AA / AAA** | No | `wcag2a` (+ `wcag21a`), + `wcag2aa`, `wcag21aa` (+ `wcag2aaa`) | Same as WCAG 2.2 minus 2.2-only criteria (2.4.11, 2.4.12, 2.4.13, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8, 3.3.9) | `https://www.w3.org/WAI/WCAG21/Understanding/` |
| **Section 508 (US)** | No | `section508`, `wcag2a`, `wcag2aa` | WCAG 2.0 AA technical baseline + software/form/frame checks | `https://www.access-board.gov/ict/` |
| **EN 301 549 (EU)** | No | v3.2.1: `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`. v4.1.1: also `wcag22aa` | Chapter 9 (Web, maps to WCAG 2.1 AA in v3.2.1 and WCAG 2.2 AA in v4.1.1); flag non-web/document/biometrics/support clauses for human review | `https://www.etsi.org/deliver/etsi_en/301500_301599/301549/` |
| **ADA Title II / III & EAA** | No | `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` | The ADA Title II rule uses WCAG 2.1 AA. The EAA relies on EN 301 549 (see [versions](#en-301-549-versions)). Mark findings that only WCAG 2.2 requires, such as 2.5.8, as going beyond WCAG 2.1; legal applicability requires legal/compliance review | `https://www.ada.gov/resources/web-guidance/` and `https://www.w3.org/WAI/WCAG22/Understanding/` |
| **Best practice** | Optional add-on | `best-practice` | Landmark uniqueness, single `<h1>`, sequential headings, ARIA widget patterns | `https://www.w3.org/WAI/ARIA/apg/` |

`axe-core` has no `wcag22a` or `wcag22aaa` tag, so no scan covers the new WCAG 2.2 Level A and AAA criteria (3.2.6, 3.3.7, 2.4.12, 2.4.13, 3.3.9). Use the extended checks or list them for human review.

### EN 301 549 versions

Checked December 2026; confirm the current status before relying on it.

- **v3.2.1** maps web content to WCAG 2.1 AA. It is the version cited in the Official Journal of the European Union, which is what gives legal presumption of conformity. Use the `en301549` preset.
- **v4.1.1** was published in September 2026 and maps web content to WCAG 2.2 AA. It gains the same legal status only once the Official Journal cites it. Use the `en301549-v4` preset.

Testing against v4.1.1 covers both, but say which version a finding comes from. See the [National Disability Authority announcement](https://nda.ie/news/en301549-published).

### Official WCAG 2.2 Understanding URL slugs (common criteria)

Use official W3C Understanding URLs (`https://www.w3.org/WAI/WCAG22/Understanding/<slug>.html`) so every report entry links directly to the authoritative explanation and remediation techniques:

- `1.1.1` Non-text Content (A): `non-text-content`
- `1.3.1` Info and Relationships (A): `info-and-relationships`
- `1.3.2` Meaningful Sequence (A): `meaningful-sequence`
- `1.3.5` Identify Input Purpose (AA): `identify-input-purpose`
- `1.4.1` Use of Color (A): `use-of-color`
- `1.4.3` Contrast (Minimum) (AA): `contrast-minimum`
- `1.4.4` Resize Text (AA): `resize-text`
- `1.4.6` Contrast (Enhanced) (AAA): `contrast-enhanced`
- `1.4.8` Visual Presentation (AAA): `visual-presentation`
- `1.4.10` Reflow (AA): `reflow`
- `1.4.11` Non-text Contrast (AA): `non-text-contrast`
- `1.4.12` Text Spacing (AA): `text-spacing`
- `1.4.13` Content on Hover or Focus (AA): `content-on-hover-or-focus`
- `2.1.1` Keyboard (A): `keyboard`
- `2.1.2` No Keyboard Trap (A): `no-keyboard-trap`
- `2.1.3` Keyboard (No Exception) (AAA): `keyboard-no-exception`
- `2.2.2` Pause, Stop, Hide (A): `pause-stop-hide`
- `2.3.3` Animation from Interactions (AAA): `animation-from-interactions`
- `2.4.1` Bypass Blocks (A): `bypass-blocks`
- `2.4.2` Page Titled (A): `page-titled`
- `2.4.3` Focus Order (A): `focus-order`
- `2.4.4` Link Purpose (In Context) (A): `link-purpose-in-context`
- `2.4.6` Headings and Labels (AA): `headings-and-labels`
- `2.4.7` Focus Visible (AA): `focus-visible`
- `2.4.9` Link Purpose (Link Only) (AAA): `link-purpose-link-only`
- `2.4.11` Focus Not Obscured (Minimum) (AA): `focus-not-obscured-minimum`
- `2.4.12` Focus Not Obscured (Enhanced) (AAA): `focus-not-obscured-enhanced`
- `2.4.13` Focus Appearance (AAA): `focus-appearance`
- `2.5.3` Label in Name (A): `label-in-name`
- `2.5.5` Target Size (Enhanced) (AAA): `target-size-enhanced`
- `2.5.7` Dragging Movements (AA): `dragging-movements`
- `2.5.8` Target Size (Minimum) (AA): `target-size-minimum`
- `3.1.1` Language of Page (A): `language-of-page`
- `3.1.2` Language of Parts (AA): `language-of-parts`
- `3.2.1` On Focus (A): `on-focus`
- `3.2.2` On Input (A): `on-input`
- `3.2.6` Consistent Help (A): `consistent-help`
- `3.3.1` Error Identification (A): `error-identification`
- `3.3.2` Labels or Instructions (A): `labels-or-instructions`
- `3.3.3` Error Suggestion (AA): `error-suggestion`
- `3.3.7` Redundant Entry (A): `redundant-entry`
- `3.3.8` Accessible Authentication (Minimum) (AA): `accessible-authentication-minimum`
- `4.1.2` Name, Role, Value (A): `name-role-value`
- `4.1.3` Status Messages (AA): `status-messages`

### Criteria that always require human review

Never mark these as "Passed" from automation alone. Include applicable items in the report's **Needs human review** list:

- **Alternative text quality (1.1.1):** Automation detects missing `alt`, not whether `alt` accurately describes the image or is wrongly placed on a decorative image.
- **Captions, transcripts, and audio descriptions (1.2.1–1.2.9):** Accuracy, synchronisation, and completeness require human review.
- **Sensory characteristics and colour-only meaning (1.3.3, 1.4.1):** Whether instructions rely on shape/location/colour alone.
- **Contrast over gradients, photos, or canvas/SVG (1.4.3, 1.4.6, 1.4.11):** `axe-core` reports these as `incomplete` or misses them.
- **Timing, flashes, and motion triggers (2.2.x, 2.3.x):** Session timeouts, moving carousels, and flashing media.
- **Cognitive clarity, plain language, reading level, and error helpfulness (3.1.3–3.1.5, 3.3.3, 3.3.4, 3.3.8):** Reading level, jargon definitions, and authentication alternatives.
- **Real assistive-technology output:** Actual speech/braille behaviour in NVDA, JAWS, VoiceOver, TalkBack, and Orca, plus testing with disabled users.

### Extended programmatic checks (beyond `axe-core` and Lighthouse)

Google Lighthouse's Accessibility category runs a smaller curated subset of `axe-core` and produces a weighted 0–100 score that can falsely report `100` while failing WCAG 2.2 or keyboard operability. Rather than running Lighthouse for accessibility scoring, [`templates/a11y-helpers.ts`](./templates/a11y-helpers.ts) runs full `@axe-core/playwright` plus direct Playwright checks inspired by Lighthouse's non-axe audits:

| Helper | Criterion / Impact | What it catches |
|---|---|---|
| `assertPageReadyForAudit(page, opts)` | Scan reliability | Verifies expected URL and visible application-owned selector before scanning so blank, error, skeleton, or redirected pages cannot silently pass `axe-core`. |
| `runAxeForRule(page, opts)` & `getViolatingRuleIds(results)` | All selected standards | Runs pinned `@axe-core/playwright` rules (throwing a `test-error` if nothing was tested; a named rule that no longer applies passes, so fixed barriers go green), supports third-party `exclude` selectors, and extracts sorted rule IDs for third-party known-gap regression baselines. |
| `waitForLayoutStability(page)` & `getDeepActiveElementInfo(page)` | Behavioral reliability | Waits for `document.fonts.ready` + stable layout dimensions before measurements and resolves focus through open shadow roots. |
| `checkReflowRisk(page)` | WCAG 1.4.10 (AA) | RTL-safe 320px horizontal overflow + scroll delta returning `no-overflow-detected`, `potential-reflow-barrier` (`automated-indicator`), or `cant-tell`. |
| `checkResizeTextRisk(page, 200)` / `findResizeTextClipping(page, 200)` | WCAG 1.4.4 (AA) | Text that becomes clipped at 200% root text size (tested distinctly from 320px Reflow), ignoring screen-reader-only text. Returns `cant-tell` with `unscaledText` when fixed-`px` text did not grow, and lists containers that clipped before the resize in `alreadyClipped`. A clean result is an `automated-indicator`, not a pass. |
| `checkFocusVisibleRegionDiff(page)` | WCAG 2.4.7 (AA) | Real `Tab` press + padded focused vs. unfocused region screenshot comparison (`animations: "disabled"`, open shadow-root aware, skips blurring inside open menus/listboxes). Both outcomes are `automated-indicator` pending contrast (`1.4.11`) and size (`2.4.13`) review. |
| `checkFocusedElementObscuration(page)` / `isFocusedElementObscured(page)` | WCAG 2.4.11 (AA) / 2.4.12 (AAA) | Samples center + 4 inset corners of the focused element to distinguish `fully-obscured` (2.4.11 AA) from `partially-obscured` (2.4.12 AAA), including inside open shadow roots, and reports focus that is `off-screen`. |
| `findLabelInNameMismatches(page)` | WCAG 2.5.3 (A) | Interactive and form controls where `aria-label` or `aria-labelledby` omits or reorders visible label text (ignoring `.sr-only` text, icon ligatures, and control values), breaking speech recognition / voice control. |
| `findPasteBlockingInputs(page)` | WCAG 3.3.8 (AA) | Password, email, and text inputs calling `preventDefault()` on `paste`, blocking password managers and assistive input tools. Fields that read the clipboard and insert the text themselves, such as one-time codes, are not reported. |
| `findUndersizedTargets(page, { minPx })` | WCAG 2.5.8 (AA `24px`) / 2.5.5 (AAA `44px`) | Interactive controls smaller than the target threshold (excluding inline prose links and hidden/inert subtrees, and checking the full WCAG 2.5.8 24px circle-to-target and circle-to-circle spacing exception). |
| `summarizeAxeCounts(results)` & `extractIncompleteForReview(results)` | All selected standards | Preserves raw `violations`/`incomplete`/`passes`/`inapplicable` counts and harvests `results.incomplete` items into `needsHumanReview` instead of dropping them. |
| `findTextSpacingClipping(page)` | WCAG 1.4.12 (AA) | Text containers with `overflow: hidden`/`clip` that start to truncate text when WCAG 1.4.12 line/letter/word/paragraph spacing overrides are applied. Works under a strict Content-Security-Policy. |
| `checkSpaRouteTransition(page, trigger)` | WCAG 2.4.2 (A) / 2.4.3 (A) | Single-page-app route transitions that fail to update `document.title` or leave keyboard focus stranded on `body`. |
| `measureLayoutShift(page)` | Cognitive / magnifier / motor barrier | Unexpected layout shifts (`CLS > 0.1` without recent user input) that cause mis-clicks or lost reading position. |
| `findBrokenImages(page)` & `attachConsoleErrorCollector(page)` | WCAG 1.1.1 / widget reliability | Visible `<img>` elements with `naturalWidth === 0` and uncaught runtime/console errors triggered during keyboard or page interaction. |

---

## 2. Safety, credentials, and crawl boundaries

### Credential hygiene and Playwright MCP safety

1. **Prefer zero-secret interactive login (safest default):** Have the user sign in manually once so neither the AI assistant nor Playwright MCP ever sees the password:
   ```sh
   npx playwright codegen --save-storage=a11y-audit/.auth/user.json https://staging.example.org/login
   ```
   This works seamlessly with MFA, SSO, and CAPTCHAs. Delete `.auth/user.json` and sign out when the audit ends.
2. **Never pass passwords through Playwright MCP tools:** Arguments to `browser_fill_form`, `browser_type`, or `browser_evaluate` are recorded in the AI conversation transcript. When automated re-login is needed (for example in CI), have the user put a dedicated least-privilege staging account into a gitignored `a11y-audit/.env` (`A11Y_USER`, `A11Y_PASS`) and run `npx playwright test --project=setup` locally so secrets stay inside the OS process.
3. Never paste raw passwords, API keys, session cookies, or bearer tokens into:
   - Chat prompts or Playwright MCP tool arguments
   - `*.spec.ts` files or `playwright.config.ts`
   - `findings-*.json`, generated HTML reports, or screenshots
4. Keep `trace: "off"` and `video: "off"` during authentication setup (Playwright traces record keystrokes, `Cookie` headers, `Authorization` headers, and POST bodies).
5. Create `a11y-audit/.env.example` with empty keys (`A11Y_BASE_URL=`, `A11Y_USER=`, `A11Y_PASS=`) and add `.env`, `.auth/`, `playwright-report/`, and `test-results/` to `a11y-audit/.gitignore`. Never upload `.auth/` as a CI artifact.

### Read-only and destructive-action guardrails

Unless the user explicitly gives written approval for a non-production environment:

- Do **not** click controls whose accessible name, text, or action matches destructive or irreversible operations: `delete`, `remove`, `destroy`, `close account`, `cancel subscription`, `unsubscribe`, `buy`, `pay`, `checkout`, `place order`, `transfer`, `send`, `publish`, `submit application`, `logout` / `sign out` (except as the final explicit step).
- Do **not** submit forms that mutate persisted records unless the user gave a test account and explicitly asked to test validation or submission states. (Testing empty/invalid client-side validation without persisting data is acceptable only when safe and reversible.)
- If a login flow presents a **CAPTCHA, Turnstile, MFA prompt, or enterprise SSO gate**, stop immediately and ask the user to sign in manually or provide a staging test session. Never attempt to solve or bypass anti-bot controls.

### Crawl limits

- Default scope: **same origin** as the provided URL, capped at **20 unique pages/routes** (user can raise or lower this in Step 0).
- Normalise URLs by stripping hash fragments (unless hash routing is used) and tracking query parameters (`utm_*`, `fbclid`, `gclid`).
- Record any skipped URLs (cap reached, external origin, destructive link, blocked by auth/CAPTCHA) in `findings-*.json` under `meta.skippedUrls` so coverage is transparent.

---
## 3. Playwright MCP discovery vs. Playwright CLI fallback

### Hybrid mode (recommended): Playwright MCP + local Playwright runner

Playwright MCP excels at interactive exploration and reading the Accessibility Tree, while `templates/a11y-helpers.ts` is a TypeScript `@playwright/test` module that cannot be imported directly inside MCP's `browser_evaluate`. In addition, standard Playwright MCP does not expose `emulateMedia` (`dark-mode`, `forced-colors`, `reduced-motion`), and injecting `axe-core` via `browser_evaluate` fails on sites with strict Content-Security-Policy (CSP).

Split responsibilities cleanly:

- **Use Playwright MCP** for interactive journey discovery, Accessibility Tree snapshots (`browser_snapshot`), real keyboard walkthroughs (`browser_press_key`), and quick visual spot-checks (`browser_navigate`, `browser_resize`, `browser_take_screenshot`).
- **Use a short local Playwright runner** (loading `a11y-audit/.auth/user.json` when authenticated and importing `templates/a11y-helpers.ts`) for CSP-safe `@axe-core/playwright` scans (`runAxeForRule`), the five-environment media emulation matrix (`dark-mode`, `forced-colors`, `reduced-motion`), and extended DOM/screenshot helpers (`checkReflowRisk`, `checkResizeTextRisk`, `checkFocusVisibleRegionDiff`, `findUndersizedTargets`, `findLabelInNameMismatches`, `captureAnnotatedIssue`).

When **Chrome DevTools MCP** is also available, inspect `list_console_messages` with `types: ["issue"]` and `includePreservedMessages: true` to catch Chromium's native load-time accessibility issues (missing form labels, broken ARIA attributes) automatically.

### Fallback mode: Playwright CLI only

If Playwright MCP is not configured or fails to launch:

1. Inform the user concisely that Playwright MCP is unavailable and that you are falling back to local Playwright (`@playwright/test`).
2. Create `a11y-audit/` with a minimal `package.json` (**pin `@axe-core/playwright` to an exact version** rather than `^`, because minor updates add new rules that should be reviewed deliberately) and copy [`templates/a11y-helpers.ts`](./templates/a11y-helpers.ts) to `a11y-audit/helpers/a11y-helpers.ts`.
3. Run discovery through a short Node/Playwright script that opens each page in the five environments below, calls the same helpers, inspects `page.locator("body").ariaSnapshot()`, and writes the same findings JSON. Do not write regression specs; that is `create-standards-tests`' job.

---

## 4. Default environment and user-preference matrix

Every audited page/state is tested across five configurations by default. The same keys name the Playwright projects in [`create-standards-tests/templates/playwright.config.ts`](../create-standards-tests/templates/playwright.config.ts), so findings and generated tests line up:

| Matrix key | Viewport | Emulation options | Key criteria surfaced |
|---|---|---|---|
| `desktop-light` | `1280×800` | `colorScheme: 'light'`, `forcedColors: 'none'`, `reducedMotion: 'no-preference'` | Baseline WCAG / Section 508 / EN 301 549 checks |
| `mobile-reflow` | `320×568` | `colorScheme: 'light'` | WCAG 1.4.10 Reflow (horizontal overflow, clipped/overlapping content), 2.5.8 / 2.5.5 target size & spacing |
| `dark-mode` | `1280×800` | `colorScheme: 'dark'` | WCAG 1.4.3 / 1.4.6 contrast regressions, 1.4.11 non-text contrast, invisible icons/borders in dark themes |
| `forced-colors` | `1280×800` | `forcedColors: 'active'` | Windows High Contrast visibility: focus outlines, custom checkboxes/toggles, SVG icons, button borders, transparent backgrounds |
| `reduced-motion` | `1280×800` | `reducedMotion: 'reduce'` | WCAG 2.3.3 (AAA) & 2.2.2: CSS animations/transitions longer than trivial duration or infinite loops still active under `prefers-reduced-motion: reduce` |

**Deduplication rule:** Do not file five identical violations when the same issue fails in all five environments. Log the violation **once per page/state** and list all affected matrix keys in its `environments` array (for example `["desktop-light", "mobile-reflow", "dark-mode"]`). Log a separate violation only when a barrier is specific to an environment (for example, low contrast only in `dark-mode`, or horizontal scroll only in `mobile-reflow`).

---

## 5. Keyboard-only and Accessibility Tree (screen-reader simulation) protocol

Because Playwright does not drive NVDA, JAWS, or VoiceOver audio output, always label Pass B outputs as **Keyboard-Only & Accessibility Tree Simulation** — never claim real screen-reader sign-off.

### Checks to execute on every page and interactive flow

1. **Skip link (`WCAG 2.4.1`):** Press `Tab` once from page top. Verify a skip link receives focus, becomes visible on screen, and moves focus to `<main>` (or the primary content target) when activated with `Enter`.
2. **Landmarks and headings (`WCAG 1.3.1`, `2.4.6`):** Inspect the Accessibility Tree for `<main>`, `<header>`/`banner`, `<nav>`, `<footer>`/`contentinfo`, unique labels when multiple `<nav>` regions exist, a single `<h1>`, and no skipped heading levels.
3. **Full Tab walk (`WCAG 2.1.1`, `2.1.2`, `2.4.3`, `2.4.7`, `2.4.11`):** Step through every focusable element via `Tab` (capped to detect loops/traps). Verify:
   - Every visible interactive control is reached.
   - Focus never loops infinitely inside a non-modal container (keyboard trap).
   - Focus indicator is visible and not obscured by sticky headers, cookie banners, or chat widgets (`getBoundingClientRect()` overlap check).
   - Visual order aligns logically with DOM focus order.
4. **Blind-navigation semantic audit (`WCAG 1.1.1`, `2.4.4`, `2.4.9`, `3.3.1`, `3.3.2`, `4.1.2`, `4.1.3`):** Reading **only** the Accessibility Tree snapshot:
   - Every button, link, and form control has a meaningful accessible name (flag bare `"button"`, `"link"`, `"Click here"`, `"Read more"`, icon-only controls, or mismatched label-in-name).
   - Toggle, accordion, tab, and menu controls expose state (`aria-expanded`, `aria-selected`, `aria-pressed`, `aria-current`).
   - Modals use `role="dialog"` + `aria-modal="true"`, trap focus while open, close on `Escape`, and restore focus to the opener.
   - SPA route transitions update `document.title` and move focus cleanly (or announce the route change via a live region) instead of stranding focus on `body` (`checkSpaRouteTransition`).
   - Validation errors and toast/status messages are programmatically associated (`aria-describedby` / `aria-errormessage`) or placed in an `aria-live` / `role="alert"` region.
5. **High-risk APG widgets & structured human AT handoff (`○ Human-required`):** For **drag-and-drop, rich-text editors, tree views, data grids, custom comboboxes/menus, carousels, and heavy live-region/toast UIs**, name the [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/) contract, test deterministic facts (`●`/`◐`), and prepare a structured `humanAtHandoffs` entry listing **functional ability** (described by ability, never medical diagnosis), **assistive technology** (for example NVDA + Firefox, VoiceOver + Safari, Voice Control, ZoomText), **exercised flow**, and **what to verify**. Never invent personas or predict how a disabled user "would feel".

---
## 6. Findings JSON schema

Both `findings-automated.json` and `findings-assistive-tech.json` use the same concise JSON structure. This skill writes every field except the four marked *added downstream* below; [`create-standards-tests`](../create-standards-tests/SKILL.md) adds those when it generates tests and screenshots, and its [`generate-report.mjs`](../create-standards-tests/scripts/generate-report.mjs) reads the finished file:

```json
{
  "round": "automated",
  "meta": {
    "siteName": "Example Portal",
    "baseUrl": "https://staging.example.org",
    "auditDate": "2026-12-08",
    "auditScope": "journey-audit",
    "standard": "WCAG 2.2 Level AA",
    "standardsSelected": ["WCAG 2.2 Level AA"],
    "toolMode": "Playwright MCP + @playwright/test + @axe-core/playwright",
    "environmentsTested": [
      "desktop-light (1280x800)",
      "mobile-reflow (320x568)",
      "dark-mode",
      "forced-colors",
      "reduced-motion"
    ],
    "pagesAudited": 4,
    "pageCap": 20,
    "axeCounts": { "violations": 2, "incomplete": 1, "passes": 41, "inapplicable": 18 },
    "skippedUrls": [
      { "url": "https://staging.example.org/account/delete", "reason": "Destructive action skipped (read-only mode)" }
    ],
    "disclaimer": "Automated standards checks and Accessibility Tree simulations cannot verify all accessibility criteria or replace testing with disabled people and real screen readers."
  },
  "criterionLedger": {
    "failed": ["1.4.3", "2.4.1"],
    "verifiedPassed": ["2.4.2", "3.1.1"],
    "undeterminedGroups": [
      { "reason": "Requires human judgment or AT verification", "criteria": ["1.1.1", "1.4.1", "2.4.7", "4.1.3"] },
      { "reason": "Not exercised in sample (no audio/video present)", "criteria": ["1.2.1", "1.2.2", "1.2.3"] }
    ]
  },
  "needsHumanReview": [
    {
      "criterion": "WCAG 1.1.1",
      "criterionUrl": "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html",
      "note": "Verify alt text accuracy on 6 hero and product images."
    },
    {
      "id": "home-contrast-hero",
      "criterion": "WCAG 1.4.3",
      "criterionUrl": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
      "note": "Violation in the last run. The heading now sits over a photo, so contrast cannot be measured."
    }
  ],
  "humanAtHandoffs": [
    {
      "ability": "Non-visual / screen-reader navigation",
      "assistiveTech": "NVDA + Firefox, VoiceOver + Safari",
      "flow": "Login -> Dashboard -> Quick Filter dialog",
      "check": "Verify filter status live-region announcement timing and combobox option pronunciation."
    }
  ],
  "humanAtNotes": [
    "Verify checkout error summary announcement order in NVDA + Firefox and VoiceOver + Safari."
  ],
  "pages": [
    {
      "slug": "login",
      "title": "Sign in",
      "url": "https://staging.example.org/login",
      "state": "Empty form submission error state",
      "violations": [
        {
          "id": "login-contrast-submit",
          "title": "WCAG 1.4.3 — Insufficient colour contrast on Sign in button in dark mode",
          "severity": "serious",
          "evidenceStatus": "confirmed",
          "decisionState": "auto-fixable",
          "rootCauseCluster": "Shared primary button token (.btn-primary)",
          "affectedInstances": 4,
          "criterion": "WCAG 1.4.3 Contrast (Minimum) (AA)",
          "criterionUrl": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
          "environments": ["dark-mode"],
          "selector": "button[type=\"submit\"]",
          "description": "The Sign in button text (#6c7a89) on its dark surface (#2b3036) measures 3.1:1, below the 4.5:1 minimum for normal text.",
          "fix": [
            "Change dark-mode button text to #ffffff (or surface to #0d47a1) to reach at least 4.5:1 (7:1 for AAA).",
            "Keep a visible 2px border so the control stays clear in forced-colors mode."
          ],
          "codeFix": "button[type=\"submit\"] { background: #0d47a1; color: #ffffff; }"
        }
      ]
    }
  ]
}
```

### Fields added downstream

Leave these out when locating violations. `create-standards-tests` adds them once a regression test or screenshot exists, so a findings file never points at a test that was not written:

| Field | Level | Added when |
|---|---|---|
| `testFile` | page and violation | The regression spec is generated |
| `replayCommand` | violation | The regression spec is generated |
| `screenshot` | violation | The annotated, redacted screenshot is captured |
| `screenshotAlt` | violation | The annotated, redacted screenshot is captured |

### Finding titles

Every finding title follows one pattern, and generated Playwright `test()` titles reuse it verbatim:

```text
<Standard SC> — <Concise barrier and element/context>
```

Examples:
- `WCAG 1.4.3 — Insufficient colour contrast on "Continue" button in dark mode`
- `WCAG 1.4.10 — Horizontal overflow at 320px viewport on Pricing table`
- `WCAG 2.1.2 — Keyboard focus trapped inside Cookie Preferences dialog`
- `WCAG 4.1.2 — Icon-only "Close" button missing accessible name`
- `WCAG 2.4.11 — Sticky header obscures focused form inputs during Tab navigation`

Keep titles unique within a page and state, so each one can map to exactly one test.

### Severity, evidence status, and decision states

Keep these three axes separate — never infer one from another:

- **Severity (user impact, matching [`../ACCESSIBILITY.md`](../ACCESSIBILITY.md)):**
  - `critical` — Core task is completely blocked with no accessible workaround, or creates a safety/trap risk.
  - `serious` — Major task is blocked or requires a severe, unreliable workaround.
  - `moderate` — Task remains possible but causes substantial confusion, friction, or lost context.
  - `minor` — Limited impact; task remains understandable and operable.
- **Evidence status (conveyed by fill shape, not colour — stacked deterministic + interpretive findings take the lower grade):**
  - `confirmed` (`● Verified`) — Deterministic and reproducible for this tested instance (still not a full SC conformance claim).
  - `automated-indicator` (`◐ Flagged / automated indicator`) — Strong signal correlated with a barrier, but an SC exception or human interpretation is required (for example, 320px overflow on a data table under SC 1.4.10, or colour-only meaning where tree state is `●` but visual cue check is `◐`).
  - `human-required` (`○ Human-required`) — Needs real assistive technology or lived experience; hand off via `humanAtHandoffs` rather than emulating it.
  - `cant-tell` (`◐ Can't tell`) — Check could not reach a reliable verdict (unstable layout, cross-origin iframe, dynamic animation).
  - `test-error` (`✕ Test error`) — The check itself failed to execute (including 0-rule `axe-core` runs or failed readiness gates).
- **Decision state (who needs to be involved to resolve it):**
  - `auto-fixable` — Unambiguous technical fix with low risk (for example missing `lang`, duplicate ID, token contrast).
  - `human-confirmation-needed` — Clear rule requiring human check of intent/context (for example alt text accuracy).
  - `cross-role-decision-needed` — Multiple valid design, content, or engineering trade-offs (for example chart alternatives or navigation structure).
  - `user-research-needed` — Uncertain user impact requiring testing with disabled people.
  - `specialist-review-needed` — Complex domain or assistive-technology edge case requiring specialist input.
- **Placement by evidence status:** `pages[].violations` holds only `confirmed` and `automated-indicator` findings. `cant-tell`, `human-required`, and `test-error` items go in `needsHumanReview` (and `humanAtHandoffs` where assistive technology is needed), so reports never count them as violations. Add the original finding `id` to a review entry when the item was a violation in an earlier run, so a baseline comparison does not list it as fixed.
- **Root-cause clustering (`rootCauseCluster`, `affectedInstances`):** Group shared-component defects (such as a header or button token repeated across 20 pages) under one probable cluster so reports highlight systemic fixes instead of repeating identical failures.
