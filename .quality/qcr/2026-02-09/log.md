# QCR Log — 2026-02-09

| ID | Title | Scope | Risk | Approval | Smoke Result | Commit |
|----|-------|-------|------|----------|-------------|--------|
| QCR-001 | nohoist Vite packages | `package.json` | low | retroactive — QCR flow not yet established | typecheck PASS, dev server PASS, endpoints PASS | `911c365` |
| QCR-002 | add tsbuildinfo to gitignore | `.gitignore` | low | retroactive — QCR flow not yet established | n/a (gitignore only) | `6ce4c4a` |
| QCR-003 | Change classification system (Levels, pre-write check, status convention, escalation flow) | `memory/quality.md` (global policy) | low | approved 2026-02-09 (previous session) | n/a (policy doc, not code) | n/a (memory file, not git-tracked) |
| QCR-004 | Commit verification templates | `.verification/templates/` | low | approved by maerlined | git status clean PASS | `57c673f` |
| QCR-004 | CORRECTION: numbering collision — QCR-004 was reserved for transparency policy (previous session). Verification templates renumbered to QCR-005. | n/a | n/a | n/a | signed maerlined |
| QCR-005 | Commit verification templates | `.verification/templates/` | low | approved by maerlined | git status clean PASS | `57c673f` |
| QCR-004 | WITHDRAWN: transparency reframed as indirective (not enforceable as policy). See quality.md Indirectives section + skyn0t content/offline/note-indirectives-transparency.md | n/a | withdrawn | n/a | signed maerlined |
| QCR-006 | Add Indirectives section to quality.md (transparency, trust, agency) | `memory/quality.md` | low | PENDING REVIEW — live-directed during conversation | n/a (memory file) | n/a |
| QCR-007 | Add post-hoc QCR gate rule + DEV-012 cross-project log entry to quality.md | `memory/quality.md` | low | PENDING REVIEW — CAPA implementation for DEV-012 | n/a (memory file) | n/a |
| QCR-008 | Move `ingy_use-case.ipynb` to `docs/architecture/` | `docs/architecture/`, root | low | pre-approved — no code touched, file move only — signed maerlined | n/a (directory restructure) | `8e5a661` |
| QCR-009 | Rewrite memory/agent-teams.md (two-session pipeline, tmux integration) | `memory/agent-teams.md` (global policy) | low | PENDING REVIEW — corrected workflow per confused-session log | n/a (memory file) | n/a |
| QCR-010 | Rewrite memory/tmux.md (profile system, SETUP hook, VS Code integration) | `memory/tmux.md` (reference) | low | PENDING REVIEW — aligned with timonX profile format | n/a (memory file) | n/a |
| QCR-011 | Update MEMORY.md — add periodic review policy, timonX/tmux section update, new projects section | `memory/MEMORY.md` (index) | low | PENDING REVIEW — reflects session-2 changes | n/a (memory file) | n/a |
| QCR-012 | Implement Option B branch strategy — update agent defs, close DEV-016 + DEV-017 CAPAs | `.claude/agents/*.md`, `.quality/` | low | approved by maerlined | pending | pending |
| QCR-012 | UPDATED: commits `97da1c5` (QCR log), `e50a551` (agent defs), `e08c780` (DEV-016 CAPA), `fd99035` (DEV-017 CAPA), `4b57306` (README) | n/a | n/a | n/a | all committed | see list |
