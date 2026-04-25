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

## Principles in one line

> **"Nothing About Us Without Us."** Focus on barriers, not impairments; use specific, strength-based language; treat accessibility as a default, not an add-on.
