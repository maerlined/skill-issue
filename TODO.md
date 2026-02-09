# skill-issue To-Dos

Source for GitHub issues. Synced at session boundaries via Claude Code.

## Build

- [ ] Set up `.env` with `ANTHROPIC_API_KEY` for app backend (runtime, not CI/CD) (#6)
- [ ] Test AI flow end-to-end (intake → training plan → step execution) (#7)
- [ ] UX polish — components functional but unstyled beyond shadcn defaults (#8)
- [ ] Wizard character name (TBD) (#9)
- [ ] First full QCR dry run on a real code change (#10)

## Infra

- [ ] Test Claude review pipeline end-to-end (comment @claude on a PR → label → local review) (#11)
- [ ] Extract claude-review-flag as a reusable GitHub Action / standalone repo (#12)
- [ ] Evaluate org (`skyn0t-logs`) for project-level settings, shared secrets, team features (#13)
- [ ] Periodic Claude review pickup — schedule mechanism (daily/every 2 days) or manual trigger from session (#14)
- [ ] Explore dependabot as "taxi service" — piggyback weekly dependabot run to trigger Claude issue/review pickup (#15)
- [ ] Define PR review thread resolution workflow — who resolves, when, how (#16)
- [ ] Design quality-commit resilience for user interruptions — queue, bundling, or eventual consistency (#17)
- [ ] Define branch strategy for quality/process files — dedicated branch, main exception, or eventual consistency (#18)
- [ ] Remove bypassPermissions from agent definitions — scope per agent (#19)
- [ ] Replace hardcoded paths with portable variables across tmux profiles + docs (#20)
- [ ] Clarify reviewer agent scope: read-only vs error correction (#21)
- [ ] Standardize worktree branch creation between scripts and docs (#22)
- [ ] Improve SETUP hook error handling — don't suppress real failures (#23)
- [ ] Add reviewer pane to tmux build layout (#24)
- [ ] Align coordinator model with documented haiku policy (#25)
- [ ] Design append-friendly status tracking for CAPAs — checkbox tick-off violates append-only rule
