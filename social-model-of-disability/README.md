# Social Model of Disability — Agent Skill

An Agent Skill that teaches an AI assistant to apply the **social model of disability** when writing, reviewing, or rewriting content, and when advising on accessibility, design, policy, or culture.

The social model — articulated by Mike Oliver in 1983 and rooted in the 1970s work of the Union of the Physically Impaired Against Segregation (UPIAS) — holds that **disability is created by societal barriers**, not by a person's impairment. This skill applies that lens to language and design choices.

## What this skill does

When loaded, it guides the assistant to:

- Distinguish **impairment** (a variation in a person) from **disability** (the exclusion imposed by society).
- Detect and replace **ableist or pity-based language** (e.g. *wheelchair-bound*, *suffers from*, *special needs*, *crazy*, *lame*) with empowering alternatives.
- Avoid **disability metaphors** for weakness or failure ("blind to", "tone-deaf", "crazy idea").
- Rewrite content to **name the barrier and the fix**, not the person's deficit.
- Honour **self-identification** — person-first or identity-first — based on the individual's or community's preference.
- Apply the model to **design, technology, education, employment, law, sport, and culture**.

## When to use it

- Editing copy, UI text, documentation, marketing, or research for ableist language.
- Designing inclusive products, services, classrooms, buildings, or policies.
- Drafting HR policies, job descriptions, or accommodation procedures.
- Explaining the social model or disability rights to others.

## Example: before & after

Below is a paragraph (~160 words) of fundraising copy for a fictional community centre, run through the [`social-model-of-disability`](./social-model-of-disability/SKILL.MD) skill with the prompt *"Use the `social-model-of-disability` skill to review and rewrite this paragraph."*

### Before — medical-model framing

> Our community centre proudly serves the handicapped and their families. Many of our visitors suffer from autism, are wheelchair-bound, or are afflicted with mental illness, and they often struggle to participate in normal activities. We believe that even the most severely disabled victims of these tragic conditions deserve a chance to feel useful, despite being a burden on their carers and on society. Our programmes are run by able-bodied volunteers who give up their time to help these special people. We work closely with the deaf and dumb, the blind, cripples, and those who are mentally retarded, providing crafts and games adapted to their level of functioning. While we cannot cure them, we hope to brighten their lives and inspire other normal people to be grateful for what they have. Donations help us continue our charitable mission to look after those who cannot look after themselves in our caring, supportive environment.

### After — social-model framing

> Our community centre is a partnership with disabled people and their families. Visitors include autistic people, wheelchair users, and people living with mental health conditions, who participate fully whenever we remove the barriers that get in their way. We believe disabled people are valued contributors to our neighbourhood, and we design our programmes around their access needs rather than around assumptions about what they can do. Our sessions are co-led by disabled and non-disabled volunteers who share their time, skills, and lived experience. We work alongside Deaf people, blind and partially sighted people, people with physical or mobility impairments, and people with intellectual or learning disabilities, choosing crafts and games that are accessible by default — with captions, plain-language instructions, tactile materials, and quiet spaces. Our goal is not to fix anyone but to dismantle the barriers that exclude them. Donations help us keep the building, the programmes, and the conversations open to everyone.

### What changed and why

| Before | After | Why |
|---|---|---|
| "the handicapped" | "disabled people" | Removes a slur-adjacent label and centres personhood. |
| "suffer from autism" / "afflicted with mental illness" | "autistic people" / "people living with mental health conditions" | Drops pity-based framing; honours identity-first/person-first preferences. |
| "wheelchair-bound" | "wheelchair users" | A wheelchair enables freedom; it does not bind. |
| "struggle to participate in normal activities" | "participate fully whenever we remove the barriers" | Locates the problem in the environment, not the person. |
| "burden on their carers and on society" | "valued contributors to our neighbourhood" | Reframes disabled people as contributors, not costs. |
| "able-bodied volunteers… help these special people" | "disabled and non-disabled volunteers who share their time, skills, and lived experience" | Removes hierarchy and the euphemism "special". |
| "deaf and dumb, the blind, the crippled, mentally retarded" | "Deaf people, blind and partially sighted people, people with physical or mobility impairments, people with intellectual or learning disabilities" | Replaces slurs with respectful, specific language. |
| "we cannot cure them" | "our goal is not to fix anyone but to dismantle the barriers" | Rejects the medical-model "cure" frame. |
| "those who cannot look after themselves" | "the conversations open to everyone" | Removes the assumption of incapacity; centres access. |


## Files

| File | Purpose |
|---|---|
| [`SKILL.MD`](./SKILL.MD) | The skill itself — frontmatter, workflow, avoid-terms list, rewrite examples, dos and don'ts, applications. Loaded into the assistant when the skill is triggered. |
| [`description.md`](./description.md) | Extended reference material — full history, principles, criticisms, complete avoid-terms list, and twenty worked rewrite examples. Linked from `SKILL.MD` for progressive disclosure. |

## Installation

Place the `social-model-of-disability/` directory in any of the standard skill locations:

- `.agents/skills/` (project-specific)
- `~/.config/agents/skills/` (user-wide)
- `~/.config/amp/skills/` (Amp, legacy path)

The assistant will discover the skill via its frontmatter and load `SKILL.MD` when a relevant task arises.

## License

This skill is part of the `a11y-skills` repository and is licensed under the GNU Affero General Public License v3.0. See [`../LICENSE`](../LICENSE) for the full license text.

## Principles in one line

> **"Nothing About Us Without Us."** Focus on barriers, not impairments; use specific, strength-based language; treat accessibility as a default, not an add-on.
