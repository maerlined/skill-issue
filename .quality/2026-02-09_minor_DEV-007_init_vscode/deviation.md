# DEV-007 — Post-Merge/Post-Team Cleanup Not Performed

- **Date**: 2026-02-09
- **Severity**: minor
- **Session**: skill-issue-init (continued)
- **Context**: Stale worktrees, branches, and remote refs left behind after agent team work and PR merges

## What Happened
After agent team shutdown and PR merges, the following were left behind:
- 2 worktrees on disk (skill-issue-ui/, skill-issue-api/)
- 4 stale local branches (feat/ui-components, feat/api-services, feat/initial-scaffold, fix/nohoist-vite-types)
- 3 stale remote branches (feat/ui-components, feat/api-services, feat/initial-scaffold)
- 1 staged build artifact in API worktree (server/tsconfig.tsbuildinfo)

## Impact
- Git clutter accumulates — confusing branch list, wasted disk space
- Stale worktrees could lead to accidental commits on merged branches
- No data loss — all content verified on main before cleanup

## Root Cause Analysis

### 5-Why
1. Why weren't they cleaned up? — No post-merge cleanup step in the workflow
2. Why no cleanup step? — Agent team workflow focused on spawn/work/review/merge, not aftermath
3. Why wasn't aftermath considered? — Cleanup feels like housekeeping, not a "step" — easy to forget
4. Why easy to forget? — No checklist or forcing function after merge
5. Why no forcing function? — The workflow was designed for the happy path, not the full lifecycle

### Root cause
Agent team workflow and PR merge workflow both lack an explicit cleanup phase.
