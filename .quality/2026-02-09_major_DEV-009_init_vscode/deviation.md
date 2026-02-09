# DEV-009 — Repeat: Quality File Left Uncommitted (Recurrence of DEV-006)

- **Date**: 2026-02-09
- **Severity**: major (elevated from minor — recurrence of a known deviation)
- **Session**: skill-issue-init (continued)
- **Context**: DEV-008 README append left uncommitted
- **Recurrence of**: DEV-006

## What Happened
After appending DEV-008 to .quality/README.md, the commit was not made before moving on. This is the same pattern as DEV-006 (quality files left uncommitted). The CAPA from DEV-006 ("atomic pairs — create file → commit file, no other work in between") was not effective in preventing recurrence.

## Why This Is Elevated to Major
A first occurrence is a gap. A recurrence is evidence that the fix isn't working. The CAPA from DEV-006 relied on discipline ("no other work in between") but had no enforcement mechanism. Discipline-based CAPAs fail under pressure.

## Recurrence Analysis
- **DEV-006** (first occurrence): 3 quality files left uncommitted. Root cause: no enforcement mechanism.
- **DEV-009** (this occurrence): 1 README append left uncommitted. Root cause: CAPA relied on memory, not a check.
- **Pattern**: the atomic pair rule is understood but breaks when task-switching occurs.
- **Trend**: same failure mode, smaller scale (3 files → 1 file) — the rule is partially internalized but not reliable.

## Root Cause Analysis

### 5-Why
1. Why was the commit skipped? — User message arrived between create and commit
2. Why did the user message interrupt the pair? — No pre-response gate to check for pending commits
3. Why no pre-response gate? — DEV-006 CAPA assumed discipline would be sufficient
4. Why was discipline assumed sufficient? — No analysis of failure modes (interruption, task-switching)
5. Why no failure mode analysis? — CAPAs were designed for the happy path, not for external interruptions

### Root cause
Discipline-based CAPAs fail under interruption. Need a system check (pre-response gate), not a behavioral rule.
