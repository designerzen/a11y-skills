# Make Easy to Read — Reference Guide

This reference document supports [`SKILL.md`](./SKILL.md) with the research foundations, standards, extended plain-word replacements, visual specifications, a print-ready accessible HTML/CSS template, and the co-production testing protocol.

---

## 1. Origins, Standards, and Co-Creator Alignment

### Mencap Easy Read Standards
Mencap (<https://www.mencap.org.uk/easy-read>) is a UK charity supporting people with a learning disability. Its flagship accessible communication guides — ***Make it Clear*** and ***Am I making myself clear?*** — define the core UK standard for Easy Read:
- Short, clear sentences with **one idea per sentence**
- Everyday language, active voice, and direct address
- Supporting images placed consistently next to the text they explain (on the left)
- Clean sans-serif typography at **14pt–16pt** or larger, left-aligned, with high contrast on matte paper
- Mandatory **involvement and checking with people who have a learning disability** before publication

### Mencap & Google DeepMind Easy Read Co-Creator Tool
Developed jointly by **Google DeepMind** and **Mencap** alongside people with lived experience of learning disabilities (inspired by Sarah, Ali, and Danny Cowen-Rivers), the **Easy Read Co-Creator Tool** addresses a major real-world bottleneck:
- **The barrier:** Traditional Easy Read production requires specialist expertise, can cost £100–£200 per page, and often takes weeks. As a result, nearly half of people with a learning disability report missing vital appointments, bills, or opportunities because information is inaccessible.
- **What the AI co-creator does:** Uses Gemini-class language and multimodal reasoning to turn complex source documents into structured, standardised Easy Read drafts paired with visual briefs/illustrations in minutes rather than weeks.
- **The human-in-the-loop safeguard:** The tool is explicitly a **co-creator**, not an autonomous publisher. Every AI-generated draft must be checked for factual accuracy by human editors and tested/approved by people with a learning disability before it is shared.

This skill replicates that exact **outcome and safeguard model** inside portable Agent Skills environments.

### Complementary International & UK Standards
- **Inclusion Europe — *Information for All*:** European standard for Easy-to-Read (ETR); reinforces one sentence per line, zero hyphenation across lines, no footnotes, digits for all numbers, consistent terminology, and mandatory user checking.
- **UK Government / Department of Health — *Making written information easier to understand for people with learning disabilities*** and **NHS Accessible Information Standard (DCB1605):** Legal and public-sector duty under the UK Equality Act 2010 to provide accessible formats, clear chunking, and Photosymbols/real photography.
- **CHANGE & UK Association for Accessible Formats (UKAAF):** UK standards on accessible print, matte finishes, contrast, and respectful adult representation.
- **W3C WAI Cognitive and Learning Disabilities Accessibility Task Force (COGA):** Digital guidance for clear structure, consistent navigation, literal language, and multi-modal support.

---

## 2. Audience and Terminology Note

- **UK vs International terminology:** In the UK (including Mencap and the NHS), **"learning disability"** means a lifelong reduced ability to understand new or complex information, learn new skills, and cope independently (different from specific learning difficulties such as dyslexia). Internationally, this is commonly called **"intellectual disability"** or **"developmental disability"**.
- **Social Model alignment:** Consistent with the [`social-model-of-disability`](../social-model-of-disability/SKILL.MD) skill in this repository, Easy Read treats inaccessible writing and dense layout as **societal barriers** to remove — never as deficits in the reader.
- **Universal design ("curb-cut effect"):** While Easy Read is designed specifically with and for people with a learning disability, it also directly helps:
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
| **Sentence length** | Typically 15–20 words | **8–15 words**, strictly **one idea per sentence** |
| **Line layout** | Standard paragraphs | **One sentence per line**; 1–3 sentences per visual chunk |
| **Images** | Optional | **Required** beside every text block on the **left** |
| **Contractions** | Often allowed (*don't*, *you'll*) | **Avoided** (*do not*, *you will*) |
| **Numbers** | Words for 1–9 often used | **Digits always** (`1`, `5`, `12`) |
| **Times & dates** | 24h or 12h; `14/05/26` common | **12-hour clock** (`2:30 in the afternoon`); full dates (`Monday 14 May 2026`) |
| **Typography** | Standard body sizes (11–12pt) | **14pt–16pt minimum** sans-serif, left-aligned, **bold** only for emphasis |
| **Bureaucratic context** | Condensed | **Stripped out** unless needed for action or rights |
| **Validation** | Editorial proofreading | **Human accuracy check + co-production review with people with a learning disability** |

---

## 4. Extended Plain-Word and Phrase Replacements

Use the exact same replacement every time a concept appears in a document.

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
| Consult / consultation | Ask people what they think |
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
| Discharge (from hospital) | Leaving hospital to go home |
| Fast prior to procedure | Do not eat before your test |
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

- **Numbers:** Always write digits (`3`, `14`, `200`). Never write *three* or *fourteen*. Avoid Roman numerals (*Chapter IV* → `Part 4`).
- **Percentages and statistics:** Replace `75%` with `3 out of 4 people` or `most people`. Replace `12%` with `about 1 in 10 people` or `a few people`. Keep percentages only if an exact statutory/financial rate is legally required (and explain what it means in real money, e.g., `£5 extra for every £100 you owe`).
- **Large numbers:** Avoid vague millions where possible; explain scale in concrete terms (`a lot of money`, `many people`). When an exact figure matters (such as a grant or fine), keep the digit clear (`£150`).
- **Dates:** Write `[Weekday] [Day] [Month] [Year]`, e.g., `Tuesday 3 November 2026`. Never use numeric slashes (`03/11/26` — ambiguous between UK and US formats) and never use ordinals (`3rd`).
- **Times:** Always use the **12-hour clock** plus time-of-day words:
  - `9:00 in the morning` (not `09:00`)
  - `12:30 in the afternoon` (not `12:30` alone or `noonish`)
  - `4:15 in the afternoon` (not `16:15`)
  - `7:30 in the evening` (not `19:30`)
  - `12:00 at night (midnight)` and `12:00 in the day (midday)` to avoid confusion.
- **Money:** Write exact sums clearly (`£25`, `£12.50`, `50p`). Explain whether a payment is one-off, weekly, or monthly.
- **Locations and directions:** Avoid abstract compass directions or complex maps. Use recognisable landmarks, room numbers, floor levels, bus/train stop names, and clear instructions (such as *"Go to the main reception desk. Tell the receptionist your name."*).

---

## 6. Imagery and Symbol Specification

### Core Rules
1. **One concept per image:** Each image must match the specific meaning of its adjacent text block.
2. **Consistent reuse:** Once `IMG-04` is assigned to "Calendar / Date", reuse `IMG-04` every time a date block appears in the same document.
3. **Adult and respectful:** Avoid cartoonish stick figures or primary-school aesthetics. Use **Photosymbols** (real-world actors/objects on clean white cutouts), clean real-world photographs, or clear, realistic single-concept illustrations.
4. **Inclusive representation:** Reflect real diversity across age, race, ethnicity, gender, body types, and visible disabilities without stereotyping.
5. **No text inside images:** Never embed text, speech bubbles, labels, or watermarks inside the image itself. Text belongs in the right-hand text column so screen readers and translation tools can access it and contrast stays high.
6. **Avoid:** Abstract metaphors (lightbulbs for "ideas", scales for "justice" without context), busy backgrounds, pie charts, line graphs, and red/green-only meaning without shape cues.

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
- Write 5–15 words describing what is **actually visible** in the image (e.g., `"A clock showing 2:30 in the afternoon."` or `"A doctor talking with an adult patient."`).
- Do not repeat the entire adjacent paragraph in `alt` text.

---

## 7. HTML/CSS Print-Ready and Accessible Template

Use this self-contained template when generating HTML / printable Easy Read documents. It uses semantic HTML5 and CSS Grid (rather than HTML `<table>` for page layout) so screen readers read `image -> text` naturally, supports high contrast, enforces left alignment and no hyphenation, and prints cleanly on matte A4 paper.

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
      grid-template-columns: 11rem 1fr;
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

Consistent with Mencap's Golden Rule and the Mencap & Google DeepMind Easy Read Co-Creator safeguards, **no AI-generated Easy Read document is finished until it passes human and lived-experience checks**:

1. **Expert factual check (Accuracy):**
   - A subject-matter expert compares the Easy Read draft side by side against the source document.
   - Verify every date, time, sum of money, dose, deadline, phone number, legal right, and consequence.
   - Resolve any `[Add ...]` placeholders and confirm no vital caveats were lost when fluff was removed.

2. **Co-production testing with people with a learning disability:**
    - Involve **3 to 5 people with a learning disability** (or a local self-advocacy / Mencap / RIX co-production group). Value and pay people fairly for their expertise and time.
   - Provide the draft in an accessible format (large matte print or clean digital view; offer someone to read aloud if helpful, without steering answers).
   - Ask **concrete comprehension questions** rather than *"Is this easy?"* (people often say "yes" to be polite):
     - *"What is this letter asking you to do?"*
     - *"When and where do you need to go?"*
     - *"What happens if you cannot go?"*
     - *"Show me any picture or word that felt confusing or did not match."*

3. **Iterate and sign off:**
   - Replace any word, sentence, or picture that caused hesitation, confusion, or discomfort.
   - Only remove the **Draft** banner once both factual accuracy and co-production checks pass.
