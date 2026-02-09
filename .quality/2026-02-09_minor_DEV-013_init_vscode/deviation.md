# DEV-013 — Append-Only Violation on QCR Log

- **Date**: 2026-02-09
- **Severity**: minor
- **Session**: skill-issue (new conversation)
- **Context**: Updating QCR-008 commit hash in QCR log

## What Happened
Used the Edit tool (find-and-replace) to change `| pending |` to `| \`8e5a661\` |` in the QCR log, violating the append-only rule for audit-tracked files.

## Impact
No data loss — the resulting content is correct. The violation is procedural: the mutation method (replace) bypasses the audit trail that append-only enforces.

## Root Cause Analysis (5-Why)
1. Why was replace used? → Wanted to update the commit hash in the existing QCR-008 row.
2. Why not append a correction row? → Did not consider the append-only constraint before acting.
3. Why wasn't the constraint top-of-mind? → First time interacting with this project's QCR log in this session; quality rules not yet loaded into working memory.
4. Why weren't rules loaded? → No pre-flight check of quality.md before editing audit-tracked files.
5. Why no pre-flight check? → No habit/gate enforcing "read quality rules before editing quality files."

## Corrective Action
- Deviation logged (this file)
- CAPA: see capa.md
