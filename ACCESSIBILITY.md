# Accessibility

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
| **Private Contact Channel** | Private security or maintainer contact via GitHub profile `@designerzen` (disability disclosure is never required) |
| **Primary Target Standard** | **Web Content Accessibility Guidelines (WCAG) 2.2 Level AAA** (with **WCAG 2.2 Level AA** as the strict non-negotiable minimum floor) |
| **Authoring & Agent Standard** | **Authoring Tool Accessibility Guidelines (ATAG) 2.0 Level AAA** (treating Agent Skills and templates as authoring guidance) |
| **Additional Standards & Frameworks** | **W3C Cognitive and Learning Disabilities Accessibility Task Force (COGA)** guidance, **Mencap Easy Read** (*Make it Clear*), **Inclusion Europe (*Information for All*)**, **Social Model of Disability**, **RIX Inclusive Research Principles**, **UK Equality Act 2010**, **EN 301 549**, and the **Agent Skills Specification** (`agentskills.io`) |
| **Last Reviewed** | `2026-11-29` |
| **Next Review Due** | `2027-05-29` (biannually, or whenever a new skill or build-pipeline change is introduced) |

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
  - [`social-model-of-disability/SKILL.MD`](./social-model-of-disability/SKILL.MD) and its companion files
  - [`make-easy-to-read/SKILL.md`](./make-easy-to-read/SKILL.md) and its companion files (including its HTML/CSS print-ready template in [`make-easy-to-read/REFERENCE.md`](./make-easy-to-read/REFERENCE.md))
  - Any future skill directories added to this repository
- Repository root documentation ([`README.MD`](./README.MD) and `ACCESSIBILITY.md`).
- The automated GitHub Pages explanation page builder and workflow ([`.github/workflows/build-explanation.mjs`](./.github/workflows/build-explanation.mjs), [`.github/workflows/build-explanation.yml`](./.github/workflows/build-explanation.yml), and generated `dist/index.html`).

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
- **Social Model framing:** Review all documentation, examples, and UI copy against [`social-model-of-disability/SKILL.MD`](./social-model-of-disability/SKILL.MD) to eliminate ableist metaphors, pity framing, and medical-model assumptions.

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
- Manual and scripted verification of `agentskills.io` YAML frontmatter, sequential heading structure, Easy Read rule compliance, and relative Markdown link resolution before merging.

### Target Automated CI Guardrails (Planned)

To bring CI enforcement to best-in-class WCAG 2.2 AAA standards, we plan to add PR-blocking checks to GitHub Actions:

1. **`axe-core` / `pa11y-ci` audit** on `dist/index.html` and HTML templates (configured with `wcag2aaa`, `wcag22aa`, and `best-practice` rulesets).
2. **HTML5 validation (`html-validate`)** to catch duplicate IDs, malformed landmarks, or invalid ARIA.
3. **Markdown linting (`markdownlint-cli2`)** enforcing sequential headings and consistent structure across all skills.
4. **Automated link checking** verifying all internal relative links and external references.

### Manual and Assistive Technology Testing Protocol

Automated tools detect less than half of WCAG criteria. Before closing accessibility issues or promoting major HTML/template updates:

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
| **Debt-03** | [`.github/workflows/build-explanation.yml`](./.github/workflows/build-explanation.yml) | CI currently builds HTML but does not yet run automated `axe-core`, HTML validation, or broken-link checks on pull requests. | CI Guardrails | Open — add automated PR accessibility check workflow. |
| **Debt-04** | [`social-model-of-disability/SKILL.MD`](./social-model-of-disability/SKILL.MD) & [`social-model-of-disability/README.md`](./social-model-of-disability/README.md) | Contains legacy broken links referencing `./description.md` (instead of `./REFERENCE.md`), a leftover template placeholder line at the top of `SKILL.MD`, and uppercase `SKILL.MD` filename casing. | Usability / Skill Spec | Open — fix internal links, remove leftover template line, and align filename casing if compatible with existing installs. |
| **Debt-05** | [`make-easy-to-read/SKILL.md`](./make-easy-to-read/SKILL.md) | Version 1 has not yet undergone formal co-production testing with a group of people with a learning disability. | Mencap / Co-Production Best Practice | Mitigated — mandatory Draft banner and Co-Production Review Pack included; co-production review planned before v1.1. |
| **Debt-06** | GitHub Pages guide | The revised page has passed build, link, heading, and colour-token checks. Keyboard, screen-reader, 200% text resize, 400% zoom, and preference-mode behaviour have not yet been manually verified. | Manual accessibility verification | Open — complete the manual testing protocol before claiming conformance. |

---

## Reporting Accessibility Issues and Resolution Process

If you encounter an accessibility barrier anywhere in this repository, its skills, or the published explanation page, please tell us — **your report is treated as valuable expert feedback**.

### How to Report

- **Public issue:** Open a new issue on the [GitHub Issues tracker for `designerzen/a11y-skills`](https://github.com/designerzen/a11y-skills/issues).
- **Private contact:** If you prefer not to post publicly, reach out directly to `@designerzen` via GitHub maintainer contact details.

### Zero-Barrier Reporting Commitments

- **No disability disclosure required:** You never need to share personal medical or disability information.
- **No screenshots or recordings required:** Plain-text descriptions of what happened and what you expected are always enough.
- **No technical jargon required:** You do not need to cite WCAG success criterion numbers or use developer terminology.
- **Easy Read & plain language welcome:** Feel free to report issues in plain language or Easy Read format.

### Severity Triage and Response Targets

| Severity | Definition | Target Acknowledgement | Target Resolution |
|---|---|---|---|
| **Critical** | Completely blocks access to core repository content, skills, or navigation via keyboard or assistive technology, or causes a safety/harm risk in generated guidance. | Within **2 business days** | Immediate hotfix / highest priority (**≤7 days**) |
| **High** | Major barrier making a key document, template, or workflow very difficult to read, navigate, or operate (including WCAG Level A/AA failures). | Within **3 business days** | Next patch release (**≤14 days**) |
| **Medium** | Barrier that creates friction or fails WCAG Level AAA enhancements where a workaround exists (for example, sub-7:1 link contrast or missing glossary link). | Within **5 business days** | Planned minor release (**≤30 days**) |
| **Low / Enhancement** | Minor polish, wording improvements, or best-practice refinements beyond AAA. | Within **7 business days** | Scheduled backlog / next review cycle |

---

## Acknowledgements and References

- Manifest structure inspired by [`mgifford/ACCESSIBILITY.md`](https://github.com/mgifford/ACCESSIBILITY.md) (Mike Gifford, CivicActions).
- [W3C Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C Authoring Tool Accessibility Guidelines (ATAG) 2.0](https://www.w3.org/TR/ATAG20/)
- [W3C Making Content Usable for People with Cognitive and Learning Disabilities (COGA)](https://www.w3.org/TR/coga-usable/)
- [Mencap Easy Read Guidance](https://www.mencap.org.uk/easy-read)
- [RIX Research & Media](https://rixresearchandmedia.org) and [RIX Inclusive Research](https://www.rixinclusiveresearch.org/)
- [Agent Skills Open Specification](https://agentskills.io/specification)
