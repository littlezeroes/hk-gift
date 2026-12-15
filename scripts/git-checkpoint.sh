#!/usr/bin/env bash
# Design CI/CD (user 26/11/2026). Usage:
#   scripts/git-checkpoint.sh save "<what changed in the design system>"  # commit all, tag checkpoint, merge into main, push
#   scripts/git-checkpoint.sh resume                                   # pull main into the current branch before working
#   scripts/git-checkpoint.sh revert                                   # back to the last checkpoint (only when the user says so)
# Conflicts are never auto-resolved: the script stops and the user settles them.
set -euo pipefail
MAIN=${MAIN_BRANCH:-main}
BR=$(git branch --show-current)
case "${1:-}" in
  save)
    MSG=${2:?"Ghi rõ đã đổi gì trong design system"}
    git add -A
    git diff --cached --quiet || git commit -m "checkpoint: $MSG"
    TAG="checkpoint/$(date +%Y%m%d-%H%M)"; git tag -a "$TAG" -m "$MSG"
    git fetch -q origin
    git switch -q "$MAIN" && git pull -q --ff-only origin "$MAIN" || true
    if ! git merge --no-ff -m "merge $BR → $MAIN: $MSG" "$BR"; then
      echo "CONFLICT khi merge $BR vào $MAIN. Người dùng gỡ tay, hoặc chạy: $0 revert"; exit 2; fi
    git push -q origin "$MAIN" "$BR" "$TAG"; git switch -q "$BR"
    echo "saved $TAG" ;;
  resume)
    git fetch -q origin
    git merge "origin/$MAIN" || { echo "CONFLICT khi pull $MAIN vào $BR. Người dùng gỡ tay, hoặc chạy: $0 revert"; exit 2; } ;;
  revert)
    git merge --abort 2>/dev/null || true
    TAG=$(git tag -l 'checkpoint/*' --sort=-creatordate | head -1); [ -n "$TAG" ] || { echo "chưa có checkpoint"; exit 1; }
    git branch -f old_branch_to_merge_back HEAD
    for b in "$BR" "$MAIN"; do git switch -q "$b"; git reset -q --hard "$TAG"; done
    git switch -q "$BR"
    echo "về $TAG · phần đổi giữ ở nhánh old_branch_to_merge_back" ;;
  *) sed -n 2,6p "$0"; exit 1 ;;
esac
