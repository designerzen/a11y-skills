# Choose Easy Read Pictures — Agent Skill

An Agent Skill that chooses, briefs, and checks pictures for Easy Read, including pictures for abstract terms such as consent, eligibility, and appeals. Use it on its own, or let another skill call it. [`make-easy-to-read`](../make-easy-to-read/README.md) uses it for its pictures.

## What this skill does

- Works out what a term means in your text, then pictures what happens instead of the word.
- Checks each picture for wrong readings, pressure, and promises the text does not make.
- Recommends no picture when none is clear, and says why.
- Lists facts that the words must say because a picture cannot, such as “may” and “unless”.
- Writes prompts for image-generation tools, and says what to check in the result.
- Plans shared picture banks by meaning, not by word.

It does not write Easy Read text. Use [`make-easy-to-read`](../make-easy-to-read/README.md) for that.

## Try asking

- “What picture should I use for *right to appeal* in our Easy Read housing letter?”
- “Check the pictures in this Easy Read leaflet.”
- “Write an image prompt for: *You can change your mind at any time.*”
- “Start a picture bank for our council's Easy Read documents.”

## Calling it from another skill

Add this to the calling skill's `SKILL.md`, and change the fallback to suit:

```markdown
When the words are final, run the `choose-easy-read-pictures` skill in called-by-another-skill mode.
Send it the task (`choose`, `check`, or `prompt`), each block's words in reading order,
the source statements, the fixed explanations, any pictures already in use,
and whether the user asked for generated images.
It returns an entry for each block, placeholders, wording gaps, and checks needed.
Fix the wording gaps using only the source, and flag what the source does not say.
If you change any words, send back only those blocks, with their picture IDs. Once is usually enough.
Do not send a block again for a fact that the source does not give: add a visible placeholder.
Tell the user which pictures need a specialist, and that readers have not tested them.
If the skill is not installed, [say what to do instead].
```

The full input and output lists are in the [hand-off section](./SKILL.md#hand-off-with-other-skills). [Example 2](./EXAMPLES.md#example-2-called-by-another-skill) shows a complete one.

Decide what happens when this skill is not installed. `make-easy-to-read` continues with a short version of the method, because a missing picture guide should not stop someone getting a letter they can read.

## Files

| File | Purpose |
|---|---|
| [`SKILL.md`](./SKILL.md) | Core rules, invocation modes, hand-off, method, outputs, and final check. |
| [`REFERENCE.md`](./REFERENCE.md) | Sources, starter pictures, image generation, alternative text, formats, and reader testing. |
| [`EXAMPLES.md`](./EXAMPLES.md) | One term, a hand-off, a check of existing pictures, a prompt, and behavioural checks. |
| [`evals/evals.json`](./evals/evals.json) | Behavioural checks as repeatable evaluation prompts. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Version history. |

## Installation

Install the repository with the skills installer:

```sh
npx skills@latest add designerzen/a11y-skills
```

Or copy the whole `choose-easy-read-pictures/` folder into your assistant's skills folder, beside any skill that calls it.

## Honest limits

Readers with a learning disability have not tested the suggested pictures. Test them before publication, starting with choices, consequences, and changes. Ask a specialist to check pictures about safeguarding, abuse, mental capacity, and consent.

## License

Part of the `a11y-skills` repository under the GNU Affero General Public License v3.0. See [`../LICENSE`](../LICENSE).
