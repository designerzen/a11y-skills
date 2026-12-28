# Create Standards Tests — Reference Guide

Extended technical reference for [`SKILL.md`](./SKILL.md). Discovery material lives with the [`locate-access-violations`](../locate-access-violations/SKILL.md) skill, which this skill runs.

---

## 1. Where to find discovery reference material

| Topic | Location |
|---|---|
| Standards matrix, `axe-core` tags, official WCAG URLs, criteria that always need human review, and extended programmatic checks | [`locate-access-violations` reference, section 1](../locate-access-violations/REFERENCE.md#1-standards-matrix-and-coverage-boundaries) |
| Credentials, read-only guardrails, and crawl limits | [Section 2](../locate-access-violations/REFERENCE.md#2-safety-credentials-and-crawl-boundaries) |
| Playwright MCP vs. CLI fallback | [Section 3](../locate-access-violations/REFERENCE.md#3-playwright-mcp-discovery-vs-playwright-cli-fallback) |
| Five-environment matrix and deduplication | [Section 4](../locate-access-violations/REFERENCE.md#4-default-environment-and-user-preference-matrix) |
| Keyboard-only and Accessibility Tree protocol | [Section 5](../locate-access-violations/REFERENCE.md#5-keyboard-only-and-accessibility-tree-screen-reader-simulation-protocol) |
| Findings JSON schema, finding titles, severity, evidence status, and decision states | [Section 6](../locate-access-violations/REFERENCE.md#6-findings-json-schema) |
| Playwright helpers | [`locate-access-violations/templates/a11y-helpers.ts`](../locate-access-violations/templates/a11y-helpers.ts) |

The environment keys (`desktop-light`, `mobile-reflow`, `dark-mode`, `forced-colors`, `reduced-motion`) match the Playwright projects in [`templates/playwright.config.ts`](./templates/playwright.config.ts), so a finding's `environments` array tells you which project its test must run in.

---

## 2. Red-to-green regression test conventions

### File layout inside `a11y-audit/`

```text
a11y-audit/
  .gitignore
  .env.example
  package.json
  playwright.config.ts
  helpers/
    a11y-helpers.ts
  tests/
    auth.setup.ts                # Only when authentication is required
    automated/
      home.spec.ts
      dashboard.spec.ts
    assistive-tech/
      home.spec.ts
      dashboard.spec.ts
  findings-automated.json
  findings-assistive-tech.json
  report/
    index.html                   # Automated standards index
    assistive-tech.html          # Keyboard & screen-reader simulation index
    report.css
    assets/                      # Annotated, redacted PNG screenshots
    pages/
      home.html
      dashboard.html
      at-home.html
      at-dashboard.html
```

### Test titles

Every Playwright `test()` title is the finding title, verbatim, following the [finding-title convention](../locate-access-violations/REFERENCE.md#finding-titles): `<Standard SC> — <Concise barrier and element/context>`.

### Red-to-green assertion pattern

Each regression test should:
1. Navigate to the exact route and trigger any required UI state (such as opening a modal or tab).
2. Run a focused assertion for **that specific rule or barrier** (for example `new AxeBuilder({ page }).include(selector).withRules(['color-contrast']).analyze()` or a direct keyboard/ARIA assertion) so fixing one bug turns that exact test green without being masked by unrelated failures on the same page.
3. Fail cleanly today with a concise failure message pointing to the offending element.
4. Assert only what the finding claims, so unrelated content cannot hold the test red. For example, assert that `checkResizeTextRisk()` returns no `clipped` entry for the affected element, not that the whole page gets a clean verdict.

`runAxeForRule(page, { rules: [...] })` passes when the fix makes the rule inapplicable, for example when a bad `aria-hidden` is removed. It also passes on a blank page, so call `assertPageReadyForAudit()` first.

### Which findings get tests

| Evidence status | Test | Report |
|---|---|---|
| `confirmed` | Failing red-to-green test | Violation entry with replay command |
| `automated-indicator` | Failing test, with a comment that a human must confirm it | Violation entry marked for human confirmation |
| `human-required` | None | **Needs human review** list, plus a human AT handoff |
| `cant-tell` | None | **Needs human review** list, with why the check could not decide |
| `test-error` | None; fix the check and re-check the finding | **Needs human review** list as `Check failed: <check name>` |

`locate-access-violations` already places the last three in `needsHumanReview` rather than `pages[].violations`, so they are never counted as violations. A violation without `testFile` or `replayCommand` renders without a test row.

A finding with `rootCauseCluster` gets one representative test for the shared component, not one per page.

---

## 3. Findings fields this skill adds

`locate-access-violations` leaves four fields out. Add each only once the thing it points to exists:

- `testFile` (page and violation): path of the generated spec, for example `tests/automated/login.spec.ts`.
- `replayCommand` (violation): `npx playwright test <testFile> -g "<regex-escaped-title>"`, run from `a11y-audit/`. Playwright's `-g` flag evaluates a regular expression, so escape regex metacharacters (`()[]{}*+?^$.|\`) and quotes inside the title so the command always matches.
- `screenshot` (violation): path under `report/assets/`, relative to the report folder, for example `assets/login-contrast-submit.png`.
- `screenshotAlt` (violation): what the screenshot shows and where the barrier is.

The report generator renders these when present and omits them cleanly when absent, so a finding without a test still appears in the report.

When a re-check returns updated findings, merge them by `id` and keep these four fields. Never overwrite a findings file that already has them with a fresh full pass.

### Baseline comparison

With `--baseline`, a missing finding is listed as **Fixed** only when its page and state were audited again. It is listed as **Not confirmed as fixed** when the page or state was skipped, or when `needsHumanReview` has an entry with the same `id`. Keep page `slug`, `state`, and finding `id` values the same between runs.

---

## 4. HTML report accessibility targets

The bundled report generator ([`scripts/generate-report.mjs`](./scripts/generate-report.mjs)) and stylesheet ([`templates/report.css`](./templates/report.css)) are engineered to target **WCAG 2.2 Level AAA** (with Level AA as the strict minimum floor):

- Single `<h1>` and sequential headings (`h1` → `h2` → `h3`) on every page.
- Native landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) and a visible-on-focus skip link.
- Static contrast tokens achieving ≥7:1 text contrast on page and panel surfaces in both light and dark modes, plus ≥3:1 non-text border/focus contrast.
- Explicit `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)` rules.
- Left-aligned prose (`max-width: 72ch`), `line-height: 1.6`, `hyphens: none`, `overflow-wrap: anywhere` for long URLs/selectors, and clean reflow at `320px`.
- Interactive links and summary controls sized to at least `44×44` CSS pixels.
- Zero browser JavaScript required so reports work offline, in print, and in restricted environments.
- Never colour-only severity indicators: every badge pairs colour with explicit text (`Critical`, `Serious`, `Moderate`, `Minor`) and distinct border styling.
- Keyboard-scrollable tables (`tabindex="0"` and a labelled group), no unannounced `target="_blank"` context changes (WCAG 3.2.5), and distinct `<figcaption>` text so screenshot `alt` descriptions are never read twice.
