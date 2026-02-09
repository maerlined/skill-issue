# CAPA for DEV-014 — GitHub API Reply Endpoint Failure

## Corrective Actions
- [x] Posted consolidated reply as PR comment covering all 5 points
- [x] Logged deviation for auditable RCA

## Preventive Actions
- [ ] Research correct GitHub API endpoint for replying to PR review comments (may need `pull_request_review_id` in path)
- [ ] Test API calls individually before parallelizing on unfamiliar endpoints
- [ ] Document working `gh api` patterns for PR review comment replies in memory
