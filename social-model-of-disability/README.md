# Social Model of Disability — Agent Skill

An Agent Skill that teaches an AI assistant to apply the **social model of disability** when writing, reviewing, or rewriting content, and when advising on accessibility, design, policy, or culture.

The social model — articulated by Mike Oliver in 1983 and rooted in the 1970s work of the Union of the Physically Impaired Against Segregation (UPIAS) — holds that **disability is created by societal barriers**, not by a person's impairment. This skill applies that lens to language and design choices.

## What this skill does

When loaded, it guides the assistant to:

- Distinguish **impairment** (a variation in a person) from **disability** (the exclusion imposed by society).
- Detect and replace **ableist or pity-based language** (e.g. *wheelchair-bound*, *suffers from*, *special needs*, *crazy*, *lame*) with empowering, specific alternatives.
- Avoid **disability metaphors** for weakness or failure (*"blind to"*, *"tone-deaf"*, *"crazy idea"*), without over-flagging literal technical terms such as *"double-blind trial"*.
- Rewrite content to **name the barrier and the proposed fix separately**, without promising unverified accommodations or replacing bad news with invented good news.
- Honour **self-identification** — person-first, identity-first, or reclaimed language — based on the individual's or community's preference, and preserve direct quotes and clinical/legal codes.
- Apply the model to **design, technology, education, employment, law, sport, and culture**.

## When to use it

- Editing copy, UI text, documentation, marketing, or research for ableist language.
- Designing inclusive products, services, classrooms, buildings, or policies.
- Drafting HR policies, job descriptions, or accommodation procedures.
- Explaining the social model or disability rights to others.

## Example: before & after

Below is a paragraph (~160 words) of fundraising copy for a fictional community centre, run through the [`social-model-of-disability`](./SKILL.md) skill with the prompt *"Use the `social-model-of-disability` skill to review and rewrite this paragraph."*

### Before — medical-model framing

> Our community centre proudly serves the handicapped and their families. Many of our visitors suffer from autism, are wheelchair-bound, or are afflicted with mental illness, and they often struggle to participate in normal activities. We believe that even the most severely disabled victims of these tragic conditions deserve a chance to feel useful, despite being a burden on their carers and on society. Our programmes are run by able-bodied volunteers who give up their time to help these special people. We work closely with the deaf and dumb, the blind, cripples, and those who are mentally retarded, providing crafts and games adapted to their level of functioning. While we cannot cure them, we hope to brighten their lives and inspire other normal people to be grateful for what they have. Donations help us continue our charitable mission to look after those who cannot look after themselves in our caring, supportive environment.

### After — social-model framing

> Our community centre is open to disabled people and their families. Our visitors include autistic people, wheelchair users, and people with mental health conditions. Many face barriers to taking part in everyday activities. We believe that disabled people have the right to take part and to be valued. Our programmes are run by non-disabled volunteers who give their time. We work with Deaf people, blind people, people with physical impairments, and people with a learning disability, and we adapt crafts and games to suit each person. We want everyone to enjoy their time here. Donations help us keep our programmes running.

**Questions for the centre, kept separate from the copy:**

- Are disabled people involved in planning or running the programmes? If so, say so. If not, consider changing that first.
- Which access features are in place, such as step-free entry, captions, or a quiet room? List only the ones that exist.
- Which barriers do visitors say they face? Name them instead of "barriers".

### What changed and why

| Before | After | Why |
|---|---|---|
| "the handicapped" | "disabled people" | Removes an outdated, offensive label. |
| "suffer from autism" / "afflicted with mental illness" | "autistic people" / "people with mental health conditions" | Drops pity, and follows community preferences on wording. |
| "wheelchair-bound" | "wheelchair users" | A wheelchair gives freedom. It does not bind. |
| "struggle to participate in normal activities" | "face barriers to taking part in everyday activities" | Keeps the difficulty, and places it in the barriers rather than the person. |
| "a chance to feel useful, despite being a burden" | "the right to take part and to be valued" | Replaces pity with rights. |
| "able-bodied volunteers… help these special people" | "non-disabled volunteers who give their time" | Removes the hierarchy and keeps the fact. The rewrite does not claim that disabled people help run the sessions. |
| "deaf and dumb, the blind, cripples, mentally retarded" | "Deaf people, blind people, people with physical impairments, people with a learning disability" | Replaces slurs with respectful, specific words. |
| "adapted to their level of functioning" | "adapt crafts and games to suit each person" | Keeps the adaptation without ranking people. |
| "we cannot cure them" / "inspire other normal people to be grateful" | Removed | Neither describes what the centre does, and both treat disabled people as objects of pity. |

## Files

| File | Purpose |
|---|---|
| [`SKILL.md`](./SKILL.md) | The skill itself — frontmatter, guardrails, workflow, avoid-terms list, rewrite examples, dos and don'ts, and applications. |
| [`REFERENCE.md`](./REFERENCE.md) | Extended reference material — history, principles, criticisms, identity/reclaimed-language guidance, and full avoid-terms list. |
| [`EXAMPLES.md`](./EXAMPLES.md) | Worked rewrite examples, factual barrier-first example, and behavioural checks. |
| [`evals/evals.json`](./evals/evals.json) | Repeatable behavioural evaluation prompts and expectations. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Version history. |

## Installation

Install the repository with the skills installer:

```sh
npx skills@latest add designerzen/a11y-skills
```

Or copy the whole `social-model-of-disability/` directory into your assistant's skills folder (`.agents/skills/`, `~/.agents/skills/`, `~/.claude/skills/`, or `.github/skills/`).

The assistant discovers the skill via its frontmatter and loads `SKILL.md` when a relevant task arises.

## License

This skill is part of the `a11y-skills` repository and is licensed under the GNU Affero General Public License v3.0. See [`../LICENSE`](../LICENSE) for the full license text.

## Principles in one line

> **"Nothing About Us Without Us."** Focus on barriers, not impairments; use specific, strength-based language; treat accessibility as a default, not an add-on.
