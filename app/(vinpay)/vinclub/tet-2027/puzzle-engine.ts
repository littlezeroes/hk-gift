/** Tap-to-blast: orthogonal groups, gravity, and reproducible randomness for QA. */
export const SIDE = 6
export const KINDS = 5
export type Tile = { id: number; kind: number }
export type Board = Tile[]
export function groupAt(board: Board, index: number): number[] {
  if (!board[index]) return []
  const found = new Set<number>(), pending = [index]
  while (pending.length) {
    const i = pending.pop()!
    if (found.has(i) || board[i]?.kind !== board[index].kind) continue
    found.add(i)
    if (i % SIDE > 0) pending.push(i - 1)
    if (i % SIDE < SIDE - 1) pending.push(i + 1)
    if (i >= SIDE) pending.push(i - SIDE)
    if (i < SIDE * (SIDE - 1)) pending.push(i + SIDE)
  }
  return [...found]
}
export function hasMove(board: Board) { return board.some((_, i) => groupAt(board, i).length >= 2) }
export function makeBoard(random = Math.random, startId = 0): Board {
  const board = Array.from({ length: SIDE * SIDE }, (_, i) => ({ id: startId + i, kind: Math.floor(random() * KINDS) }))
  // A guaranteed legal opening, also for unusually unlucky random sources.
  if (!hasMove(board)) board[1].kind = board[0].kind
  return board
}
export function collapse(board: Board, removed: number[], random = Math.random): Board {
  const next: Board = Array(SIDE * SIDE), gone = new Set(removed)
  let id = Math.max(...board.map(t => t.id)) + 1
  for (let col = 0; col < SIDE; col++) {
    const kept = board.filter((_, i) => i % SIDE === col && !gone.has(i))
    const missing = SIDE - kept.length
    for (let row = 0; row < SIDE; row++) next[row * SIDE + col] = row < missing ? { id: id++, kind: Math.floor(random() * KINDS) } : kept[row - missing]
  }
  if (!hasMove(next)) next[1] = { ...next[1], kind: next[0].kind }
  return next
}

/** Authored opening: every objective has a useful group, independent of refill luck. */
export function teachingBoard(targets: readonly number[]): Board {
  const order = [...targets, ...Array.from({ length: KINDS }, (_, i) => i).filter(kind => !targets.includes(kind))]
  return [2,2,1,1,3,3, 2,2,1,1,3,3, 0,0,0,0,4,4, 0,0,0,0,4,4, 1,1,1,1,2,2, 1,1,1,1,2,2].map((kind, id) => ({ id, kind: order[kind] }))
}
