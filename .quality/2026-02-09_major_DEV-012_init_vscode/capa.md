# CAPAs for DEV-012

## CAPA-1: Post-Hoc QCR Gate for Memory Policy Edits (Preventive — Mechanical)
**Action**: Any edit to `quality.md` (or other policy-level memory files) MUST be followed immediately by a QCR log entry in the active project's `.quality/qcr/` folder with flag `PENDING REVIEW`.

Format:
```
| QCR-NNN | <description of policy change> | quality.md | <risk> | PENDING REVIEW | n/a | <commit or n/a> |
```

The `PENDING REVIEW` flag means:
- The edit happened (not blocked)
- It must be reviewed at the next session boundary or verification snapshot
- If the review finds the edit was inappropriate, a correction row is appended
- The flag clears when reviewed: append a row with `reviewed <date> by <approver>`

Mechanical enforcement: the QCR log entry is git-tracked. If the entry isn't created, the pre-response gate (`git status`) catches uncommitted quality files. If the entry IS created but not reviewed, the verification snapshot checklist catches pending-review items.

**Status**: Active — implementing in quality.md

## CAPA-2: DEV-008 CAPA Failure Acknowledgment (Corrective)
**Action**: The pre-write classification check from DEV-008 was implemented but did not fire under conversational momentum. Root cause: it's a mental check with no mechanical reinforcement for memory files.

The post-hoc QCR gate (CAPA-1 above) replaces discipline-based classification for memory file edits. The pre-write classification check remains active for git-tracked project files, where the pre-response gate provides mechanical backup.

**Status**: Active — CAPA-1 provides the mechanical layer that was missing
