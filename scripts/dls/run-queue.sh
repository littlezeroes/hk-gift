#!/bin/zsh
# Runs every packet in docs/ui/packets/queue.txt in order; each packet gets at most 2 attempts (run-packet enforces it).
cd "$(dirname "$0")/../.."
while read -r p; do
  [ -z "$p" ] && continue
  for i in 1 2; do
    node scripts/dls/run-packet.mjs "$p"
    st=$(node -e "const s=require('./docs/ui/packets/status.json');const id=require('./$p').id;console.log((s[id]||{}).state||'')")
    [ "$st" = "done" ] || [ "$st" = "needs-human" ] && break
  done
done < docs/ui/packets/queue.txt
echo "queue finished $(date +%T)"
