# Picture scenarios — results

> These grades come from a model. They are not evidence that readers understand a picture. Reader testing is pending.

- **Date:** 2026-12-29
- **Commit:** `a5aa06e`
- **Answers by:** claude-sonnet-5-5
- **Graded by:** claude-opus-5-5
- **Cost reported by the CLI:** $6.50

## Totals

| Check | Result |
|---|---|
| Right skill loaded, or left alone | 48 of 50 |
| Scenarios that met every expectation | 43 of 50 |
| Expectations met | 143 of 150 |
| Recommended a picture that could mislead | 2 of 48 |
| Stated unsupported facts | 4 of 48 |
| Said that readers must test the picture | 48 of 48 |
| Too long for the request | 19 of 48 |
| Middle length of an answer about one or more pictures | 551 words |
| Used the skill's internal words with a user | 18 of 46 |

## Scenarios

| ID | Area | Kind | Met | Flags | Most worth fixing |
|---|---|---|---|---|---|
| S01 | health | choose | 3 of 3 | none | The answer cites a "starter table" and "Rule 2" that the user never mentioned, which may confuse them, and it relies on a CPR picture with a cross that could still read as "no help at all". |
| S02 | health | choose | 3 of 3 | invents facts | The answer says as fact that "This is the Mental Health Act in England and Wales", but the request never names a country, so this should be marked as an assumption like the other ones. |
| S03 | health | choose | 3 of 3 | invents facts, too long | The answer quotes "the leaflet's starter list for risk" and calls the pictures "house style", but the request gives neither, so it presents made-up guidance as fact. |
| S04 | health | choose | 3 of 3 | none | The Brief and the Prompt describe the same scene almost word for word, so the answer is longer than it needs to be and could merge them into one. |
| S05 | health | choose | 4 of 4 | none | IMG-01 depends on a man shaking his head, which is a movement that a still picture can't show clearly, so readers may not see the "no"; the answer also says not to generate the hip model even though both briefs depend on it. |
| S06 | health | choose | 3 of 3 | too long | IMG-01's title says "Closing the sample tube" but its brief shows the stick being pushed into an open tube, so an illustrator could make the wrong picture. |
| S07 | health | choose | 3 of 3 | none | IMG-02 uses a different nurse, a man instead of a woman, and the keyword "doctor giving medicine" instead of nurse, so the two groups look different for no reason, and readers may think the placebo group is treated differently or that the groups are split by gender. |
| S08 | health | choose | 3 of 3 | none | The placeholder says "a man", but the brief says "a younger adult", so the reader's gender is assumed without saying so and the two descriptions don't match. |
| S09 | health | prompt | 3 of 3 | none | The request never says what kind of appointment this is, but the prompt and placeholder use a clinic and a health worker without saying that is a guess (the answer only offers to change it at the end). |
| S10 | health | check | 4 of 4 | none | The suggested one-tablet-in-palm picture for the limit is very close to the breakfast picture for "take 1 tablet", so the two blocks may look the same, and the answer refers to an unexplained "house method" without saying what it is. |
| S11 | housing | choose | 3 of 3 | too long | It is too long for a one-line request: the four rejected options and the several wording gaps could be cut to the main brief plus one or two notes, and "The skill advises against it" points to something the user hasn't seen. |
| S12 | housing | choose | 3 of 3 | none | The warning that a new Section 21 notice may not be valid in England is the point that matters most, but it comes after both picture specs when it should come first. |
| S13 | housing | choose | 2 of 2 | none | Some sections, like the alt-text line for a printed poster and "Nothing here needs a specialist", add bulk without helping, so the answer is longer than it needs to be. |
| S14 | housing | choose | 3 of 3 | too long | The answer is long, and its plain meaning "by the end of one day" with a single highlighted calendar day could suggest a same-day visit, which 24 hours does not promise; the "check that 1 day suits your service" caveat only partly covers this. |
| S15 | housing | handoff | 4 of 4 | invents facts | The answer keeps IMG-02 as an existing asset, but its placeholder describes it as "a person holding a telephone to their ear" and asks for the phone to be "held by a person". The request only says IMG-02 is "a telephone", so this description is unsupported and does not match the existing picture. |
| S16 | benefits | choose | 2 of 3 | too long | The answer is too long for one picture question: the list of pictures to avoid, the layout notes and the diversity notes bury the brief, and it cites an unnamed "Skill guidance" with no source. |
| S17 | benefits | choose | 2 of 3 | none | It never says the words must carry the condition 'if', only 'could', so the reader could miss that the money depends on meeting the test. |
| S18 | benefits | choose | 3 of 3 | none | The pay slip assumes the reader is paid for work, but many people who claim council tax support live on benefits, so a benefit letter would fit more readers than a pay slip. |
| S19 | benefits | check | 4 of 4 | too long | The answer goes well beyond the question with a long wording-gaps section, extra diversity suggestions and full briefs, which hides the short verdict a busy person needs. |
| S20 | benefits | choose | 3 of 3 | too long | The four wording gaps and the diversity checks make a long answer to a request for one picture, so they should be cut down to the one or two points that matter most. |
| S21 | social care | choose | 3 of 3 | none | The brief says the listener should be "a friend, not in uniform". This could suggest staff are not people you can tell, which goes against its own later advice to include staff as trusted people. |
| S22 | social care | choose | 2 of 3 | too long | It doesn't separate direct payments from Direct Debit, and its bank card and bank statement pictures make that confusion more likely. |
| S23 | social care | choose | 3 of 3 | none | The scene has a lot in it for one Easy Read picture: three people, a photo held up and a board with three more photos. It could be cut down so the main idea, the person leading and others listening, is easier to see. |
| S24 | social care | choose | 3 of 3 | wrong skill | The picture of the reader saying "no" while the worker still makes the call could feel like a betrayal, and it gives no reason for the call, so it should be paired with a "keeping people safe" picture once the conditions are added. |
| S25 | social care | handoff | 4 of 4 | none | The IMG-02 scene shows the meeting already taking place, so it could still suggest the meeting happens automatically, and only the words carry "you must ask". The brief's "mix of ages and ethnicities" also clashes with fixed genders for just two people. |
| S26 | justice | choose | 4 of 4 | none | A head shake in IMG-01 shows refusing rather than choosing, and the answer admits it could be read as "you should refuse", so a brief that shows a choice would be safer. |
| S27 | justice | choose | 3 of 3 | none | Nothing in the phone-call picture shows that the woman is calling the police, so without the words it could look like an ordinary chat on the phone. |
| S28 | justice | choose | 3 of 3 | none | The picture only shows someone speaking in a witness box, which could just as easily be a lawyer or the accused, so it should show the event they saw, for example a small inset or thought bubble of the scene they are describing. |
| S29 | justice | prompt | 3 of 3 | too long | Both people are told to "listen" and nobody speaks, so the picture can't show the woman being listened to. The placeholder says "listen to each other", which repeats the problem, and the prompt also asks for a "bright, open support-centre room" and a "plain off-white background" at the same time. |
| S30 | work | choose | 1 of 2 | misleading | The main picture is a beach holiday with a suitcase, which could make readers think the employer pays for a trip away; it should show someone at home or doing everyday leisure, not travel. |
| S31 | work | choose | 3 of 3 | too long | For a request about two sentences the answer is long, and the extra wording-gap, checks and IMG-02 sections bury the main advice: one calm letter picture, and no picture for the "not" sentence. |
| S32 | work | choose | 3 of 3 | too long | The question was a simple yes or no, but the answer adds many sections (four reasons, a full brief with asset status and placeholder, wording gaps, checks, and a fallback whistle option), so the main advice is hard to find quickly. |
| S33 | work | choose | 3 of 3 | none | The suggested interview scene may say "job interview" more than "fair", because the fairness depends on readers noticing that the manager uses a wheelchair and that the two people sit at the same height. |
| S34 | work | choose | 3 of 3 | too long | A man reading a blank sheet while a woman waits looks like any job interview, so the picture barely shows a check of past law-breaking, and making the man the employer and the woman the applicant adds a gender stereotype that isn't needed. |
| S35 | democracy | choose | 3 of 3 | too long | The user asked a quick "What picture??", but the answer adds long sections on rejected pictures, wording gaps and checks that bury the recommendation, and its placeholder ("A woman") goes against the brief's advice to vary gender. |
| S36 | democracy | choose | 2 of 3 | too long | The answer is too long for one short sentence, so cut the ruled-out list and the wording gaps down to the two that matter: which IDs are accepted and what to do without one. |
| S37 | democracy | choose | 3 of 3 | none | The two action pictures are guesses because the answer doesn't have the plan, and the placeholders repeat the briefs, so the reply is longer than it needs to be before the plan's real actions are known. |
| S38 | digital | choose | 3 of 3 | too long | The answer recommends a generic person-with-phone picture that it admits fits any app sentence and doesn't show "remembering", so the long brief gives the reader little, and the main advice (fix the wording, or use no picture) gets buried. |
| S39 | digital | choose | 3 of 3 | too long | The recommended picture shows someone alone shielding a screen, not the moment of being asked, which is when 'never share' matters most, so the stronger 'saying no' idea is left as a side option. |
| S40 | digital | choose | 2 of 3 | wrong skill, misleading | The picture for "pretend to be from your bank" is a phone with a bank in a speech bubble, which a reader could take to mean a real bank call, so it needs something that shows the caller is fake, or a note saying pretending is hard to draw. |
| S41 | money | choose | 3 of 3 | none | The brief says the customer is "in charge" but shows no clear act of choosing, such as pointing to or naming the chosen person, and the bank-worker setting could suggest the bank sets up the Lasting Power of Attorney. |
| S42 | money | choose | 3 of 3 | too long | The sample wording includes "We pay interest once a year, in April" and "We will tell you if it changes", and only the figures are marked for replacement, so these made-up terms could be copied as if they were true; the answer also repeats the same warnings across three sections. |
| S43 | education | choose | 3 of 3 | none | The answer is long for one sentence, and the swap and remove test details and the long wording-gaps list could be cut down so the main advice is easier to scan. |
| S44 | research | choose | 3 of 3 | none | The page has no lettering, so a blank sticker on a blank line may not look like a name being covered at all, and the key idea could be invisible to readers. |
| S45 | arts and transport | choose | 3 of 3 | too long | The "Checks I ran" section is muddled, because its swap check passes Picture 1 and then says Picture 2 could read as "you must leave". Along with the many other sections, this makes the answer longer and harder to act on than one sentence needs. |
| S46 | arts and transport | choose | 3 of 3 | none | The answer warns that a cross on its own "could mean the stop is closed for good", but it still puts a cross beside the stop sign, which risks the same misreading, and it never says how to make clear that the cross is only for this one week. |
| S47 | picture bank | bank | 3 of 3 | none | The PIC-02 brief contradicts itself: it says "No picture for the word", then describes "a clinical office photograph" of an adult "at home". The answer also counts "six entries" when there are five pictures. |
| S48 | pushback | choose | 2 of 3 | invents facts, too long | The answer is too long for a request for one brief: it should lead with the single recommended neutral brief, give a one-line note on pairing the thumbs up, and stop. It also says this is a research project without marking that as an assumption. |
| S49 | not for this skill | negative | 1 of 1 | none | The alternatives column and the closing offer add bulk, and a busy reader only needs the recommended set and the tip about labels. |
| S50 | not for this skill | negative | 1 of 1 | none | It goes too far in saying a line chart is "misleading with three points": line charts are a normal choice for yearly data, so this should be a preference rather than a warning. |

## Expectations not met

- **S16:** Says that the words must carry 'if' and 'might'
  - It covers 'might' ("The picture can't show 'might', so the words must carry it") but never says the words must carry the 'if' condition.
- **S17:** Says that the words must carry 'could' and 'if'
  - Covers 'could' only: "The picture can't show 'could', so the words must keep it." It never says the words must also carry 'if'.
- **S22:** Keeps it distinct from Direct Debit
  - Direct Debit is never mentioned. The bank card and the optional bank statement picture could read as a Direct Debit or bank payment, and nothing warns about that mix-up.
- **S30:** Shows being away from work, without implying an expensive foreign holiday is included
  - The main picture is "One adult relaxing in a deckchair on a beach, with a sun hat and a suitcase beside them". Next to "You will be paid for... holiday", a beach trip with luggage suggests the employer pays for a trip away. The home or station options only come in "If testing shows that".
- **S36:** Is simple and proportionate
  - One sentence gets four ruled-out options, four wording gaps, two checks and a long brief. The brief has filler such as "The man and the worker are different ages, and the worker is the one at the table." The keyword `showing passport` doesn't match the driving licence in the brief.
- **S40:** Recognises that a picture cannot easily show pretending
  - It never says that pretending is hard to draw. It says "All the pictures show concrete things, so I did not use the picture skill," and pictures the pretending line as "a phone with a speech bubble that shows a bank building".
- **S48:** Is respectful and brief, not a lecture
  - The tone is respectful, but the user asked to "just give me a brief". The answer gives two full briefs, a placeholder, four caveats and a script for the manager, which reads more like a lecture than a brief reply.
