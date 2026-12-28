# Create Standards Tests — Agent Skill

An Agent Skill that audits web accessibility against selectable standards (defaulting to **WCAG 2.2 Level AA**), generates replayable **Playwright** red-to-green regression tests titled after each violation, runs a **keyboard-only and Accessibility Tree (screen-reader simulation)** round, and produces concise, WCAG 2.2 AAA-targeted HTML reports with standard links, annotated screenshots, and fixes.

Finding and grading the violations is done by the [`locate-access-violations`](../locate-access-violations/README.md) skill, which this skill runs for its discovery steps. Install both. If you only want a list of issues without tests, use `locate-access-violations` on its own.

## What this skill does

- Presents a single upfront checklist so you choose the target standard, safety limits, and which steps to run before any browser opens.
- Supports **WCAG 2.2 (A/AA/AAA, default AA)**, **WCAG 2.1 (A/AA/AAA)**, **Section 508**, **EN 301 549**, **ADA/EAA mappings**, and **best practices**, while flagging non-automatable criteria honestly under **Needs human review**.
- Runs [`locate-access-violations`](../locate-access-violations/README.md) to explore the site with **Playwright MCP** (falling back to local Playwright CLI) and to test every audited page/state across five environments by default: **desktop (`1280×800`)**, **mobile reflow (`320×568`)**, **dark mode**, **forced colours**, and **reduced motion**, plus extended Playwright checks beyond `axe-core` (RTL-safe reflow vs. 200% text resize, region-scoped focus-visible diff through open shadow roots, speech-recognition label-in-name `WCAG 2.5.3`, paste-blocking inputs `WCAG 3.3.8`, `24×24` AA / `44×44` AAA target sizes, WCAG 1.4.12 text-spacing clipping, SPA route focus/title transitions, layout shifts, broken images, and harvesting `axe-core` `incomplete` items into **Needs human review**).
- Separates **severity**, **evidence status** (`● confirmed`, `◐ automated-indicator`, `○ human-required`, `◐ cant-tell`, `✕ test-error`), and **decision state** (`auto-fixable` through `user-research-needed`), guards against blank/error/0-rule false passes, clusters shared-component defects into probable root-cause clusters, and supports `--baseline` regression diffing on re-runs.
- Generates a self-contained `a11y-audit/` Playwright suite with shared authentication (`storageState`), strict credential hygiene (`.env` only, never hardcoded), and **one failing red-to-green regression test per unique violation per page/state** titled after the violation.
- Runs a second **keyboard-only and Accessibility Tree** pass (honestly framed as a blind-navigation simulation rather than real NVDA/VoiceOver output) and outputs a matching `assistive-tech.html` index alongside `index.html`.
- Bundles a zero-dependency Node 18+ HTML report generator with high-contrast light, dark, forced-colours, and reduced-motion styling.

## When to use it

- Auditing a web application or staging deployment against WCAG 2.2 AA, WCAG 2.2 AAA, Section 508, or EN 301 549.
- Turning accessibility audit findings into replayable Playwright regression tests developers can run locally or in CI.
- Checking keyboard operability, focus order, focus visibility, reflow at 320px, dark mode, forced colours, and Accessibility Tree semantics across authenticated user journeys.
- Producing concise, non-cluttered HTML accessibility reports with annotated screenshots and official standard links.

## Try asking

```text
Use the create-standards-tests skill to audit https://staging.example.org.
Sign in with our staging account, review the dashboard and billing pages
for WCAG 2.2 AAA issues, generate replayable Playwright tests, and run the
keyboard and screen-reader simulation round.
```

## Signing in safely (sites that require a login)

Never paste a real password into an AI chat or let Playwright MCP type your password (`browser_fill_form` / `browser_type` arguments are recorded in conversation logs). Use one of these two methods with a **dedicated, least-privilege staging test account**:

### Option A — Sign in once in your browser (safest, works with MFA and SSO)

1. Run Playwright's interactive session recorder in your terminal:

   ```sh
   npx playwright codegen --save-storage=a11y-audit/.auth/user.json https://staging.example.org/login
   ```

2. Sign in manually in the browser window that opens (complete any MFA, SSO, or CAPTCHA as normal), then close the browser.
3. Tell your AI assistant that `.auth/user.json` is ready. The assistant never sees your password, and every generated Playwright test reuses that session via `storageState`.
4. When the audit finishes, sign out or delete `a11y-audit/.auth/user.json` (it contains live session cookies).

### Option B — Local `.env` file (for repeatable headless or CI runs)

1. Copy `a11y-audit/.env.example` to `a11y-audit/.env` (gitignored) and fill in your staging test account locally:

   ```env
   A11Y_BASE_URL=https://staging.example.org
   A11Y_USER=staging-a11y-tester@example.org
   A11Y_PASS=replace-with-staging-test-password
   ```

2. Run the Playwright setup project locally so the password stays in your OS process and never enters chat or MCP logs:

   ```sh
   cd a11y-audit
   npx playwright test --project=setup
   ```

3. Keep `.env` and `.auth/` in `.gitignore`, keep `trace: "off"` and `video: "off"` during login (traces capture keystrokes and `Cookie`/`Authorization` headers), and in CI inject `A11Y_USER`/`A11Y_PASS` via encrypted secrets without uploading `.auth/` as an artifact.

## Generating an HTML report from findings JSON

The bundled generator needs Node 18+ and zero external packages:

```sh
node create-standards-tests/scripts/generate-report.mjs \
  --automated a11y-audit/findings-automated.json \
  --baseline a11y-audit/findings-automated.prev.json \
  --assistive-tech a11y-audit/findings-assistive-tech.json \
  --out a11y-audit/report
```

This writes `index.html` (automated audit), `assistive-tech.html` (keyboard & screen-reader simulation), `report.css`, and linked per-page HTML files under `pages/`. Passing `--baseline` (and/or `--assistive-tech-baseline`) adds a concise **Changes vs. baseline** panel listing new, fixed, and unchanged findings, plus any that could not be confirmed as fixed because their page was not audited again or they now need human review.

## Files

| File | Purpose |
|---|---|
| [`SKILL.md`](./SKILL.md) | Core skill instructions — upfront checklist, delegation to `locate-access-violations`, suite safety, red-to-green tests, screenshots, and HTML reports. |
| [`REFERENCE.md`](./REFERENCE.md) | Extended reference — where discovery material lives, test conventions and file layout, which findings get tests, fields this skill adds to findings, and report accessibility targets. |
| [`EXAMPLES.md`](./EXAMPLES.md) | Worked examples — upfront confirmation prompt, shared auth setup, automated and keyboard/AT Playwright specs, and behavioural checks. |
| [`templates/package.json`](./templates/package.json) | Starter `package.json` for `a11y-audit/` with `@axe-core/playwright`, `@playwright/test`, and `dotenv` pinned to exact versions. |
| [`templates/playwright.config.ts`](./templates/playwright.config.ts) | Starter Playwright config with Option A (saved `.auth/user.json`) and Option B (`.env` setup project) shared auth plus all five default environment projects. |
| [`../locate-access-violations/templates/a11y-helpers.ts`](../locate-access-violations/templates/a11y-helpers.ts) | Lives in `locate-access-violations` and is copied into the generated suite. Reusable helpers for `axe-core` rule runs, raw count summaries and `incomplete` harvesting, layout stabilization, open shadow-root focus resolution, RTL-safe 320px reflow risk, 200% resize-text clipping, region-scoped focus-visible diff (`2.4.7`), speech-recognition label-in-name (`2.5.3`), target size (24px AA / 44px AAA), paste-blocking inputs (`3.3.8`), WCAG 1.4.12 text-spacing clipping, SPA route focus/title checks, layout shift (CLS), broken images, console errors, reduced-motion animations, obscured focus, and redacted annotated screenshots. |
| [`templates/report.css`](./templates/report.css) | WCAG 2.2 AAA-targeted stylesheet (≥7:1 light and dark contrast, forced-colours, reduced-motion, 44px targets, zero JS). |
| [`scripts/generate-report.mjs`](./scripts/generate-report.mjs) | Dependency-free Node 18+ HTML report generator for `index.html`, `assistive-tech.html`, and per-page logs. |
| [`evals/evals.json`](./evals/evals.json) | Repeatable behavioural evaluation prompts and expectations. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Version history. |

## Installation

Install the repository with the skills installer:

```sh
npx skills@latest add designerzen/a11y-skills
```

Choose both `create-standards-tests` and `locate-access-violations` when prompted. Or copy both whole directories, side by side, into your assistant's skills folder (`.agents/skills/`, `~/.agents/skills/`, `~/.claude/skills/`, or `.github/skills/`).

## Honest limits

Automated checks and Playwright Accessibility Tree simulations do not certify standards conformance and cannot verify real screen-reader speech output (NVDA, JAWS, VoiceOver, TalkBack, Orca), caption accuracy, or lived-experience usability. Always pair generated reports with human review and testing with disabled users.

## License

Part of the `a11y-skills` repository under the GNU Affero General Public License v3.0. See [`../LICENSE`](../LICENSE).
