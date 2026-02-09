# CAPA for DEV-015 — Ghost Files from Rejected Write + VS Code Auto-Save

## Corrective Actions
- [x] Identified ghost file source (rejected Write + auto-save)
- [x] Confirmed files don't exist on disk
- [x] Advised user on cleanup (close tab, reload window, clear editor history)

## Preventive Actions
- [ ] After a rejected Write, proactively advise user to close any diff view tabs that may have been created
- [ ] When user reports problems-tab errors, check `_claude_fs_left:` / `_claude_fs_right:` URIs in diagnostics — these are diff view artifacts, not real files
- [ ] Document this pattern in memory for future sessions
