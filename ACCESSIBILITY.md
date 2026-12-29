# Accessibility

## Quick summary

We aim to remove barriers in these skills, their documentation, and the [GitHub Pages guide](https://designerzen.github.io/a11y-skills/). Our Web Content Accessibility Guidelines (WCAG) 2.2 target is Level AAA, with Level AA as the minimum requirement for contributions. **These are targets, not a verified conformance claim.** No complete accessibility evaluation is documented.

[Report an accessibility barrier](https://github.com/designerzen/a11y-skills/issues/new). A short description is enough. You do not need to disclose a disability, cite a standard, or provide screenshots. You can also request a clearer explanation or an alternative format through an issue. Do not include personal or medical information in a public report.

The repository maintainer, [@designerzen](https://github.com/designerzen), owns this page and accessibility triage. See [known limitations](#known-limitations-and-accessibility-debt), [testing and supported environments](#testing-and-ci-guardrails), and [how reports are handled](#reporting-accessibility-issues-and-resolution-process).

## About this page

This manifest defines the accessibility commitment, target standards, engineering and authoring guardrails, testing expectations, known limitations, and issue-reporting process for the **Accessibility Skills Repository (`a11y-skills`)**.

Based on the open [`mgifford/ACCESSIBILITY.md`](https://github.com/mgifford/ACCESSIBILITY.md) specification, this document serves both **human contributors** and **artificial intelligence (AI) coding agents** working in this repository. Like `SECURITY.md` or `AGENTS.md`, it establishes a clear, verifiable project agreement: AI assistants and human authors must treat accessibility requirements as non-negotiable engineering and content quality criteria, never fabricate compliance or test results, and log known gaps honestly.

---

## Project Information

| Field | Details |
|---|---|
| **Project Name** | Accessibility Skills Repository (`a11y-skills`) |
| **Repository** | [`designerzen/a11y-skills`](https://github.com/designerzen/a11y-skills) |
| **Accessibility Owner** | Repository Maintainer (`@designerzen`, Accessibility Lead role) |
| **Public Contact & Issue Tracker** | [GitHub Issues for `designerzen/a11y-skills`](https://github.com/designerzen/a11y-skills/issues) |
| **Private Contact Channel** | No dedicated private accessibility reporting channel is currently documented. Do not use security reporting for general accessibility issues. |
| **Primary Target Standard** | **Web Content Accessibility Guidelines (WCAG) 2.2 Level AAA** (with **WCAG 2.2 Level AA** as the strict non-negotiable minimum floor) |
| **Authoring & Agent Standard** | **Authoring Tool Accessibility Guidelines (ATAG) 2.0 Level AAA** (treating Agent Skills and templates as authoring guidance) |
| **Additional Standards & Frameworks** | **W3C Cognitive and Learning Disabilities Accessibility Task Force (COGA)** guidance, **Mencap Easy Read** (*Make it Clear*), **Inclusion Europe (*Information for All*)**, **Social Model of Disability**, **RIX Inclusive Research Principles**, **UK Equality Act 2010**, **EN 301 549**, and the **Agent Skills Specification** (`agentskills.io`) |
| **Last Reviewed** | `2026-12-25` (documentation review; not a conformance evaluation) |
| **Next Review Due** | `2027-06-25` (every six months, or whenever a new skill or build-pipeline change is introduced) |

---

## Commitment

We treat accessibility as a foundational engineering, design, and communication requirement — on par with security, correctness, and maintainability — grounded in the **Social Model of Disability**: people are disabled by barriers in tools, environments, and information, not by their impairments.

Because this repository packages portable **Agent Skills** that shape how AI assistants write, review, and generate content and interfaces for others, our responsibility is twofold (mirroring **ATAG 2.0 Part A and Part B**):

1. **Accessible repository outputs:** Every documentation page, built Hypertext Markup Language (HTML) output, and embedded Cascading Style Sheets (CSS) template in this repository must strive for **WCAG 2.2 Level AAA** (and must never fall below **Level AA**).
2. **Accessible authoring by default:** Every skill in this repository must actively guide AI coding agents and human authors to produce accessible, barrier-free, respectful outputs by default — favouring native platform semantics, keyboard and screen-reader operability, cognitive clarity, and lived-experience co-production (*"Nothing About Us Without Us"*).

We commit to:

- Preventing new accessibility regressions in every pull request (PR).
- Prioritising the removal of existing barriers over workarounds.
- Supporting keyboard-only navigation, screen readers, voice control, screen magnification, high-contrast / forced-colours modes, dark and light colour schemes, reduced motion, and cognitive accessibility.
- Being transparent about known limitations and never overstating conformance.

---

## Scope

### In Scope

- All Agent Skill packages and their supporting documentation, references, templates, and examples:
  - [`social-model-of-disability/SKILL.md`](./social-model-of-disability/SKILL.md) and its companion files
  - [`make-easy-to-read/SKILL.md`](./make-easy-to-read/SKILL.md) and its companion files (including its HTML/CSS print-ready template in [`make-easy-to-read/REFERENCE.md`](./make-easy-to-read/REFERENCE.md))
  - [`create-easy-read-figure/SKILL.md`](./create-easy-read-figure/SKILL.md) and its companion files
  - [`create-easy-read-picture/SKILL.md`](./create-easy-read-picture/SKILL.md), an alias for `create-easy-read-figure`
  - [`locate-access-violations/SKILL.md`](./locate-access-violations/SKILL.md) and its companion files (including its Playwright helpers [`locate-access-violations/templates/a11y-helpers.ts`](./locate-access-violations/templates/a11y-helpers.ts))
  - [`create-standards-tests/SKILL.md`](./create-standards-tests/SKILL.md) and its companion files (including its Playwright starter templates and HTML report generator [`create-standards-tests/scripts/generate-report.mjs`](./create-standards-tests/scripts/generate-report.mjs))
  - Any future skill directories added to this repository
- Repository root documentation ([`README.MD`](./README.MD) and `ACCESSIBILITY.md`).
- The automated GitHub Pages explanation page builder and workflow ([`.github/workflows/build-explanation.mjs`](./.github/workflows/build-explanation.mjs), [`.github/workflows/build-explanation.yml`](./.github/workflows/build-explanation.yml), and generated `dist/index.html`).
- The standalone Easy Read [document template](./make-easy-to-read/templates/easy-read.html), [form template](./make-easy-to-read/templates/easy-read-form.html), and [draft checker](./make-easy-to-read/scripts/check-easy-read.mjs).
- The `create-standards-tests` [HTML report stylesheet](./create-standards-tests/templates/report.css), [HTML report generator](./create-standards-tests/scripts/generate-report.mjs), and Playwright starter templates.

### Out of Scope

- Third-party hosting chrome outside our control (such as GitHub's own web interface or external AI client applications where users install skills), though our Markdown and HTML must remain clean and screen-reader friendly inside those tools.
- External websites linked for reference; we link responsibly and describe destinations clearly without vouching for third-party conformance.

---

## Ownership and Responsibilities

Accountability is assigned by role so continuity holds across contributors:

| Role | Responsibilities |
|---|---|
| **Accessibility Lead / Maintainer** | Maintains this manifest; triages reported accessibility barriers; enforces release gates; schedules biannual reviews; coordinates co-production testing. |
| **Skill Authors & Contributors** | Follow all WCAG 2.2 AAA, ATAG 2.0 AAA, COGA, Easy Read, and Social Model rules in skill instructions, examples, and templates; run self-checks before opening a PR. |
| **Build & Continuous Integration (CI) Maintainers** | Maintain the HTML explanation builder and CI checks; ensure generated HTML preserves semantic structure, contrast, landmarks, and print/responsive accessibility. |
| **Co-Production & Lived-Experience Reviewers** | People with disabilities (including people with a learning disability) who test skills, Easy Read outputs, and rendered pages and whose feedback drives revisions. |

---

## WCAG 2.2 AAA and Best-in-Class Standards

All human contributors and AI coding agents editing this repository must apply the following standards.

### 1. Structure and Semantics

- **Single `<h1>` and sequential headings:** Use exactly one `<h1>` per HTML document or Markdown page; never skip heading levels (`<h1>` → `<h2>` → `<h3>`, never `<h1>` → `<h3>`).
- **Semantic HTML5 landmarks:** Use native `<header>`, `<nav>`, `<main>`, `<aside>`, and `<footer>` elements rather than generic `<div>` containers. Avoid Accessible Rich Internet Applications (ARIA) attributes where native HTML already provides the behaviour.
- **Language declaration:** Set a valid `lang` attribute on `<html>` (WCAG 3.1.1) and mark any inline passages in another language with `lang="..."` (WCAG 3.1.2).
- **Link purpose (WCAG 2.4.9 AAA):** Write descriptive link text that makes sense out of context. Never use *"click here"*, *"read more"*, or bare ambiguous labels.
- **Tables for data only:** Use Markdown and HTML `<table>` elements strictly for tabular data with proper `<th>` headers. Never use `<table>` for visual page layout in HTML output (use CSS Grid or Flexbox so screen readers announce content in natural reading order).
- **Text alternatives (WCAG 1.1.1):** Provide concise, accurate `alt` text for every informative image and `alt=""` for purely decorative images.

### 2. Visual Contrast, Typography, Target Size, and Motion (AAA)

- **Enhanced contrast (WCAG 1.4.6 AAA):** Maintain at least **7:1** contrast for normal text and **4.5:1** for large text across both light and dark themes (`prefers-color-scheme`), plus at least **3:1** contrast for non-text UI components, borders, and focus rings (WCAG 1.4.11).
- **Forced-colours support:** Include `@media (forced-colors: active)` styles so Windows High Contrast / forced-colours users retain visible focus indicators, borders, and controls.
- **Visual presentation (WCAG 1.4.8 AAA) & Reflow (WCAG 1.4.10):**
  - Strictly **left-align** body text; never justify text (`text-align: justify`) and never hyphenate words across lines (`hyphens: none`).
  - Keep prose line length at **80 characters or fewer** (`max-width: 65ch` to `60rem` with appropriate padding).
  - Use **line-height of at least 1.5** (`1.5` to `1.6`) and paragraph spacing at least **1.5 times** the line spacing.
  - Ensure full readability at **200% text resize** and **400% browser zoom** (320 CSS pixels wide) without horizontal scrolling or clipped content.
- **Target size (WCAG 2.5.5 AAA / 2.5.8 AA):** Size interactive links, buttons, and controls to at least **44×44 CSS pixels** where practical (with **24×24 CSS pixels** as an absolute minimum floor), with adequate spacing between adjacent targets.
- **Motion and flashes (WCAG 2.3.2 & 2.3.3 AAA):** Honour `@media (prefers-reduced-motion: reduce)` by disabling non-essential transitions and animations. Never include flashing or strobing content.
- **No colour-only meaning:** Always pair colour cues (such as red/green or warning banners) with explicit text labels, icons, or structural cues.

### 3. Keyboard Navigation and Focus (AAA)

- **Keyboard operability (WCAG 2.1.3 AAA):** Every interactive element in generated HTML or demos must be 100% operable by keyboard alone, with logical Document Object Model (DOM) tab order and zero keyboard traps.
- **Skip link:** Every standalone HTML page must include a working *"Skip to main content"* link as the first focusable element, becoming clearly visible on `:focus` / `:focus-visible`.
- **Enhanced focus appearance (WCAG 2.4.11 AA / 2.4.13 AAA):** Provide a high-contrast, unmistakable `:focus-visible` indicator (at least a 2px–3px solid outline with ≥2px offset and ≥3:1 contrast against adjacent colours).

### 4. Cognitive Clarity, Easy Read, and Inclusive Language (WCAG 3.1 AAA + COGA)

- **Unusual words and abbreviations (WCAG 3.1.3 & 3.1.4 AAA):** Define specialist terms clearly and expand abbreviations on first use (for example, *Web Content Accessibility Guidelines (WCAG)*).
- **Reading level (WCAG 3.1.5 AAA):** Write clearly and concisely; provide Easy Read summaries or conversions using [`make-easy-to-read/SKILL.md`](./make-easy-to-read/SKILL.md) where complex content serves broad or learning-disabled audiences.
- **Social Model framing:** Review all documentation, examples, and UI copy against [`social-model-of-disability/SKILL.md`](./social-model-of-disability/SKILL.md) to eliminate ableist metaphors, pity framing, and medical-model assumptions.

### 5. AI Coding Agent and Authoring Tool Guardrails (ATAG 2.0)

AI coding agents and automated tools operating in this repository must follow these rules strictly:

1. **Accessible by default:** Generated HTML, CSS, Markdown, and skill examples must include semantic structure, contrast, keyboard focus, and alt text automatically — never as an afterthought.
2. **Never fabricate evidence:** AI agents must **never** invent automated test passes, screen-reader test results, WCAG conformance claims, or lived-experience co-production approvals that were not actually performed and observed.
3. **Human-in-the-loop accountability:** Automated checks and AI-generated drafts (such as Easy Read conversions) are **draft inputs for human review**, never replacements for human expert verification or testing with disabled people.
4. **Honest uncertainty:** If a rule cannot be verified (for example, visual contrast or screen-reader announcement in a headless environment), state clearly what was and was not checked, and log any remaining gap in **Known Limitations and Accessibility Debt**.

---

## Testing and CI Guardrails

We separate **current repository checks** from **target automated CI guardrails** so nothing is overstated.

### Current Checks

- Automated build of `README.MD` into standalone HTML (`dist/index.html`) via [`.github/workflows/build-explanation.yml`](./.github/workflows/build-explanation.yml) and [`.github/workflows/build-explanation.mjs`](./.github/workflows/build-explanation.mjs).
- Automated pull-request and push checks via [`.github/workflows/ci-checks.yml`](./.github/workflows/ci-checks.yml) and [`tests/repo-invariants.test.mjs`](./tests/repo-invariants.test.mjs), verifying skill frontmatter, relative Markdown links, single-`<h1>` and sequential heading hierarchy, `evals.json` schemas (including negative trigger checks across all skills), `report.css` and Easy Read template AAA contrast tokens and structure, report generator multi-state HTML output and validation, Easy Read draft-checker unit behaviour, Playwright starter template invariants, script syntax, and explanation page builds.
- Browser tests in [`tests/browser`](./tests/browser/), run in Chromium by the same workflow. They check each Playwright helper on pages with and without the barrier, run `axe-core` and a 320px reflow check on the Easy Read templates and generated reports in light and dark themes, and type-check the TypeScript templates. To run them locally, use `npm ci`, `npx playwright install chromium`, and `npm test` in that folder.
- The [Easy Read draft checker](./make-easy-to-read/scripts/check-easy-read.mjs) can flag wording and date issues when run locally. It does not verify factual accuracy or accessibility conformance.

### Environments and Test Coverage

Documentation is distributed as Markdown on GitHub and as generated HTML on GitHub Pages. Easy Read templates produce standalone HTML intended for browser viewing and printing. AI client support depends on the client in which a skill is installed.

Keyboard access, screen-reader use, zoom, narrow viewports, light and dark themes, forced colours, and reduced motion are intended requirements. No versioned browser, operating system, or assistive technology test matrix is currently documented for the guide or templates. Examples such as NVDA, VoiceOver, and Orca in the protocol below are proposed test tools, not verified support claims.

For each evaluation, record the date, source commit, user task, output format, operating system, browser and assistive technology versions, steps, results, and remaining barriers. Test reading the guide, following installation instructions, opening skill references, and reading or completing an Easy Read document or form. Record print output separately from browser output.

### Target Automated CI Guardrails (Planned)

To bring CI enforcement to best-in-class WCAG 2.2 AAA standards, we plan to add PR-blocking checks to GitHub Actions:

1. **`axe-core` audit** on `dist/index.html`. The HTML templates and generated reports are already checked by [`tests/browser`](./tests/browser/).
2. **HTML5 validation (`html-validate`)** to catch duplicate IDs, malformed landmarks, or invalid ARIA.
3. **Markdown linting (`markdownlint-cli2`)** enforcing sequential headings and consistent structure across all skills.
4. **Automated link checking** verifying all internal relative links and external references.

### Manual and Assistive Technology Testing Protocol

Automated checks cover only part of accessibility evaluation. Before closing accessibility issues or promoting major HTML/template updates:

1. **Keyboard-only walkthrough:** Navigate every interactive control using `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`; confirm the skip link works and focus is always clearly visible.
2. **Screen-reader spot check:** Test rendered HTML with at least one desktop or mobile screen reader (such as NonVisual Desktop Access (NVDA), Apple VoiceOver, or Orca) to verify heading navigation, landmark regions, and link announcements.
3. **Zoom and resize check:** Test at 200% text size and 400% zoom (320px viewport width) with zero horizontal scroll or overlap.
4. **Theme and preference checks:** Inspect light mode, dark mode, Windows High Contrast / `forced-colors: active`, and `prefers-reduced-motion: reduce`.
5. **Contrast check:** Verify ≥7:1 normal text and ≥4.5:1 large text contrast across all states (`:hover`, `:focus-visible`, code blocks, quotes, banners).
6. **Cognitive and Easy Read check:** Verify plain language, expanded abbreviations, and (for Easy Read outputs) human accuracy and co-production review per [`make-easy-to-read/REFERENCE.md`](./make-easy-to-read/REFERENCE.md).

---

## Release Gate Criteria (Definition of Done)

A pull request or skill release is **not ready to merge or publish** until all applicable criteria below are met:

- [ ] **Zero Critical or High accessibility regressions** introduced in documentation, templates, or rendered HTML.
- [ ] **Valid skill packaging:** `SKILL.md` YAML frontmatter (`name` matching folder name, concise `description`), valid relative links, and accurate file paths.
- [ ] **WCAG 2.2 AAA target / AA floor:** Any added or modified HTML/CSS template passes contrast, keyboard, semantic heading, landmark, and reflow checks (or any intentional exception is explicitly logged).
- [ ] **AI safeguard compliance:** Skills that draft user-facing accessible content (such as `make-easy-to-read`) clearly output draft status notices and human/co-production review steps.
- [ ] **Honest documentation:** Any known unaddressed gap is recorded in **Known Limitations and Accessibility Debt** rather than hidden.

---

## Known Limitations and Accessibility Debt

In keeping with `mgifford/ACCESSIBILITY.md` transparency rules, the table below lists real, currently observed accessibility gaps in this repository:

| ID | Area / File | Limitation & User Impact | Target Level Affected | Status & Planned Fix |
|---|---|---|---|---|
| **Debt-01** | [`.github/workflows/build-explanation.mjs`](./.github/workflows/build-explanation.mjs) | Previous light-theme link and muted-text colours fell short of the 7:1 enhanced contrast target. | WCAG 1.4.6 (AAA) | Resolved 2026-11-29 — static contrast calculations verify all text/link tokens at ≥7:1 on page and panel backgrounds in both themes; border tokens meet ≥3:1. |
| **Debt-02** | [`.github/workflows/build-explanation.mjs`](./.github/workflows/build-explanation.mjs) | Previous page template lacked explicit forced-colours and reduced-motion rules and a character-based prose width. | WCAG 1.4.8 (AAA), 2.3.3 (AAA) | Implemented 2026-11-29 — added preference rules, 72ch page width, no hyphenation, wrapping code, section navigation, and a focusable skip target. Manual verification is tracked in Debt-06. |
| **Debt-03** | [`.github/workflows/ci-checks.yml`](./.github/workflows/ci-checks.yml) | PR CI now checks frontmatter, relative links, heading hierarchy, `evals.json` schemas, contrast tokens, script syntax, and Pages builds, and runs `axe-core` in Chromium on the Easy Read templates and generated reports. It does not yet run `axe-core` on the built guide, or `html-validate` on any page. | CI Guardrails | Partially resolved 2026-12-28 — [`tests/browser`](./tests/browser/) adds browser checks. Remaining work is the built guide and HTML5 validation. |
| **Debt-04** | [`social-model-of-disability/SKILL.md`](./social-model-of-disability/SKILL.md) & [`social-model-of-disability/README.md`](./social-model-of-disability/README.md) | Previously contained broken links referencing `./description.md`, malformed YAML frontmatter, a leftover template placeholder line, and uppercase `SKILL.MD` / `EXAMPLES.MD` filename casing. | Usability / Skill Spec | Resolved 2026-12-25 — renamed to lowercase `SKILL.md` and `EXAMPLES.md`, fixed frontmatter, links, and terminology, added guardrails and `evals/evals.json`, and removed the legacy allowlist from `tests/repo-invariants.test.mjs`. |
| **Debt-05** | [`make-easy-to-read/SKILL.md`](./make-easy-to-read/SKILL.md) | No completed co-production evaluation with people with a learning disability is documented. This includes the starter pictures in [`create-easy-read-figure/REFERENCE.md`](./create-easy-read-figure/REFERENCE.md). | Easy Read / Co-Production Best Practice | Open — skills require draft status and factual and reader review; these safeguards do not replace completed co-production testing. Review date not yet scheduled. |
| **Debt-06** | GitHub Pages guide | The revised page has passed build, link, heading, and colour-token checks. Keyboard, screen-reader, 200% text resize, 400% zoom, and preference-mode behaviour have not yet been manually verified. | Manual accessibility verification | Open — complete the manual testing protocol before claiming conformance. |
| **Debt-07** | [`create-standards-tests/scripts/generate-report.mjs`](./create-standards-tests/scripts/generate-report.mjs) & [`create-standards-tests/templates/report.css`](./create-standards-tests/templates/report.css) | Generated HTML audit reports pass static structure, heading, link, and contrast-token checks, but have not yet been manually verified across desktop/mobile screen readers (NVDA, VoiceOver, Orca), 400% zoom, and Windows High Contrast. | Manual accessibility verification | Open — complete the manual testing protocol on generated sample reports before claiming conformance. |

---

## Reporting Accessibility Issues and Resolution Process

If you encounter an accessibility barrier anywhere in this repository, its skills, or the published explanation page, please tell us — **your report is treated as valuable expert feedback**.

### How to Report

- **Public issue:** Open a new issue on the [GitHub Issues tracker for `designerzen/a11y-skills`](https://github.com/designerzen/a11y-skills/issues).
- **Private contact:** No dedicated private accessibility reporting channel is currently documented. Please leave sensitive information out of public reports.
- **Alternative formats and reporting barriers:** You can request another format or describe difficulty using GitHub Issues in an issue or an existing discussion with the maintainer. A separate reporting route for people unable to use GitHub is not yet documented; this is a known limitation owned by the maintainer and due for review at the next page review.

If you can, include the affected page or file, the task you were trying to complete, what happened, and what you expected. Device, browser, and assistive technology details are optional. A reporter does not need to diagnose or fix the problem.

### Zero-Barrier Reporting Commitments

- **No disability disclosure required:** You never need to share personal medical or disability information.
- **No screenshots or recordings required:** Plain-text descriptions of what happened and what you expected are always enough.
- **No technical jargon required:** You do not need to cite WCAG success criterion numbers or use developer terminology.
- **Easy Read & plain language welcome:** Feel free to report issues in plain language or Easy Read format.

### Severity Triage and Follow-Up

| Severity | User impact |
|---|---|
| **Critical** | A core task is blocked with no reasonable accessible alternative, or guidance creates a safety risk. |
| **High** | A major task is blocked or requires an unreliable or burdensome workaround. |
| **Medium** | A task remains possible but causes substantial difficulty, confusion, or loss of information. |
| **Low / Enhancement** | Limited impact; the task remains understandable and operable. |

Severity follows user impact, not the WCAG level of a criterion. The maintainer triages reports, asks for clarification where needed, and records status, workarounds, and follow-up in the issue. No guaranteed acknowledgement or resolution times are established. A fix should be verified against the reported task before closing the issue; record any testing still needed.

### Maintaining This Page

The maintainer reviews this page at least every six months and when skills, templates, the build pipeline, reporting routes, or accessibility requirements change. Update known limitations when a barrier is found or resolved. Include testing evidence and untested areas in contributions. This page is kept at the repository root for [GitHub's accessibility page discovery](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-an-accessibility-page-to-your-repository); avoid adding a second page in `.github`, which would take precedence.

---

## Acknowledgements and References

- Manifest structure inspired by [`mgifford/ACCESSIBILITY.md`](https://github.com/mgifford/ACCESSIBILITY.md) (Mike Gifford, CivicActions).
- [W3C Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C Authoring Tool Accessibility Guidelines (ATAG) 2.0](https://www.w3.org/TR/ATAG20/)
- [W3C Making Content Usable for People with Cognitive and Learning Disabilities (COGA)](https://www.w3.org/TR/coga-usable/)
- [Mencap Easy Read Guidance](https://www.mencap.org.uk/easy-read)
- [RIX Research & Media](https://rixresearchandmedia.org) and [RIX Inclusive Research](https://www.rixinclusiveresearch.org/)
- [Agent Skills Open Specification](https://agentskills.io/specification)
