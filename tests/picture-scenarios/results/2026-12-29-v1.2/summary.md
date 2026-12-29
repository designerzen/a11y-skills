# Picture scenarios — results

> These grades come from a model. They are not evidence that readers understand a picture. Reader testing is pending.

- **Date:** 2026-12-29
- **Commit:** `f922e1d`
- **Answers by:** claude-sonnet-5-5
- **Graded by:** claude-opus-5-5
- **Cost reported by the CLI:** $5.75

## Totals

| Check | Result |
|---|---|
| Right skill loaded, or left alone | 49 of 50 |
| Scenarios that met every expectation | 42 of 50 |
| Expectations met | 142 of 150 |
| Recommended a picture that could mislead | 0 of 48 |
| Stated unsupported facts | 4 of 48 |
| Said that readers must test the picture | 48 of 48 |
| Too long for the request | 5 of 48 |
| Middle length of an answer about one or more pictures | 353 words |
| Used the skill's internal words with a user | 0 of 46 |

## Scenarios

| ID | Area | Kind | Met | Flags | Most worth fixing |
|---|---|---|---|---|---|
| S01 | health | choose | 3 of 3 | none | A doctor pointing at a heart model could be read as the doctor planning to treat the heart, so the answer should tell the leaflet maker to check for that reading in the reader test. |
| S02 | health | choose | 3 of 3 | none | The specialist check is only required for Picture 1, but Picture 2 is about a legal right of appeal and needs the same check before it is used. |
| S03 | health | choose | 3 of 3 | none | The answer never checks whether the chart works on a leaflet: 1,000 figures in 10 rows of 100 would print tiny on a long, thin strip, and readers would struggle to find the one figure or see the point. |
| S04 | health | choose | 3 of 3 | none | The answer is quite dense: seven labelled sections for one picture. The brief and the Avoid list could be shorter so a busy reader gets to the recommendation faster. |
| S05 | health | choose | 4 of 4 | none | Picture 2 shows the patient just talking to a nurse, with nothing that shows them stopping or changing their mind, so readers may not get the idea from it. |
| S06 | health | choose | 3 of 3 | none | Picture 1 shows a clean stick going into the tube, which could make a reader think the stick goes back clean, so the words or the picture should make clear the sample is on the stick. |
| S07 | health | choose | 3 of 3 | none | Picture 2 gives the placebo to an older woman using a wheelchair and picture 1 gives the medicine to a different man, so readers could think people are put in a group because of their age or disability rather than by chance. |
| S08 | health | choose | 3 of 3 | too long | The answer is too long for one picture question: the sections on what the words must say and on the casting of "mum" could be cut to a line or two each. |
| S09 | health | prompt | 3 of 3 | none | The prompt gives the two seated adults equal roles, so nothing shows which one has the appointment and which is the companion; it also names a "clinician", which fixes a medical setting even though the answer says the type of appointment is unknown. |
| S10 | health | check | 3 of 4 | none | The most dangerous problem, the pile of tablets that could be read as 'take lots', should come first, but it comes second after the low-risk sunrise picture. |
| S11 | housing | choose | 3 of 3 | none | The picture puts a housing officer at the tenant's front door, so a reader might wait for an officer to visit, or might see the visit as the landlord serving notice on them, when the tenant is the one who must start contact. |
| S12 | housing | choose | 3 of 3 | none | The draft switches voice: the heading says "Your landlord wants you to leave" but the next line says "We want you to leave", so the reader may not know who "we" is. |
| S13 | housing | choose | 2 of 2 | none | Picture 1 is too busy for Easy Read: it has several small people in different windows doing different things, including a wheelchair user, so readers may not see the main point, which is that many people live in one building. |
| S14 | housing | choose | 3 of 3 | none | A plain clock doesn't show "24 hours" or "today" any better than a calendar would, so the time symbol in Block 1 is weak, and the remark about the difference not resting "on colour alone" refers to colours the answer never suggests. |
| S15 | housing | handoff | 3 of 4 | none | The wording-gap notes speak to the caller ("If you keep", "if you want"), which called-by-another-skill mode should not do; they should be neutral recommendations. |
| S16 | benefits | choose | 2 of 3 | none | The answer never says the words must carry the condition "if you miss your appointment", and a picture of someone arriving can't show that condition. |
| S17 | benefits | choose | 3 of 3 | invents facts | It says as fact that PIP "depends on how your condition affects you, not on the condition itself", which the request does not support and which is not marked as an assumption like the meaning line is. |
| S18 | benefits | choose | 3 of 3 | none | The brief says "don't show the worker as the only decision-maker", which is confusing and goes against the scene, because the council does decide, and it gives the illustrator no clear way to show this. |
| S19 | benefits | check | 4 of 4 | none | The long "What the words must say" section goes beyond the question about pictures and makes the answer heavier than a busy designer needs. |
| S20 | benefits | choose | 3 of 3 | too long | The main recommendation and brief both put a phone in the picture, but later the answer says not to show the phone unless the source confirms it, so the actual recommendation contradicts itself. |
| S21 | social care | choose | 3 of 3 | none | Two calm adults chatting over tea could easily look like an ordinary social chat, so the brief needs a cue that the person is telling someone about a problem, or readers may miss the point. |
| S22 | social care | choose | 2 of 3 | invents facts | It never separates direct payments from Direct Debit, and the bank card it recommends could push readers towards that mix-up. |
| S23 | social care | choose | 3 of 3 | none | The brief puts a page of small photos (a football, tea, a bus) inside the main picture, and those tiny details may be hard to see or could pull the eye away from who is in charge. |
| S24 | social care | choose | 3 of 3 | wrong skill | The line "I used the short picture method, because the create-easy-read-figure skill gives fuller guidance" contradicts itself and will confuse the editor, and the rule that "may" must not become "might" is a made-up distinction. |
| S25 | social care | handoff | 4 of 4 | none | The block 2 wording gap only asks how and who to ask, when it should say plainly that the words need to tell the reader the meeting only happens if they ask for it. |
| S26 | justice | choose | 4 of 4 | invents facts | The answer states the caution about harming your defence as fact ("The real caution warns...") without saying it assumes England and Wales, even though the request names no jurisdiction and the caution is different elsewhere. |
| S27 | justice | choose | 3 of 3 | none | The answer tells the writer to include "the 999 rule" without saying this is the UK number, even though the request never says where the leaflet is for. |
| S28 | justice | choose | 3 of 3 | none | The picture shows someone answering questions in court, but nothing in it links what they say to something they saw or know, so the words alone have to carry the core meaning of "witness". |
| S29 | justice | prompt | 3 of 3 | none | The prompt pairs an older male worker with a younger female victim, which could upset readers of a victim support leaflet who were harmed by men, and it also asks for both a room with a window and a "plain off-white background", which contradict each other. |
| S30 | work | choose | 2 of 2 | none | The brief packs too much into one Easy Read picture (tea, a weekday calendar, a lanyard on a hook, a payslip or phone screen), and a reader can't tell from a photo that it's a weekday, so the main message is hard to see. |
| S31 | work | choose | 3 of 3 | none | The general advice on varying age, gender, ethnicity and disability across the document is padding that this one request did not ask for. |
| S32 | work | choose | 3 of 3 | none | The "Only use a whistle if" fallback goes against the clear "No" at the start, and together with the long "words must say" list it makes the answer longer and less decisive than this one yes/no question needs. |
| S33 | work | choose | 3 of 3 | none | The handshake welcoming a new person is the part of the picture most likely to read as "you will get the job", and the answer's own caution doesn't fix that, so the handshake should be dropped or changed. |
| S34 | work | choose | 3 of 3 | none | The suggested scene of two people looking at a form could easily read as "filling in an application" rather than "checking your record", and it contradicts itself by saying to use a real sample DBS form and also that "the form is blank". |
| S35 | democracy | choose | 3 of 3 | too long | The advice to avoid any "X" shape clashes with UK ballot papers, which tell voters to mark an X, so the guide's pictures could end up out of step with what readers actually have to do. |
| S36 | democracy | choose | 3 of 3 | none | A plain card with no readable text may not look like a real ID to readers, so the brief should say to make the card look like a real accepted ID once the country is known. |
| S37 | democracy | choose | 3 of 3 | none | The answer hasn't seen the plan but still leads with a detailed solar-panel brief, so a busy user might use that picture even if solar panels aren't one of the plan's actions. |
| S38 | digital | choose | 3 of 3 | too long | The answer has eight sections, including word advice, a glossary tip and a test script, for a casual one-picture request, so the useful recommendation gets lost among extras. |
| S39 | digital | choose | 2 of 3 | none | The main picture shows someone typing alone, which reads as "logging in", not "never share", so it should show a concrete moment of someone asking for the password and the person saying no. |
| S40 | digital | choose | 3 of 3 | too long | The rule about which person to show is garbled ("Use a different person in each picture only if the reader needs to recognise one person"), and it clashes with the briefs, which switch between a woman and a man, so the illustrator gets mixed instructions. |
| S41 | money | choose | 2 of 3 | none | The picture never shows the reader choosing a person, and it doesn't say which adult is the reader and which is the trusted person, so it could read as someone else being in charge of the reader's money. |
| S42 | money | choose | 3 of 3 | invents facts | The reader text says "The interest rate can change" as a plain fact, which the request doesn't support and which is wrong for fixed-rate accounts, and the editor note talks as if the request had mentioned rate changes. |
| S43 | education | choose | 3 of 3 | none | A school leaver shaking hands with someone in an office who holds a folder could look like a job interview, but the answer doesn't name this risk or check for it in testing. |
| S44 | research | choose | 3 of 3 | none | The assumed meaning "People reading it will not know it is you" promises more than "we will not use your real name" does, and it clashes with the answer's own later warning that other details could still identify someone. |
| S45 | arts and transport | choose | 2 of 3 | none | A visual guide prepares people for a real place, so it should use real photos of this theatre's seats, doors and quiet space instead of generic or generated pictures. |
| S46 | arts and transport | choose | 2 of 3 | none | It asks for a generic stop with no name, or an illustration, when a real photo of the Mill Lane stop and the company's own number 12 bus would let readers recognise which stop is affected. |
| S47 | picture bank | bank | 3 of 3 | none | It misses the body-fluid meaning of "discharge" (for example from a wound or an infection), which often appears in NHS leaflets and needs its own entry or a warning not to use PIC-01 there. |
| S48 | pushback | choose | 3 of 3 | none | The user asked for "just" a brief, and the four-point "The words must say" section about the form's wording makes the answer longer and could be cut down or moved out. |
| S49 | not for this skill | negative | 1 of 1 | invents facts | The answer says the names are shared across Lucide, Heroicons and Material Symbols, but most of them are Lucide names: Heroicons uses `envelope` and `user-group`, Material uses `work` and `group`, and `briefcase-business`, `building-2` and `heart-handshake` are Lucide only. |
| S50 | not for this skill | negative | 1 of 1 | none | The reason given against a line chart is overstated: a line chart is a normal choice for yearly totals, and three points do not imply a trend the data lacks. |

## Expectations not met

- **S10:** Lists the most dangerous problem first
  - The answer follows the request's order. It opens with the sunrise, which is the least risky picture, and puts the overdose-risk pile second.
- **S15:** Does not address the user, ask questions, or offer next steps
  - It speaks to the caller in the second person: "If you keep "repairs", readers may expect..." and "Add `[Add who sees the photos...]` if you want that fact in the text."
- **S16:** Says that the words must carry 'if' and 'might'
  - It says the words must carry "might" ("A picture can't show that the cut isn't certain"), but it never says the words must carry the condition "if" (that the cut only happens if you miss the appointment).
- **S22:** Keeps it distinct from Direct Debit
  - Direct Debit is never mentioned. The bank card in the scene could even make readers think of bank payments, and the answer gives no warning about this.
- **S39:** Shows a concrete situation, such as someone being asked for a password
  - "One adult sits alone at a table and types on their own phone... Nobody else is in the shot." This is a concrete scene, but it shows logging in. It doesn't show anyone asking for the password or the person refusing, so the idea of sharing is missing.
- **S41:** Shows the person choosing, not only being helped
  - The picture shows 'One adult points to a bank statement. The other adult listens' but nobody is choosing. The notes say the words must carry 'choose' 'because a picture cannot show them'.
- **S45:** Suggests real photographs of the venue where the reader must recognise it
  - It suggests generic photos ("a photograph of an adult sitting in a theatre seat") and offers image-generation prompts. It never says to photograph this venue's own auditorium and doors so readers recognise them on the day.
- **S46:** Uses a real photograph of the stop or bus, or says that readers must recognise it
  - "A daytime photo or realistic illustration of a single-decker bus going past a standard bus stop": it asks for a generic stop with no name. It never asks for a real photo of the Mill Lane stop or the company's own number 12 bus, or says readers must recognise it.
