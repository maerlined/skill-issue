# Confused Session Log — Agent Team Workflow Misunderstanding

**Date:** 2026-02-09
**Session type:** Fresh build session orientation
**Outcome:** Session abandoned — Claude misunderstood the agent team launch workflow

## Context

User started a fresh session with these references:
- `~/CODEVENTURES/skill-issue/TODO.md` — the build list
- `~/.claude/projects/-home-mrln/memory/agent-teams.md` — team workflow with pre-launch gate
- `~/.local/bin/skill-issue-tmux` — 4-pane tmux launcher
- PR #138 from skyn0t to merge
- Instruction: pre-launch verification gate is mandatory; workers on haiku

## What Claude Got Wrong

1. **Treated tmux and built-in agent teams as separate/competing approaches.** Described the built-in agent teams workflow (TeamCreate → TaskCreate → Task tool) without integrating the tmux launcher. Cited the "What Didn't Work" note about tmux being overengineered as reason to ignore it, but the user had explicitly listed the tmux launcher as a session resource.

2. **Missed that tmux IS the monitoring/launch structure for agents.** The tmux 4-pane layout is not a leftover — it's the visible session the user monitors while agents work. The agent definitions + worktrees are the engine, tmux is the interface.

3. **Got the workflow order wrong.** Initially described: pick work → create issues → create branch → create team/tasks → pre-launch gate → spawn. The correct order per user:
   - Pre-launch gate FIRST (before anything else)
   - Guide user through tmux setup (pre-defined or custom tailored to work item)
   - Claude identifies what agents the user needs
   - Create `.claude/agents/*.md` definition files
   - Prepare worktrees/branches
   - Launch/attach tmux session with agents pre-loaded
   - THEN spawn agents

4. **Didn't understand Claude's role as orchestrator.** Claude should:
   - Analyze the work item and propose agents
   - Offer choice: pre-defined tmux layout OR custom suggestions tailored to the task
   - Create agent definition files
   - Set up the tmux session (detect running or create new)
   - Pre-load agents in their panes

## Correct Workflow (as clarified by user)

1. **Pre-launch verification gate** — User states work item. Claude analyzes, proposes agent table (name/model/branch/scope), gets explicit user confirmation. NOTHING happens before this.
2. **Tmux setup guidance** — Ask user: pre-defined layout or custom? Suggest agent configs based on actual task needs.
3. **Create agent definitions** — Write `.claude/agents/*.md` with YAML frontmatter, scoped to confirmed plan.
4. **Prepare worktrees + branches** — `git worktree add` per agent.
5. **Launch tmux** — Detect running session (edit/attach) or create new. Each pane → agent worktree with config ready.
6. **Spawn agents** — Start workers in panes, pre-loaded with definitions.

## Key Lesson

The tmux launcher and built-in agent teams are NOT alternatives — they work together. Tmux provides the user-facing monitoring structure; agent teams provide the execution engine. Claude orchestrates both.

## Provided Session Transfer

This context window accomplished:
- QCR-003 implemented (change classification system)
- DEV-002 closed, DEV-007 CAPAs implemented
- DEV-011 (numbering collision) + correction convention
- DEV-012 (skipped QCR) + post-hoc QCR gate for memory edits
- Indirectives concept (transparency, trust, agency)
- Rule hierarchy (hard rule / convention / guideline)
- 7 ideas captured in external-brain
- skyn0t PR #138 open (3 content files + TODO)
- All TODO files created across 4 projects
- Verification snapshot committed

For the fresh session, you'll want:
- ~/CODEVENTURES/skill-issue/TODO.md — the build list
- ~/.claude/projects/-home-mrln/memory/agent-teams.md — team workflow with pre-launch gate
- ~/.local/bin/skill-issue-tmux — 4-pane tmux launcher
- Merge skyn0t PR #138 on GitHub when you get a chance

One thing to remember for the build session: the pre-launch verification gate is mandatory before spawning agents — print the agent/model/branch/scope table and get your confirmation first.
Workers on haiku.

Go build.
