"use client"

import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Billboard } from "@react-three/drei/core/Billboard"
import { Html } from "@react-three/drei/web/Html"
import { useTexture } from "@react-three/drei/core/Texture"
import { Color, ExtrudeGeometry, MathUtils, Shape, type Group } from "three"
import { doors, doorProgress, isDoorOpen, type Door } from "./_game"
import type { HubSceneProps } from "./hub-scene"

type Palette = Record<"coral" | "cream" | "peach" | "gold" | "key" | "fill" | "rim", string>
const tokenNames = { coral: "--tet-coral-2", cream: "--tet-btn-rim", peach: "--tet-head-3", gold: "--vc-gold", key: "--tet-scene-key", fill: "--tet-scene-fill", rim: "--tet-scene-rim" } as const

function readPalette(element: HTMLElement): Palette {
  const style = getComputedStyle(element)
  return Object.fromEntries(Object.entries(tokenNames).map(([key, token]) => [key, style.getPropertyValue(token).trim()])) as Palette
}

/** One bevelled extrusion per gate: the two pillars and arch are a single draw. */
function makeArch() {
  const s = new Shape()
  s.moveTo(-0.43, 0); s.lineTo(-0.43, 0.74)
  s.absarc(0, 0.74, 0.43, Math.PI, 0, true)
  s.lineTo(0.43, 0); s.lineTo(0.25, 0); s.lineTo(0.25, 0.74)
  s.absarc(0, 0.74, 0.25, 0, Math.PI, false)
  s.lineTo(-0.25, 0); s.closePath()
  return new ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.045, bevelSegments: 3, curveSegments: 20, steps: 1 })
}

function Rhythm({ reduced }: { reduced: boolean }) {
  const { invalidate, camera } = useThree()
  useEffect(() => {
    camera.lookAt(0, 1.45, 0)
    invalidate()
    if (reduced) return
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") invalidate()
    }, 1000 / 30)
    return () => clearInterval(id)
  }, [camera, invalidate, reduced])
  useFrame(state => {
    if (!reduced) {
      state.camera.position.x = MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.3, 0.075)
      state.camera.lookAt(0, 1.45, 0)
    }
    // Small, inspectable budget: recorded after rendering, including the shadow pass.
    state.gl.domElement.setAttribute("data-draw-calls", String(state.gl.info.render.calls))
  })
  return null
}

function Mascot() {
  const texture = useTexture("/vinclub/tet-2027/de-loc-a2.png")
  return (
    <Billboard position={[0, 2.1, -0.45]}>
      <mesh>
        <planeGeometry args={[3.05, 3.05]} />
        <meshBasicMaterial map={texture} transparent alphaTest={0.03} depthWrite={false} toneMapped={false} />
      </mesh>
    </Billboard>
  )
}

function Portal({ door, index, palette, reduced, overlay, ...props }: HubSceneProps & {
  door: Door; index: number; palette: Palette; reduced: boolean; overlay: React.RefObject<HTMLDivElement>
}) {
  const open = isDoorOpen(door, props.state.day)
  const { complete, done, total } = doorProgress(props.state, door)
  const active = props.suggestedId === door.id
  const group = useRef<Group>(null)
  const shake = useRef(0)
  const age = useRef(0)
  const geometry = useMemo(() => makeArch(), [])
  useEffect(() => () => geometry.dispose(), [geometry])
  const x = (index - 2) * 1.08
  const z = 1.45 - Math.abs(index - 2) * 0.38
  useFrame((_, delta) => {
    age.current += Math.min(delta, 0.05)
    if (!group.current) return
    shake.current = Math.max(0, shake.current - delta)
    group.current.rotation.z = shake.current > 0 && !reduced ? Math.sin(shake.current * 55) * 0.045 : 0
    group.current.position.y = 0.08 + (active && !reduced ? Math.sin(age.current * 1.6) * 0.025 : 0)
  })
  const press = () => {
    if (open) props.onPressGate(door.id)
    else { shake.current = 0.45; props.onPressLocked(door.id) }
  }
  const color = !open ? palette.cream : complete ? palette.gold : palette.coral
  return (
    <group position={[x, 0.08, z]} ref={group}>
      <group onClick={event => { event.stopPropagation(); if (event.delta < 8) press() }}>
        <mesh geometry={geometry} castShadow>
          <meshStandardMaterial color={color} roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.48, 0.06]}>
          <planeGeometry args={[0.5, 0.94]} />
          <meshStandardMaterial color={open ? palette.gold : palette.peach} emissive={open ? palette.gold : palette.peach} emissiveIntensity={open ? 0.55 : 0} roughness={1} />
        </mesh>
        <mesh position={[0, -0.025, 0.11]} receiveShadow>
          <cylinderGeometry args={[0.57, 0.61, 0.12, 32]} />
          <meshStandardMaterial color={palette.peach} roughness={1} />
        </mesh>
        <mesh position={[0, 0.55, 0.13]}>
          <boxGeometry args={[1, 1.45, 0.45]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </group>
      <Html position={[0, -0.22, 0.35]} center portal={overlay} zIndexRange={[5, 0]}>
        <button type="button" onClick={press} className={`tet-scene-label ${active ? "is-active" : ""}`} aria-label={open ? `Vào cửa ${door.name}` : `Cửa ${door.name} mở ngày ${door.opensOn}`}>
          <span className="typo-caption-s">{door.name}</span>
          <span className="typo-caption-2xs text-foreground-secondary">{open ? `${done}/${total} màn` : door.opensOn}</span>
        </button>
      </Html>
    </group>
  )
}

function World({ palette, reduced, overlay, ...props }: HubSceneProps & { palette: Palette; reduced: boolean; overlay: React.RefObject<HTMLDivElement> }) {
  return (
    <>
      <Rhythm reduced={reduced} />
      <ambientLight intensity={1.1} color={palette.cream} />
      <directionalLight position={[-3, 7, 5]} color={palette.key} intensity={2.6} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={5} shadow-camera-bottom={-3} shadow-normalBias={0.025} shadow-bias={-0.0002} shadow-radius={3} />
      <directionalLight position={[4, 2, 3]} color={palette.fill} intensity={0.65} />
      <directionalLight position={[0, 4, -4]} color={palette.rim} intensity={1.6} />
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <cylinderGeometry args={[3.1, 3.2, 0.24, 64]} />
        <meshStandardMaterial color={palette.peach} roughness={1} />
      </mesh>
      <mesh position={[0, 0.15, -0.5]} receiveShadow castShadow>
        <cylinderGeometry args={[1.02, 1.12, 0.3, 48]} />
        <meshStandardMaterial color={palette.cream} roughness={1} />
      </mesh>
      <Mascot />
      {doors.map((door, index) => <Portal key={door.id} door={door} index={index} palette={palette} reduced={reduced} overlay={overlay} {...props} />)}
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * 2.2, 2.6, -1.8]} scale={[0.8, 0.24, 0.36]}>
          <sphereGeometry args={[1, 24, 12]} />
          <meshStandardMaterial color={palette.cream} roughness={1} />
        </mesh>
      ))}
    </>
  )
}

export default function HubScene3D({ fallback, ...props }: HubSceneProps & { fallback: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const overlay = useRef<HTMLDivElement>(null!)
  const [palette, setPalette] = useState<Palette | null>(null)
  const [reduced, setReduced] = useState(true)
  const [lost, setLost] = useState(false)
  useEffect(() => {
    const update = () => { if (root.current) setPalette(readPalette(root.current)) }
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-brand"] })
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const motion = () => setReduced(media.matches)
    motion(); media.addEventListener("change", motion)
    return () => { observer.disconnect(); media.removeEventListener("change", motion) }
  }, [])
  if (lost) return fallback
  return (
    <div ref={root} className="tet-scene" data-scene="3d" role="group" aria-label="Sảnh 3D: Dê Lộc và năm cửa Tết">
      {palette && <Canvas shadows="percentage" dpr={[1, 2]} frameloop="demand" camera={{ position: [0, 4, 9.5], fov: 35, near: 0.1, far: 30 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} onCreated={({ gl, camera }) => {
        camera.lookAt(0, 1.45, 0)
        gl.setClearColor(new Color(palette.peach), 0)
        gl.domElement.addEventListener("webglcontextlost", event => { event.preventDefault(); setLost(true) }, { once: true })
      }}>
        <Suspense fallback={null}><World {...props} palette={palette} reduced={reduced} overlay={overlay} /></Suspense>
      </Canvas>}
      <div className="tet-scene-overlay" ref={overlay} />
    </div>
  )
}
