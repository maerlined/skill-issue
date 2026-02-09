# CAPAs for DEV-006

## CAPA-1: Commit-After-Create Habit (Preventive)
**Action**: After creating ANY quality file (deviation, capa, README append, QCR entry), the immediately next action MUST be `git add` + `git commit`. No other work in between. Treat it as an atomic pair: create file → commit file.

**Status**: Implementing in quality.md now

## CAPA-2: Quality Events Direct to Main (Policy Decision)
**Action**: Quality-only changes (.quality/, .verification/) are committed directly to main. No branch+PR required. This is an explicit exception to the branch+PR rule because:
- Append-only documentation, zero code risk
- Immediate capture is the priority — friction suppresses logging
- The commit history on main IS the audit trail

Guard: if a quality-related change touches code or config, it goes through QCR + branch + PR.

**Status**: Implementing in quality.md now
