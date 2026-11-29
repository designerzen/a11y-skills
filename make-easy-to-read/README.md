# Make Easy to Read — Agent Skill

An Agent Skill that converts complex documents, letters, policies, web pages, and instructions into accessible **Easy Read** format.

It follows **Mencap's Easy Read standards** (*Make it Clear* and *Am I making myself clear?*, <https://www.mencap.org.uk/easy-read>), **Inclusion Europe's *Information for All***, **UK Government / NHS** guidance, and the workflow and safeguards of the **Mencap & Google DeepMind Easy Read Co-Creator Tool** — producing structured, visual-paired Easy Read drafts in minutes while keeping human accuracy checks and co-production with people with a learning disability at the centre.

## What this skill does

When loaded, it guides the assistant to:

- Strip away bureaucratic filler and organise information in a clear, logical, action-first sequence.
- Rewrite content into **short, concrete sentences** (8–15 words, **one idea per sentence**, **one sentence per line**).
- Use an **adult, respectful tone** with direct address (**you** and **we**), active voice, digits for numbers, full dates, and the **12-hour clock**.
- Eliminate contractions, abbreviations (*e.g.*, *etc.*), idioms, and unexplained jargon — putting essential **Hard Words** in **bold**, explaining them simply, and gathering them into a **What these words mean** section.
- Pair every text block with a **literal supporting image brief on the left** (`IMG-XX`, Photosymbols/photo keywords, art-direction brief, and screen-reader alt text), reusing the same symbol IDs consistently.
- Output either a **Markdown Easy Read Co-Creation Package** or a **WCAG-compliant, print-ready HTML/CSS page**.
- Append an **Accuracy & Omissions Log** and **Co-Production Testing Questions** so subject-matter experts and people with a learning disability can check and approve every draft before publication.

## When to use it

- Converting hospital or GP letters, appointment reminders, and health guides into Easy Read.
- Turning council tax notices, utility bills, housing letters, benefit rules, or consent forms into accessible versions.
- Making organisational policies, privacy notices, event guides, or web pages easy to read.
- Auditing and fixing existing Easy Read drafts.

## Example: before & after

Below is a short hospital letter excerpt run through the [`make-easy-to-read`](./SKILL.md) skill.

### Before — standard hospital letter

> Please be advised that an outpatient consultation and upper abdominal ultrasound investigation have been scheduled for you on Thursday 18th June 2026 at 14:30 hrs. You are required to fast for 6 hours prior to your appointment (no food, milk, or fizzy drinks; small sips of plain water only). Failure to attend without 48 hours' notice may result in your referral being discharged back to your GP.

### After — Easy Read draft

> **DRAFT — FOR HUMAN REVIEW AND CO-PRODUCTION**

| Picture | Words |
|---|---|
| **IMG-02** — Calendar | Your appointment is on **Thursday 18 June 2026**. |
| **IMG-03** — Clock showing 2:30 | Your appointment is at **2:30 in the afternoon**. |
| **IMG-05** — Plate of food with red cross | Do **not** eat any food for 6 hours before your appointment.<br>Do **not** drink milk or fizzy drinks.<br>You should stop eating at **8:30 in the morning**. |
| **IMG-06** — Glass of plain water with green tick | You can take small sips of plain water. |
| **IMG-09** — Person on telephone | Please tell us at least 2 days before if you cannot come.<br>If you miss your appointment without telling us, we may send you back to your **GP**. |

*(See [EXAMPLES.md](./EXAMPLES.md) for full outputs including image briefs, Hard Words glossary, Who to Contact, Visual Consistency Key, and Co-Production Review Pack.)*

### What changed and why

| Before | After | Why |
|---|---|---|
| "outpatient consultation and upper abdominal ultrasound investigation" | "**hospital appointment** and a **scan**" (+ glossary explanation) | Replaces clinical jargon with everyday words and explains the scan gently. |
| "Thursday 18th June 2026 at 14:30 hrs" | "**Thursday 18 June 2026**" / "**2:30 in the afternoon**" | Removes ordinals (`18th`) and 24-hour clock (`14:30 hrs`). |
| "fast for 6 hours prior to your appointment" | "Do **not** eat any food for 6 hours before your appointment... stop eating at **8:30 in the morning**." | Turns abstract medical wording into a clear, actionable time. |
| "48 hours' notice... referral being discharged" | "at least 2 days before... send you back to your **GP**" | Uses concrete time (`2 days`) and direct everyday wording. |
| Single dense paragraph | One idea per sentence, one sentence per line, paired left-hand images | Reduces cognitive load and anchors every idea with a literal visual. |

## Files

| File | Purpose |
|---|---|
| [`SKILL.md`](./SKILL.md) | The skill itself — frontmatter, output modes, 6-step workflow, Easy Read rules, required output template, and dos/don'ts. |
| [`REFERENCE.md`](./REFERENCE.md) | Extended reference — Mencap & DeepMind Co-Creator background, Easy Read vs Plain English, 40+ word replacements, imagery specification, full HTML/CSS print-ready template, and co-production protocol. |
| [`EXAMPLES.md`](./EXAMPLES.md) | Complete end-to-end Easy Read examples (hospital letter, council bill, housing notice, privacy notice, and draft audit). |

## Installation

Place the `make-easy-to-read/` directory in any of the standard Agent Skills locations (or install the repo with `npx skills@latest add designerzen/a11y-skills`):

- `.agents/skills/` (project-specific)
- `~/.agents/skills/` or `~/.claude/skills/` (user-wide)
- `.github/skills/` (GitHub Copilot project scope)

The assistant discovers the skill via its frontmatter and loads `SKILL.md` when a matching request arrives, or when invoked explicitly (e.g. `/make-easy-to-read`).

## License

This skill is part of the `a11y-skills` repository and is licensed under the GNU Affero General Public License v3.0. See [`../LICENSE`](../LICENSE) for the full license text.

## Principles in one line

> **Adult, literal, visual, and co-produced:** AI drafts in minutes; human accuracy checkers and people with a learning disability always have the final say.
