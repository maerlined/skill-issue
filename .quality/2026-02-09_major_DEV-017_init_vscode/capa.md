# CAPA for DEV-017 — Direct Commit and Push to Main

## Corrective Actions
- [x] Deviation logged
- [ ] Revert commit on main
- [ ] Redo TODO sync via feature branch + PR

## Preventive Actions
- [ ] Never chain `git push` with other commands — always separate so the push gets its own permission prompt
- [ ] Before any `git push`, verify branch name explicitly (e.g., print branch before pushing)
- [ ] Consider git hook or alias that warns on push to main

## HIGHEST PRIORITY — Parallel Session Discipline
Quality/process flows and feature work MUST be kept separate at all times:
- Quality commits (deviations, CAPAs, README updates) → dedicated branch or approved process flow
- Feature commits (code, infra, docs) → feature branch + PR
- TODO/issue syncs → same as quality (process file)
- **NEVER mix these in the same commit, branch, or push**
- When running parallel sessions (e.g., build agent team + quality tracking), each session must be branch-aware and must not cross-contaminate
- Merges to main ONLY via platform (GitHub) with user approval

## Corrective Action Log
- `fb034ef` — reverted `85cbf4a` on main, pushed
- Created `chore/todo-sync-and-quality` branch from reverted main
- Stashed quality files before revert, restored on process branch
- Background agent (af787b9) failed — bash permissions auto-denied in background mode. Executed fix in foreground instead.
- TODO.md #19–#25 re-apply and final commit pending

## Resolution — 2026-02-09 (QCR-012)

Corrective actions completed:
- [x] Revert done (`fb034ef`)
- [x] TODO sync redone via `chore/todo-sync-and-quality` branch, merged as PR #26 (`4b7b3a9`)

Preventive actions addressed by Option B branch strategy (DEV-016 CAPA):
- [x] Quality files go to main via coordinator only — workers prohibited in agent defs
- [x] Parallel session discipline codified: coordinator owns quality, workers own feature code
- [ ] Git hook for push-to-main warning (deferred — low priority with agent guardrails)
- [ ] Never chain `git push` (standing instruction — not enforceable via tooling)

**Status: CLOSED** — root cause addressed by branch strategy + agent guardrails
