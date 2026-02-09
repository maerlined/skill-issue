# DEV-015 — Ghost Files from Rejected Write + VS Code Auto-Save

- **Date**: 2026-02-09
- **Severity**: minor
- **Session**: skill-issue (vscode)
- **Context**: Setting up GitHub workflows

## What Happened
Claude Code attempted to write `.github/workflows/claude.yml` and `.github/workflows/claude-review.yml`. User rejected the write. VS Code's auto-save created empty buffer files that persisted in the editor state and problems tab, despite not existing on disk.

The ghost files were not detected by Claude's diagnostics tool — `getDiagnostics` returned empty arrays for the file URIs, and `ls` confirmed no file on disk. However, the user could see YAML parse errors in the VS Code problems tab from the `_claude_fs_left:` diff view URIs.

## Impact
No code impact. User confusion — phantom errors visible in problems tab that Claude could not reproduce or explain initially.

## Root Cause Analysis (5-Why)
1. Why do ghost files appear? → VS Code auto-save writes empty buffers when Claude Code's Write tool creates a diff view, even when the user rejects the write.
2. Why weren't they detected? → `getDiagnostics` only returns diagnostics for actual file URIs, not `_claude_fs_left:` diff view URIs.
3. Why was the diff view left open? → Claude Code's rejected Write doesn't clean up the diff view panels.
4. Why didn't Claude flag this proactively? → No awareness that rejected writes leave editor artifacts.
5. Why no cleanup step? → No post-rejection cleanup protocol exists.

## Corrective Action
- Deviation logged (this file)
- CAPA: see capa.md
- User advised to close tab / reload VS Code window
