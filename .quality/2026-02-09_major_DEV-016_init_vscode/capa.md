# CAPA for DEV-016 — Quality/Process Files Committed to Feature Branch

## Corrective Actions
- [x] Deviation logged
- [ ] Decide whether to merge PR #5 as-is (accepting the mixed history) or split commits

## Preventive Actions
- [ ] Define branch strategy for quality/process files:
  - Option A: Quality changes always go to a dedicated `quality` branch, merged frequently
  - Option B: Quality changes go directly to main (exception to the "no direct main commits" rule)
  - Option C: Quality changes stay on whatever branch is active, accepted as eventual consistency (see #17)
  - Option D: Quality changes go to their own micro-PRs per event
- [ ] Add pre-commit check: if editing `.quality/` or `TODO.md`, verify you're on the intended branch
- [ ] Document the chosen strategy in quality.md
