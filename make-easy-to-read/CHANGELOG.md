# Changelog — make-easy-to-read

## 1.7

- `SKILL.md` step 4: clearer about when to use `create-easy-read-figure`. A sentence about pretending, telling other people about the reader, or saying no is not an everyday picture, even if it includes a phone or a letter.

## 1.6

### Added

- Works with the new `create-easy-read-figure` skill, which now holds the picture guidance from `REFERENCE.md` section 6 and adds a method for abstract terms. If it is not installed, this skill continues with a short version of the method.
- `SKILL.md`: the short method for abstract terms in step 4, and a picture check before finishing.
- Picture briefs: **Plain meaning** and **Why this picture** for abstract terms, choices, and consequences, and a **No picture** entry with the reason.
- `templates/easy-read.html` and `templates/easy-read-form.html`: a text-only row, `er-row--text`. Removing a picture used to leave the words in the narrow picture column.
- Evals 16 to 22 and matching behavioural checks for abstract pictures and pictures-only requests.

### Changed

- Placeholders for abstract terms describe what the picture shows instead of repeating the term.
- Markdown drafts mark a block that has no picture with `<!-- Text-only block -->`, so that it does not seem to belong to the picture above.

### Fixed

- `EXAMPLES.md`: replaced pictures that were vague or could mislead, such as a court building beside “may”, an adviser meeting for Council Tax Reduction, and a padlock for the 2-step check.
- `README.md`: corrected the version number.

## 1.5

### Fixed

- `scripts/check-easy-read.mjs`: counts a sentence that wraps over several lines as one sentence, so long wrapped sentences are no longer missed.
- `scripts/check-easy-read.mjs`: in HTML files, reports correct line numbers after tags that span lines, and stops at **Production notes** and similar headings, as it does in Markdown.

## 1.4

### Fixed

- `scripts/check-easy-read.mjs`: stops checking at `Production pack`, `Image briefs`, `Accuracy and omissions`, and `Review and production checks` headings (in addition to `Production notes` / `For editors`), supports Unicode letters and `$`/`€` currencies in sentence splitting and word counts, and stops falsely flagging short paired acronyms such as `NHS GP` as all-caps emphasis.
- `templates/easy-read.html` and `templates/easy-read-form.html`: added `tabindex="-1"` to `<main id="main-content">` and `.skip-link:focus` alongside `:focus-visible`.
- `templates/easy-read-form.html`: styled `<input type="text|email|tel|date|number">` and `<select>` controls to match `textarea` (including 44px minimum height, focus ring, forced-colors, and print borders) and added an inline validation comment for `aria-invalid` / `aria-describedby`.
- `REFERENCE.md`: updated link to lowercase `../social-model-of-disability/SKILL.md`.

## 1.3

Finishes the three fixes 1.2 started for the parts of 1.1 that went too far: lost concrete guidance, examples that broke the skill's own rules, and a narrow trigger description.

### Added

- REFERENCE.md section 4: an idioms table with literal replacements, and sentence, punctuation, and emphasis patterns with before and after examples (active voice, double negatives, vague references, abbreviations and symbols, dashes, brackets, slashes, footnotes, emphasis, line and page breaks, lists).
- SKILL.md: concrete rules restored from 1.0 as defaults: no dashes used as punctuation or brackets, no italics, underlining, or capitals for emphasis, no double negatives, no text over pictures, no justified or hyphenated text, example fonts, write-in boxes on forms, a default section order, and when to add contents.
- Lint script: notes for dashes, brackets, and double negatives; warnings for “N/A”, “ASAP”, and “&”; idioms from the new table. Table header rows are no longer read as terms.
- 2 evals and behavioural checks: idioms made literal, and a casual trigger phrase.

### Changed

- The description adds the trigger phrases people use (“Easy Read translation”, “make this easy to read”, “simplify for people with learning disabilities”, Mencap or Inclusion Europe style) and the document types the skill covers.

### Fixed in the examples

- The housing notice used “they” for the electrician and switched from “Oakfield Lettings” to “us” mid-section; it now names both. The £60 condition now reads as one missed-visit condition.
- The Council Tax contact block now says “our Revenues and Benefits Team”, matching “we” elsewhere.
- The README storyboard used the 1.0 capitalised draft banner; it now uses the current draft notice.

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
