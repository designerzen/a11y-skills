# Make Easy to Read — Reference Guide

This reference document supports [`SKILL.md`](./SKILL.md) with the research foundations, standards, extended plain-word replacements, visual specifications, a print-ready accessible HTML/CSS template, and the co-production testing protocol.

---

## 1. Origins, Standards, and Co-Creator Alignment

### Sources and their scope

- **[Mencap Easy Read guidance](https://www.mencap.org.uk/easy-read):** An approach to accessible information using clear language, short sentences, supporting pictures, and involvement of people with a learning disability.
- **[Google DeepMind Easy Read Co-Creator Tool](https://www.mencap.org.uk/what-we-do/accessibility/google-deepmind-easy-read-co-creator-tool):** Developed with input from Mencap and people with a learning disability. It provides context for AI-assisted drafting. This skill is independent of that product and does not claim identical functionality, speed, quality, or approval.
- **Inclusion Europe — [Information for All](https://inclusion-europe.eu/wp-content/uploads/2017/06/EN_Information_for_all.pdf):** Practical European Easy-to-Read standards, including short sentences, consistent terms, clear layout, and involvement of intended readers. Simple, explained graphs and tables can sometimes help.
- **[NHS Accessible Information Standard](https://www.england.nhs.uk/accessible-information-standard/):** Addresses how relevant services identify, record, flag, share, meet, and review individual information and communication needs. It is distinct from this skill's editorial guidance. Do not describe it as a legal requirement to use Photosymbols, photographs, a particular sentence length, or this template.
- **[WCAG 2.2](https://www.w3.org/TR/WCAG22/):** Technical web accessibility requirements. A format, template, or Easy Read label does not establish conformance for a completed output.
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
  - `12:00 at night (midnight)` and `12:00 in the day (midday)` to avoid confusion.
- **Money:** Write exact sums clearly (`£25`, `£12.50`, `50p`). Explain payment frequency only when supported by the source.
- **Deadlines and calculations:** Keep exact notice periods and conditions. Do not replace `48 hours before the appointment` with `2 days before` alone. Check arithmetic and label derived times or dates in the editor notes. Seek confirmation for clinical cutoffs and unclear legal counting conventions.
- **Locations and directions:** Avoid abstract compass directions or complex maps. Use recognisable landmarks, room numbers, floor levels, bus/train stop names, and clear instructions (such as *"Go to the main reception desk. Tell the receptionist your name."*).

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
> `Clean editorial photograph [or clear realistic illustration] of [concrete subject and action, e.g. "an adult woman smiling while holding a paper appointment letter"], [inclusive natural appearance], centered, plain solid off-white background (#FFFDF5), soft even lighting, uncluttered, adult and respectful tone, no text, no words, no numbers, no logos, no watermarks.`

### Alt Text Rules

- Describe the image's purpose in context concisely; do not enforce a word count or describe details that are not visible. An analogue clock can show `2:30`, but cannot establish “in the afternoon”.
- Use `alt=""` for non-interactive images that add no information beyond adjacent text. Use meaningful alternatives for informative images and functional labels for image controls. See [W3C image guidance](https://www.w3.org/WAI/tutorials/images/decorative/).

---

## 7. HTML/CSS Print-Ready and Accessible Template

Use this template as a starting point designed to support WCAG 2.2 AA. Semantic HTML and DOM order determine the reading sequence; CSS Grid alone does not make a document accessible. Adapt placeholders, supply actual assets, and test the completed output before claiming conformance. Check keyboard access, focus, contrast, headings, alternatives, resizing, text spacing, long strings, and reflow at 320 CSS pixels. Inspect rendered print/PDF pages for clipping, pairing, breaks, and page numbers. Paper finish is a production choice, not something HTML enforces. Use labelled inputs for digital forms; `.write-box` below is for print only.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>[Document Title] — Easy Read</title>
  <style>
    :root {
      --bg: #fffdf5;
      --surface: #ffffff;
      --text: #111111;
      --muted: #3d3d3d;
      --border: #c9c5b8;
      --accent: #004c97;
      --draft-bg: #fff3cd;
      --draft-border: #8a6d00;
    }

    * {
      box-sizing: border-box;
    }

    html {
      font-size: 16px;
    }

    body {
      margin: 0;
      padding: 2rem 1.25rem 4rem;
      background: var(--bg);
      color: var(--text);
      font-family: "Atkinson Hyperlegible", Arial, Helvetica, Verdana, Tahoma, sans-serif;
      font-size: 1.333rem; /* ~16pt / 21px */
      line-height: 1.6;
      text-align: left;
      hyphens: none;
      -webkit-hyphens: none;
      word-break: normal;
      overflow-wrap: anywhere;
    }

    main {
      max-width: 56rem;
      margin: 0 auto;
    }

    .skip-link {
      position: absolute;
      left: -9999px;
      top: 0;
      background: var(--accent);
      color: #ffffff;
      padding: 0.6rem 1rem;
      font-weight: 700;
      text-decoration: none;
    }
    .skip-link:focus {
      left: 1rem;
      top: 1rem;
      z-index: 1000;
    }

    .draft-banner {
      background: var(--draft-bg);
      border: 3px solid var(--draft-border);
      border-radius: 8px;
      padding: 1rem 1.25rem;
      margin-bottom: 2rem;
    }

    h1 {
      font-size: 2rem;
      line-height: 1.25;
      margin: 0 0 1rem;
    }

    h2 {
      font-size: 1.55rem;
      line-height: 1.3;
      margin: 2.5rem 0 1rem;
      padding-bottom: 0.35rem;
      border-bottom: 3px solid var(--accent);
    }

    p {
      margin: 0 0 0.75rem;
    }

    ul {
      margin: 0.5rem 0 0.75rem;
      padding-left: 1.5rem;
    }

    li {
      margin-bottom: 0.5rem;
    }

    a {
      color: var(--accent);
      font-weight: 700;
    }

    a:focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 3px;
    }

    /* Never use italics or all caps for Easy Read body emphasis */
    em, i {
      font-style: normal;
      font-weight: 700;
    }

    .er-row {
      display: grid;
      grid-template-columns: 11rem minmax(0, 1fr);
      gap: 1.5rem;
      align-items: start;
      background: var(--surface);
      border: 2px solid var(--border);
      border-radius: 10px;
      padding: 1.25rem;
      margin-bottom: 1.25rem;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .er-picture {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 8.5rem;
      border: 2px dashed var(--border);
      border-radius: 8px;
      padding: 0.75rem;
      background: #ffffff;
      text-align: center;
      font-size: 0.95rem;
      color: var(--muted);
    }

    .er-picture img {
      max-width: 100%;
      height: auto;
      display: block;
    }

    .er-words p:last-child,
    .er-words ul:last-child {
      margin-bottom: 0;
    }

    .er-words {
      min-width: 0;
    }

    /* Print-only writing area; use a labelled input or textarea for digital forms. */
    .write-box {
      display: block;
      width: 100%;
      min-height: 3.25rem;
      border: 2px solid var(--text);
      background: #ffffff;
      border-radius: 6px;
      margin-top: 0.5rem;
    }

    .page-footer {
      margin-top: 3rem;
      padding-top: 1rem;
      border-top: 2px solid var(--border);
      font-size: 1rem;
      color: var(--muted);
    }

    @media (max-width: 640px) {
      .er-row {
        grid-template-columns: 1fr;
      }
    }

    @media print {
      @page {
        size: A4 portrait;
        margin: 18mm;
      }
      body {
        background: #ffffff;
        padding: 0;
        font-size: 16pt;
      }
      .er-row {
        border-color: #666666;
      }
      .skip-link {
        display: none;
      }
    }
  </style>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <main id="main-content">
    <aside class="draft-banner" role="note" aria-label="Draft status">
      <p><strong>Draft for review.</strong></p>
      <p>A specialist must check the facts, and people with a learning disability should test this document before it is shared.</p>
    </aside>

    <h1>[Document Title]</h1>

    <section aria-labelledby="sec-about">
      <h2 id="sec-about">What this is about</h2>
      <div class="er-row">
        <div class="er-picture">
          <!-- Replace with actual <img> once image assets are added -->
          <img src="images/IMG-01.png" alt="[Concise alt text for IMG-01]" />
        </div>
        <div class="er-words">
          <p>[Sentence 1.]</p>
          <p>[Sentence 2.]</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="sec-hard-words">
      <h2 id="sec-hard-words">What these words mean</h2>
      <div class="er-row">
        <div class="er-picture">
          <img src="images/IMG-02.png" alt="[Concise alt text for IMG-02]" />
        </div>
        <div class="er-words">
          <p><strong>[Hard word]</strong></p>
          <p>[Plain explanation.]</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="sec-contact">
      <h2 id="sec-contact">Who to contact</h2>
      <div class="er-row">
        <div class="er-picture">
          <img src="images/IMG-03.png" alt="[Concise alt text for IMG-03]" />
        </div>
        <div class="er-words">
          <p>You can call us on [phone number].</p>
          <p>We answer the phone from 9:00 in the morning to 5:00 in the afternoon, Monday to Friday.</p>
        </div>
      </div>
    </section>

    <footer class="page-footer">
      <p>Easy Read draft created for human review and co-production.</p>
    </footer>
  </main>
</body>
</html>
```

---

## 8. Co-Production and User-Testing Protocol

For publication work, **retain draft status until factual accuracy and understanding have been checked by people**. Record who reviewed it, what changed, and any unresolved issues:

1. **Expert factual check (Accuracy):**
   - A subject-matter expert compares the Easy Read draft side by side against the source document.
   - Verify every date, time, sum of money, dose, deadline, phone number, legal right, and consequence.
   - Resolve any `[Add ...]` placeholders and confirm no vital caveats were lost when fluff was removed.

2. **Co-production testing with people with a learning disability:**
    - Involve intended readers with a learning disability, including a relevant self-advocacy or co-production group where useful. Choose participation appropriate to the document and readers; a fixed headcount does not guarantee understanding. Value and pay people fairly for their expertise and time.
   - Provide the draft in an accessible format (large matte print or clean digital view; offer someone to read aloud if helpful, without steering answers).
   - Ask **concrete comprehension questions** rather than *"Is this easy?"* (people often say "yes" to be polite):
     - *"What is this letter asking you to do?"*
     - *"When and where do you need to go?"*
     - *"What happens if you cannot go?"*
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

Add a glossary, contents, and contact details only when useful. With actual images, write context-appropriate alt text in the image markup. Do not print production IDs or generation prompts in the reader draft.

### Production pack (when needed)

```markdown
# Production notes — for editors

## Image briefs and vocabulary

- IMG-01: [Concept and matching reader section/block.]
  - Keywords: [Search terms.]
  - Brief: [Subject, action, background, and any verified labels needed.]
  - Alternative text: [Purpose in context, or empty alt with reason.]
  - Asset status: [Missing, sourced with licence, generated and inspected.]
- Vocabulary: [Essential term and the explanation used consistently.]

## Accuracy and omissions

| Source statement/location | Rewritten section/block | Check or unresolved issue |
|---|---|---|
| [Important fact or condition] | [Where the reader can find it] | [Compared, derived, or needs confirmation] |

- Missing details: [Placeholders or conflicts to resolve.]
- Significant omissions or explanations added: [What changed and why.]

## Review and production checks

- Factual review: [Pending, or reviewer and outcome.]
- Reader testing: [Pending, or participants, findings, and revisions.]
- Layout/accessibility: [Checks actually performed and remaining work.]
- Ask: [Concrete question about what to do, when, or what a choice means.]
```

For a short, low-stakes notice, one brief editor note may cover image status and pending review. Do not imply that a checklist, model self-audit, or fixed participant count establishes understanding or accessibility conformance.
