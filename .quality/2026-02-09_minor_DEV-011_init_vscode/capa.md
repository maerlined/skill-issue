# CAPAs for DEV-011

## CAPA-1: Check Pending Queue Before Assigning QCR Numbers (Preventive)
**Action**: Before assigning any QCR number, check:
1. The QCR log file for the last used number
2. The session pending queue for reserved-but-unlogged numbers
3. Previous session notes if crossing a context boundary

**Status**: Active — convention added to quality.md

## CAPA-2: Correction Convention Established (Systemic)
**Action**: Defined three-tier correction handling based on visibility:
- Pre-commit, unseen → discard and redo (guideline)
- Pre-commit, referenced → correction row (convention)
- Post-commit → correction row always (hard rule)

Added to quality.md under "Correction Convention" section.

**Status**: Active — implemented in quality.md, first use: QCR-004→QCR-005 correction
