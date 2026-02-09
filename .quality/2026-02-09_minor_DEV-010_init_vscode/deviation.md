# DEV-010 — User Interruption Split Atomic Pair

- **Date**: 2026-02-09
- **Severity**: minor
- **Session**: skill-issue-init (continued)
- **Context**: DEV-008 README append left uncommitted due to user message arriving mid-flow
- **Related**: DEV-006 (original), DEV-009 (recurrence)

## What Happened
After appending DEV-008 to README.md, a user message arrived ("but review your recent work..."). I responded to the user's message before committing the README append. The user's interruption landed between create and commit, splitting the atomic pair.

## Impact
- One quality file left uncommitted (caught during self-review)
- This is a distinct root cause from DEV-006 and DEV-009: not a discipline failure, but a system vulnerability to external interruption

## Why This Is a Separate Deviation from DEV-009
DEV-009 tracks the recurrence of the uncommitted pattern. DEV-010 tracks the specific mechanism that caused it: an incoming user message interrupting the atomic pair. The fix is different — DEV-009's CAPA (pre-response gate) is the solution to DEV-010's root cause.

## Root Cause Analysis

### 5-Why
1. Why was the commit skipped? — User message arrived after the append but before the commit
2. Why did the message interrupt? — Claude Code processes new user input as soon as it arrives
3. Why wasn't there a buffer? — No pre-response check existed to catch pending commits
4. Why no pre-response check? — The atomic pair rule assumed uninterrupted execution
5. Why assume uninterrupted execution? — The rule was designed for the agent's own flow, not for external events

### Root cause
Atomic pair rule had no resilience to external interruption. The pre-response gate (DEV-009 CAPA-1) addresses this by making the check mechanical rather than behavioral.
