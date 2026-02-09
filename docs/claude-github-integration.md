# Claude GitHub Integration

Three-tier PR review pipeline using Copilot (free) as first pass and Claude Code
(Max subscription) for deeper review — no API costs.

## Architecture

```
PR opens
  → Copilot auto-reviews (free, GitHub-native)
  → Copilot flags complex issues with @claude in its comment
  → GitHub Action detects @claude mention → adds `claude-review` label
  → Claude Code picks up labeled PRs from local session (Max subscription)
  → Posts review back via gh CLI → removes label
```

## Components

### 1. Comment watcher — `.github/workflows/claude-flag.yml`

Lightweight GitHub Action (no Claude API). Watches for any comment containing
`@claude` from any author (Copilot, user, collaborator). Adds the `claude-review`
label to the PR.

### 2. Copilot escalation instructions — `.github/instructions/review-escalation.instructions.md`

Custom instructions for GitHub Copilot PR reviewer. Tells Copilot when to
escalate to `@claude`: security concerns, architectural decisions, shared
type changes, performance, complex logic.

### 3. Local review pickup (Claude Code session)

From any Claude Code session, check for pending reviews:

```bash
gh pr list --label claude-review --state open
```

Then for each PR:
1. Fetch diff: `gh pr diff <number>`
2. Review in current session (Max subscription, no API cost)
3. Post review: `gh pr comment <number> --body "..."`
4. Remove label: `gh pr edit <number> --remove-label claude-review`

## Triggering a review

Anyone can trigger a Claude review by writing `@claude` in a PR comment.
This includes:
- Copilot (via escalation instructions)
- You (manual)
- Collaborators

## Cost

- GitHub Action: consumes standard GitHub Actions minutes (no Claude API calls)
- Copilot review: included in your GitHub plan (no additional Claude API cost)
- Claude review: uses a local Claude Code session on a Max subscription (no Claude API metering)
- Summary: no Claude API cost; overall cost depends on your GitHub plan and Claude subscription

## Setup checklist

- [x] `.github/workflows/claude-flag.yml` — comment watcher
- [x] `.github/instructions/review-escalation.instructions.md` — Copilot instructions
- [x] Create `claude-review` label on GitHub repo
- [ ] Test end-to-end: comment @claude on a PR → label appears → review from session

## Future / TODO

- [ ] Evaluate making this repo-agnostic (global tool in timonX or standalone)
- [ ] Periodic auto-check at session start
- [ ] Support multiple repos
