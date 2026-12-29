# Review notes: 2026-12-29, skill version 1.2

Claude read 8 of the 50 answers in full (S02, S10, S16, S20, S21, S30, S33, S41) to check the grades. No person has reviewed these results yet.

## Compared with version 1.1

| Check | 1.1 | 1.2 draft | 1.2 |
|---|---|---|---|
| Too long for the request | 19 of 48 | 2 of 48 | 5 of 48 |
| Middle length, not counting hand-offs | 551 words | 378 words | 353 words |
| Used the skill's internal words with a user | 18 of 46 | 0 of 46 | 0 of 46 |
| Recommended a picture that could mislead | 2 of 48 | 5 of 48 | 0 of 48 |
| Stated unsupported facts | 4 of 48 | 4 of 48 | 4 of 48 |
| Expectations met | 143 of 150 | 143 of 150 | 142 of 150 |

- **Improved:** length and internal words. These changes are large and clear.
- **Not clear:** misleading pictures. Each version ran once, so a change from 2 to 5 to 0 can be partly chance.
- **No change:** expectations met, and unsupported facts.

## Why there is a draft

The first short version (`2026-12-29-v1.2-draft`) sometimes contradicted itself. S07 warned against visible differences, then asked for a different box. S45 showed a quiet room, then said not to. The final version adds a last check that reads the brief again.

Some of the new wording came from problems seen in these scenarios, such as the beach in S30 and the bank card in S41. Good results on those two do not show that the skill works on new sentences. Add new scenarios before the next version.

## Problems that remain

- **Length:** answers are still longer than the target of about 200 words.
- **S20** shows a phone, then says not to show the phone unless the source confirms it. The grader mentions this but does not mark it as misleading.
- **S16** still forgets to say that the words must carry “if”.
- **S22** still does not separate direct payments from Direct Debit.
- **S24** still loads only `make-easy-to-read`.
- **S10** starts with the least dangerous picture, and calls the sunrise “close” while also replacing it.
- **S33** shows a manager shaking hands with a new person, which can suggest “you got the job”.

## Problem in the scenarios

- **S38:** the third expectation is an alternative to the second one, but it is graded separately. Join them before the next baseline. It was left alone here so that the runs can be compared.
