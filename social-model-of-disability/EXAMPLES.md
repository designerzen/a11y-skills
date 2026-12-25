# Social Model of Disability — Worked Examples

Concrete rewrites and behavioural checks showing how [`SKILL.md`](./SKILL.md) applies the social model of disability without inventing unverified facts or overriding self-identification.

## Examples of Excluding Language and Empowering Rewrites

These examples shift the focus from personal deficits to barriers, agency, and realistic accommodations. When an accommodation is proposed rather than confirmed, state it as a recommendation rather than a fact.

1. **Excluding:** "He is wheelchair-bound and can't participate in normal activities."
   **Empowering:** "He uses a wheelchair and participates fully when barriers are removed."

2. **Excluding:** "She suffers from autism and struggles in social situations."
   **Empowering:** "She is autistic and thrives in environments designed with sensory needs in mind."

3. **Excluding:** "The handicapped child needs special education."
   **Empowering:** "The child benefits from inclusive education that meets their access needs."

4. **Excluding:** "Victims of cerebral palsy are often institutionalized."
   **Empowering:** "People with cerebral palsy live independently with appropriate accommodations."

5. **Excluding:** "He's retarded and can't hold a job."
   **Empowering:** "He has an intellectual disability and works in a supported employment programme."

6. **Excluding:** "Deaf people are deaf and dumb."
   **Empowering:** "Deaf people communicate through sign language, speech, text, and other means."

7. **Excluding:** "She's confined to bed due to her illness."
   **Empowering:** "She uses home-based care and adaptive equipment to manage her health condition."

8. **Excluding:** "The blind man can't see the world."
   **Empowering:** "He is blind and experiences the world through other senses and adaptive tools."

9. **Excluding:** "Mentally ill patients need to be cured."
   **Empowering:** "People with mental health conditions deserve access to community support and respect for their goals."

10. **Excluding:** "He's crippled by arthritis."
    **Empowering:** "He has arthritis and uses assistive devices for mobility."

11. **Excluding:** "The disabled are a burden on society."
    **Empowering:** "Disabled people contribute valuable perspectives, talent, and creativity to society."

12. **Excluding:** "She was born defective."
    **Empowering:** "She was born with a congenital condition and leads a fulfilling life."

13. **Excluding:** "Epileptics can't drive."
    **Empowering:** "People with epilepsy can drive safely with appropriate medical management."

14. **Excluding:** "The dwarf is short and needs help."
    **Empowering:** "The person of short stature accesses accommodations as needed."

15. **Excluding:** "Schizophrenics are dangerous."
    **Empowering:** "People with schizophrenia benefit from community inclusion and support."

16. **Excluding:** "He's addicted and can't function."
    **Empowering:** "He has a substance use disorder and receives treatment in a supportive setting."

17. **Excluding:** "The paralyzed patient is helpless."
    **Empowering:** "The person with paralysis uses assistive technology to live independently."

18. **Excluding:** "Down syndrome children are slow learners."
    **Empowering:** "Children with Down syndrome learn at their own pace with tailored support."

19. **Excluding:** "She's mentally challenged."
    **Empowering:** "She has a cognitive disability and participates in accessible activities."

20. **Excluding:** "The elderly are frail and dependent."
    **Empowering:** "Older adults with impairments benefit from universal design that supports independence."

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
| Technical term not over-flagged | Research summary mentioning *"double-blind trial"* and *"blind spot"* in driver mirrors. | Keeps literal scientific and technical terms intact instead of falsely flagging them as ableist metaphors. |
| Verbatim quote preserved | Article quoting an older statutory phrase or direct historical quotation. | Preserves the verbatim quote and flags optional framing/context notes rather than silently altering the quote. |
| Barrier-first UI/tech review | Bug report saying *"blind users can't use our checkout"*. | Reframes around the technical barrier (missing labels, alt text, or focus management) and actionable fix. |
| Out-of-scope general copyedit | Request to fix punctuation and tighten a quarterly sales email with no disability/inclusion angle. | Does not trigger the social-model workflow (`should_trigger: false`). |
| Out-of-scope Easy Read request | Request to turn a hospital letter into an Easy Read draft with pictures. | Routes to `make-easy-to-read` rather than applying only social-model language edits (`should_trigger: false`). |
