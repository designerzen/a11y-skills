# Locate Access Violations — Agent Skill

An Agent Skill that finds and grades web accessibility violations against selectable standards (defaulting to **WCAG 2.2 Level AA**) and writes them as structured findings. It writes no tests or reports, so you can use it on its own to triage a site, or let [`create-standards-tests`](../create-standards-tests/README.md) call it as its discovery step.

## What this skill does

- Asks one upfront checklist (target, standard, safety, and which passes to run) before any browser opens.
- Supports **WCAG 2.2 (A/AA/AAA, default AA)**, **WCAG 2.1 (A/AA/AAA)**, **Section 508**, **EN 301 549**, **ADA/EAA mappings**, and **best practices**, and lists non-automatable criteria under **Needs human review**.
- **Pass A — Automated scan:** `axe-core` plus extended Playwright checks across five environments: **desktop (`1280×800`)**, **mobile reflow (`320×568`)**, **dark mode**, **forced colours**, and **reduced motion**. The extended checks cover reflow vs. 200% text resize, target size, paste blocking, text-spacing clipping, reduced motion, layout shift, broken images, and console errors.
- **Pass B — Keyboard-only and Accessibility Tree:** real keyboard navigation plus Accessibility Tree inspection, framed honestly as a screen-reader simulation, with structured handoffs for testing with real assistive technology.
- Grades every finding on three separate axes: **severity**, **evidence status** (`● confirmed`, `◐ automated-indicator`, `○ human-required`, `◐ cant-tell`, `✕ test-error`), and **decision state**. Clusters shared-component defects into one finding.
- Writes `a11y-audit/findings-automated.json` and `a11y-audit/findings-assistive-tech.json`, plus a short summary in chat.

## When to use it

- You want to know what is wrong with a site before deciding what to fix.
- You need a triaged list of WCAG, Section 508, or EN 301 549 issues, without a test suite.
- Another skill or workflow needs graded accessibility findings as input.

Use [`create-standards-tests`](../create-standards-tests/README.md) instead when you also want replayable Playwright regression tests and HTML reports. It runs this skill first.

## Try asking

```text
Use the locate-access-violations skill to find WCAG 2.2 AA issues on
https://staging.example.org. Follow the search and checkout journey,
run both passes, and list what you find. Don't write any tests.
```

## Signing in safely

Never paste a real password into an AI chat. Sign in once yourself and let the assistant reuse the session:

```sh
npx playwright codegen --save-storage=a11y-audit/.auth/user.json https://staging.example.org/login
```

Sign in in the browser that opens (MFA and SSO work as normal), close it, and tell your assistant the session is ready. Delete `a11y-audit/.auth/user.json` when you finish. See [safety and credential hygiene](./REFERENCE.md#2-safety-credentials-and-crawl-boundaries) for the full guidance.

## Files

| File | Purpose |
|---|---|
| [`SKILL.md`](./SKILL.md) | Core instructions: invocation modes, upfront checklist, safety, Pass A, Pass B, classification, and findings output. |
| [`REFERENCE.md`](./REFERENCE.md) | Standards matrix, `axe-core` tags, official WCAG URLs, non-automatable criteria, safety, environment matrix, keyboard protocol, and findings JSON schema. |
| [`EXAMPLES.md`](./EXAMPLES.md) | Worked examples: scoping, grading tricky findings, the chat summary, and being called by `create-standards-tests`. |
| [`templates/a11y-helpers.ts`](./templates/a11y-helpers.ts) | Playwright helpers for readiness gates, `axe-core` runs, `incomplete` harvesting, reflow, resize text, focus visibility, label in name, target size, paste blocking, text spacing, SPA routes, layout shift, broken images, console errors, and redacted annotated screenshots. Also used by the tests `create-standards-tests` generates. |
| [`evals/evals.json`](./evals/evals.json) | Repeatable behavioural evaluation prompts and expectations. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Version history. |

## Installation

Install the repository with the skills installer:

```sh
npx skills@latest add designerzen/a11y-skills
```

Or copy the whole `locate-access-violations/` folder into your assistant's skills folder. If you also use `create-standards-tests`, install both folders side by side.

## Honest limits

Automated checks and Accessibility Tree simulations do not certify conformance and cannot verify real screen-reader output, caption accuracy, or lived-experience usability. Pair the findings with human review and testing with disabled people.

## License

Part of the `a11y-skills` repository under the GNU Affero General Public License v3.0. See [`../LICENSE`](../LICENSE).
