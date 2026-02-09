# DEV-001: Worker Agents Spawned on Opus Instead of Cost-Appropriate Model

**Type:** Deviation
**Severity:** Critical (cost impact, process violation)
**Date:** 2026-02-08
**Reported by:** mrln
**Status:** Closed — all CAPAs implemented

---

## Description

During the first agent team build (skill-issue-build), two worker agents (ui-agent, api-agent) were spawned using the default model (Opus 4.6) instead of Haiku. These agents performed routine tasks — building React components and enhancing Express routes — that did not require Opus-level reasoning. This resulted in unnecessary token consumption.

## What Happened

1. Plan specified agent team with ui-agent and api-agent as Sonnet workers
2. Memory file (`MEMORY.md`) already contained a lesson: "Always use `model: "sonnet"` for worker agents"
3. When spawning agents via `Task` tool, the `model` parameter was **not specified**
4. Without explicit `model`, agents inherit the parent model — **Opus 4.6**
5. Both agents ran their full workload on Opus (4 commits UI, 5 commits API)

## Impact

- Excessive token usage: two full Opus sessions for work that Haiku could handle
- Cost multiplier: Opus is ~30x more expensive per token than Haiku
- Violated the project's own documented lesson learned

---

## Root Cause Analysis

### Immediate Cause
The `model` parameter was omitted from both `Task` tool invocations when spawning agents.

### Contributing Factors
1. No pre-launch verification step existed — agents were spawned immediately after task creation
2. The existing memory note said "sonnet" but user expectation was actually "haiku" (cheapest viable model)
3. No checklist or gate between "plan approved" and "agents launched"

### 5-Why Analysis

1. **Why did agents run on Opus?**
   → Because the `model` parameter was not specified in the Task tool call.

2. **Why was the model parameter not specified?**
   → Because there was no pre-launch verification step that would catch the omission.

3. **Why was there no pre-launch verification?**
   → Because the workflow went directly from "plan approved" to "spawn agents" without a confirmation gate.

4. **Why was there no confirmation gate?**
   → Because the agent team workflow (documented in agent-teams.md) did not include a mandatory pre-flight check.

5. **Why didn't the workflow include a pre-flight check?**
   → Because the workflow was designed for speed/convenience, not cost control. The assumption was that the coordinator would "just remember" — which is unreliable.
