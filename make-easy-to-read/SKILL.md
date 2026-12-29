---
name: make-easy-to-read
description: Create, convert, or audit Easy Read (easy-to-read) information for people with a learning disability or intellectual disability, using short sentences, supporting pictures, preserved meaning, and human review. Use when someone asks for an Easy Read version or translation, asks to make something easy to read or simplify it for people with learning disabilities, wants accessible information in the style of Mencap or Inclusion Europe, or wants an Easy Read draft reviewed or fixed. Covers appointment and hospital letters, health advice, council, benefit, and housing letters, bills, consent forms, forms, policies, privacy notices, instructions, event guides, and web pages, including HTML or print output. To choose or check pictures alone, use create-easy-read-figure instead. For general plain-language editing, dyslexia-friendly formatting alone, or children's reading levels, use plain-language guidance instead.
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "1.7"
---

# Make Easy to Read

Create respectful Easy Read drafts with and for people with a learning disability (often called an intellectual disability internationally). Remove barriers in the writing and layout while preserving dignity, choices, and agency. Other readers may benefit too; use the intended reader's preferences rather than assuming everyone needs the same format.

## Essential principles

- **Meaning comes first.** Preserve facts, conditions, uncertainty, choices, rights, and consequences. Writing and layout preferences must never change their meaning. Explain important numbers rather than removing or rounding them.
- **Do not invent details.** Flag missing or conflicting information. Use clearly marked placeholders only where needed to complete a draft; record them for the editor. Do not add clinical, legal, technical, or product details from assumptions, even plausible ones.
- **Write respectfully.** Use direct, concrete language appropriate to the reader's age, without childish phrasing, stereotypes, metaphors, or unnecessary bureaucracy. Say difficult things plainly and kindly.
- **Keep generated work visibly a draft.** State that factual accuracy and understanding need human review. Do not claim expert approval or co-production has happened unless there is evidence. High-stakes documents need an appropriate expert check before publication, as well as testing with intended readers.
- **Guidance is contextual.** This skill draws on Mencap and Inclusion Europe guidance. Its sentence-length targets, visual defaults, and production choices are house style, not universal legal or accessibility requirements. See [sources and scope](./REFERENCE.md#1-origins-standards-and-co-creator-alignment).

## Choose the deliverable

Respect the user's requested format and scope.

- **Reader draft (default):** Easy Read text with actual supporting images when available, or clearly identified image placeholders. Keep image IDs, prompts, and editorial notes outside the reader's text. In Markdown, prefer stacked image-and-text blocks over layout tables.
- **Production pack:** When requested or useful for preparing a complete document, provide the reader draft plus a separate production pack in the [output template](./REFERENCE.md#9-output-templates) structure: image briefs and vocabulary, accuracy and omissions, and review checks. Scale it to the task; a short notice may need only a brief editor note.
- **HTML or print:** Start from [`templates/easy-read.html`](./templates/easy-read.html) for documents or [`templates/easy-read-form.html`](./templates/easy-read-form.html) for forms. Aim for WCAG 2.2 Level AAA wherever the criterion applies, with Level AA as the minimum; see [accessibility targets](./REFERENCE.md#7-htmlcss-print-ready-and-accessible-template). Check the completed output and report each AAA criterion as met, not met, or not applicable; the template does not establish conformance. For a requested document or PDF, produce and inspect that format rather than delivering HTML alone.
- **Audit:** Compare the draft with its source when available. Report changed meaning and missing facts before readability and layout issues. Without the source, clearly limit claims about factual accuracy. Rewrite only within the requested scope.
- **Long documents:** Establish a section map and shared vocabulary/image key. If scope is already clear, proceed section by section. Clarify only consequential gaps in audience or scope.

Read [EXAMPLES.md](./EXAMPLES.md) when worked conversions or behavioural checks would help.

## Conversion workflow

### 1. Understand the reader and protect the source meaning

Identify who the document is for and what they need to understand or do. Use audience, language, and format preferences already supplied.

Extract important facts: dates, times, locations, amounts, measurements, doses, deadlines, eligibility, rights, choices, exceptions, and consequences. Note who each condition applies to and how strong each obligation is.

For high-stakes or complex sources, maintain a compact source-to-draft check: source statement or location, rewritten block, and unresolved issue. Do not describe a fact as preserved until the two have been compared. Record significant omissions and new explanatory material for review.

Compute weekdays and date or time arithmetic with code when a tool is available, rather than mentally. If a weekday conflicts with its date, flag the conflict instead of silently choosing one. Preserve precise notice periods such as 48 hours; “2 days before” alone can lose the time boundary. Label calculated cutoffs as derived and obtain expert confirmation where needed. Do not calculate legal deadlines from an unclear counting convention.

### 2. Organise around what the reader needs

Start with a clear title and a short explanation of the document. Put urgent actions and deadlines near the start. Organise the rest in chronological or task order. Use headings that say what the reader will find, such as **What you must do now**.

Remove repetition and background material only after checking that it does not affect rights, conditions, or decisions. Keep reference codes the reader needs to quote. A useful default order is: title, **What this is about**, the main sections, **What these words mean**, and **Who to contact**. Add a glossary and contact details only when useful and supported by the source; do not manufacture a contact section for a self-contained notice. Add contents when readers need to find their way, for example in a document with 4 or more sections or more than 4 pages.

### 3. Write clear Easy Read language

- Use short sentences, usually under 15 words, with one main idea. There is no minimum length. Keep a condition or reason with its action when this makes the meaning clearer; do not split mechanically at “and”, “but”, or “because”.
- Start each sentence on a new line, or use a separate paragraph in HTML. Aim for 1–3 short sentences per visual block. Split longer blocks at meaningful boundaries.
- **Keep the strength of every obligation and choice.** A requirement stays **must** or **do not**; never soften it to **should**. Keep **may**, **can**, and **might** as choices or possibilities. When the source joins conditions with “or” or “unless”, keep every alternative: if any one of several actions avoids a consequence, say so.
- Use everyday, concrete words. Treat [word replacements](./REFERENCE.md#4-extended-plain-word-and-phrase-replacements) as contextual examples, not automatic substitutions. Avoid idioms and metaphors such as “keep an eye on” or “in the loop”; say what they literally mean. See [idioms and sentence patterns](./REFERENCE.md#idioms-and-figures-of-speech).
- **Use the same word, and the same explanation, for the same thing every time.** If you explain a term twice, use the same wording. Do not use one word for two different things, such as “form” for both an application and an identity document.
- Address the reader as **you**. Use **we** only when the organisation speaking is clear. Prefer active voice and positive instructions, while keeping necessary warnings and prohibitions explicit. Avoid double negatives such as “not unusual”.
- Prefer full forms such as **do not** and **you will**. Write **for example** rather than “e.g.”, **that means** rather than “i.e.”, and **about** rather than “approx.”; list the items instead of writing “etc.”. Keep familiar or necessary names and acronyms where helpful, explaining them on first use when needed.
- **Keep labels exactly as readers will see them:** signs, room names, floor names such as **Level 2**, interface labels such as **Settings**, reference numbers, and product names. Explain them nearby if needed instead of renaming them.
- Keep essential specialist terms in bold on first use and explain them nearby. Add a glossary when readers need to find definitions again; avoid unnecessary duplication in short texts. Explain every word a reader needs to act, including words such as “prescribed”.
- Prefer digits and unambiguous dates such as **Thursday 14 May 2026**. Prefer 12-hour times with words such as **2:30 in the afternoon**, unless the audience or task needs another format. See the [detailed rules](./REFERENCE.md#5-detailed-rules-for-numbers-dates-times-money-and-locations), including midday, midnight, and deadlines.
- Preserve important exact quantities, including medical risks, research results, decimals, and fractions. For example, **12%** can be explained as **12 out of 100 people** when that denominator matches the source. Do not replace it with “a few people”.
- Use full stops and question marks. Avoid semicolons, dashes used as punctuation, slashes such as “and/or”, ellipses, brackets, and footnotes; put the information in its own sentence instead. Use a bulleted list for 3 or more parallel items, and number steps when the order matters.
- Use **bold** sparingly for key words, dates, amounts, and actions. Do not use italics, underlining (except for links), or capital letters for emphasis.
- Avoid vague references such as “see above”, “the former”, or a bare “this”. Repeat the noun so each block makes sense on its own.

### 4. Choose images that support understanding

Pair blocks with concrete, relevant images where they help explain the meaning. Leave a block without a picture when no picture is clear. Prefer pictures on the left and text on the right in wider layouts; stack them in a consistent order on narrow screens. Avoid filler images merely to fill a quota.

Use respectful photography or clear illustrations suited to the reader's age and preferences. Reuse the same asset for the same meaning, and use different assets for different meanings, even within one section. A simple chart or table is acceptable when it explains the information better and is clearly labelled and explained.

**Use the picture skill for abstract terms, choices, consequences, and generated images.** Terms such as consent, eligibility, appeal, rights, or policy have no obvious picture. If the [`create-easy-read-figure`](../create-easy-read-figure/SKILL.md) skill is installed, read it and run it in called-by-another-skill mode when the words are final:

- **Send** the task (`choose`, or `check` when you audit a draft that already has pictures), each block's words in reading order, the source statements, the fixed explanations, any pictures already in use, and whether the user asked for generated images.
- **Use** what it returns: a brief or a “No picture” reason for each block, placeholders, wording gaps, and checks needed. Put the briefs and checks in the production pack.
- **Fix** the wording gaps yourself, using only the source. If the source does not give a fact or a meaning, add a visible `[Add ...]` placeholder instead of writing your own. If you change any words, send back only those blocks. Once is usually enough.

You do not need it for a short notice with only everyday pictures, such as a clock or a door, or when the user asks for text only. Judge by the meaning, not the objects: someone pretending, telling other people about the reader, saying no, or a result that might happen is not an everyday picture, even if it includes a phone or a letter.

**If the picture skill is not installed, do not stop.** Use the short method below, and say once in the editor note that `create-easy-read-figure` gives fuller picture guidance.

1. Write what the term means here in one plain sentence: who does what, and what changes for this reader. If you cannot, fix the words first.
2. Picture what happens, not the word. Show the real thing, the action, or the change, using two separate blocks for a before and after.
3. Let the words carry **may**, **must**, **if**, **unless**, and **not**. Pictures cannot show them. For a penalty that might not happen, show what the reader can do to avoid it. For a health or safety risk, show the event calmly and keep **might** in the words.
4. Reject a picture that could mislead, pushes the reader towards an answer, promises a result, or would fit a block with a different meaning.
5. If nothing passes, use no picture and record the reason in the production notes.

Lay out a block that has no picture as text only, so that its words do not seem to belong to the picture above. In HTML, use the `er-row--text` row in the templates. In Markdown, put `<!-- Text-only block -->` on its own line before the block.

In the production pack, record an image ID, search keywords, visual brief, and intended alternative text. For abstract terms, choices, and consequences, also record the plain meaning and why you chose the picture. In the reader draft, a placeholder describes what the picture shows. For an abstract term, it never just repeats the term. Use licensed assets appropriately. If images are absent, say that placeholders are not completed image support. Generate images only when requested and tools are available.

For digital output, write alt text according to the image's purpose. In Easy Read the picture usually repeats the words beside it, so `alt=""` is often correct; write descriptive alt only when the picture adds information the words do not give. Never put words a reader needs inside a picture, and never place text over a picture. Do not infer invisible details such as morning or afternoon from an analogue clock.

### 5. Apply and verify the layout

Use large, left-aligned sans-serif text (for example Arial, Verdana, or Atkinson Hyperlegible), generous spacing, short blocks, and restrained bold emphasis. Do not justify text, hyphenate words across lines, or split a sentence across a page or column. For print, start at 14–16pt or larger as needed, with matte paper and sufficient opacity. Treat these as practical defaults to test with readers. Prefer plain white or cream backgrounds with text contrast of at least 7:1; accommodate individual preferences rather than imposing a blanket colour ban.

For digital output, use semantic headings, descriptive links that make sense out of context, and a meaningful DOM order. Avoid HTML tables for page layout. Respect the reader's own text size and colour settings. Allow reflow and text resizing, including long links or contact details. Label interactive form controls and make them at least 44 by 44 CSS pixels; print write-in boxes alone are not digital inputs.

Inspect the actual deliverable for overflow, image/text pairing, legibility, page breaks, and missing assets. For HTML, check keyboard use, focus appearance, contrast, headings, image alternatives, link purpose, text spacing, target size, and reflow at a 320 CSS-pixel viewport or equivalent zoom. For print/PDF, inspect rendered pages and add verified page numbers where useful. Report unperformed checks instead of claiming conformance.

### 6. Check meaning and prepare human review

Compare the source and rewrite for each important fact, condition, choice, and consequence. Check that every reader action is supported and every missing detail is visible to the editor. Then review language, images, and layout for comprehension, rather than enforcing a word-count score.

When you can run code, run `node scripts/check-easy-read.mjs <draft>` from the skill folder on the reader draft. It flags contractions, 24-hour times, numeric dates, ordinals, weekday and date mismatches, long sentences, italics, abbreviations, and words from the replacement table. Treat its output as prompts to look again, not as a score; it cannot check meaning.

Before finishing, confirm:

- Every important fact, condition, choice, and consequence was compared with the source, and none was added from assumption.
- **Must**, **may**, and **can** keep their source strength, and every alternative in an “or” or “unless” condition survives.
- Weekdays and calculated times were computed, and derived values are labelled for confirmation.
- Each term has one word and one explanation throughout, and labels match what readers will see.
- Each picture matches the words beside it, and none suggests a certainty, promise, or answer that the source does not give.
- The reader text contains no image IDs, prompts, or editor notes, and draft status is visible.

Keep reader-facing text separate from editorial material. Include a proportionate accuracy and omissions note and concrete review questions where useful. Ask readers what they would do, when, and why; avoid leading questions that suggest the answer. Use the [co-production protocol](./REFERENCE.md#8-co-production-and-user-testing-protocol) for publication work. Retain draft status until factual and reader checks have actually passed.

## Special cases

Read [special cases](./REFERENCE.md#10-special-cases) in full when one applies.

- **Difficult or distressing news** (diagnosis, bereavement, eviction, safeguarding, debt): state the news early, plainly, and kindly. Do not hide it behind euphemism or reassure beyond the source. Say what happens next and where to get support, if the source gives it.
- **Forms:** ask one question per block, show answer choices as tick boxes with clear labels, say which questions are optional, and use write-in boxes rather than blank lines.
- **Consent and legally significant documents:** do not present the Easy Read version as the authoritative text unless the source says so. Flag for the editor which version is legally binding and whether the reader needs support to give informed consent.
- **Other languages and national standards:** follow the target language's own Easy-to-Read conventions (for example Leichte Sprache, FALC, or Lectura Fácil) and local date and time formats. Do not add the Inclusion Europe Easy-to-Read logo unless the organisation confirms it may use it.
