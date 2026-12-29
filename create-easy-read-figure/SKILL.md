---
name: create-easy-read-figure
description: Create, choose, brief, or check figures (supporting pictures) for Easy Read and other picture-supported information for people with a learning disability or intellectual disability, especially for abstract terms with no obvious picture, such as consent, eligibility, rights, appeals, safeguarding, or data protection. Use when someone asks what picture to use for a term or sentence, wants the pictures in an Easy Read document checked, needs an image-generation prompt for Easy Read, or is building a shared picture bank. Also use when another skill, such as make-easy-to-read, needs picture briefs for its text. Returns a brief for each picture, or a reason to use no picture. Do not use to write, convert, or fully review Easy Read text (use make-easy-to-read), or for general image generation, logos, decorative icons, charts, or website alt text.
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "1.2"
---

# Create Easy Read Figure

Choose pictures that help people with a learning disability understand the words beside them. Many important terms, such as consent or eligibility, have no object that readers can recognise. This skill pictures what happens instead of the word, and uses no picture when none is clear.

It works on its own or for another skill. It does not write or rewrite the reader's text.

The method and starter pictures are house style. They have not been tested with readers. Do not claim that a picture improves understanding until intended readers have checked it.

## Core rules

1. **One idea per picture.** Each picture matches the specific meaning of the words beside it.
2. **Same meaning, same picture. Different meaning, different picture.** Reuse one asset for one meaning across the document. If a calendar shows a specific date, use a new asset when the date changes; accuracy takes priority over reuse.
3. **The words carry the facts.** A picture supports the words. It never holds the only copy of a fact.
4. **Adult and respectful.** Avoid cartoonish stick figures and primary-school styles. Use Photosymbols (photographs of people and objects on plain backgrounds), clean photographs, or clear, realistic illustrations.
5. **Fair about who has power.** Reflect real diversity of age, race, ethnicity, gender, body type, and disability, without stereotyping. Across the set, show disabled people as workers, advisers, and decision-makers, not only as people being helped. Never use a visible disability to signal need, risk, or sadness.
6. **No words inside pictures.** Avoid generated lettering and text overlays. Real documents, screenshots, clocks, and charts may contain necessary labels or numbers; verify them and put the same information in the text.
7. **Shape as well as colour.** Never rely on red and green alone.
8. **One meaning for each symbol.** A cross can mean no, wrong, refused, or forbidden. Pick one meaning for the whole document. If a document needs both “you can say no” and “do not do this”, use the cross for only one of them.
9. **Avoid busy backgrounds and filler.** A simple, explained chart can help with numbers.
10. **Calm for difficult news.** Show the situation or the next action. Avoid frightening or dramatic images, and do not use worried faces to mean a warning.

## Invocation modes

- **Standalone:** The user asks for pictures. Pick the matching [output](#outputs), follow the method, and answer the user directly. Do not write a reader draft or add a draft banner.
- **Called by another skill:** The calling skill owns the words, the layout, and the user. Follow the [hand-off](#hand-off-with-other-skills). Do not question the user, summarise to them, or offer next steps.

### Hand-off with other skills

The calling skill sends:

| Input | Needed? | What it is |
|---|---|---|
| Task | Yes | `choose`, `check`, or `prompt` |
| Blocks | Yes | Each block's heading or ID and its final words, in reading order |
| Source | If there is one | The source statement behind each block |
| Explanations | If there are any | The one fixed explanation for each term |
| Pictures in use | For `check`; otherwise if there are any | Each picture's ID, meaning, and brief. For `check`, also the block it sits beside, and the image file or a description. A description is enough if the meaning is not known |
| Reader and style | Optional | The intended readers, and photographs or illustrations |
| Generate images | Optional | `yes` only if the user asked for it; otherwise `no` |

This skill returns, in this order:

1. **One entry for each block:** a [picture brief](./REFERENCE.md#picture-brief), or **No picture** with the reason. Reuse the ID of a picture in use when the meaning is the same. Continue the numbering for new and replacement pictures, and say which IDs are no longer used. Name the block on the first line of each entry.
   - For `check`, start each entry with **Misleading**, **Two meanings**, **Vague**, or **Keep**, and give the reason. List misleading pictures first. Give a brief only for a replacement.
   - For `prompt`, add **Prompt** and **Check the image** to the brief. If you generated an image, put its file path in **Asset status**.
2. **Placeholders:** the reader-facing line for each brief, such as `[Picture to add: A woman points to a letter while a worker takes notes.]`.
3. **Wording gaps:** facts, conditions, or meanings that the words must say because a picture cannot. Name the block, and suggest wording only if the source supports it. If the source does not give the fact, suggest a visible placeholder. The calling skill decides what to change.
4. **Checks needed:** pictures that need a specialist, and pictures to test with readers first.

Write **None** for an empty part. If a required input is missing, return what is missing instead of guessing.

**Changed words:** when the calling skill changes a block, it sends that block again with its picture ID. Return entries for those blocks only, and keep the ID unless the meaning changed. If the change affects another block's picture, such as a symbol that now has two meanings, say so.

## Method

For a concrete thing, such as a clock or a letter, use the [everyday pictures](./REFERENCE.md#3-starter-pictures-for-everyday-ideas) and go to step 4. For anything abstract, follow every step. Check the [starter table](./REFERENCE.md#2-starter-pictures-for-abstract-terms) after step 1, not before, because one word can have different meanings.

### 1. Say what the term means here

Write one plain sentence: **who does what, and what changes for this reader**. Take it from the source, not from the general meaning of the word. Use the same explanation that the reader text uses. If there is no source, write the most likely meaning and label it as assumed.

- If you cannot write the sentence, the words are not ready. If the source does not give the meaning, report a wording gap and suggest a visible placeholder for the reader text, such as `[Add what a needs assessment is.]`. Do not invent the meaning.
- Reduce the picture brief to one central idea. Do not reduce the reader's words to match it.
- If the term has two meanings in the source, treat it as two terms. A public consultation and a medical consultation need different explanations and different pictures.

### 2. List what a picture cannot show

Pictures cannot reliably show **may, must, if, unless, not, only, how often, how likely, or how long**, or that someone is **pretending or lying**. Write down which of these the block contains, and check that the words say each one. If they do not, report a wording gap.

**For a penalty or threat, picture the action the reader can take, not the thing that might happen.** For “We may take you to court unless you pay or contact us”, show someone paying or phoning. A court building on its own says “you are going to court”. If the action picture could hide the warning, give the warning its own text-only block. For a health or safety risk, see the Risk row in the [starter table](./REFERENCE.md#2-starter-pictures-for-abstract-terms).

### 3. Pick the kind of picture

Choose by what the reader needs from the block:

| The reader needs to | Show | Example |
|---|---|---|
| Recognise something | The real thing, place, or person | The actual letter or app screen |
| Do something, or know what someone will do | The action, with the people and objects involved | A person points to a decision letter while a worker takes notes |
| Understand a change | Two blocks, one after the other, each with its own picture and words. Keep everything the same except the one thing that changes. | A bill with 5 coins, then the same bill with 3 coins |
| Weigh up a choice | The person being asked, with the choices shown as equals | A tick card and a cross card of the same size and colour |

- Add a familiar symbol, such as a tick, cross, or arrow, only to support a concrete picture. Do not use it alone for an abstract idea.
- Do not put a comparison inside one picture or one placeholder. Readers may see two objects, or read them in the wrong order.
- Show a change as certain only if the source confirms it. Otherwise the words beside it must say so, such as “If you get this help, you pay less”.
- Use a metaphor only when no literal picture works **and** the metaphor makes the literal meaning clearer. The [Autistic Self Advocacy Network icon guide](https://selfadvocacyinfo.org/wp-content/uploads/2024/06/Easy-Read-Icons.pdf) allows this exception. This skill adds a condition: mark it for reader testing.

### 4. Check the picture

1. **Wrong readings.** List the most likely wrong readings. Reject the picture if any of them would change what the reader does or expects. Do not place the reader somewhere the source does not, such as inside a court; it looks like an instruction to go there. A vague picture wastes space; a misleading picture causes harm.
2. **Swap.** Move the picture to a block with a different meaning. If it fits there equally well, it is too vague. Two people at a table with paper fit almost anything. Make the main object or action different and easy to see, such as a decision letter, a broken door, or a phone. If you cannot, use the scene once and leave the other blocks without a picture.
3. **Pressure or promise.** Does it push the reader towards an answer, or suggest a result they may not get? A thumbs up beside a consent question says “agree”. Cash beside “you may be able to get this” says “you will be paid”. Check the setting and the props too: a beach and a suitcase beside “paid holiday” can say “we pay for your trip”. An object that changes hands can say “give this away”, which is dangerous for a bank card, keys, or a password.
4. **Remove it.** Take the picture away. If a fact is lost, report it as a wording gap, so that the fact is added to the words.
5. **Read the brief again.** Do this last, when the brief is written. Look at every person, object, place, and face in it. Remove anything that you warn against elsewhere in the answer, that the source does not mention, or that makes two things look different when the words say they are the same.

These checks are your own judgement. They are not evidence that readers understand the picture. Record reader testing as pending.

### 5. Use no picture when none works

If nothing passes step 4, use no picture and record the reason for the editor, never in the reader text. No picture is better than a misleading one. Lay the block out as text only, so that its words do not seem to belong to the picture above.

Statements that ask nothing of the reader, such as “We will check this policy again”, often need no picture. If a block asks the reader to act or choose and still has no picture, the words are probably too abstract. Go back to step 1, or report a wording gap if the source does not give the facts you need.

## Outputs

### Answering a user directly

Do the full method, but show only the result. Most people want one clear recommendation that they can use now.

1. **Start with the recommendation:** what to show, or “use no picture”, in one sentence. If the picture needs a specialist, say “Do not use until a specialist has checked it” straight after.
2. **Brief:** two or three sentences on the people, place, action, and objects.
3. **Meaning:** the plain meaning, labelled as assumed if there is no source.
4. **Avoid:** the two pictures most likely to be used by mistake, with a short reason for each. No more than two, even if you thought of others.
5. **The words must say:** every condition in the sentence that the picture cannot show, such as “if”, “might”, and an amount or date. Then add the one or two most important other gaps, and stop.
6. **Testing:** say that readers have not tested it, and give one question to ask them.

- **Length:** aim for about 200 words for one picture, and about 80 more for each extra one. Cut repetition before you cut a safety point.
- **Use everyday words in everything a user sees,** including a picture bank. Do not mention this skill, its steps, rules, checks, tables, or formats. Give the reason itself: write “this scene would fit any page”, not “this fails the swap check”.
- **Leave out** image IDs, keywords, alternative text, asset status, placeholders, and lists of rejected pictures unless the user asks for them or is preparing a full document.

Use the full [brief format](./REFERENCE.md#6-formats) for a hand-off, a production pack, or a picture bank.

### What to give for each request

- **One term or sentence:** Use the source or context the user gives. If there is none, state the meaning you assumed, offer one brief, and say which detail would change it. Ask first only for a high-stakes term, such as consent to treatment, where a wrong guess could mislead.
- **A prompt:** Give the prompt, the plain meaning, and what to check in the finished image. Follow [generating images](./REFERENCE.md#4-generating-images). Generate the image only if the user asks and a tool is available.
- **A check of existing pictures:** Run step 4 on each picture against the words beside it. Use one or two sentences for each. Report misleading pictures first, then one picture used for two meanings, then vague ones. Suggest a replacement or no picture for each. Say if you could not see the pictures.
- **A shared picture bank:** Make one entry for each meaning, not each word. A word with two meanings needs two entries.

## Before finishing

- Every block has a picture that matches its words, or a reason to have none.
- No picture suggests a certainty, promise, or answer that the source does not give.
- No picture or symbol has two meanings, and no two briefs describe nearly the same scene.
- No brief shows something that the answer warns against.
- A direct answer starts with the recommendation, is short, and does not mention the method.
- Each placeholder shows the same people, place, and action as its brief.
- Assumed meanings are labelled, and missing pictures are not described as finished.
- Pictures for safeguarding, abuse, mental capacity, and consent are marked “Do not use until a specialist has checked it.”
- The answer says that readers have not tested the pictures, unless there is evidence that they have.

Read [EXAMPLES.md](./EXAMPLES.md) for worked examples, including a hand-off from another skill.
