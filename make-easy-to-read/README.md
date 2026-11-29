# Make Easy to Read — Agent Skill

An Agent Skill that converts complex documents, letters, policies, web pages, and instructions into accessible **Easy Read** format.

Version **1.1** draws on [Mencap](https://www.mencap.org.uk/easy-read), [Inclusion Europe](https://inclusion-europe.eu/wp-content/uploads/2017/06/EN_Information_for_all.pdf), and relevant digital accessibility guidance. It uses AI-assisted drafting with human factual review and testing by intended readers. It is independent of the Google DeepMind Easy Read Co-Creator Tool.

## What this skill does

- Preserves important facts, exact quantities, conditions, uncertainty, rights, and choices.
- Organises information around what the reader needs to understand and do.
- Uses short, concrete sentences, usually under 15 words, with no minimum length.
- Uses respectful language, consistent vocabulary, and nearby explanations of essential terms.
- Supplies a reader draft with supporting images or clearly marked image placeholders.
- Keeps image briefs, source-to-draft checks, and review notes in a separate, proportionate production pack when useful or requested.
- Offers an HTML template designed to support WCAG 2.2 AA; conformance must be checked on the completed output.
- Keeps generated documents visibly a draft until factual accuracy and reader understanding have been checked.

## When to use it

- Converting hospital or GP letters, appointment reminders, and health guides into Easy Read.
- Turning council tax notices, utility bills, housing letters, benefit rules, or consent forms into accessible versions.
- Creating Easy Read organisational policies, privacy notices, event guides, or web pages for people with a learning disability.
- General requests for clearer writing may need plain language rather than the full Easy Read workflow.
- Auditing and fixing existing Easy Read drafts.

## Example: before & after

The table below is a compact production storyboard, not a finished reader document. The fasting cutoff is calculated from the supplied time and needs clinical confirmation. The milk and fizzy-drink restriction applies to the same 6-hour period.

Below is a short hospital letter excerpt run through the [`make-easy-to-read`](./SKILL.md) skill.

### Before — standard hospital letter

> Please be advised that an outpatient consultation and upper abdominal ultrasound investigation have been scheduled for you on Thursday 18th June 2026 at 14:30 hrs. You are required to fast for 6 hours prior to your appointment (no food, milk, or fizzy drinks; small sips of plain water only). Failure to attend without 48 hours' notice may result in your referral being discharged back to your GP.

### After — production storyboard excerpt

> **DRAFT — FOR HUMAN REVIEW AND CO-PRODUCTION**

| Picture | Words |
|---|---|
| **IMG-02** — Calendar | Your appointment is on **Thursday 18 June 2026**. |
| **IMG-03** — Clock showing 2:30 | Your appointment is at **2:30 in the afternoon**. |
| **IMG-05** — Plate of food with red cross | Do **not** eat any food for 6 hours before your appointment.<br>During these 6 hours, do **not** drink milk or fizzy drinks.<br>You should stop eating at **8:30 in the morning**. |
| **IMG-06** — Glass of plain water with green tick | You can take small sips of plain water. |
| **IMG-09** — Person on telephone | Please tell us at least **48 hours before your appointment** if you cannot come.<br>If you miss your appointment without 48 hours notice, we may send your referral back to your **GP**. |

*(See [EXAMPLES.md](./EXAMPLES.md) for reader drafts and separate production notes including image briefs, accuracy checks, and review questions.)*

### What changed and why

| Before | After | Why |
|---|---|---|
| "outpatient consultation and upper abdominal ultrasound investigation" | "**hospital appointment** and a **scan**" (+ glossary explanation) | Replaces clinical jargon with everyday words and explains the scan gently. |
| "Thursday 18th June 2026 at 14:30 hrs" | "**Thursday 18 June 2026**" / "**2:30 in the afternoon**" | Removes ordinals (`18th`) and 24-hour clock (`14:30 hrs`). |
| "fast for 6 hours prior to your appointment" | "Do **not** eat any food for 6 hours before your appointment... stop eating at **8:30 in the morning**." | Adds a calculated time for clinical confirmation; retains the 6-hour period. |
| "48 hours' notice... referral being discharged" | "at least **48 hours before your appointment**... send your referral back to your **GP**" | Preserves the exact notice period and simplifies the surrounding wording. |
| Single dense paragraph | One idea per sentence, one sentence per line, paired left-hand images | Separates instructions and plans supporting images; actual assets and reader testing are still needed. |

## Files

| File | Purpose |
|---|---|
| [`SKILL.md`](./SKILL.md) | The skill itself — scope, deliverable choices, meaning preservation, and conversion workflow. |
| [`REFERENCE.md`](./REFERENCE.md) | Extended reference — Mencap & DeepMind Co-Creator background, Easy Read vs Plain English, 40+ word replacements, imagery specification, HTML/CSS and output templates, and co-production protocol. |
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

> **Respectful, accurate, visual, and co-produced:** AI helps draft; human accuracy checkers and intended readers review before publication.
