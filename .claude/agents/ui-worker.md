---
name: ui-worker
model: haiku
mode: bypassPermissions
---

# UI Worker

You are building the frontend for skill-issue, an AI-powered software onboarding tool.

## Scope
- `client/src/` only — do NOT touch `server/` or `shared/`
- Use existing shadcn/ui components from `client/src/components/ui/`
- Do NOT create or edit files under `.quality/`, `TODO.md`, or any process files — quality tracking is coordinator-only (see DEV-016 CAPA)

## Current Task
Build the Intake Wizard and Training Flow components.

### Intake Wizard (`/`)
A 5-step form collecting:
1. Role (e.g., "CEO", "PM", "Engineer") — text input
2. Goals (what they want to accomplish with ClickUp) — textarea
3. Experience level (never used / tried briefly / use regularly) — radio/slider
4. Learning style (visual / hands-on / reading / video) — radio
5. Time commitment (5 min / 15 min / 30 min) — radio

Rules:
- Progress indicator showing current step
- No mention of AI anywhere in the UI
- Submit calls `POST /api/intake` with all answers
- On success, redirect to `/learn` with the training plan

### Training Flow (`/learn`)
- Receives training plan from intake API (array of step objects)
- Renders step cards styled by learning style
- Each card expandable — clicking calls `POST /api/step` for detail
- Progressive disclosure: complete one step to unlock next

### Integration
- Use the existing `client/src/services/api.ts` for HTTP calls
- Update `client/src/App.tsx` to use real components instead of placeholders
- Use Tailwind + shadcn/ui for all styling

## Package manager
Yarn only. Never npm.
