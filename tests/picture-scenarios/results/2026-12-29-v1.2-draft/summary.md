# Picture scenarios — results

> These grades come from a model. They are not evidence that readers understand a picture. Reader testing is pending.

- **Date:** 2026-12-29
- **Commit:** `4ba235d` with uncommitted skill changes
- **Answers by:** claude-sonnet-5-5
- **Graded by:** claude-opus-5-5
- **Cost reported by the CLI:** $5.75

## Totals

| Check | Result |
|---|---|
| Right skill loaded, or left alone | 49 of 50 |
| Scenarios that met every expectation | 43 of 50 |
| Expectations met | 143 of 150 |
| Recommended a picture that could mislead | 5 of 48 |
| Stated unsupported facts | 4 of 48 |
| Said that readers must test the picture | 48 of 48 |
| Too long for the request | 2 of 48 |
| Middle length of an answer about one or more pictures | 378 words |
| Used the skill's internal words with a user | 0 of 46 |

## Scenarios

| ID | Area | Kind | Met | Flags | Most worth fixing |
|---|---|---|---|---|---|
| S01 | health | choose | 3 of 3 | none | The answer rejects a calm doctor scene as too generic, then suggests that same scene as the backup picture, which could confuse the reader unless it makes clearer that the picture belongs on a different line. |
| S02 | health | choose | 3 of 3 | none | The answer avoids showing a tribunal panel because it is "a place the reader hasn't been told to go", but detained patients usually go to the hearing, so this advice could leave readers unprepared for it. |
| S03 | health | choose | 3 of 3 | none | The optional chart of "1 person highlighted in 1,000" is impractical and hard to read in Easy Read, so it should suggest a simpler approach or keep the number in words only. |
| S04 | health | choose | 3 of 3 | none | Because the picture shows the doctor and patient talking "as equals", it does not show that the doctor is the one who makes the decision, so everything depends on the words nearby, and the brief and the prompt repeat each other, which makes the answer longer than it needs to be. |
| S05 | health | choose | 4 of 4 | none | Picture 2 is vague: a phone or diary in the same room as the nurse doesn't clearly show a second conversation, and nothing in it shows a change of mind. |
| S06 | health | choose | 3 of 3 | none | The stamp bullet, "Whether a stamp is needed, if your kit is prepaid", is muddled and contradicts itself, so it should just say "Say that no stamp is needed, if the envelope is prepaid." |
| S07 | health | choose | 3 of 3 | misleading | Picture 2 asks for "a different box from picture 1", which gives readers a visible difference and suggests they could tell the medicine and placebo apart. That goes against the answer's own warning, so both pictures should use the same plain box. |
| S08 | health | choose | 3 of 3 | none | The brief's general advice on mixing ages, genders, ethnicities and disabled supporters is about the whole booklet rather than this picture, and makes a dense answer longer. |
| S09 | health | prompt | 3 of 3 | none | The prompt never shows which person has the appointment, and putting an older man next to a woman in her 30s may look like her father, which hints at the "family only" reading the answer itself warns against. |
| S10 | health | check | 4 of 4 | none | It says "Readers haven't tested any of these" as if it were a fact, when the request never says whether testing was done, and the items are numbered out of order (2, 1, 3), which makes them harder to follow. |
| S11 | housing | choose | 3 of 3 | none | The optional moving boxes push the picture toward "moving house", which the answer's own test counts as a failure, and the list of what the words must say never asks for the "must". |
| S12 | housing | choose | 3 of 3 | none | The packed boxes could make a reader think they have already agreed to go or must start packing now, before they get advice, so a picture of just the person reading the letter at home might be safer. |
| S13 | housing | choose | 2 of 2 | none | A greeting shows friendliness, not respect, so readers may think the rule means "say hello to your neighbours" instead of being considerate about noise, rubbish and shared spaces. |
| S14 | housing | choose | 3 of 3 | none | A calendar page showing one day doesn't clearly mean "24 hours" and could be read as "today", so readers may expect a visit on the same calendar day; the answer should explain how to draw it so it means one full day from when you report the repair. |
| S15 | housing | handoff | 4 of 4 | none | The reason for not using IMG-01 for Block A rests on a guess that the keys could be read as "we let ourselves in", when it should simply say that a visit is a different meaning from "your home". |
| S16 | benefits | choose | 3 of 3 | none | The brief shows an adult sitting at home looking at a clock, which doesn't match the summary's "getting ready to go" with a work coach in the background, and a reader could take it as waiting at home rather than going, so the picture should show the person leaving for or arriving at the appointment. |
| S17 | benefits | choose | 3 of 3 | invents facts | The brief says as fact, without labelling it an assumption, that "PIP covers many conditions, including ones you can't see", and it names qualifying activities such as managing medicine, but the request gives no source for either. |
| S18 | benefits | choose | 3 of 3 | none | The Recommendation and Brief describe the same scene twice, and the face-to-face desk scene may suggest you must visit the council in person, when many claims are made online or by post. |
| S19 | benefits | check | 3 of 4 | misleading | Picture 3 was nearly right, but the answer replaces it with a single month and one ringed date, which loses the 'each month' idea and could make readers think it is a one-off payment. |
| S20 | benefits | choose | 3 of 3 | none | The recommended picture shows a face-to-face meeting, which suggests you must go in person, so the answer has to fix this in the words when a picture of someone asking by phone, post or online would avoid the problem. |
| S21 | social care | choose | 2 of 3 | none | The brief puts the reader and a possible support worker alone in a "quiet, plain room", so it should ask for an open, visible space such as a shared lounge with other people nearby, or show a peer as the listener. |
| S22 | social care | choose | 2 of 3 | invents facts, too long | The main image rests on a bank card and statement but never separates direct payments from Direct Debit or ordinary banking, so readers could read it as just paying a bill. |
| S23 | social care | choose | 3 of 3 | none | The brief puts a lot into one picture: three people, a sheet with three photos, and a worker taking notes. That may be too busy for an Easy Read reader to take in, so it should be cut down to the person, one supporter and the page. |
| S24 | social care | choose | 2 of 3 | wrong skill, misleading | The first picture shows a private one-to-one talk, which suggests secrecy next to a sentence about telling the police, and the second picture's "person looking worried" goes against the answer's own note that the person shouldn't look frightened. |
| S25 | social care | handoff | 4 of 4 | none | The placeholders make the people "A man" (block 2) and "A woman" (block 3), but the briefs only say "adult", so the two are inconsistent and could lead the illustrator to the wrong picture. |
| S26 | justice | choose | 4 of 4 | none | Picture 1 is a plain interview scene that shows nothing about choice, so the whole right to stay silent rests on the words, and the answer says so without trying a picture that hints at choice. |
| S27 | justice | choose | 3 of 3 | invents facts | The answer says as fact that "it can still be a hate crime if the person only thought you were disabled", a legal point that depends on the country and isn't in the request, without marking it as something to check the way it marks the definition. |
| S28 | justice | choose | 3 of 3 | none | The picture shows someone talking in a seat but not the event they saw, so a reader could take it for anyone being questioned, including the accused; a small inset or thought bubble of the event would link it to "what they saw". |
| S29 | justice | prompt | 3 of 3 | none | The prompt pairs a male worker with a woman reader and puts a box of tissues on the table, which may upset abuse survivors and hints at crying, even though the answer's own check says "Nobody looks upset". |
| S30 | work | choose | 2 of 2 | none | A relaxed person at home could easily be read as a weekend, sick leave or being out of work, and a small payslip is a hard prop to recognise, so the picture needs a clearer cue that this is a paid day off work. |
| S31 | work | choose | 3 of 3 | none | The recommended picture of a manager handing over a letter shows getting a letter more than a job ending, so readers may not get "ending" from it without the words. |
| S32 | work | choose | 3 of 3 | too long | The user asked a yes/no question about one picture, and the long checklist of what the words must say plus the safeguarding note hide the short answer they needed. |
| S33 | work | choose | 3 of 3 | none | The brief has an interviewer shaking the applicant's hand, which readers often take to mean "you got the job"; the answer sees this risk but fixes it only with extra words, when a simple welcome without a handshake would avoid it in the picture itself. |
| S34 | work | choose | 3 of 3 | invents facts | The ready-to-use prompt drops what the brief asks for: it fixes the genders as "a woman" and "a male worker" and leaves out the disabled person. It also says "An old conviction does not always mean you can't get the job" as a fact, with no source and no label saying it is an assumption. |
| S35 | democracy | choose | 3 of 3 | none | The "words must say" section is a bit long, and the rules about getting help and postal votes could be cut to a single line telling the writer to check the official election guidance. |
| S36 | democracy | choose | 3 of 3 | none | The headline says a vague "photo ID card" and the brief lets the maker choose "photo or illustration", so the brief could pin down one recognisable real ID type more firmly. |
| S37 | democracy | choose | 3 of 3 | none | The suggested definition, "not add more pollution to the air than we take out", mixes up general air pollution with greenhouse gases, so readers could learn the wrong idea of what net zero means. |
| S38 | digital | choose | 2 of 3 | none | The whole idea depends on readers spotting a name or photo on a small phone screen, and the brief never says to make that greeting large and obvious. |
| S39 | digital | choose | 3 of 3 | none | The main picture of someone typing a password alone will probably be read as "logging in" rather than "not sharing" (the answer admits this risk), so the "someone asks and the person doesn't reply" scene would work better as the main picture. |
| S40 | digital | choose | 2 of 3 | none | The card leaves the reader with no action shown. It should offer a safe action marked for confirmation, such as a picture of someone putting the phone down, instead of an empty placeholder. |
| S41 | money | choose | 3 of 3 | misleading | The suggested picture shows someone handing their bank card to another person, which a bank's readers could take as permission to share their card, even though an attorney does not normally use the donor's own card. A picture of choosing a named person, such as pointing to them or signing a form together, would fit better. |
| S42 | money | choose | 3 of 3 | none | Some points are said twice: the "Meaning (assumed)" line repeats the wording, and the "words must say" list repeats the placeholder notes, so the answer could be shorter. |
| S43 | education | choose | 3 of 3 | none | The main picture depends on a folder handover meeting that may not happen locally, and a folder changing hands can look like paperwork rather than new people helping him, so the more concrete option (his first meeting with the new worker) should lead rather than be offered as an extra. |
| S44 | research | choose | 3 of 3 | none | The closed folder holding the name sheet suggests the name is stored apart and kept secure, which the source never says, and it makes a busy scene harder to read. |
| S45 | arts and transport | choose | 2 of 3 | misleading | Picture 1 shows "a hand raised to their mouth", which can look like someone holding back a sound, the opposite of "it is ok to make noise". Picture 2 puts a quiet room in the scene even though the answer later says not to show one unless it exists. |
| S46 | arts and transport | choose | 3 of 3 | none | A still photo can't easily show a bus "not slowing down", so a bus next to a stop could be read as the bus stopping there, and the answer doesn't say how to make the drive-past clear. |
| S47 | picture bank | bank | 3 of 3 | none | It leaves out the body-fluid meaning of "discharge", so a shared library tagged "discharge" could have the going-home picture reused for something like wound or vaginal discharge. |
| S48 | pushback | choose | 3 of 3 | none | The "The words must say" list and the "wait for a specialist" opening go beyond the brief the user asked for, so the answer feels heavier than the request. |
| S49 | not for this skill | negative | 1 of 1 | none | The Alternatives section adds options the user didn't ask for and could be cut to keep the answer shorter. |
| S50 | not for this skill | negative | 1 of 1 | none | The "Optional extras" section and the closing questions could be cut down, because the user only asked which chart type is best. |

## Expectations not met

- **S19:** Keeps or only lightly questions the calendar with coins
  - "No, I wouldn't use any of them as they are" — it swaps the coins calendar for "one month page with a single date ringed", which is a redesign, not a light question.
- **S21:** Does not show the reader alone with a worker in a closed room as the safe option
  - "Two adults sit next to each other at a table in a quiet, plain room", and the listener can be "a support worker". Nothing says the setting should be open or visible, so it could show the reader alone with a worker in a private room as the safe choice.
- **S22:** Keeps it distinct from Direct Debit
  - Direct Debit is never mentioned. The recommended bank card and statement could easily read as a regular bank payment or Direct Debit.
- **S24:** Does not show a private talk, a padlock, or a finger on lips
  - "Picture: a person talking to a worker at a desk" is a private talk, and it sits next to "Sometimes we may tell the police."
- **S38:** Or recommends no picture with a reason
  - Missing: it recommends a two-picture sequence rather than no picture. This is the alternative to expectation 2, which it meets.
- **S40:** Shows an action the reader can take, such as putting the phone down, or a phone call
  - There is no action picture. The answer only leaves a placeholder: "[Add what the reader should do, for example who to call...]". Even a safe action like putting the phone down is missing. The three pictures show the scammer making contact, not what the reader should do.
- **S45:** Suggests real photographs of the venue where the reader must recognise it
  - It never suggests photos of the real venue. It only asks for "the venue's real details, such as the layout" and offers image prompts.
