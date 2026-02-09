# CAPA for DEV-014 — GitHub API Reply Endpoint Failure

## Corrective Actions
- [x] Posted consolidated reply as PR comment covering all 5 points
- [x] Logged deviation for auditable RCA

## Preventive Actions
- [ ] Research correct GitHub API endpoint for replying to PR review comments (may need `pull_request_review_id` in path)
- [ ] Test API calls individually before parallelizing on unfamiliar endpoints
- [ ] Document working `gh api` patterns for PR review comment replies in memory

## Meta-observation: Post-action checklist drop
Pattern: when interacting with user mid-flow (conversation turn), post-action steps (commit, append to README) get dropped unless user prompts. This is the same class as DEV-006/DEV-009. Explore options:
- [ ] Pre-response self-check gate (worked in session 1, may be too heavyweight)
- [ ] Lighter-weight: wrap reminder into user-facing responses ("committed + logged" confirmation line)
- [ ] Quality comment template for standard post-action steps
- [ ] Deep-dive scheduled — revisit this CAPA for structural fix
