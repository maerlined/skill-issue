# CAPAs for DEV-003

## CAPA-1: Review Agent Prompt Template (Preventive)
**Action**: Add a scoped review prompt guideline to quality.md. Review prompts must:
- State what to read (just the diff command)
- State what to post (just the review command)
- Give 1-2 sentence context on the change, not a full brief
- Never include exploratory questions ("are there missing...", "any concerns...")

**Template**:
```
Read the diff with `gh pr diff N --repo owner/repo`.
Post a review via `gh pr review N --comment --repo owner/repo`.
Context: <1-2 sentences on what the change does>.
Post LGTM or findings. Sign: "Reviewed by haiku agent via Claude Code".
```

**Status**: Implementing now

## CAPA-2: Token Budget Awareness (Preventive)
**Action**: Add to agent model policy in quality.md: for review agents, expect ~3-4 tool calls and ~8-12k tokens on a typical PR. If a review exceeds 20k tokens, flag as a prompt efficiency issue.

**Status**: Implementing now
