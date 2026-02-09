# CAPAs for DEV-007

## CAPA-1: Post-Merge Cleanup Checklist (Preventive)
**Action**: After every PR merge, run:
1. `git branch -d <branch>` (or `-D` if squash-merged)
2. Verify remote branch deleted (use `--delete-branch` with `gh pr merge`)
3. If worktree existed: `git worktree remove <path>`
4. `git fetch --prune` to sync remote refs

Add to agent-teams.md workflow and quality.md as standard post-merge step.

**Status**: Implementing now

## CAPA-2: Always Use --delete-branch (Preventive)
**Action**: Every `gh pr merge` command must include `--delete-branch`. Add to quality.md as a rule.

**Status**: Implementing now
