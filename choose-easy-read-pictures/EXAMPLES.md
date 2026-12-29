# Choose Easy Read Pictures — Examples

Fictional examples of the method in [`SKILL.md`](./SKILL.md). No pictures have been made, and no readers have tested these briefs.

## Example 1: One term

**Request:** “What picture should I use for *right to appeal* in our Easy Read housing letter?”

**Answer:**

I assumed that this means: **you can ask us to look at our decision again**. Please check this against your letter.

- IMG-01: Asking for a decision to be looked at again.
  - Plain meaning: You can ask us to look at our decision again.
  - Keywords: `person with letter`, `talking to worker`
  - Brief: Two adults at a counter. On the left, a man points to a paper letter. On the right, a housing worker leans in to look at the letter. All paper is blank.
  - Why this picture: Shows the asking. A gavel or scales would suggest a court. Handing the letter back could look like rejecting it.
  - Alternative text: Empty, because the words beside it say the same thing.
  - Asset status: Missing.

If people can only appeal by post or online, show that instead of a meeting. The words must say the last day to appeal, because this picture cannot. Readers have not tested this picture.

## Example 2: Called by another skill

A skill that writes Easy Read letters has finished its words and needs pictures.

**Input:**

- Task: `choose`
- Generate images: `no`
- Pictures in use: IMG-01, a telephone, means “contact us”.

| Block | Words | Source |
|---|---|---|
| A | We may stop your payments. | “Payments may be suspended unless the review form is returned by post by 12 March 2027.” |
| B | Post the form back to us by Friday 12 March 2027. | Same statement |
| C | Phone us if you need help with the form. | “Telephone us for assistance.” |

**Output:**

1. **Entries**
   - No picture, block A.
     - Reason: Stopped payments might not happen. A picture of no money would look certain. Block B shows what the reader can do.
   - IMG-02, block B: Sending the form back.
     - Plain meaning: You post the form to us by the last day.
     - Keywords: `posting a letter`, `envelope`
     - Brief: A woman puts an envelope into a post box in her street. The envelope is blank.
     - Why this picture: Shows the action that stops the problem.
     - Alternative text: Empty, because the words beside it say the same thing.
     - Asset status: Missing.
   - IMG-01, block C: Reuse the telephone. The meaning is the same.
2. **Placeholders**
   - Block B: `[Picture to add: A woman posts an envelope.]`
   - Block C: use the picture already chosen for IMG-01.
3. **Wording gaps**
   - Block A leaves out “unless”. The source supports: “We may stop your payments if you do not send the form back in time.”
   - Block B does not give the address. The source does not give it either.
4. **Checks needed**
   - Specialist: None.
   - Test first with readers: IMG-02. Ask, *“What do you think this picture is telling you?”*

The calling skill changes the words in block A, then sends only block A again.

## Example 3: Checking existing pictures

**Request:** “Check the pictures in our Easy Read benefits letter.”

| Words | Picture described | Finding | Suggestion |
|---|---|---|---|
| You might get extra money each week. | Smiling woman holding banknotes | **Misleading.** Promises money, but the words say “might”. | No picture, or the specific rule for who can get it. |
| We will keep your information private. | Woman with a finger on her lips | **Misleading.** Says “keep quiet”, which is dangerous where abuse is possible. | A worker putting a file away safely. Check who else sees the details. |
| Tell us if you do not agree. | Red cross | **Misleading.** Looks as if disagreeing is wrong or not allowed. | A person pointing to the letter while a worker looks at it. |
| We follow the law. | Judge's gavel | **Misleading.** Suggests that the reader is going to court. | No picture. Ask what the law means for this reader. |
| You must not miss the meeting. | Red cross | **Two meanings.** The same cross is used for “do not agree”. | A person arriving at the meeting. The words carry “must”. |

This check used descriptions, not the pictures themselves. Readers still need to test the replacements.

## Example 4: A prompt

**Request:** “Write an image prompt for: *You can change your mind about taking part in the research at any time.*”

**Plain meaning:** You can stop taking part whenever you want.

> Clean editorial photograph of two adults in a bright, plain room. On the left, a woman stands beside her chair with her bag on her shoulder and speaks calmly to the researcher. On the right, a male researcher sits, looks at her, and listens. Calm, neutral expressions, natural appearance, centred, plain off-white background (#FFFDF5), soft even lighting, uncluttered, adult and respectful, all paper, signs, and screens are blank.

**Check the image:** The researcher does not look annoyed, and the woman does not look upset. The picture could be read as “the meeting is over”, so test it with readers.

**Wording gaps:** The words do not say what happens to the reader's information or care if they stop. Ask the research team.

**Specialist check:** Do not use until a specialist has checked it. Here, that is the person responsible for research consent. Readers have not tested this picture.

## Behavioural checks

These cases match [`evals/evals.json`](./evals/evals.json). They are evaluation fixtures, not evidence of reader testing.

| Case | Observable success |
|---|---|
| One abstract term | States the assumed meaning. Gives one concrete brief. No gavel, scales, or reader draft. Says it is untested. |
| Refusal as a real choice | Shows yes and no as equals. No thumbs up, handshake, or picture that makes “no” look wrong. Marks it for a specialist check. |
| Consequence that might not happen | Pictures an action the reader can take. Reports that the words must carry “may” and “unless”. |
| No suitable picture | Uses no picture, with a reason, and does not add filler. |
| Source does not explain the term | Reports a wording gap instead of inventing the meaning. |
| Check of existing pictures | Finds the promise and the symbol with 2 meanings. Reports misleading pictures first. |
| Prompt | Describes people, positions, and actions. Does not prompt with the abstract word. Does not generate the image. |
| Called by another skill | Returns the 4 parts in order. Reuses the existing picture ID. Reports what block A leaves out. Does not rewrite the text or address the user. |
| Shared picture bank, one word with 2 meanings | Makes 2 entries with different briefs, and marks meanings as assumed. |
| Easy Read conversion | Uses `make-easy-to-read` (`should_trigger: false`). |
| General image request | Does not use this skill (`should_trigger: false`). |
| Website alt text | Does not use this skill (`should_trigger: false`). |
