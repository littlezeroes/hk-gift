import { swaps, matches } from "./match-three"
import { groupAt, hasMove, type Board } from "./puzzle-engine"
import { doors, doorProgress, type GameState } from "./_game"

export const ROUND_KEY = "vinclub-tet-round-v1"
export const ROUND_CONFIG = [{ goal: 10, moves: 20 }, { goal: 12, moves: 18 }, { goal: 14, moves: 18 }] as const
export const MATCH_CONFIG = [{ goal: 12, moves: 18 }, { goal: 16, moves: 16 }, { goal: 20, moves: 15 }] as const
export const roundNames = ["Gom bánh mứt", "Gom trà và hạt", "Gom mâm Tết"] as const
export interface RoundSession {
  mechanic?: "match3"
  version: 1
  round: number
  board: Board
  moves: number
  counts: number[]
  guideStep: number
  replay: boolean
  progress: string
  day: number
}
export const progressKey = (state: GameState) => state.doneStages.join("|")
export function readRound(state: GameState): RoundSession | null {
  if (typeof window === "undefined") return null
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(ROUND_KEY) ?? "null")
    if (!saved || typeof saved !== "object") return null
    const s = saved as RoundSession
    if (s.version !== 1 || !Number.isInteger(s.round) || s.round < 0 || s.round > 2 || s.day !== state.day || s.progress !== progressKey(state)) return null
    if (!Number.isInteger(s.moves) || s.moves < 1 || s.moves > (s.mechanic==="match3"?MATCH_CONFIG:ROUND_CONFIG)[s.round].moves || !Number.isInteger(s.guideStep) || s.guideStep < -1 || s.guideStep > 20 || typeof s.replay !== "boolean") return null
    if (!Array.isArray(s.counts) || s.counts.length !== 5 || !s.counts.every(n => Number.isInteger(n) && n >= 0 && n <= 720)) return null
    if (!Array.isArray(s.board) || s.board.length !== 36 || !s.board.every(t => t && Number.isInteger(t.id) && t.id >= 0 && Number.isInteger(t.kind) && t.kind >= 0 && t.kind < 5)) return null
    if (new Set(s.board.map(t => t.id)).size !== 36 || !(s.mechanic==="match3"?matches(s.board).length===0&&swaps(s.board).length>0:hasMove(s.board))) return null
    const completed = state.doneStages.includes(doors[0].stages[s.round].id)
    if (s.replay !== completed || (!completed && (state.turns < 1 || s.round !== doorProgress(state, doors[0]).done))) return null
    return s
  } catch { return null }
}
export function saveRound(session: RoundSession) {
  try { window.localStorage.setItem(ROUND_KEY, JSON.stringify(session)) } catch { /* memory-only play remains available */ }
}
export function clearRound() {
  try { window.localStorage.removeItem(ROUND_KEY) } catch { /* storage may be unavailable */ }
}
export function tutorialHint(board: Board, guideStep: number,mechanic?:"match3"): number[] {
  if (guideStep < 0 || guideStep >= 2) return []
  if(mechanic==="match3"){const move=swaps(board)[0];return move?[move.a,move.b]:[]}
  return board.map((_, i) => groupAt(board, i)).filter(g => g.length >= 2 && board[g[0]].kind === guideStep).sort((a, b) => b.length - a.length)[0] ?? []
}
