# Accessibility Skills Repository

This repository collects resources related to accessibility, inclusive design, and the social model of disability, packaged as portable [Agent Skills](https://agentskills.io).

## Skills in this repository

- [`social-model-of-disability/SKILL.MD`](./social-model-of-disability/SKILL.MD) — guidance for applying the social model of disability in content and design.

## What is an Agent Skill?

A skill is a self-contained directory that contains a `SKILL.md` file with YAML frontmatter (`name` and `description`) plus any supporting reference files, scripts, or templates. Compatible agents read the description at startup and load the full instructions only when the task matches — keeping context lean.

The format is an [open standard](https://agentskills.io/specification), so the same skill folder works across Claude, Claude Code, Amp, Cursor, GitHub Copilot, OpenAI Codex, and many more.

Learn more:

- Agent Skills standard: <https://agentskills.io>
- Claude Skills overview: <https://claude.com/skills>
- Anthropic Agent Skills documentation: <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview>

## Installation

To install a skill from this repository, copy the skill directory (e.g. `social-model-of-disability/`) into the appropriate location for your AI client. The folder name must match the `name` field in the skill's frontmatter.

```bash
git clone https://github.com/designerzen/a11y-skills.git
```

Then copy `social-model-of-disability/` into one of the locations below.

> **Note for Windows users:** paths shown with `~` resolve to `%USERPROFILE%` (e.g. `C:\Users\<you>\.claude\skills\`). Use backslashes in PowerShell/CMD.

### Claude (claude.ai / Claude Developer Platform)

Upload the skill folder via the **Skills** UI on Claude.ai or the Claude Developer Platform. See the [Anthropic Agent Skills documentation](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) for the latest UI flow.

### Claude Code

| Scope | Path |
|---|---|
| Personal (all projects) | `~/.claude/skills/<skill-name>/SKILL.md` |
| Project | `.claude/skills/<skill-name>/SKILL.md` |
| Plugin | `<plugin>/skills/<skill-name>/SKILL.md` |
| Enterprise | via [managed settings](https://code.claude.com/docs/en/settings) |

```bash
mkdir -p ~/.claude/skills
cp -r social-model-of-disability ~/.claude/skills/
```

Docs: <https://code.claude.com/docs/en/skills>

### Amp

Skill precedence (first wins):

1. `~/.config/agents/skills/` — user-wide
2. `~/.config/amp/skills/` — user-wide (Amp-native)
3. `.agents/skills/` — project-specific (commit to git to share with your team)
4. `.claude/skills/` and `~/.claude/skills/` — also discovered for compatibility

You can also install with the CLI:

```bash
amp skill add https://github.com/designerzen/a11y-skills
```

Or use the command palette (`Ctrl+O`) → **skill: add**. Docs: <https://ampcode.com/manual#agent-skills>

### Cursor

| Location | Scope |
|---|---|
| `.agents/skills/` | Project |
| `.cursor/skills/` | Project |
| `~/.agents/skills/` | User (global) |
| `~/.cursor/skills/` | User (global) |

Cursor also loads skills from `.claude/skills/`, `.codex/skills/`, `~/.claude/skills/`, and `~/.codex/skills/` for compatibility. You can also import remote skills via **Cursor Settings → Rules → Add Rule → Remote Rule (GitHub)**.

Docs: <https://cursor.com/docs/context/skills>

### OpenAI Codex (CLI / IDE / app)

| Scope | Location |
|---|---|
| Repository | `.agents/skills/` (scanned from `$CWD` up to repo root) |
| User | `~/.agents/skills/` |
| Admin | `/etc/codex/skills/` |

Codex auto-detects newly installed skills; restart Codex if a skill doesn't appear. To disable a skill without removing it, add an entry in `~/.codex/config.toml`:

```toml
[[skills.config]]
path = "/path/to/skill/SKILL.md"
enabled = false
```

Docs: <https://developers.openai.com/codex/skills/>

### GitHub Copilot (VS Code, CLI, cloud agent)

| Skill type | Location |
|---|---|
| Project | `.github/skills/`, `.claude/skills/`, or `.agents/skills/` |
| Personal | `~/.copilot/skills/`, `~/.claude/skills/`, or `~/.agents/skills/` |

In VS Code, type `/skills` in chat or open **Configure Chat → Skills** to manage them. You can also point to additional folders via the `chat.agentSkillsLocations` setting.

Docs: <https://code.visualstudio.com/docs/copilot/customization/agent-skills>

### Other clients

The Agent Skills standard is supported by many additional tools, including OpenHands, Mux, Letta, Piebald, Agentman, and TRAE. A full directory of compatible clients with per-client install instructions is maintained at:

<https://agentskills.io/clients>

## Using a skill

Once installed, the agent will:

1. Read each skill's `name` and `description` at startup.
2. When you ask something that matches the description (e.g. *"rewrite this copy to avoid ableist language"*), the agent loads the full `SKILL.md` and follows its workflow.
3. You can also invoke a skill explicitly — for example: *"Use the `social-model-of-disability` skill to review this page."* In Claude Code, Cursor, and Copilot you can also type `/social-model-of-disability` in the chat input.

## Recommended Research

This repository is aligned with RIX research principles on inclusive design and accessibility:

- RIX Research & Media: <https://rixresearchandmedia.org>
- RIX Inclusive Research: <https://www.rixinclusiveresearch.org/>

These resources provide research-led guidance on accessible technology, inclusive practice, and co-design with disabled people.
