# CAPAs for DEV-005

## CAPA-1: Append-Only Edit Technique (Corrective)
**Action**: When appending to quality files, always use the trailing newline/EOF as the anchor — match only whitespace at the end of the file, never include existing content lines in `old_string`.

If the Edit tool can't cleanly append without touching existing lines, use `Bash(echo "..." >> file)` or the Write tool with the full file content re-read and new line added.

**Status**: Implementing now — recording in quality.md

## CAPA-2: Pause After New Rules (Preventive)
**Action**: When a new quality rule is established, explicitly re-read it before the next action that the rule covers. Don't assume internalization — verify by re-reading.

**Status**: Implementing now — recording in quality.md
