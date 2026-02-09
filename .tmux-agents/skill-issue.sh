# Profile: skill-issue
# skill-issue dev session — single worktree (no active build plan)

ROLES=("coordinator" "worker-1" "worker-2" "monitor")
DIRS=(
    "$HOME/CODEVENTURES/skill-issue"
    "$HOME/CODEVENTURES/skill-issue"
    "$HOME/CODEVENTURES/skill-issue"
    "$HOME/CODEVENTURES/skill-issue"
)
CMDS=(
    "echo '=== COORDINATOR [main] ===' && git log --oneline -5"
    "echo '=== WORKER-1 ===' && git status --short"
    "echo '=== WORKER-2 ===' && git status --short"
    "echo '=== MONITOR ===' && git worktree list && echo && git branch -a"
)
