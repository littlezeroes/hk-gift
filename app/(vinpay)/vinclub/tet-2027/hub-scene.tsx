"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { Component, useSyncExternalStore, type ReactNode } from "react"
import { doors, type DoorId, type GameState } from "./_game"
import { Gate } from "./_style"

export interface HubSceneProps {
  state: GameState
  suggestedId?: DoorId
  onPressGate: (id: DoorId) => void
  onPressLocked: (id: DoorId) => void
}

export function HubScene2D({ state, suggestedId, onPressGate }: HubSceneProps) {
  return (
    <div className="tet-scene-2d" data-scene="2d">
      <Image src="/vinclub/tet-2027/de-loc-a2.png" alt="Dê Lộc" width={260} height={260} priority className="mx-auto h-[260px] w-auto object-contain" />
      <div className="flex items-end gap-[var(--vp-space-inline-xs)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)]">
        {doors.map(door => <Gate key={door.id} door={door} state={state} suggested={door.id === suggestedId} onPress={() => onPressGate(door.id)} />)}
      </div>
    </div>
  )
}

const Scene3D = dynamic(() => import("./hub-scene-3d"), { ssr: false })

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

let capability: boolean | undefined
function canRender3D() {
  if (capability !== undefined) return capability
  if (new URLSearchParams(window.location.search).get("scene") === "2d") return false
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return false
  try {
    const canvas = document.createElement("canvas")
    const gl = canvas.getContext("webgl2")
    if (!gl) return false
    gl.getExtension("WEBGL_lose_context")?.loseContext()
    capability = true
    return true
  } catch { return false }
}
const subscribe = () => () => {}
// A stable, hydration-safe browser capability check. The fallback is useful during loading too.
export default function HubScene(props: HubSceneProps) {
  const supported = useSyncExternalStore(subscribe, canRender3D, () => false)
  const fallback = <HubScene2D {...props} />
  return supported
    ? <SceneBoundary fallback={fallback}><Scene3D {...props} fallback={fallback} /></SceneBoundary>
    : fallback
}
