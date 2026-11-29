---
name: make-easy-to-read
description: Convert any text, document, web page, letter, policy, or instructions into accessible Easy Read format following Mencap, Google DeepMind Easy Read Co-Creator, Inclusion Europe, and UK Government standards. Use when asked to make content easy to read, create an Easy Read version, simplify complex documents for people with learning disabilities, or audit an Easy Read draft.
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "1.0"
---

# Make Easy to Read

Convert any complex text, letter, policy, web page, form, or set of instructions into accessible **Easy Read** format.

This skill aligns with **Mencap's Easy Read standards** (*Make it Clear* and *Am I making myself clear?*, <https://www.mencap.org.uk/easy-read>), **Inclusion Europe's *Information for All***, **UK Government / NHS Accessible Information** guidance, and the **Mencap & Google DeepMind Easy Read Co-Creator** workflow: AI produces a structured, high-accuracy Easy Read draft with paired visual briefs in minutes, while human subject-matter experts and people with a learning disability review, test, and approve the final document.

For extended word tables, the full HTML/CSS print-ready template, visual art-direction rules, and the co-production testing protocol, see [REFERENCE.md](./REFERENCE.md). For worked end-to-end conversions, see [EXAMPLES.md](./EXAMPLES.md).

## Audience and Core Principles

- **Primary audience:** Adults and young people with a learning disability (referred to internationally as an intellectual disability).
- **Who else benefits:** People with cognitive or memory impairments, autistic and neurodivergent readers, people with acquired brain injury or dementia, readers with lower literacy, people reading in an additional language (ESOL/EAL), and anyone under stress or in crisis.
- **Adult and respectful tone:** Write for adults with lived experience, never like a children's book. Keep dignity, agency, and clear choices intact.
- **Social Model alignment:** Inaccessible, jargon-heavy documents create the barrier — not the reader's impairment. Easy Read removes that barrier.
- **Easy Read is not just Plain English:** Plain English shortens sentences and removes jargon. Easy Read goes further by stripping out non-essential bureaucracy, putting **one idea per sentence**, pairing **every text block with a literal supporting image on the left**, enforcing strict formatting (no contractions, no 24-hour times, digits for numbers, large left-aligned sans-serif text), and requiring **co-production review**.
- **Human-in-the-loop safeguard:** Treat every generated Easy Read output as a **Draft for Human Review & Co-Production**. Never fabricate missing facts, dates, contacts, or medical/legal advice, and never publish high-stakes documents without expert accuracy checks and testing with people with a learning disability.

## When to Use This Skill

- Converting appointment letters, hospital letters, discharge summaries, or health advice
- Converting council notices, utility bills, benefit letters, housing or tenancy documents, and consent forms
- Converting organisational policies, privacy notices, terms of use, reports, articles, or web pages
- Writing step-by-step instructions, event guides, or community notices in Easy Read
- Auditing and fixing an existing Easy Read draft that feels dense, abstract, or inconsistent

## Output Modes

Choose the mode that matches the user's request:

1. **Default — Markdown Easy Read Co-Creation Package:** Produces the complete structured Easy Read draft (`Picture | Words` layout), **What these words mean** (Hard Words), **Who to contact**, **Visual & Symbol Consistency Key**, and **Co-Production & Human Review Pack**.
2. **HTML / Print-Ready Mode:** When the user asks for an HTML page, printable document, PDF-ready layout, or styled output, wrap the Easy Read content in the semantic, WCAG 2.2 AA/AAA accessible HTML5 + CSS template in [REFERENCE.md](./REFERENCE.md#htmlcss-print-ready-and-accessible-template) (CSS Grid two-column `Picture | Words` layout, 16pt sans-serif, `@media print` page-break rules, high contrast).
3. **Audit & Rewrite Mode:** When given an existing Easy Read draft, audit it line by line against Steps 3–5 below, list concrete rule violations, and provide a corrected Easy Read rewrite.
4. **Long Document Mode:** For very long inputs (such as multi-chapter reports or full policies), first propose a short section map and agree on scope before converting section by section while preserving a single shared Vocabulary & Symbol Consistency Key.

---

## 6-Step Conversion Workflow

Follow these steps in order whenever converting content into Easy Read.

### Step 1: Understand Audience, Goal, and High-Stakes Facts

1. Identify **who** the document is for and **what they need to know or do** after reading it.
2. Extract all **safety-critical and high-stakes facts** that must stay 100% accurate:
   - Medical instructions (fasting, stopping or taking medication, symptoms requiring urgent care)
   - Dates, days of the week, times, locations, and deadlines
   - Money amounts, fees, penalties, and payment methods
   - Legal rights, consent choices, appeal rights, and consequences of inaction
3. **Never guess or invent missing details.** If the source omits an essential contact number, address, date, or time, insert a clear placeholder such as `[Add clinic phone number]` and log it in the **Accuracy & Omissions Log**.

### Step 2: Strip Fluff and Organise Logically

Do **not** translate bureaucratic paragraphs sentence by sentence. Rebuild the document around the reader's needs:

1. Remove legal preambles, internal reference codes (unless the reader must quote one), repetitive caveats, and background policy narrative the reader does not need to act.
2. Put information in the order the reader needs it:
   - **Document Title** + short **"What this is about"** opening
   - **Contents** (include for documents with 4 or more sections or over 4 pages)
   - **Main sections** in logical chronological or task order (what it is, what you need to do, step-by-step actions, what happens next)
   - **What these words mean** (Hard Words glossary, if any bold specialist terms were kept)
   - **Who to contact** / **Where to get help** (phone, email, address, hours, support options)
3. Put the most important action or deadline **near the start**, never buried at the bottom.

### Step 3: Write Strictly in Easy Read Language

Apply every rule below to every sentence in the Easy Read output:

- **One idea per sentence:** Target **8 to 15 words** per sentence. If a sentence has `and`, `but`, `because`, `however`, `which`, or multiple commas, split it into separate sentences.
- **One sentence per line:** Start each new sentence on a new line. Keep each visual text block to **1 to 3 short sentences** (about 35–40 words maximum per block).
- **Everyday, concrete words:** Replace formal, medical, financial, or legal jargon with everyday words (see the replacement table in [REFERENCE.md](./REFERENCE.md#extended-plain-word-and-phrase-replacements)).
- **Use the exact same word every time:** Never swap words for stylistic variety. If you call it a **letter**, call it **letter** throughout — never switch to *correspondence*, *notice*, or *form*.
- **Active voice and direct address:** Address the reader as **you** and the organisation as **we** (or name the organisation clearly). Say *"You must bring your letter"* instead of *"The letter must be brought by patients"*.
- **Positive, literal phrasing:** Prefer saying what to do rather than stacked negatives. Avoid metaphors, idioms, sarcasm, and figurative expressions (no *"keep an eye on"*, *"in the loop"*, *"peace of mind"*).
- **No contractions or abbreviations:**
  - Write **do not**, **cannot**, **will not**, **you will**, **it is** — never *don't*, *can't*, *won't*, *you'll*, *it's*.
  - Write **for example**, **that means**, **and more** — never *e.g.*, *i.e.*, *etc.*, or *approx.*.
  - Avoid acronyms unless they are much better known than the full name (such as **NHS**, **UK**, **GP**). If you must use an acronym, write it out in full and explain it the first time.
- **Handle essential Hard Words clearly:** If a real-world word cannot be avoided (such as **consent**, **advocate**, **blood test**, **Direct Debit**), put it in **bold** on first use, explain it immediately in the next sentence in plain words, and include it in **What these words mean**.
- **Numbers, dates, times, and amounts:**
  - Always use **digits** for numbers (`5`, `12`, `30`), never words (*five*, *twelve*).
  - Avoid percentages, fractions, decimals, and Roman numerals where possible. Use concrete comparisons like `3 out of 4 people`, `most people`, or `a few people`. Keep exact figures only when legally or financially required (such as `£45` or `£12.50`).
  - Write full dates with the day of the week: `Monday 14 May 2026`. Never write `14/05/2026` or ordinals like `14th`.
  - Always use the **12-hour clock** with the time of day: `2:30 in the afternoon`, `9:15 in the morning`. Never write `14:30` or `09:15 hrs`.
- **Simple punctuation only:**
  - Use full stops and question marks.
  - Avoid semicolons (`;`), em-dashes (`—`), slashes (`and/or`), nested brackets, ellipses (`...`), and footnotes.
  - Use bullet points for lists of 3 or more items, with one short idea per bullet.
  - Avoid vague references (*"see above"*, *"the former"*, *"this"* without a noun). Repeat the noun so every sentence makes sense on its own.

### Step 4: Pair Every Text Block with Supporting Visuals

Easy Read relies on **paired meaning**: every text chunk sits beside an image that directly illustrates its main idea.

- **Position:** Place the picture on the **left** and the matching text on the **right**.
- **Literal and concrete:** Show the real person, object, or action described in that block. Never use decorative filler art, abstract icons, complex charts, or confusing road maps.
- **Adult, inclusive, respectful style:** Specify **Photosymbols-style** imagery or clear, uncluttered real-world photographs on a plain light background. Include diverse ages, ethnicities, genders, and visible disabilities naturally. Never use childish cartoons, clip-art mascots, or text overlaid on top of images.
- **Reuse symbols consistently:** Assign a reusable ID (`IMG-01`, `IMG-02`, ...) to every image and **reuse the exact same ID** every time the same concept appears (for example, the same calendar image for dates, the same phone image for calling).
- **For every image block, specify:**
  1. `Image ID` (e.g., `IMG-01`)
  2. `Photosymbols / Search Keywords` (short keywords for Mencap/Photosymbols or photo libraries)
  3. `Visual Brief / Generation Prompt` (concrete subject, action, expression, plain white/cream background, no text in image)
  4. `Alt Text` (concise screen-reader description of what the image shows)
- If the user asks you to generate actual images and an image-generation tool is available in the session, follow the Easy Read art-direction formula in [REFERENCE.md](./REFERENCE.md#imagery-and-symbol-specification) and keep generated images clean, adult, and text-free.

### Step 5: Apply Layout, Typography, Print, and Digital Accessibility Standards

Include or apply these layout requirements (and use the HTML/CSS template in [REFERENCE.md](./REFERENCE.md#htmlcss-print-ready-and-accessible-template) when building HTML/printable output):

- **Font:** Clean sans-serif typeface (`Arial`, `Helvetica`, `Verdana`, `Tahoma`, or `Atkinson Hyperlegible`). Never serif or decorative fonts.
- **Size and spacing:** Minimum **14pt** body text (**16pt** recommended), generous line spacing (`1.5` to `1.6`), and `30%` to `40%` white space on the page.
- **Alignment:** Strictly **left-aligned** (`text-align: left`). Never justify text and never hyphenate words across line breaks.
- **Emphasis:** Use **bold** sparingly for key words, dates, actions, or Hard Words. **Never** use *italics*, <u>underlining</u> (except for web links), or ALL CAPS.
- **Contrast and colour:** Black or near-black text (`#111111`) on plain white (`#FFFFFF`) or soft cream (`#FFFDF5`). Never put white text on coloured backgrounds, never use green paper or green backgrounds, and never place text over images.
- **Print standards:** A4 or A5 booklet layout, **matte or uncoated paper only** (never glossy), thick enough to prevent show-through (`100–120 gsm`), explicit **write-in boxes** instead of blank lines on forms, and clear page numbering (`Page 1 of 4`).
- **Digital standards:** Use semantic HTML headings (`<h1>`, `<h2>`) and CSS Grid (not layout `<table>` elements for layout in HTML) so screen readers read picture-then-text cleanly, provide `alt` text on all images, and write descriptive link text (never *"click here"*).

### Step 6: Run Self-Audit and Produce the Co-Production Review Pack

Before finishing, audit every block of your Easy Read output against this check:
- Does every sentence express only **one idea** in **8–15 words**?
- Is every sentence on its **own line**, with **1–3 sentences** per `Picture | Words` row?
- Are there **zero contractions**, **zero abbreviations**, **zero 24-hour times**, **zero ordinals**, and **zero unexplained Hard Words**?
- Does every `Picture` cell reuse its `IMG-XX` ID consistently and avoid text-in-image or abstract concepts?
- Are all high-stakes facts (dates, doses, money, deadlines, rights) preserved accurately?

Always include the **Co-Production & Human Review Pack** at the end so human reviewers and people with a learning disability can verify and approve the draft.

---

## Required Output Template (Default Markdown Package)

Use this structure for the default Easy Read output:

```markdown
> **DRAFT — FOR HUMAN REVIEW AND CO-PRODUCTION**
> This Easy Read draft was created with AI support. Before sharing or publishing, a subject-matter expert must check all facts, and people with a learning disability should test and approve it.

# [Clear, Plain Title]

## What this is about
| Picture | Words |
|---|---|
| **IMG-01** — [Short label]<br>**Keywords:** [keywords]<br>**Brief:** [clear visual brief, plain background, no text]<br>**Alt text:** [concise alt text] | [Sentence 1 about what this document is.]<br>[Sentence 2 about who it is for or why it matters.] |

## [Section Heading — Clear Action or Topic]
| Picture | Words |
|---|---|
| **IMG-02** — [Short label]<br>**Keywords:** [keywords]<br>**Brief:** [clear visual brief]<br>**Alt text:** [concise alt text] | [One idea per sentence.]<br>[One sentence per line.] |

## What these words mean
| Picture | Words |
|---|---|
| **IMG-XX** — [Concept] | **[Hard word]**<br>[Simple 1–2 sentence explanation in everyday words.] |

## Who to contact
| Picture | Words |
|---|---|
| **IMG-XX** — [Phone / Help] | [Who to contact, phone number, opening hours in 12-hour format, email or address.] |

---

## Visual & Symbol Consistency Key
| Image ID | Concept | Reuse Count | Keywords | Visual Brief Summary |
|---|---|---|---|---|
| `IMG-01` | ... | ... | ... | ... |

## Co-Production & Human Review Pack
### 1. Accuracy & Omissions Log (For Subject-Matter Expert Review)
- **High-stakes facts preserved:** [list critical dates, amounts, medical/legal instructions]
- **Details simplified or omitted:** [list bureaucratic/secondary details left out and confirm whether any must be restored]
- **Missing information to fill in:** [list any `[Add ...]` placeholders, or state `None`]

### 2. Layout & Production Checklist
- [ ] Sans-serif font at 14pt–16pt minimum, left-aligned, no hyphenation
- [ ] Bold only for emphasis (no italics, underlining, or ALL CAPS)
- [ ] High contrast (black text on white/cream; no green paper; matte paper if printed)
- [ ] Real photos or Photosymbols placed on the left of each matching text block

### 3. Co-Production Testing Questions (For Review with People with a Learning Disability)
1. [Comprehension check question — e.g. "After reading this, what day and time is your appointment?"]
2. [Action check question — e.g. "What do you need to bring with you?"]
3. [Clarity/wording check — e.g. "Were any words or pictures confusing, unhelpful, or missing?"]
```

---

## Quick Dos and Don'ts

### Dos
- **Do** keep sentences to 8–15 words with one idea per sentence.
- **Do** use an adult, respectful, direct tone (**you** and **we**).
- **Do** reuse the exact same words and the exact same image IDs for recurring concepts.
- **Do** put every Hard Word in **bold**, explain it simply, and list it in **What these words mean**.
- **Do** keep all critical safety, medical, financial, and legal facts accurate and flag omissions transparently.

### Don'ts
- **Don't** talk down to readers or use childish cartoons and babyish phrasing.
- **Don't** use contractions (*don't*, *you'll*), abbreviations (*e.g.*, *etc.*), 24-hour times, or spelled-out numbers.
- **Don't** use italics, underlining for emphasis, ALL CAPS, justified text, or text over images.
- **Don't** use abstract charts, metaphors, idioms, or decorative filler images.
- **Don't** present an unreviewed AI draft as final — always include the Draft notice and Co-Production Review Pack.

## Related Documents

- [REFERENCE.md](./REFERENCE.md) — standards background, Easy Read vs Plain English, extended word replacement table, imagery specification, full accessible HTML/CSS print-ready template, and co-production testing protocol.
- [EXAMPLES.md](./EXAMPLES.md) — complete worked Easy Read conversions (NHS appointment letter, council payment notice, housing/tenancy rights, digital privacy notice, and an Easy Read audit & rewrite).
- [README.md](./README.md) — overview, before-and-after summary, and installation guide.
