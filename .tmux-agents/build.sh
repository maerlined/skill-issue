# Profile: build
# skill-issue first build — intake UI + API wiring + reviewer

SETUP=(
    "cd $HOME/CODEVENTURES/skill-issue && git worktree add ../skill-issue-ui -b feat/intake-ui 2>/dev/null || true"
    "cd $HOME/CODEVENTURES/skill-issue && git worktree add ../skill-issue-api -b feat/api-wiring 2>/dev/null || true"
)

ROLES=("coordinator" "ui-worker" "api-worker" "monitor")
DIRS=(
    "$HOME/CODEVENTURES/skill-issue"
    "$HOME/CODEVENTURES/skill-issue-ui"
    "$HOME/CODEVENTURES/skill-issue-api"
    "$HOME/CODEVENTURES/skill-issue"
)
CMDS=(
    "echo '=== COORDINATOR [main] ===' && git log --oneline -5"
    "echo '=== UI-WORKER [feat/intake-ui] ===' && git log --oneline -3 && git status --short"
    "echo '=== API-WORKER [feat/api-wiring] ===' && git log --oneline -3 && git status --short"
    "echo '=== MONITOR ===' && git worktree list && echo && git status --short"
)
