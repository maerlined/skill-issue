# Session Handover — First Build: End-to-End AI Flow

**Date:** 2026-02-09
**Project:** skill-issue
**Location:** ~/CODEVENTURES/skill-issue/

## Work Items
- [ ] Build Intake Wizard — 5-step form (role, goals, experience, learning style, time commitment), no AI mention in UI
- [ ] Build Training Flow — step cards rendered by learning style, progressive disclosure
- [ ] Wire API routes — `/api/intake` (answers → Claude → training plan), `/api/step` (step detail via Claude), `/api/workspace` (mock ClickUp data)
- [ ] End-to-end smoke test — intake form → API → Claude → training plan → step cards

## Agent Plan

| Agent | Model | Branch | Scope (files/dirs) |
|-------|-------|--------|---------------------|
| coordinator | opus | main | orchestration only (delegate mode) |
| ui-worker | haiku | feat/intake-ui | `client/src/` — IntakeWizard, TrainingFlow components, App.tsx routing |
| api-worker | haiku | feat/api-wiring | `server/src/`, `shared/` — AI routes, Claude service, mock data |
| reviewer | haiku | (blocked until ui+api done) | full codebase — typecheck, review, integration check |

## Tmux Profile

Profile name: `build`
Location: `~/CODEVENTURES/skill-issue/.tmux-agents/build.sh`

## Pre-Launch Checklist
- [ ] `.env` has real `ANTHROPIC_API_KEY` (check with user)
- [ ] Worktrees created: `git worktree add ../skill-issue-ui feat/intake-ui` and `git worktree add ../skill-issue-api feat/api-wiring`
- [ ] Agent definitions exist: `.claude/agents/ui-worker.md`, `.claude/agents/api-worker.md`, `.claude/agents/reviewer.md`
- [ ] Tmux profile written to `.tmux-agents/build.sh`
- [ ] User confirmed agent table above
- [ ] `yarn install` works in all worktrees

## Context for Build Session

### What exists already
- **Client:** React router with 3 placeholder routes (`/`, `/learn`, `/admin`), shadcn/ui components (button, card, input, label, progress, slider, textarea, badge), api service stub
- **Server:** Express with route stubs (`ai.ts`, `clickup.ts`), Claude service (`claude.ts`), ClickUp adapter with mock data, prompt templates in `server/src/prompts/`
- **Shared:** TypeScript types in `shared/types.ts`

### Key constraints
- AI is invisible to the user — no chatbot UI, no "powered by AI" labels
- Wizard character name TBD — use a neutral placeholder for now
- Mock ClickUp workspace data — don't need real API keys
- Workers on haiku, reviewer on haiku
- Pre-launch verification gate is MANDATORY before spawning any agents
