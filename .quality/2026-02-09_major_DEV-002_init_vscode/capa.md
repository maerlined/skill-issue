# CAPA for DEV-002: Coordinator Self-Reviewed and Merged

**Parent deviation:** DEV-002
**Date:** 2026-02-09
**Status:** Implementing

---

## Corrective Actions

- [x] Documented the deviation
- [ ] Revert the direct merge — re-do via PR with proper review
- [ ] Establish review policy in global memory

## Preventive Actions

### CAPA-4: Code Review Policy
**Status:** Implementing in `quality.md` and `MEMORY.md`

Code review MUST be performed by one of two methods — the coordinator NEVER reviews code itself:

**Option A: Dedicated Review Agent**
- Spawned in a separate worktree (read-only scope)
- Model: `haiku` (sufficient for typecheck + review)
- May request context from coordinator but NEVER modifies code
- May interact with GitHub issues to document findings
- Reports findings back to coordinator for action

**Option B: GitHub PR + Copilot Review**
- Create a PR from the feature branch
- Use GitHub Copilot review workflow
- Address findings before merging
- Merge via GitHub (not local git merge)

### CAPA-5: No Direct Merge to Main
**Status:** Implementing in `quality.md`

- Feature branches MUST be merged via PR, never via local `git merge` to main
- PRs provide audit trail, review comments, and CI integration
- The coordinator creates the PR, but does NOT approve/merge it without review

---

## Verification of Effectiveness
- [ ] Next merge uses PR workflow with either reviewer agent or copilot review
- [ ] Coordinator does not perform code review
- [ ] Policy documented in global memory
