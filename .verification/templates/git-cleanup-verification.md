# Verification Template: Git Cleanup (Worktrees, Branches, Remote Refs)

- **Template version**: 1.0
- **Created**: 2026-02-09
- **Last updated**: 2026-02-09

Reusable across projects. Copy to `.verification/YYYY-MM-DD_<milestone>.md` and fill in.

---

- **Date**: _YYYY-MM-DD_
- **Project**: _project name_
- **Session**: _session reference_
- **Performed by**: _agent/user_
- **Approved by**: _user sign-off_

## Pre-Cleanup Audit

| Item | Type | Branch/Path | Content merged to main? | Uncommitted work? | Decision |
|------|------|-------------|------------------------|-------------------|----------|
| _example_ | worktree | `~/project-wt/` | Yes (PR #N) | No | Remove |
| _example_ | local branch | `feat/x` | Yes (merged) | n/a | `git branch -d` |
| _example_ | local branch | `feat/y` | Yes (squash-merged) | n/a | `git branch -D` (force) |
| _example_ | remote branch | `origin/feat/x` | PR merged | n/a | Delete via `gh api` |

## Rollback Point

```
Main HEAD: <commit hash>
Rollback commands if needed:
  git branch <name> <sha>          # re-create local branch
  git worktree add <path> <branch> # re-create worktree
  git push origin <branch>         # re-create remote branch
```

## Cleanup Actions

Record exact commands run, in order.

## Post-Cleanup Verification

| Check | Expected | Actual | Pass? |
|-------|----------|--------|-------|
| `git worktree list` | Only main worktree | | |
| `git branch -a` | Only `* main` + `remotes/origin/main` | | |
| Worktree dirs on disk | Removed | | |
| `git status --short` | Clean | | |
| `git rev-parse HEAD` | Same as rollback point (no changes to main) | | |
| `git fetch --prune` | Stale remote refs pruned | | |

## Notes

- `git branch -d` only works for branches git recognizes as merged. Squash-merged branches need `-D`.
- `gh pr merge --delete-branch` deletes remote branch automatically. If not used, delete manually via `gh api -X DELETE`.
- Always `git fetch --prune` after deleting remote branches to sync local refs.
