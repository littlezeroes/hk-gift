import type { DoorId, GameState, Stage } from "./_game"
export type Phase = "lobby" | "entering" | "play" | "reward"
export interface WorldProps {
  state: GameState
  phase: Phase
  activeDoor: DoorId
  stage?: Stage
  chosen: readonly string[]
  reduced: boolean
  onDoor: (id: DoorId) => void
  onPick: (item: string) => void
  onFailure: () => void
  onReady: () => void
}
