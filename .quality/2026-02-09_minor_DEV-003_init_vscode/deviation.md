# DEV-003 — Review Agent Over-Prompted, Excessive Token Usage

- **Date**: 2026-02-09
- **Severity**: minor
- **Session**: skill-issue-init (continued)
- **Context**: PR #3 review via haiku agent

## What Happened
Haiku reviewer agent consumed 26,283 tokens and 12 tool calls to review a ~20-line diff (nohoist config + gitignore). Expected: ~8-10k tokens, 3-4 tool calls.

## Impact
- Wasted ~16k tokens (roughly 2.5x expected)
- No incorrect output — review was accurate, just over-scoped
- Violates token-saving principle established in DEV-001 CAPAs

## Root Cause Analysis

### Direct cause
Coordinator's prompt was open-ended: "focus on correctness, completeness, any issues", "are there missing packages that should also be nohoisted", "any concerns with the verification snapshot." This invited the agent to explore files beyond the diff.

### 5-Why
1. Why did the agent use 12 tool calls? — Prompt asked open-ended questions requiring exploration
2. Why was the prompt open-ended? — Coordinator wrote it as a thorough review brief, not a scoped task
3. Why wasn't it scoped? — No guideline existed for review prompt construction
4. Why wasn't there a guideline? — DEV-001 CAPAs focused on model selection, not prompt efficiency
5. Why wasn't prompt efficiency considered? — Token cost was attributed to model choice, not prompt design

### Root cause
Token-saving policy (DEV-001) addressed model selection but not prompt verbosity. A haiku agent with a bloated prompt still wastes tokens.
