# Make Easy to Read — Reference Guide

This reference document supports [`SKILL.md`](./SKILL.md) with the research foundations, standards, extended plain-word replacements, visual specifications, accessibility targets for the [HTML/print template](./templates/easy-read.html), the co-production testing protocol, output templates, and special cases.

---

## 1. Origins, Standards, and Co-Creator Alignment

### Sources and their scope

- **[Mencap Easy Read guidance](https://www.mencap.org.uk/easy-read):** An approach to accessible information using clear language, short sentences, supporting pictures, and involvement of people with a learning disability.
- **[Google DeepMind Easy Read Co-Creator Tool](https://www.mencap.org.uk/what-we-do/accessibility/google-deepmind-easy-read-co-creator-tool):** Developed with input from Mencap and people with a learning disability. It provides context for AI-assisted drafting. This skill is independent of that product and does not claim identical functionality, speed, quality, or approval.
- **Inclusion Europe — [Information for All](https://inclusion-europe.eu/wp-content/uploads/2017/06/EN_Information_for_all.pdf):** Practical European Easy-to-Read standards, including short sentences, consistent terms, clear layout, and involvement of intended readers. Simple, explained graphs and tables can sometimes help.
- **[NHS Accessible Information Standard](https://www.england.nhs.uk/accessible-information-standard/):** Addresses how relevant services identify, record, flag, share, meet, and review individual information and communication needs. It is distinct from this skill's editorial guidance. Do not describe it as a legal requirement to use Photosymbols, photographs, a particular sentence length, or this template.
- **[WCAG 2.2](https://www.w3.org/TR/WCAG22/):** Technical web accessibility requirements. This skill aims for Level AAA where a criterion applies, with Level AA as the minimum (see [section 7](#7-htmlcss-print-ready-and-accessible-template)). A format, template, or Easy Read label does not establish conformance for a completed output.
- **[W3C cognitive accessibility guidance](https://www.w3.org/TR/coga-usable/):** Supplemental guidance on understandable content and interfaces; distinguish it from WCAG conformance requirements.

This skill uses a draft-and-review workflow: AI assists with preparation, people check accuracy, and intended readers test understanding. AI output alone is not evidence of co-production.

Sentence-length targets, left-hand images, white/cream backgrounds, and print typography are practical house style to adapt and test with readers. They are not all requirements shared by every cited source. Preserve meaning and individual needs when applying them. Remove or qualify any claim of legal compliance unless it has been assessed for the actual organisation, jurisdiction, and deliverable.

---

## 2. Audience and Terminology Note

- **UK vs International terminology:** In the UK (including Mencap and the NHS), **"learning disability"** means a lifelong reduced ability to understand new or complex information, learn new skills, and cope independently (different from specific learning difficulties such as dyslexia). Internationally, this is commonly called **"intellectual disability"**; **"developmental disability"** is a broader term, not an exact synonym.
- **Social Model alignment:** Consistent with the [`social-model-of-disability`](../social-model-of-disability/SKILL.MD) skill in this repository, Easy Read treats inaccessible writing and dense layout as **societal barriers** to remove — never as deficits in the reader.
- **Universal design ("curb-cut effect"):** While Easy Read is designed specifically with and for people with a learning disability, it may also help other readers; preferences and needs vary, including among:
  - Autistic people and people with ADHD or sensory/processing fatigue
  - People with aphasia, stroke recovery, acquired brain injury, or dementia
  - People with lower literacy or reading difficulties
  - People reading in an additional language (ESOL / EAL)
  - Anyone experiencing high stress, pain, shock, or time pressure (such as in a hospital or financial crisis)

---

## 3. Easy Read vs Plain English

| Feature | Plain English | Easy Read |
|---|---|---|
| **Primary audience** | General adult public | People with a learning disability (and others needing high-clarity support) |
| **Sentence length** | Clear, concise sentences | Usually under 15 words, no minimum; keep meaningful conditions connected |
| **Line layout** | Standard paragraphs | **One sentence per line**; 1–3 sentences per visual chunk |
| **Images** | Optional | Supporting images where useful; normally left of text in wide layouts |
| **Contractions** | Often allowed (*don't*, *you'll*) | **Avoided** (*do not*, *you will*) |
| **Numbers** | Depends on purpose | Prefer digits; preserve important exact quantities |
| **Times & dates** | Unambiguous dates and times | Prefer 12-hour clock with time of day; full dates (`Thursday 14 May 2026`), verifying added weekdays |
| **Typography** | Depends on audience and medium | Start at 14–16pt or larger for print; sans-serif, left-aligned, restrained bold |
| **Bureaucratic context** | Condensed | **Stripped out** unless needed for action or rights |
| **Validation** | Editorial proofreading | **Human accuracy check + co-production review with people with a learning disability** |

---

## 4. Extended Plain-Word and Phrase Replacements

These are contextual examples, not automatic substitutions. Check what the term means in the source before choosing a replacement. Use the same term for the same concept consistently; different meanings may need different words. Preserve qualifications and explain essential technical terms instead of replacing them inaccurately.

### Everyday & Administrative Terms

| Complex Word / Phrase | Easy Read Replacement |
|---|---|
| Acknowledge receipt | Tell us you got this letter |
| Additional / supplementary | Extra / more |
| Allocate / designate | Give / choose |
| Approximately | About |
| Assist / assistance | Help |
| Commence / initiate | Start / begin |
| Compensate / remuneration | Pay / money for your work |
| Comply with | Follow / obey |
| Concerning / regarding | About |
| Consequences | What will happen |
| Consult / consultation | Public consultation: ask people what they think. Medical consultation: a meeting with a doctor or other health professional |
| Correspondence | Letters and emails |
| Criteria / requirements | Rules / what you need |
| Decline / refuse | Say no |
| Demonstrate | Show |
| Disclose | Share / tell |
| Eligible | Able to get this / allowed |
| Enable | Help you to |
| Ensure | Make sure |
| Establish | Find out / set up |
| Facilitate | Help make happen |
| Forward (a document) | Send |
| Frequently | Often |
| Implement | Put in place / start using |
| In accordance with | Following the rules in |
| In the event that | If |
| Inform / notify | Tell |
| Mandatory / compulsory | You must do this |
| Modify / amend | Change |
| Obtain | Get |
| Optional | You can choose |
| Participate | Take part / join in |
| Prior to | Before |
| Proceed | Go ahead / carry on |
| Provide | Give |
| Purchase | Buy |
| Request | Ask for |
| Reside / residence | Live / home |
| Retain | Keep |
| Submit | Send in / hand in |
| Subsequent / thereafter | Next / after that |
| Terminate | End / stop |
| Unable to | Cannot |
| Utilise | Use |
| Verify | Check |

### Medical, Legal, Financial & Digital Terms

| Complex Word / Phrase | Easy Read Replacement (or Bold + Explain) |
|---|---|
| Adverse reaction / side effects | Things that make you feel unwell (**side effects**) |
| Advocate | Someone who speaks up for you and supports your choices (**advocate**) |
| Arrears | Money you still owe |
| Consent | Saying yes when you understand and agree (**consent**) |
| Data protection / GDPR | Rules to keep your private information safe |
| Direct Debit | An automatic payment from your bank account (**Direct Debit**) |
| Discharge (from hospital) | Leaving hospital; say where only if the source specifies it |
| Fast prior to procedure | Explain the source's exact food, drink, medicine, and timing instructions; do not supply a generic fasting rule |
| Incur a surcharge / penalty | Have to pay extra money |
| Outpatient appointment | A hospital visit where you go home the same day |
| Personal data | Details about you, like your name and address |
| Statutory right | A right protected by the law |
| Symptoms | Signs that you are unwell |
| Terms and conditions | The rules you agree to |
| Third party | Another person or company |
| Two-factor authentication | A second check to prove it is you, like a code on your phone |

### Idioms and Figures of Speech

Readers may take these literally. Say what the source actually means. If the source gives a date or time, use it instead of a vague phrase.

| Idiom or Figure of Speech | Literal Easy Read Wording |
|---|---|
| At your earliest convenience | As soon as you can, or the date the source gives |
| Bear with us | Please wait |
| Drop us a line | Write to us or email us |
| Flag up | Tell us about |
| Get back to you | Reply to you |
| Give us a ring / give us a call | Phone us |
| Going forward | From now on |
| In due course | Later; give the date if the source says when |
| In the loop | Told what is happening |
| Keep an eye on | Check often |
| On the same page | Agree |
| Peace of mind | Say what the reader will know, without promising a feeling |
| Pop in / pop along | Come to |
| Reach out / touch base | Contact |
| Rule of thumb | Usual rule |
| Under the weather | Unwell |
| Up to speed | Know what is happening |

### Sentence, Punctuation, and Emphasis Patterns

These are the patterns behind the rules in [SKILL.md step 3](./SKILL.md#3-write-clear-easy-read-language). Each one is a default to apply with judgement; the meaning of the source always comes first.

- **One main idea per sentence.** `Bring your letter and arrive 15 minutes early because parking is limited.` becomes `Bring your letter.` / `Arrive 15 minutes early.` / `There are not many parking spaces.` Keep a condition with its action: `If the light is red, wait outside.` stays as one sentence.
- **Active voice.** `Your form will be checked by our team.` becomes `Our team will check your form.`
- **Positive instructions, explicit prohibitions.** `Do not forget your letter.` becomes `Bring your letter.` Keep a real prohibition as **do not**: `Do not eat after 8:30 in the morning.`
- **No double negatives.** `It is not unusual to feel tired.` becomes `It is common to feel tired.` `You cannot come unless you are not ill.` becomes `Do not come if you are ill.`
- **No vague references.** `Send it to the address above.` becomes `Send your form to [repeat the address].` Replace a bare `this` or `it` with the noun when a block could be read on its own: `This change means you can pay online.`
- **Abbreviations and symbols.** `e.g.` → `for example`. `i.e.` → `that means`, or a new sentence. `etc.` → list the items. `approx.` → `about`. `&` → `and`. `N/A` → `does not apply` or `you do not need to fill this in`. `ASAP` → `as soon as you can`. `tel.` → `phone`. `no.` → `number`. Keep `%` when the source uses it, and explain it, such as `12 out of 100 people`.
- **Semicolons.** Split into 2 sentences.
- **Dashes used as punctuation** (`—` or `–` between words). Use a full stop or a comma. Keep dashes in ranges only when they are clear, and prefer words: `9:00 in the morning to 5:00 in the afternoon`.
- **Brackets.** Put the information in its own sentence. Never nest brackets.
- **Slashes.** `and/or` becomes `or` with `or both` when both are allowed. Say each option in words.
- **Ellipses and footnotes.** Remove ellipses. Put footnote information in the text or in **What these words mean**.
- **Emphasis.** Use **bold** sparingly for key words, dates, amounts, and actions. Do not use italics, underlining (except for links), capital letters, or colour alone to show importance.
- **Line and page breaks.** Do not hyphenate words across lines or justify text. Do not split a sentence across a page or column. Keep a number with its unit or time words where possible, such as `£12.50` and `2:30 in the afternoon` (use a non-breaking space in HTML if needed).
- **Lists.** Use a bulleted list for 3 or more parallel items, with one short idea per bullet. Number the steps when the order matters.

---

## 5. Detailed Rules for Numbers, Dates, Times, Money, and Locations

- **Numbers:** Prefer digits (`3`, `14`, `200`). Preserve identifiers and labels readers must recognise, even when they follow another convention.
- **Percentages and statistics:** Preserve exact important figures, including medical risks and research findings. Explain `12%` as `12 out of 100 people` when the source describes people. Explain `75%` as `3 out of 4` when that is an exact equivalent. Preserve the population, period, denominator, and uncertainty; do not replace precise information with “most” or “a few”. Retain exact rates and explain them in context.
- **Large numbers:** Keep important exact amounts. Explain scale if useful without replacing the source quantity with vague wording.
- **Dates:** Prefer `[Day] [Month] [Year]`, with a verified weekday where helpful, e.g., `Tuesday 3 November 2026`. Avoid ambiguous numeric dates and unnecessary ordinals. Flag a conflicting weekday/date for confirmation; do not silently choose one.
- **Times:** Prefer the **12-hour clock** plus time-of-day words, adapting to reader preferences or operational needs:
  - `9:00 in the morning` (not `09:00`)
  - `12:30 in the afternoon` (not `12:30` alone or `noonish`)
  - `4:15 in the afternoon` (not `16:15`)
  - `7:30 in the evening` (not `19:30`)
  - `12 midday` and `12 midnight` rather than `12:00`, `12pm`, or `12am`, which readers often confuse.
- **Money:** Write exact sums clearly (`£25`, `£12.50`, `50p`). Explain payment frequency only when supported by the source.
- **Deadlines and calculations:** Keep exact notice periods and conditions. Do not replace `48 hours before the appointment` with `2 days before` alone. Check arithmetic and label derived times or dates in the editor notes. Seek confirmation for clinical cutoffs and unclear legal counting conventions.
- **Midnight deadlines:** “By midnight on 3 November” can mean the start or the end of that day. Write the last moment and day the reader can act, such as `by 11:59 at night on Tuesday 3 November 2026`, only when the source makes it clear; otherwise flag it for confirmation.
- **Locations and directions:** Avoid abstract compass directions or complex maps. Use recognisable landmarks, room numbers, bus/train stop names, and clear instructions supported by the source (such as *"Go to the main reception desk."*). Keep floor, room, and building names exactly as the signs show them: if the signs say **Level 2**, do not write “Floor 2”.

---

## 6. Imagery and Symbol Specification

### Core Rules

1. **One concept per image:** Each image must match the specific meaning of its adjacent text block.
2. **Consistent reuse:** Reuse an asset ID for the same meaning. If a calendar depicts a specific date, use a different asset when the date changes; visual accuracy takes priority over generic reuse.
3. **Adult and respectful:** Avoid cartoonish stick figures or primary-school aesthetics. Use **Photosymbols** (real-world actors/objects on clean white cutouts), clean real-world photographs, or clear, realistic single-concept illustrations.
4. **Inclusive representation:** Reflect real diversity across age, race, ethnicity, gender, body types, and visible disabilities without stereotyping.
5. **Keep essential text accessible:** Avoid generated lettering and text overlays. Real documents, screenshots, clocks, and charts may contain necessary labels or numbers; verify them and provide the information in accessible text too. Do not ask for a numbered clock or dated calendar while forbidding all numbers in that asset.
6. **Avoid:** Unexplained abstract metaphors, busy backgrounds, and red/green-only meaning without shape cues. Simple charts can help when clearly explained; test whether they improve understanding.

### Standard Reusable Symbol Bank (Starter IDs)

Assign and reuse IDs consistently across a document:

| Suggested Concept | Photosymbols / Search Keywords | Typical Usage |
|---|---|---|
| Document / Letter | `letter`, `envelope`, `paperwork` | "What this is about", "Bring this letter" |
| Calendar / Date | `calendar`, `date`, `appointment` | Appointment dates, deadlines |
| Clock / Time | `clock`, `time`, `watch` | Opening hours, arrival time |
| Hospital / Clinic | `hospital building`, `doctor`, `nurse` | Medical appointments |
| Telephone / Call | `person on phone`, `telephone` | "Who to contact", booking changes |
| Email / Computer | `person using laptop`, `email` | Online portals, email contact |
| Money / Cost | `coins and notes`, `wallet`, `bank card` | Bills, fees, financial support |
| Green tick (Yes / Do) | `green tick`, `thumbs up` | Approved actions, what to do |
| Red cross (No / Do not) | `red cross`, `stop hand` | Warnings, things not to do |
| Question mark / Info | `question mark`, `person asking` | "What these words mean", help |
| Support person / Advocate | `two people talking`, `support worker` | Bringing someone with you |
| Home / Housing | `house`, `front door`, `keys` | Tenancy, home visits |

### Image-Generation Art-Direction Formula (When Generating Assets)

When an image-generation tool is available and requested by the user, build each prompt with this formula:
> `Clean editorial photograph [or clear realistic illustration] of [concrete subject and action, for example "an adult woman smiling while holding a paper appointment letter"], [inclusive natural appearance], centered, plain solid off-white background (#FFFDF5), soft even lighting, uncluttered, adult and respectful tone, [text rule], no logos, no watermarks.`

Choose the `[text rule]` to suit the image:

- **Most images:** `no text, no words, no numbers`.
- **Clocks, calendars, or other images whose meaning depends on numbers:** `clock face with clear numerals showing 2:30, no other text` (or the equivalent). Inspect the generated image: models often draw the wrong time, date, or garbled numerals. Fix or replace any error, and always give the time or date in the text as well.

### Alt Text Rules

- Describe the image's purpose in context concisely; do not enforce a word count or describe details that are not visible. An analogue clock can show `2:30`, but cannot establish “in the afternoon”.
- Use `alt=""` for non-interactive images that add no information beyond adjacent text. In Easy Read this is the usual case, because each picture illustrates the words beside it; descriptive alt would make screen reader users hear the same idea twice. Use meaningful alternatives for informative images and functional labels for image controls. See [W3C image guidance](https://www.w3.org/WAI/tutorials/images/decorative/).
- Record the intended alt text, or the reason for empty alt, in the production pack, so reviewers can check the decision.

---

## 7. HTML/CSS Print-Ready and Accessible Template

Use [`templates/easy-read.html`](./templates/easy-read.html) for Easy Read documents and [`templates/easy-read-form.html`](./templates/easy-read-form.html) for Easy Read forms. Copy the template you need, set `lang` to the document's language, replace every placeholder, add real assets (or remove the contents navigation on short single-page notices), and check the finished output. Semantic HTML and DOM order determine the reading sequence; CSS Grid alone does not make a document accessible. Paper finish is a production choice, not something HTML enforces.

### Accessibility target: WCAG 2.2 Level AAA where it applies

Aim for **Level AAA** on every success criterion that applies to the document, with **Level AA as the minimum**. Easy Read output is well placed for AAA: several AAA criteria (unusual words, abbreviations, reading level) describe what Easy Read already does.

W3C does not recommend requiring AAA as a blanket policy for whole sites, because some content cannot meet every AAA criterion. So check each criterion on the finished output and record it as **met**, **not met** (with the reason and any alternative offered), or **not applicable**. Never claim AAA or AA conformance for output that has not been checked.

| Criterion (AAA) | What it means for Easy Read output | What the templates do |
|---|---|---|
| 1.4.6 Contrast (Enhanced) | Text at least 7:1; large text at least 4.5:1. | Light palette: text 18.54:1, muted 11.0:1, links 9.45:1, visited 10.71:1, errors 7.85:1. Dark palette (`prefers-color-scheme: dark`): text 16.92:1, muted 11.33:1, links 10.17:1, visited 10.25:1, errors 9.35:1. Re-check any colour you change. |
| 1.4.8 Visual Presentation | Lines no wider than 80 characters; not justified; line spacing at least 1.5; paragraph spacing at least 1.5 times line spacing; reader can choose colours; text resizes to 200% without horizontal scrolling. | `70ch` measure, left aligned, `line-height: 1.6`, `1.25em` bottom margin on `<p>`, no pixel root font size, `45em` zoom-safe breakpoint, light/dark modes, and `forced-colors` support. Because Easy Read puts one short sentence per line, check whether strict 2.4em paragraph spacing helps or fragments multi-sentence blocks during review. |
| 1.4.9 Images of Text (No Exception) | Never put words a reader needs inside a picture. Text may appear only as part of a photo with other significant content, such as a real letter, and the information must also be in the text. | Image briefs require text-free pictures except verified clock faces or real-world scenes whose values are also in text. |
| 2.1.3 Keyboard (No Exception) | Everything works with a keyboard. | Skip link, native links, and native form controls only. |
| 2.4.8 Location | In a multi-page or multi-section document, readers can tell where they are. | `<nav class="contents" aria-label="Contents">` in `easy-read.html`; add `Page X of Y` navigation for multi-page web sets. |
| 2.4.9 Link Purpose (Link Only) | Link text alone says where the link goes, such as “Call us on 0161 555 0192” or “Go to the council payment website”. | Example links follow this pattern; `@media print` prints `http` URLs beside link text for paper readers. |
| 2.4.10 Section Headings | Content is organised with headings. | One `h2` per section; no redundant `region` landmark wrappers. |
| 2.4.12 Focus Not Obscured (Enhanced) | Nothing covers the focused element. | No sticky headers or overlays. |
| 2.4.13 Focus Appearance | A solid focus indicator at least 2px thick around the control, with at least 3:1 contrast. | 3px solid outline (`9.45:1` light, `10.17:1` dark), single focus ring via `:has(input:focus-visible)` in the form template. |
| 2.5.5 Target Size (Enhanced) | Controls at least 44 by 44 CSS pixels (inline links in sentences are exempt). | Skip link, choice labels (`min-height: 2.75rem`), and submit button (`min-height: 3rem`) meet 44px minimum height. |
| 3.1.3 Unusual Words | Specialist words are explained. | Bold on first use, explained nearby, semantic `<dl class="er-glossary">` under “What these words mean”. |
| 3.1.4 Abbreviations | Abbreviations are expanded or explained. | Explain on first use in the text. |
| 3.1.5 Reading Level | Content needing more than lower secondary reading ability has a simpler version. | The Easy Read version is that version. Link it from the standard document, and back. |
| 3.1.6 Pronunciation | Where meaning depends on pronunciation, help is given. | Add a pronunciation guide for unfamiliar names or words where needed. |
| 3.2.5 Change on Request | Nothing changes context unless the reader asks. | No automatic redirects, refreshes, or new windows. |
| 3.3.5 Help | Forms give help where it is needed. | Hint text (`aria-describedby`) and plain question wording built into `easy-read-form.html`. |
| 3.3.6 Error Prevention (All) | Readers can check, correct, or confirm answers before they are sent. | `easy-read-form.html` includes an error summary slot and a “Check your answers” submit step; wire it to a confirmation screen on submission. |
| 3.3.9 Accessible Authentication (Enhanced) | Logging in does not depend on remembering or transcribing. | Not applicable to a document. For instructions about logging in, do not tell readers to type codes from memory; allow paste and password managers. |
| 2.2.3–2.2.6, 2.3.2, 2.3.3 | No time limits, interruptions, flashing, or motion triggered by interaction. | No scripts, animation, or timers, plus `prefers-reduced-motion: reduce`. |
| 1.2.6–1.2.9, 1.4.7 | Video or audio has sign language, extended audio description, a full text alternative, and speech without loud background sound. | Not applicable unless media is added. If it is, provide sign language interpretation (such as BSL) and a transcript. |

Print and PDF output are not web pages, but apply the same visual targets (contrast, spacing, measure, no images of text) and check tagged PDF structure if a PDF is delivered.

### Template defaults

- Uses natural CSS box sizing (`width: auto` with flex-column inputs in forms) and never sets a pixel font size on `html` on screen, respecting the reader's browser text size.
- Supports both light and dark colour schemes (`prefers-color-scheme: dark`), `prefers-contrast: more`, `forced-colors: active`, and `prefers-reduced-motion: reduce`.
- Uses a zoom-safe `45em` breakpoint for stacking `.er-row` to a single column, and breaks long strings (web addresses, emails, reference numbers) only where needed.
- Uses `alt=""` by default, because Easy Read pictures normally repeat the words beside them; add descriptive `alt` text if a picture gives information not in the adjacent text.
- Keeps headings with the block that follows them, keeps each picture and its words on the same printed page, prints web link URLs after link text, preserves `<textarea>` answers on print, and sets `html { font-size: 12pt }` in `@media print` so body (`16pt`), footer (`14pt`), and page numbers (`14pt`) stay legible.

### Checks on the finished output

- Keyboard: skip link, every link, and every control can be reached and used, in a logical order, with a single clear focus indicator.
- Contrast: measure every text and focus colour pair you changed in both light and dark modes.
- Structure: one `h1`, headings in order, `<header>`/`<nav>`/`<main>`/`<footer>` landmarks, semantic `<dl>` glossary, `lang` set.
- Images: alternatives are correct for purpose; no words inside pictures; real image files linked cleanly.
- Reflow: no horizontal scrolling at 320 CSS pixels, 200% browser font resize, or 400% zoom; text spacing overrides do not clip text.
- Print/PDF: inspect every rendered page for clipping, picture/words pairing, printed URLs, preserved form entries, breaks, and page numbers.

---

## 8. Co-Production and User-Testing Protocol

For publication work, **retain draft status until factual accuracy and understanding have been checked by people**. Record who reviewed it, what changed, and any unresolved issues:

1. **Expert factual check (Accuracy):**
   - A subject-matter expert compares the Easy Read draft side by side against the source document.
   - Verify every date, time, sum of money, dose, deadline, phone number, legal right, and consequence.
   - Resolve any `[Add ...]` placeholders and confirm no vital caveats were lost when fluff was removed.

2. **Co-production testing with people with a learning disability:**
   - Involve intended readers with a learning disability, including a relevant self-advocacy or co-production group where useful. Choose participation appropriate to the document and readers; a fixed headcount does not guarantee understanding. Testing with even a small group usually reveals most wording and picture problems; include more people, or more rounds, for high-stakes documents and varied audiences. Value and pay people fairly for their expertise and time.
   - Provide the draft in an accessible format (large matte print or clean digital view; offer someone to read aloud if helpful, without steering answers).
   - Ask **concrete comprehension questions** rather than *"Is this easy?"* (people often say "yes" to be polite):
     - *"What is this letter asking you to do?"*
     - *"When and where do you need to go?"*
     - *"What happens if you cannot go?"*
     - For each condition, ask about both outcomes, such as *"What happens if you call us but cannot pay yet?"*
     - *"Show me any picture or word that felt confusing or did not match."*

3. **Iterate and sign off:**
   - Investigate hesitation, confusion, or discomfort and revise the relevant wording, image, or layout. Retest meaningful changes, especially safety instructions and reader actions.
   - Only remove the **Draft** banner once both factual accuracy and co-production checks pass.

---

## 9. Output Templates

Use only the sections the task needs. The reader draft and editorial material should be separate files or clearly separated sections. A placeholder is a request for an asset, not a completed illustration.

### Reader draft

```markdown
> Draft. This version needs people to check it.

# [Clear title]

## [What the reader needs to know or do]

[Picture to add: a concrete description, or insert the actual image here.]

[Short sentence.]

[Related sentence, keeping any condition clear.]
```

A useful default order is: title, **What this is about**, the main sections in the order the reader needs them, **What these words mean**, and **Who to contact**. Add a glossary and contact details only when useful and supported by the source. Add contents when readers need to find their way, for example in a document with 4 or more sections or more than 4 pages. With actual images, write context-appropriate alt text in the image markup. Do not print production IDs or generation prompts in the reader draft.

### Production pack (when needed)

```markdown
# Production notes — for editors

## Image briefs and vocabulary

- IMG-01: [Concept.]
  - Used in: [Every reader section or block that shows this image.]
  - Keywords: [Search terms.]
  - Brief: [Subject, action, background, and any verified labels needed.]
  - Alternative text: [Purpose in context, or empty alt with reason.]
  - Asset status: [Missing, sourced with licence, generated and inspected.]
- Vocabulary: [Each essential term and the one explanation used for it everywhere.]

## Accuracy and omissions

| Source statement/location | Rewritten section/block | Check or unresolved issue |
|---|---|---|
| [Important fact or condition] | [Where the reader can find it] | [Compared, derived, or needs confirmation] |

- Missing details: [Placeholders or conflicts to resolve.]
- Significant omissions or explanations added: [What changed and why.]

## Review and production checks

- Factual review: [Pending, or reviewer and outcome.]
- Reader testing: [Pending, or participants, findings, and revisions.]
- Layout/accessibility: [Checks actually performed and remaining work. For HTML or PDF, list each applicable WCAG 2.2 AAA criterion as met, not met (with reason), or not applicable.]
- Ask: [Concrete question about what to do, when, or what a choice means.]
```

Keep image information in this one list; do not repeat it in a separate consistency table. For a short, low-stakes notice, one brief editor note may cover image status and pending review. Do not imply that a checklist, model self-audit, or fixed participant count establishes understanding or accessibility conformance.

---

## 10. Special Cases

### Difficult or distressing news

Examples include a diagnosis, a death, an eviction, a safeguarding concern, debt, or a refused application.

- Put the news in the first block after the title. Do not make the reader search for it.
- Use plain words such as **died**, **cancer**, or **you must leave your home**, not euphemisms such as “passed away”, “a growth”, or “vacate the property”. Follow a known personal preference if the user gives one.
- Do not add reassurance the source does not give, such as “it does not hurt” or “everything will be fine”.
- Say what happens next, who can help, and whether the reader can bring a support person, when the source gives this. If it does not, add a placeholder and recommend support information to the editor.
- Choose calm pictures that show the situation or the next action. Avoid frightening or dramatic images, and avoid worried faces as a shorthand for warnings.
- In the editor note, suggest that serious news is shared in person where possible, with the Easy Read document as support. Do not tell the reader this unless the source does.

### Forms

- Ask one question per block, written as a direct question.
- Say which questions are optional. Do not make a question look required when it is not.
- Show answer choices as labelled tick boxes. Add “I do not know” only if the source accepts it.
- Use write-in boxes large enough for handwriting, not blank lines. Use labelled inputs for digital forms, with help inside the question.
- Explain what signing means before a signature box, using only what the source supports.
- End with what to do with the finished form: where to send it, how, and by when.
- For digital forms, explain errors in words next to the question, and let readers check and change answers before sending.

### Consent and legally significant documents

- Do not present the Easy Read version as the authoritative text unless the source says so. Where the source supports it, say which document it accompanies, such as “This is an Easy Read guide to your tenancy agreement”.
- Flag for the editor which version is legally binding and that legal or clinical review is required.
- For consent, check that the source tells the reader what they are agreeing to, that they can say no, that they can change their mind later, and what happens if they say no. Report any missing element as a gap; do not invent it.
- Do not assume a reader cannot make their own decisions, and do not state capacity or legal rules the source does not give.

### Other languages and national standards

- Follow the target language's own Easy-to-Read guidance rather than translating these English rules. Examples include **Leichte Sprache** (German), **FALC — Facile à lire et à comprendre** (French), and **Lectura Fácil** (Spanish). Some have specific conventions, such as the middle dot that Leichte Sprache uses to split long compound words (`Bundes·tag`).
- Use the reader's local date, time, number, and currency formats.
- Translate first for meaning, then make it easy to read; check the result with readers who speak the language.
- Do not add the **European Easy-to-Read logo** (Inclusion Europe) unless the organisation confirms it may use it. Its rules require following the European standards and checking by people with intellectual disabilities.
