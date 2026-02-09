# DEV-016 — Quality/Process Files Committed to Feature Branch

- **Date**: 2026-02-09
- **Severity**: major
- **Session**: skill-issue (vscode)
- **Context**: Working on feat/claude-github-integration branch

## What Happened
Quality events (DEV-014, DEV-015), CAPA updates, TODO.md sync, and GitHub Issue creation were all committed to the `feat/claude-github-integration` feature branch instead of main or a dedicated quality branch.

Affected commits on the feature branch:
- `e5251a7` — DEV-014 deviation + CAPA
- `3979e8a` — CAPA meta-observation + TODO.md update
- `c3ac34b` — DEV-015 deviation + CAPA
- `86d615f` — TODO.md sync with issue numbers
- `5939c91` — issue #16 TODO
- `7d0af17` — issue #17 TODO

## Impact
- If PR #5 is rejected or abandoned, all quality records on this branch would be lost
- Quality records are coupled to a feature PR they don't belong to
- The PR's diff is polluted with unrelated quality changes, making review harder
- Squash-merging would flatten quality history into a single "infra" commit

## Root Cause Analysis (5-Why)
1. Why were quality files on the feature branch? → Was already checked out on the feature branch when quality events occurred.
2. Why not switch to main first? → No guideline exists for where quality changes should be committed.
3. Why no guideline? → Quality framework defines what to record but not where (which branch).
4. Why wasn't this considered earlier? → Previous sessions were mostly on main, so the problem didn't surface.
5. Why mostly on main? → Earlier work didn't use feature branches as consistently.

## Corrective Action
- Deviation logged (this file — note: also on the feature branch, which is ironic)
- CAPA: see capa.md
- GitHub Issue created for branch strategy design
