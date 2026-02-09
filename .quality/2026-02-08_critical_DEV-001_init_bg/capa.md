# CAPA for DEV-001: Worker Agents Spawned on Opus

**Parent deviation:** DEV-001
**Date:** 2026-02-08
**Status:** All actions implemented and verified

---

## Corrective Actions (fix this occurrence)

- [x] Documented the deviation with full RCA and 5-why
- [x] Updated MEMORY.md to specify **haiku** (not sonnet) as the default worker model
- [x] Added "model verification" as mandatory step in agent-teams.md workflow

## Preventive Actions (prevent recurrence)

### CAPA-1: Pre-Launch Verification Gate
**Status:** Implemented in `agent-teams.md` (step 4) and `MEMORY.md`

Before spawning any agent team, the coordinator MUST print a setup overview and get user confirmation:

| Agent | Model | Branch/Worktree | Scope |
|-------|-------|-----------------|-------|

- Must include: agent name, model, branch, file scope
- Must match approved plan
- User must explicitly confirm before Task tool is called
- NEVER skip — no exceptions

### CAPA-2: Default Worker Model Policy
**Status:** Implemented in `MEMORY.md`, `agent-teams.md`, and `quality.md` (global)

- Worker agents (building, testing, reviewing): **`model: "haiku"`**
- Coordination/architecture: **`model: "sonnet"`** or **`model: "opus"`** (must justify to user)
- Always specify `model` explicitly in Task tool calls — never rely on defaults
- Policy lives in global memory (`quality.md`) so it applies to ALL projects

### CAPA-3: Cost Awareness in Task Descriptions
**Status:** Implemented as policy in `quality.md`

Include a `model:` directive in task descriptions so even if the coordinator forgets, the task itself documents the intended model.

---

## Verification of Effectiveness
- [ ] Next agent team run includes pre-launch verification gate
- [ ] Haiku model is specified in Task tool calls
- [ ] Token usage reviewed after next run and compared to DEV-001
