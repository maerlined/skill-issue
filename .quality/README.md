# Quality Events

This folder tracks deviations, CAPAs, and quality events for this project.

## Structure
Each event gets its own subfolder: `YYYY-MM-DD_severity_ID_sessionID_windowID/`
- `sessionID`: first 6 chars of the Claude session/conversation ID (or `manual`)
- `windowID`: terminal context (e.g. `term1`, `pane2`, `vscode`, `bg` for background agents)
- `deviation.md` — what happened, RCA, 5-why
- `capa.md` — corrective and preventive actions with implementation status

## Severity Levels
- **critical** — cost impact, data loss, process violation with real consequences
- **major** — significant quality gap, wrong output, missed requirements
- **minor** — cosmetic, inefficiency, non-blocking issues

## Naming Convention
- `DEV-NNN` — Deviations (unplanned events, process violations)
- `CAPA-NNN` — Standalone CAPAs not tied to a specific deviation
- `OBS-NNN` — Observations (potential issues worth monitoring)

## Active Events

| Folder | ID | Severity | Status | Summary |
|--------|----|----------|--------|---------|
| `2026-02-08_critical_DEV-001_init_bg/` | DEV-001 | Critical | Closed | Worker agents spawned on Opus instead of Haiku |
| `2026-02-09_major_DEV-002_init_vscode/` | DEV-002 | Major | Open | Coordinator self-reviewed and merged without dedicated review |
| `2026-02-09_minor_DEV-003_init_vscode/` | DEV-003 | Minor | Closed | Review agent over-prompted, excessive token usage (26k for 20-line diff) |
| `2026-02-09_minor_DEV-004_init_vscode/` | DEV-004 | Minor | Closed | Unnecessary clean reinstall after config-only merge |
| `2026-02-09_major_DEV-005_init_vscode/` | DEV-005 | Major | Closed | Violated append-only rule on quality file — used replace instead of append |
| `2026-02-09_major_DEV-006_init_vscode/` | DEV-006 | Major | Closed | Quality event files left uncommitted |
| `2026-02-09_minor_DEV-007_init_vscode/` | DEV-007 | Minor | Closed | Post-merge/post-team cleanup not performed |
| `2026-02-09_minor_DEV-008_init_vscode/` | DEV-008 | Minor | Closed | Skipped QCR for verification template edit |
| `2026-02-09_major_DEV-009_init_vscode/` | DEV-009 | Major | Closed | Repeat of DEV-006 — quality file left uncommitted, CAPA escalated |
| `2026-02-09_minor_DEV-010_init_vscode/` | DEV-010 | Minor | Closed | User interruption split atomic pair — pre-response gate is the fix |
| `2026-02-09_major_DEV-002_init_vscode/` | DEV-002 | Major | Closed | CAPAs implemented: review policy (haiku agent or Copilot), PR-only merges, no self-review |
| `2026-02-09_minor_DEV-011_init_vscode/` | DEV-011 | Minor | Closed | QCR numbering collision — correction convention established |
| `2026-02-09_major_DEV-012_init_vscode/` | DEV-012 | Major | Closed | Skipped QCR for quality.md edit (recurrence of DEV-008) — post-hoc QCR gate established |
| `2026-02-09_minor_DEV-013_init_vscode/` | DEV-013 | Minor | Open | Append-only violation on QCR log — used replace instead of append (recurrence of DEV-005) |
| `2026-02-09_minor_DEV-014_init_vscode/` | DEV-014 | Minor | Open | GitHub API 404 on PR review comment replies — fell back to consolidated PR comment |
| `2026-02-09_minor_DEV-015_init_vscode/` | DEV-015 | Minor | Open | Ghost files from rejected Write + VS Code auto-save — phantom errors in problems tab |
| `2026-02-09_major_DEV-016_init_vscode/` | DEV-016 | Major | Open | Quality/process files committed to feature branch instead of main — branch strategy undefined |
| `2026-02-09_major_DEV-017_init_vscode/` | DEV-017 | Major | Open | Direct commit and push to main — TODO sync bypassed feature branch + PR workflow |
| `2026-02-09_major_DEV-016_init_vscode/` | DEV-016 | Major | Closed | CAPA resolved: Option B branch strategy — quality files to main via coordinator only (QCR-012) |
| `2026-02-09_major_DEV-017_init_vscode/` | DEV-017 | Major | Closed | CAPA resolved: corrective actions complete, preventive via Option B + agent guardrails (QCR-012) |
