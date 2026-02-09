# CAPAs for DEV-013

## CAPA-1: Pre-Flight Quality Rules Check (Preventive)
**Action**: Before editing any file under `.quality/`, read the append-only and correction conventions from quality policy first.

**Status**: Active — recorded in agent memory for future sessions

## CAPA-2: Commit Hash as Append Row (Corrective)
**Action**: When a QCR row is logged with `pending` in the Commit column, the commit hash should be recorded as a new append row (e.g., `| QCR-008 | UPDATED: commit hash \`8e5a661\` | ... |`) rather than mutating the original row.

**Status**: Active — convention for future QCR updates
