# CAPAs for DEV-004

## CAPA-1: Clean Reinstall Decision Rule (Preventive)
**Action**: Only `rm -rf node_modules && yarn install` when:
- `yarn.lock` changed
- Node version changed
- Suspected corruption
Otherwise: just `yarn install`.

**Status**: Implementing in quality.md now

## CAPA-2: Apply Frugality Universally (Preventive)
**Action**: The frugality principle applies to everything — agent prompts, tool calls, shell commands, file operations. Before any action, ask: "is this the minimum needed?" Not just for tokens.

**Status**: Implementing in quality.md now
