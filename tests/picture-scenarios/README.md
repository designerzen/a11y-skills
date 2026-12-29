# Picture scenarios

50 realistic requests for [`create-easy-read-figure`](../../create-easy-read-figure/README.md), with a script that runs them, records every answer, and grades them. The organisations and people are fictional.

This folder is outside the skill folders, so it is not installed with the skills. It is not part of CI, because each run spends model usage. The first full run cost about $6.50.

## Run it

You need [Claude Code](https://claude.com/claude-code), signed in, and Node.js.

```sh
node tests/picture-scenarios/run.mjs run    --out tests/picture-scenarios/results/my-run
node tests/picture-scenarios/run.mjs grade  --out tests/picture-scenarios/results/my-run
node tests/picture-scenarios/run.mjs report --out tests/picture-scenarios/results/my-run
```

Add `--only S01,S02` to run a few scenarios. If a run stops, use the same command to finish it. Use a new folder after you change a skill, so that you can compare the results.

## How it works

- Each scenario runs in a new session with only the Easy Read skills installed and no personal settings. The request does not name the skill, except in the 2 hand-off scenarios, so the run also tests whether the right skill loads.
- The skills' own `evals` folders are left out, so an answer cannot copy the marking scheme.
- A stronger model grades each answer against the `expect` list in [`scenarios.json`](./scenarios.json).

## What it records

| File | Contents |
|---|---|
| `outputs.json` | Every request and full answer, the skills loaded, model, commit, time, and cost. A review tool can load this file. |
| `outputs.md` | The same answers, for reading. |
| `grades.json` | The result and evidence for each expectation. |
| `summary.md` | Totals, a line for each scenario, and every expectation that was not met. |

## What it cannot tell you

The grades come from a model reading descriptions of pictures. No pictures exist yet, and no readers have seen them. A good score means that an answer followed the guidance. It does not mean that people with a learning disability understand the picture.
