# Accessibility Skills Repository

This repository collects resources related to accessibility, inclusive design, and the social model of disability, packaged as portable [Agent Skills](https://agentskills.io).

## Skills in this repository

- [`social-model-of-disability/SKILL.MD`](./social-model-of-disability/SKILL.MD) — guidance for applying the social model of disability in content and design.
- [`make-easy-to-read/SKILL.md`](./make-easy-to-read/SKILL.md) — create or review Easy Read information for people with a learning disability, preserving meaning, aiming for WCAG 2.2 AAA in HTML output, and supporting human review (version 1.2).

### Example: before & after

Below is a paragraph (~160 words) of fundraising copy for a fictional community centre, run through the [`social-model-of-disability`](./social-model-of-disability/SKILL.MD) skill with the prompt *"Use the `social-model-of-disability` skill to review and rewrite this paragraph."*

#### Before — medical-model framing

> Our community centre proudly serves the handicapped and their families. Many of our visitors suffer from autism, are wheelchair-bound, or are afflicted with mental illness, and they often struggle to participate in normal activities. We believe that even the most severely disabled victims of these tragic conditions deserve a chance to feel useful, despite being a burden on their carers and on society. Our programmes are run by able-bodied volunteers who give up their time to help these special people. We work closely with the deaf and dumb, the blind, cripples, and those who are mentally retarded, providing crafts and games adapted to their level of functioning. While we cannot cure them, we hope to brighten their lives and inspire other normal people to be grateful for what they have. Donations help us continue our charitable mission to look after those who cannot look after themselves in our caring, supportive environment.

#### After — social-model framing

> Our community centre is a partnership with disabled people and their families. Visitors include autistic people, wheelchair users, and people living with mental health conditions, who participate fully whenever we remove the barriers that get in their way. We believe disabled people are valued contributors to our neighbourhood, and we design our programmes around their access needs rather than around assumptions about what they can do. Our sessions are co-led by disabled and non-disabled volunteers who share their time, skills, and lived experience. We work alongside Deaf people, blind and partially sighted people, people with physical or mobility impairments, and people with intellectual or learning disabilities, choosing crafts and games that are accessible by default — with captions, plain-language instructions, tactile materials, and quiet spaces. Our goal is not to fix anyone but to dismantle the barriers that exclude them. Donations help us keep the building, the programmes, and the conversations open to everyone.

#### What changed and why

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

Then copy the skill folder you want (for example, `social-model-of-disability/` or `make-easy-to-read/`) into one of the locations below.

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
cp -r social-model-of-disability make-easy-to-read ~/.claude/skills/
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

Install the required skill :

Run the skills.sh installer:
npx skills@latest add designerzen/a11y-skills

Once installed, the agent will:

1. Read each skill's `name` and `description` at startup.
2. When you ask something that matches the description (e.g. *"rewrite this copy to avoid ableist language"*), the agent loads the full `SKILL.md` and follows its workflow.
3. You can also invoke a skill explicitly — for example: *"Use the `social-model-of-disability` skill to review this page."* In Claude Code, Cursor, and Copilot you can also type `/social-model-of-disability` in the chat input.

## Rendered HTML version

A standalone, accessible HTML version of this README is built automatically on every push to `main` by the [`Build explanation page`](./.github/workflows/build-explanation.yml) GitHub Action and published to GitHub Pages. The workflow:

1. Reads `README.MD` on the runner.
2. Renders it to HTML with [`marked`](https://marked.js.org) via [`.github/workflows/build-explanation.mjs`](./.github/workflows/build-explanation.mjs).
3. Wraps it in a styled, responsive template with a skip link, semantic landmarks, and `prefers-color-scheme` support.
4. Uploads the result as a Pages artifact and deploys it with [`actions/deploy-pages`](https://github.com/actions/deploy-pages).

To enable it on a fork, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**, then push to `main` or run the action manually via **Actions → Build explanation page → Run workflow**.

## Recommended Research

This repository is aligned with RIX research principles on inclusive design and accessibility:

- RIX Research & Media: <https://rixresearchandmedia.org>
- RIX Inclusive Research: <https://www.rixinclusiveresearch.org/>

These resources provide research-led guidance on accessible technology, inclusive practice, and co-design with disabled people.

## Accessibility

This repository maintains an [`ACCESSIBILITY.md`](./ACCESSIBILITY.md) manifest (based on [`mgifford/ACCESSIBILITY.md`](https://github.com/mgifford/ACCESSIBILITY.md)) targeting **WCAG 2.2 Level AAA**, **ATAG 2.0 Level AAA** authoring guardrails, cognitive and Easy Read clarity, and zero-barrier issue reporting.

## License

This repository is licensed under the GNU Affero General Public License v3.0. See [`LICENSE`](./LICENSE) for the full license text.
