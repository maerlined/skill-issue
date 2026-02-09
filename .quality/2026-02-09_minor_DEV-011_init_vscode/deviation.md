# DEV-011 — QCR Numbering Collision

- **Date**: 2026-02-09
- **Severity**: minor
- **Session**: skill-issue-init (continued, new context window)
- **Context**: Assigning QCR number for verification templates commit

## What Happened
Assigned QCR-004 to the verification templates commit without checking the pending queue from the previous session. QCR-004 was already reserved for the transparency policy (presented but not yet approved). Resulted in a numbering collision.

## Impact
No data loss or code impact. Caught before commit by user. Led to establishing the correction convention for audit-tracked files.

## Root Cause Analysis (5-Why)
1. Why was the wrong number used? → Checked only the log file for the next available number.
2. Why wasn't the pending queue checked? → Treated the log file as the single source of truth for QCR numbers.
3. Why was the pending queue not consulted? → Context boundary — the reservation existed in a previous session's pending queue, carried forward only in session notes.
4. Why aren't reservations in the log? → No convention for logging "presented but not approved" QCRs.
5. Why not? → The QCR flow only logs approved changes — no placeholder mechanism for pending approvals.

## Corrective Action
- QCR-004 entry kept in log with CORRECTION row appended
- Verification templates renumbered to QCR-005
- Correction convention established in quality.md
