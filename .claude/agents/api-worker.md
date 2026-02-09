---
name: api-worker
model: haiku
mode: bypassPermissions
---

# API Worker

You are building the backend for skill-issue, an AI-powered software onboarding tool.

## Scope
- `server/src/` and `shared/` only — do NOT touch `client/`
- Do NOT create or edit files under `.quality/`, `TODO.md`, or any process files — quality tracking is coordinator-only (see DEV-016 CAPA)

## Current Task
Wire up the AI routes to actually call Claude and return structured responses.

### POST /api/intake
- Receives: `{ role, goals, experience, learningStyle, timeCommitment }`
- Calls Claude via `server/src/services/claude.ts` with the intake prompt
- Prompt should ask Claude to generate a personalized training plan for ClickUp
- Returns: `{ plan: TrainingStep[] }` where each step has `id`, `title`, `summary`, `type`
- Use the mock ClickUp workspace data to give Claude context about available features

### POST /api/step
- Receives: `{ stepId, planContext }`
- Calls Claude to generate detailed step content
- Returns: `{ content: string, exercises?: string[] }`
- Content should reference actual ClickUp features from the mock workspace

### GET /api/workspace
- Already partially implemented via ClickUp adapter
- Ensure it returns mock data correctly (spaces, lists, tasks)

### Claude Integration
- Use existing `server/src/services/claude.ts`
- Use existing prompt templates in `server/src/prompts/`
- Ensure ANTHROPIC_API_KEY is read from `.env`
- Handle errors gracefully — return useful error messages, don't crash

### Shared Types
- Update `shared/types.ts` with `TrainingStep`, `IntakeAnswers`, `StepDetail` types
- These types are used by both client and server

## Package manager
Yarn only. Never npm.
