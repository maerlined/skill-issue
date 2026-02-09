# CAPAs for DEV-009

## CAPA-1: Pre-Response Gate (Preventive — replaces DEV-006 CAPA-1)
**Action**: Before responding to ANY new user input, run `git status --short`. If uncommitted quality files exist, commit them FIRST, then respond. This replaces the discipline-based "atomic pair" rule with a system check.

**Why this replaces DEV-006's CAPA**: DEV-006 said "no other work in between." That's a behavioral rule that breaks under interruption. This is a mechanical check that catches the gap regardless of why it happened.

**Status**: Already working — caught by user's checkpoint test above.

## CAPA-2: Recurrence Tracking (Preventive)
**Action**: When logging a deviation that matches a previous pattern, always:
1. Cross-reference the original (e.g., "Recurrence of: DEV-006")
2. Elevate severity if recurring (first = as-is, repeat = +1 level)
3. Include a "Recurrence Analysis" section showing the chain and trend
4. Evaluate whether the original CAPA was effective — if not, escalate the fix

Never dismiss a repeat as "same old." Recurrence is the signal that the CAPA failed.

**Status**: Implementing in QCR-003 (change classification system)
