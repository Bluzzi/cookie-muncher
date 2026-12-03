# AGENTS.md

## Installation requires user approval

Never install, upgrade or downgrade anything (project dependencies, global tools, system software, extensions, runtimes) without explicit user approval. This covers both the project and the computer.

To ask, give the exact command, package name and version, and source (registry or URL). Once approved, run only that command. Any change, or any later install, needs a new approval. If the user refuses, do not work around it.

## Skills for Claude agents

**This section applies only to Claude agents (Claude Code).** If you are any other agent (Codex, Gemini, Cursor, Copilot, etc.), skip this section and do nothing about it.

If you are a Claude agent, check whether `.agents/skills/` exists at the project root:

- **If `.agents/skills/` does not exist**, do nothing. Create no folder, link or `.gitignore` entry, and say nothing to the user about skills.
- **If `.agents/skills/` exists**, it holds the project skills, but Claude Code only discovers skills in `.claude/skills/`. If `.claude/skills` does not exist yet, link it to `.agents/skills` before starting the task, then tell the user that the skills will load in the next session:
  - macOS and Linux: `mkdir -p .claude && ln -s ../.agents/skills .claude/skills`
  - Windows (PowerShell, a directory junction needs no administrator rights): `New-Item -ItemType Directory -Force .claude; New-Item -ItemType Junction -Path .claude\skills -Target "$PWD\.agents\skills"`

  Then make sure the root `.gitignore` contains `**/.claude/` (add it if missing), so the link stays local. Never commit it, and never copy the skills instead of linking them.
