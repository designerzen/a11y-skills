# Accessibility Skills Repository

This repository collects resources related to accessibility, inclusive design, and the social model of disability.

## Social Model of Disability

- [`social-model-of-disability/SKILL.MD`](./social-model-of-disability/SKILL.MD) — Claude Skill metadata and usage guidance for applying the social model in content and design.

## How to Use These Skills

The contents of this repository are packaged as **Agent Skills** — self-contained folders that Claude (and compatible agents such as Amp) can load on demand to gain task-specific guidance.

### What is a skill?

A skill is a directory containing a `SKILL.md` file with YAML frontmatter (`name` and `description`) plus any supporting reference files. The agent reads the description at startup and loads the full instructions only when the task matches — keeping context lean.

Learn more:

- Claude Skills overview: <https://claude.com/skills>
- Agent Skills documentation: <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview>

### Installing a skill from this repo

Copy the skill directory (e.g. `social-model-of-disability/`) into one of the standard skill locations:

| Scope | Path |
|---|---|
| Project-specific | `.agents/skills/` (inside your project root) |
| User-wide | `~/.config/agents/skills/` |
| Amp (legacy) | `~/.config/amp/skills/` |

For Claude.ai or the Claude Developer Platform, upload the skill folder via the **Skills** UI as described in the documentation linked above.

Client-specific install instructions for most agents and IDEs are collected at <https://agentskills.io/clients>.

### Using a skill

Once installed, the agent will:

1. Read each skill's `name` and `description` at startup.
2. When you ask something that matches the description (e.g. "rewrite this copy to avoid ableist language"), the agent loads the full `SKILL.md` and follows its workflow.
3. You can also invoke a skill explicitly by name — for example: *"Use the `social-model-of-disability` skill to review this page."*

## Recommended Research

This repository is aligned with RIX research principles on inclusive design and accessibility. For more information, see:

- RIX Research & Media: https://rixresearchandmedia.org
- RIX Inclusive Research: https://www.rixinclusiveresearch.org/

These resources provide research-led guidance on accessible technology, inclusive practice, and co-design with disabled people.
