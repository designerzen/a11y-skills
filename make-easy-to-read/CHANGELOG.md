# Changelog — make-easy-to-read

## 1.2

Keeps the meaning-first approach of 1.1, restores useful concrete guidance that 1.1 removed, and fixes examples that contradicted the skill's own rules.

### Added

- WCAG 2.2 **Level AAA** as the target for HTML output wherever a criterion applies, with Level AA as the minimum. REFERENCE.md section 7 maps each AAA criterion to Easy Read output, and each criterion must be reported as met, not met, or not applicable.
- `templates/easy-read.html`: the template moved out of REFERENCE.md so it can be copied and tested directly. It respects the reader's text size and colour settings, meets 7:1 contrast, keeps lines within 70 characters, uses 44px answer targets, uses empty alt text by default, keeps headings with their content in print, and prints page numbers.
- `scripts/check-easy-read.mjs`: a dependency-free lint script for reader drafts. It computes weekdays, which models often get wrong.
- `evals/evals.json`: the behavioural checks as repeatable evaluation prompts, plus 8 new cases.
- Special cases: difficult or distressing news, forms, consent and legally significant documents, and other languages (including use of the European Easy-to-Read logo).
- A short final check in SKILL.md.
- Rules for obligation strength (**must** never becomes **should**), keeping every alternative in “or” and “unless” conditions, keeping labels as readers see them, and midnight deadlines.

### Changed

- The description now includes common trigger phrases and says when not to use the skill.
- Restored concrete examples that 1.1 removed: idioms to avoid, punctuation to avoid, vague references, and bulleted lists.
- One production pack structure everywhere. The separate “consistency key” table is gone, because it repeated the image briefs.
- Image-generation prompts allow numerals on clocks and calendars, and tell the editor to check them.
- “12 midday” and “12 midnight” replace “12:00 in the day” and “12:00 at night”.

### Fixed in the examples

- “You should stop eating” weakened a requirement; now “must”.
- “Floor 2” renamed the hospital's “Level 2” signage.
- GP had two different explanations; “prescribed” was unexplained.
- The Council Tax court warning dropped 2 of the 3 ways to avoid court.
- “You lose monthly payments” was ambiguous; the £868 figure is now flagged for confirmation.
- The housing notice said the inspection checks plugs (it does not), listed appliances the source never mentioned, and changed “representative” to “family member”.
- The privacy notice used one picture for two different ideas.
- The audit rewrite used “form” and “application” for the same thing.

## 1.1

A near-total rewrite of 1.0 that put meaning first.

- Preserved exact statistics instead of rounding to “most” or “a few”.
- Kept exact notice periods (48 hours, not “2 days”).
- Removed invented details from the examples, such as reassurance about a scan.
- Removed the 8–15 word minimum and mechanical splitting at “and”, “but”, and “because”.
- Moved image IDs, briefs, and alt text out of the reader text into a separate production pack.
- Removed overclaims: replicating the Google DeepMind Co-Creator tool, guaranteed WCAG AA/AAA conformance, and legal requirements for house style.
- Replaced a fixed reader-testing headcount with participation suited to the document.

## 1.0

First version: Easy Read conversion following Mencap and Inclusion Europe guidance, with a Markdown package, HTML template, word list, and co-production protocol.
