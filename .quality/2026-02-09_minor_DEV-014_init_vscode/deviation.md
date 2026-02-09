# DEV-014 — GitHub API Reply Endpoint Failure

- **Date**: 2026-02-09
- **Severity**: minor
- **Session**: skill-issue (vscode)
- **Context**: Replying to Copilot's inline review comments on PR #5

## What Happened
Attempted to reply to individual Copilot review comments using `gh api repos/.../pulls/comments/{id}/replies` endpoint. All 5 calls returned 404. Fell back to a consolidated `gh pr comment` instead.

## Impact
No data loss. All feedback was posted as a single PR comment instead of inline thread replies. Review traceability is slightly reduced (replies not threaded under each comment) but all points were addressed.

## Attempts Made
1. `gh api repos/maerlined/skill-issue/pulls/comments/{id}/replies` — 404 for all 5 comment IDs
2. `gh api repos/maerlined/skill-issue/pulls/5/comments/{id}/replies` — 404
3. Verified comment IDs exist via reviews endpoint — confirmed valid
4. Fell back to `gh pr comment 5 --body "..."` — succeeded

## Root Cause Analysis (5-Why)
1. Why did the API call fail? → The `/replies` sub-endpoint returned 404.
2. Why was that endpoint used? → Assumed PR review comment replies follow `pulls/comments/{id}/replies` pattern.
3. Why was the assumption wrong? → GitHub API for review comment replies may require a different endpoint or the comment IDs from the reviews endpoint may not be directly addressable via the pulls/comments endpoint.
4. Why wasn't this tested first? → Fired all 5 replies in parallel without testing one first.
5. Why no incremental testing? → Optimized for speed over safety on a non-destructive operation.

## Corrective Action
- Deviation logged (this file)
- CAPA: see capa.md
- Consolidated reply posted successfully as PR comment
