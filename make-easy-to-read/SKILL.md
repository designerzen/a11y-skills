---
name: make-easy-to-read
description: Create or review Easy Read information for people with a learning disability, using clear language, supporting images, and human review. Use for explicit Easy Read requests or when this audience is specified. General requests for clearer writing may need plain language instead.
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "1.1"
---

# Make Easy to Read

Create respectful Easy Read drafts with and for people with a learning disability (often called an intellectual disability internationally). Remove barriers in the writing and layout while preserving dignity, choices, and agency. Other readers may benefit too; use the intended reader's preferences rather than assuming everyone needs the same format.

## Essential principles

- **Meaning comes first.** Preserve facts, conditions, uncertainty, choices, rights, and consequences. Writing and layout preferences must never change their meaning. Explain important numbers rather than removing or rounding them.
- **Do not invent details.** Flag missing or conflicting information. Use clearly marked placeholders only where needed to complete a draft; record them for the editor. Do not add clinical, legal, or product instructions from assumptions.
- **Write respectfully.** Use direct, concrete language appropriate to the reader's age, without childish phrasing, stereotypes, metaphors, or unnecessary bureaucracy.
- **Keep generated work visibly a draft.** State that factual accuracy and understanding need human review. Do not claim expert approval or co-production has happened unless there is evidence. High-stakes documents need an appropriate expert check before publication, as well as testing with intended readers.
- **Guidance is contextual.** This skill draws on Mencap and Inclusion Europe guidance. Its sentence-length targets, visual defaults, and production choices are house style, not universal legal or accessibility requirements. See [sources and scope](./REFERENCE.md#1-origins-standards-and-co-creator-alignment).

## Choose the deliverable

Respect the user's requested format and scope.

- **Reader draft (default):** Easy Read text with actual supporting images when available, or clearly identified image placeholders. Keep image IDs, prompts, and editorial notes outside the reader's text. In Markdown, prefer stacked image-and-text blocks over layout tables.
- **Production pack:** When requested or useful for preparing a complete document, provide the reader draft plus a separate image brief list, vocabulary key, accuracy log, and review questions. Scale this material to the task; a short notice may need only a brief editor note.
- **HTML or print:** Use the [HTML/CSS template](./REFERENCE.md#7-htmlcss-print-ready-and-accessible-template) as a starting point designed to support WCAG 2.2 AA. Check the completed output; the template does not establish conformance. For a requested document or PDF, produce and inspect that format rather than delivering HTML alone.
- **Audit:** Compare the draft with its source when available. Report changed meaning and missing facts before readability and layout issues. Without the source, clearly limit claims about factual accuracy. Rewrite only within the requested scope.
- **Long documents:** Establish a section map and shared vocabulary/image key. If scope is already clear, proceed section by section. Clarify only consequential gaps in audience or scope.

Read the [output templates](./REFERENCE.md#9-output-templates) for production-pack structure. Read [EXAMPLES.md](./EXAMPLES.md) when worked conversions or behavioral checks would help.

## Conversion workflow

### 1. Understand the reader and protect the source meaning

Identify who the document is for and what they need to understand or do. Use audience, language, and format preferences already supplied.

Extract important facts: dates, times, locations, amounts, measurements, doses, deadlines, eligibility, rights, choices, exceptions, and consequences. Preserve distinctions such as **must**, **may**, and **can**, and who each condition applies to.

For high-stakes or complex sources, maintain a compact source-to-draft check: source statement or location, rewritten block, and unresolved issue. Do not describe a fact as preserved until the two have been compared. Record significant omissions and new explanatory material for review.

Verify added weekdays and time/date calculations. If a weekday conflicts with its date, flag the conflict instead of silently choosing one. Preserve precise notice periods such as 48 hours; “2 days before” alone can lose the time boundary. Label calculated cutoffs as derived and obtain expert confirmation where needed. Do not calculate legal deadlines from an unclear counting convention.

### 2. Organise around what the reader needs

Start with a clear title and a short explanation of the document. Put urgent actions and deadlines near the start. Organise the rest in chronological or task order.

Remove repetition and background material only after checking that it does not affect rights, conditions, or decisions. Keep reference codes the reader needs to quote. Add contents, a glossary, and contact details only when useful and supported by the source. Do not manufacture a contact section for a self-contained notice.

### 3. Write clear Easy Read language

- Use short sentences, usually under 15 words, with one main idea. There is no minimum length. Keep a condition or reason with its action when this makes the meaning clearer; do not split mechanically at “and”, “but”, or “because”.
- Start each sentence on a new line, or use a separate paragraph in HTML. Aim for 1–3 short sentences per visual block. Split longer blocks at meaningful boundaries.
- Use everyday, concrete words. Treat [word replacements](./REFERENCE.md#4-extended-plain-word-and-phrase-replacements) as contextual examples, not automatic substitutions. Use the same term for the same concept throughout.
- Address the reader as **you**. Use **we** only when the organisation speaking is clear. Prefer active voice and positive instructions, while keeping necessary warnings and prohibitions explicit.
- Prefer full forms such as **do not** and **you will**. Avoid unfamiliar abbreviations. Keep familiar or necessary names and acronyms where helpful, explaining them on first use when needed.
- Keep essential specialist terms in bold on first use and explain them nearby. Add a glossary when readers need to find definitions again; avoid unnecessary duplication in short texts.
- Prefer digits and unambiguous dates such as **Thursday 14 May 2026**. Prefer 12-hour times with words such as **2:30 in the afternoon**, unless the audience or task needs another format. Keep original identifiers, interface labels, and other strings readers must recognise.
- Preserve important exact quantities, including medical risks, research results, decimals, and fractions. For example, **12%** can be explained as **12 out of 100 people** when that denominator matches the source. Do not replace it with “a few people”.
- Use simple punctuation and short lists. Avoid vague references, unexplained footnotes, and unnecessarily complex sentence structures.

### 4. Choose images that support understanding

Pair blocks with concrete, relevant images where they help explain the meaning. Prefer pictures on the left and text on the right in wider layouts; stack them in a consistent order on narrow screens. Avoid filler images merely to fill a quota.

Use respectful photography or clear illustrations suited to the reader's age and preferences. Reuse the same asset for the same meaning, without forcing one generic image onto different concepts. A simple chart or table is acceptable when it explains the information better and is clearly labelled and explained.

In the production pack, record an image ID, search keywords, visual brief, and intended alternative text. Use licensed assets appropriately. If images are absent, say that placeholders are not completed image support. Generate images only when requested and tools are available; see [imagery guidance](./REFERENCE.md#6-imagery-and-symbol-specification).

For digital output, write alt text according to the image's purpose and context. Use `alt=""` if the image adds no information beyond adjacent text and is not interactive. Do not infer invisible details such as morning or afternoon from an analogue clock.

### 5. Apply and verify the layout

Use large, left-aligned sans-serif text, generous spacing, short blocks, and restrained bold emphasis. For print, start at 14–16pt or larger as needed, with matte paper and sufficient opacity. Treat these as practical defaults to test with readers. Prefer plain white or cream backgrounds and strong contrast; accommodate individual preferences rather than imposing a blanket colour ban.

For digital output, use semantic headings, descriptive links, and a meaningful DOM order. Avoid HTML tables for page layout. Allow reflow and text resizing, including long links or contact details. Label interactive form controls; print write-in boxes alone are not digital inputs.

Inspect the actual deliverable for overflow, image/text pairing, legibility, page breaks, and missing assets. For HTML, check keyboard use, focus visibility, contrast, headings, image alternatives, text spacing, and reflow at a 320 CSS-pixel viewport or equivalent zoom. For print/PDF, inspect rendered pages and add verified page numbers where useful. Report unperformed checks instead of claiming conformance.

### 6. Check meaning and prepare human review

Compare the source and rewrite for each important fact, condition, choice, and consequence. Check that every reader action is supported and every missing detail is visible to the editor. Then review language, images, and layout for comprehension, rather than enforcing a word-count score.

Keep reader-facing text separate from editorial material. Include a proportionate accuracy/omissions note and concrete review questions where useful. Ask readers what they would do, when, and why; avoid leading questions that suggest the answer. Use the [co-production protocol](./REFERENCE.md#8-co-production-and-user-testing-protocol) for publication work. Retain draft status until factual and reader checks have actually passed.
