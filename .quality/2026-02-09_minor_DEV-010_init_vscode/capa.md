# CAPAs for DEV-010

## CAPA-1: Pre-Response Gate Is the Fix (Reference)
The pre-response gate from DEV-009 CAPA-1 directly addresses DEV-010's root cause. Before responding to any new user input, `git status --short` catches uncommitted quality files. No additional CAPA needed for the interruption mechanism itself — it's already covered.

**Status**: Active — proven working (user's checkpoint test)

## CAPA-2: Pending Queue Visibility (Preventive)
**Action**: When multiple quality actions are in progress, maintain a visible pending queue showing:
- What's done
- What's next
- What's blocked and by what
- What's in intermediate state (e.g., untracked files waiting for QCR approval)

This prevents items from silently dropping out of the queue under interruption pressure.

**Status**: Implementing now (shown inline during this session, to be formalized in QCR-003)
