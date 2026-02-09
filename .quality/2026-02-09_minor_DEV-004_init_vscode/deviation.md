# DEV-004 — Unnecessary Clean Reinstall After Config-Only Merge

- **Date**: 2026-02-09
- **Severity**: minor
- **Session**: skill-issue-init (continued)
- **Context**: Post-merge verification of PR #3

## What Happened
After merging PR #3 (nohoist config change in `package.json`), ran `rm -rf node_modules && yarn install` (12s) instead of just `yarn install` (~2-3s). The merge changed no dependencies — only workspace config — so a clean reinstall was unnecessary.

## Impact
- ~10s wasted, unnecessary disk I/O
- Pattern of over-engineering verification steps
- Third instance of doing more than needed (DEV-001: wrong model, DEV-003: over-prompted, now: over-reinstalled)

## Root Cause Analysis

### 5-Why
1. Why clean reinstall? — Assumed nohoist change required re-linking from scratch
2. Why assume that? — Defaulted to "safest option" without checking if it was needed
3. Why default to safest? — No guideline on when clean reinstall is warranted vs plain `yarn install`
4. Why no guideline? — Frugality principle wasn't applied to verification steps, only to agent spawning
5. Why only agents? — Token cost is visible; time/IO cost of shell commands felt "free"

### Root cause
Frugality mindset applied inconsistently — agent tokens are tracked but shell command overhead is not questioned.
