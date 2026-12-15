#!/bin/zsh
# Keeps the dev server on :3366 alive: restarts it when it exits (e.g. heap out of memory after compiling many routes).
cd "$(dirname "$0")/../.."
while true; do
  NODE_OPTIONS=--max-old-space-size=12288 npx next dev --webpack --port ${PORT:-3366} >> /tmp/dev-3366.log 2>&1
  echo "[supervisor] dev server exited $(date +%T), restarting" >> /tmp/dev-3366.log
  sleep 3
done
