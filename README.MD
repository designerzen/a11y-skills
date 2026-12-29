# Accessibility skills for AI assistants

Help your AI assistant write more inclusive content, create Easy Read drafts, choose pictures for them, find web accessibility barriers, and build replayable web accessibility tests. These five skills provide reusable instructions, examples, scripts, and references for writing, design, and testing tasks.

An **Agent Skill** is a folder of instructions that a compatible AI assistant can load when you need it.

## Choose a skill

### Social model of disability

Use this skill to review language, content, or design decisions. It helps you identify barriers, suggest practical changes, and respect how people describe themselves.

- **Useful for:** website copy, job descriptions, service information, and design reviews.
- **Try asking:** “Use the social-model-of-disability skill to review this page. Explain the barriers and suggest a rewrite.”
- [Social model guide](./social-model-of-disability/README.md) · [Worked examples](./social-model-of-disability/EXAMPLES.md) · [Skill instructions](./social-model-of-disability/SKILL.md)

### Make Easy to Read

Use this skill to turn complex information into an Easy Read draft for people with a learning disability. Easy Read combines clear words, short sentences, and supporting pictures.

- **Useful for:** letters, policies, appointment information, forms, and step-by-step instructions.
- **Try asking:** “Use the make-easy-to-read skill to turn this letter into an Easy Read draft. Keep all dates, amounts, conditions, and choices. Flag anything that needs checking.”
- [Easy Read guide](./make-easy-to-read/README.md) · [Worked examples](./make-easy-to-read/EXAMPLES.md) · [Skill instructions](./make-easy-to-read/SKILL.md)

For everyday requests to make writing clearer, plain language may be enough. Use Easy Read when the intended readers need its words-and-pictures format.

### Create Easy Read figure

Use this skill to choose, describe, or check pictures for Easy Read, including pictures for abstract terms such as consent and eligibility. It says when no picture is clear enough. Make Easy to Read uses it for pictures, and other skills can call it too.

- **Useful for:** finding a picture for a hard idea, checking pictures in a leaflet, image prompts, and shared picture banks.
- **Try asking:** “Use the create-easy-read-figure skill to suggest a picture for *right to appeal* in our Easy Read housing letter.”
- **Also called:** [`create-easy-read-picture`](./create-easy-read-picture/SKILL.md), an alias that loads this skill. It needs `create-easy-read-figure` beside it.
- [Picture guide](./create-easy-read-figure/README.md) · [Worked examples](./create-easy-read-figure/EXAMPLES.md) · [Skill instructions](./create-easy-read-figure/SKILL.md)

### Locate access violations

Use this skill to find and triage accessibility barriers on a website without writing tests. It checks a site against your chosen standard (defaulting to WCAG 2.2 Level AA), runs a keyboard-only and Accessibility Tree pass, grades each finding honestly, and groups problems that share one cause.

- **Useful for:** a first look at a site, triaging issues before planning fixes, and feeding findings to other tools.
- **Try asking:** “Use the locate-access-violations skill to find WCAG 2.2 AA issues on https://staging.example.org. Run both passes and list what you find. Don’t write any tests.”
- [Locate violations guide](./locate-access-violations/README.md) · [Worked examples](./locate-access-violations/EXAMPLES.md) · [Skill instructions](./locate-access-violations/SKILL.md)

### Create standards tests

Use this skill to audit a website against selectable accessibility standards (defaulting to WCAG 2.2 Level AA), generate replayable Playwright regression tests titled after each violation, run a keyboard-only and Accessibility Tree (screen-reader simulation) round, and build concise HTML reports with standard links, annotated screenshots, and fixes. It runs the locate-access-violations skill to find the barriers, so install both.

- **Useful for:** web accessibility audits, WCAG 2.2 AA/AAA, Section 508, EN 301 549, keyboard and focus checks, and replayable Playwright regression suites.
- **Try asking:** “Use the create-standards-tests skill to audit https://staging.example.org for WCAG 2.2 AA issues, create replayable Playwright tests, and run the keyboard and screen-reader simulation round.”
- [Standards testing guide](./create-standards-tests/README.md) · [Worked examples](./create-standards-tests/EXAMPLES.md) · [Skill instructions](./create-standards-tests/SKILL.md)

## Install

### With the skills installer

You need [Node.js, which includes npm and npx](https://nodejs.org/en/download). Open a terminal in your project folder and run:

```sh
npx skills@latest add designerzen/a11y-skills
```

Follow the prompts to choose the skills, your AI assistant, and where to install them. See the [skills installer documentation](https://skills.sh/docs/cli) for details.

### By copying a folder

1. [Download this repository as a ZIP](https://github.com/designerzen/a11y-skills/archive/refs/heads/main.zip) and extract it, or clone it with Git:

   ```sh
   git clone https://github.com/designerzen/a11y-skills.git
   ```

2. Copy `social-model-of-disability`, `make-easy-to-read`, `create-easy-read-figure`, `locate-access-violations`, `create-standards-tests`, or all of them into your assistant’s skills folder. `create-standards-tests` needs `locate-access-violations` beside it. `make-easy-to-read` works alone, but gives better picture guidance with `create-easy-read-figure` beside it. Copy each whole skill folder so its references, templates, and scripts stay together.
3. Follow your assistant’s instructions to load or refresh its skills. The [Agent Skills client directory](https://agentskills.io/clients) links to setup guidance for compatible tools.

## Try it

Start a chat in your AI assistant after installing a skill:

1. Name the skill you want to use.
2. Paste the source text, or attach a document your assistant can read.
3. Say who the content is for and what you need back.

For example:

```text
Use the social-model-of-disability skill to review this event invitation.
The audience is local residents. Suggest clearer, more inclusive wording
and list any access information that is missing.

[Paste the invitation here]
```

If the skill does not appear, check that you copied the whole folder into a location your assistant supports, then refresh or restart the assistant.

## What a change can look like

**Original:** “Wheelchair users cannot attend because they cannot use the stairs.”

**Revised:** “The venue has stairs and no step-free entrance, so wheelchair users cannot access the event.”

**Suggested fix, for the organiser:** Move the event to a venue with step-free access.

The revision names the access barrier. The fix stays separate, because the organiser must confirm it before promising it to readers.

## Review before sharing

AI output needs human review. These skills support accessibility work; they do not certify that a document or service is accessible.

- Check the result against the source, especially dates, numbers, rights, and instructions.
- Keep Easy Read outputs marked as drafts until factual checks and review with intended readers are complete.
- Involve disabled people in decisions about content and services they use.
- Test the finished document or interface in the format people will use.

The Easy Read skill also includes a draft checker. From this repository folder, run:

```sh
node make-easy-to-read/scripts/check-easy-read.mjs path/to/draft.md
```

It flags wording and date issues for review. It cannot check that a draft preserves the source’s meaning. See the [draft checker guidance](./make-easy-to-read/README.md#checking-a-draft).

## Help and contributions

[Report a problem or suggest an improvement](https://github.com/designerzen/a11y-skills/issues). Describe what happened and what you expected. You do not need to disclose a disability or provide a screenshot.

For a skill change, include an example request and the result you expected. Read our [accessibility page](./ACCESSIBILITY.md) for priorities, testing coverage, known barriers, contributor requirements, and how to report an accessibility issue or request another format.

## About this project

- **Principles:** remove barriers, respect individual preferences, and involve disabled people. [RIX Research & Media](https://rixresearchandmedia.org) and [RIX Inclusive Research](https://www.rixinclusiveresearch.org/) offer further reading.
- **Website:** [read this guide on GitHub Pages](https://designerzen.github.io/a11y-skills/). The [page builder](./.github/workflows/build-explanation.mjs) uses this README as its source, so the two stay in sync.
- **Hosting your own copy:** in your fork’s **Settings → Pages**, choose **GitHub Actions** as the source. Push to `main` or run **Build explanation page** from the Actions tab. See the [Pages workflow](./.github/workflows/build-explanation.yml).
- **License:** GNU Affero General Public License v3.0. See the [full license](./LICENSE).
