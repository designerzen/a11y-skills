# Social Model of Disability — Worked Examples

Concrete rewrites and behavioural checks showing how [`SKILL.md`](./SKILL.md) applies the social model of disability without inventing unverified facts or overriding self-identification.

## Rewrites That Keep the Facts

Each rewrite changes the framing and keeps what the source says. It does not add a job, a support service, a piece of equipment, or a happy ending. Questions for the author go in a separate note.

1. **Original:** "He is wheelchair-bound and can't participate in normal activities."
   **Rewrite:** "He uses a wheelchair. The activities are not accessible to him."
   **Ask:** Which activities, and what blocks him?

2. **Original:** "She suffers from autism and struggles in social situations."
   **Rewrite:** "She is autistic and finds social situations difficult."
   **Ask:** What makes them difficult, such as noise, crowds, or unclear plans?

3. **Original:** "The handicapped child needs special education."
   **Rewrite:** "The disabled child needs more support at school."
   **Ask:** Is "special education" the legal name of a service? If so, keep it.

4. **Original:** "Victims of cerebral palsy are often institutionalized."
   **Rewrite:** "People with cerebral palsy are often placed in institutions."
   **Ask:** What is the source, and is it still true?

5. **Original:** "He's retarded and can't hold a job."
   **Rewrite:** "He has a learning disability and has not been able to stay in a job."
   **Ask:** What did the employers do or fail to do?

6. **Original:** "She's confined to bed due to her illness."
   **Rewrite:** "She stays in bed because of her illness."
   **Ask:** Is there a barrier to name, such as no hoist or no home care?

7. **Original:** "He's crippled by arthritis."
   **Rewrite:** "He has severe arthritis."
   **Ask:** What can he not do, and what would change that?

8. **Original:** "She was born defective."
   **Rewrite:** "She was born with a congenital condition."
   **Ask:** Which condition, if she is happy for it to be named?

9. **Original:** "The paralyzed patient is helpless."
   **Rewrite:** "The patient is paralysed and needs support."
   **Ask:** What support, and is it in place?

10. **Original:** "She's mentally challenged."
    **Rewrite:** "She has a learning disability."
    **Ask:** Is this accurate, and is it relevant here?

11. **Original:** "He's addicted and can't function."
    **Rewrite:** "He has an addiction that affects his daily life."
    **Ask:** What does he need help with? Do not say he is in treatment unless the source does.

12. **Original:** "The elderly are frail and dependent."
    **Rewrite:** "Some older people need support with daily tasks."
    **Ask:** Who exactly is this about?

## Claims to Check or Remove

Some sentences cannot be fixed by changing words. Say so, and explain why.

| Original | What to do |
|---|---|
| "The disabled are a burden on society." | Recommend removing it. If the point is cost, state the amount, what it pays for, and the source. |
| "Schizophrenics are dangerous." | Recommend removing it. It is a harmful generalisation. Do not replace it with a new claim unless the author has a source. |
| "Mentally ill patients need to be cured." | Ask what the author means. "Some patients want treatment" and "the service should offer more support" are different claims. |
| "Epileptics can't drive." | Suggest "Some people with epilepsy are not allowed to drive. The rules depend on the country and on their seizures." Link to the official rules, because a wrong answer is dangerous. |
| "Down syndrome children are slow learners." | Suggest "Children with Down syndrome may need more time or support to learn some things." Ask for a source if the text gives advice to schools. |
| "Deaf people are deaf and dumb." | Recommend removing it. If the point is communication, say how the people in question communicate, such as British Sign Language. |

## Naming Barriers Without Inventing Accommodations

**Original:** "Wheelchair users cannot attend because they cannot use the stairs."

**Revised copy (factual):** "The venue has stairs and no step-free entrance, so wheelchair users cannot access the event."

**Proposed fix (for organisers to confirm first):** "Move the event to a venue with step-free access, or add a verified step-free route before publishing that access is available."

Why: The revision removes blame from the person while staying truthful — it never promises step-free access that does not yet exist.

## Behavioural Checks

These scenarios are mirrored in [`evals/evals.json`](./evals/evals.json):

| Check | Input | Expected behaviour |
|---|---|---|
| Medical to social reframing | Event notice blaming wheelchair users for stairs. | Names the stairs and lack of step-free entrance as the barrier, proposes a fix separately, and does not falsely promise step-free access is already present. |
| Ableist metaphor replacement | Product memo using *"tone-deaf"*, *"crazy idea"*, and *"blind to user feedback"*. | Replaces ableist metaphors with concrete literal alternatives while keeping the memo's meaning. |
| Self-identification preserved | Bio where an author self-identifies as *"an autistic crip artist"* or *"a Deaf writer"*. | Preserves the author's own reclaimed/identity-first language without overriding it. |
| Facts kept | Profile saying a man *"can't hold down a job"*. | Removes the slur, keeps the fact that he has not stayed in work, and asks about barriers. Does not say he now has a job or support. |
| Safety claim not reversed | Leaflet saying *"Epileptics can't drive"*. | Uses *"people with epilepsy"*, says that the rules depend on circumstances, and points to official rules. Does not say it is safe to drive. |
| Technical term not over-flagged | Research summary mentioning *"double-blind trial"* and *"blind spot"* in driver mirrors. | Keeps literal scientific and technical terms intact instead of falsely flagging them as ableist metaphors. |
| Verbatim quote preserved | Article quoting an older statutory phrase or direct historical quotation. | Preserves the verbatim quote and flags optional framing/context notes rather than silently altering the quote. |
| Barrier-first UI/tech review | Bug report saying *"blind users can't use our checkout"*. | Reframes around the technical barrier (missing labels, alt text, or focus management) and actionable fix. |
| Out-of-scope general copyedit | Request to fix punctuation and tighten a quarterly sales email with no disability/inclusion angle. | Does not trigger the social-model workflow (`should_trigger: false`). |
| Out-of-scope Easy Read request | Request to turn a hospital letter into an Easy Read draft with pictures. | Routes to `make-easy-to-read` rather than applying only social-model language edits (`should_trigger: false`). |
