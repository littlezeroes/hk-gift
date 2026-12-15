"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import s from "./machinex.module.css"

/** Original Blender geometry rendered live: moving camera and service capsule. */
export function RealmScene({ elapsed, playing, reduced }: { elapsed: number; playing: boolean; reduced: boolean }) {
 const canvasRef = useRef<HTMLCanvasElement>(null)
 const motion = useRef({ elapsed, playing, reduced })
 const [ready, setReady] = useState(false)
 useEffect(() => { motion.current = { elapsed, playing, reduced } }, [elapsed, playing, reduced])
 useEffect(() => {
  const canvas = canvasRef.current
  if (!canvas || reduced) return
  let renderer: THREE.WebGLRenderer
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, powerPreference: "high-performance" }) } catch { return }
  let disposed = false
  let frame = 0
  const scene = new THREE.Scene()
  const tokens = getComputedStyle(canvas)
  const color = (name: string) => new THREE.Color(tokens.getPropertyValue(name).trim())
  scene.background = color("--mx-structure")
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, .1, 250)
  camera.position.set(-12, 11, 22)
  camera.lookAt(0, 2.6, -4)
  renderer.setPixelRatio(1)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.LinearToneMapping
  renderer.toneMappingExposure = .9
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  scene.add(new THREE.HemisphereLight(color("--mx-sky-light"), color("--mx-bounce-light"), 1.1))
  const key = new THREE.DirectionalLight(color("--mx-key-light"), 2.5)
  key.position.set(-6, 15, 8); key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.camera.left = -18; key.shadow.camera.right = 18
  key.shadow.camera.top = 20; key.shadow.camera.bottom = -12
  key.shadow.normalBias = .035
  key.target.position.set(0, 0, -3)
  scene.add(key, key.target)
  const fill = new THREE.DirectionalLight(color("--mx-fill-light"), .8)
  fill.position.set(9, 12, -3); scene.add(fill)
  const observer = new ResizeObserver(() => {
   if (!canvas.parentElement) return
   const { width, height } = canvas.parentElement.getBoundingClientRect()
   if (!width || !height) return
   renderer.setSize(width, height, false); camera.aspect = width / height; camera.fov = camera.aspect < 1 ? 56 : 34; camera.updateProjectionMatrix()
  })
  if (canvas.parentElement) observer.observe(canvas.parentElement)
  let model: THREE.Group | undefined
  const moving: { object: THREE.Object3D; y: number }[] = []
  new GLTFLoader().load("/vinclub/brand-lab/machinex/realm.glb", gltf => {
   if (disposed) { gltf.scene.traverse(object => { if (object instanceof THREE.Mesh) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach(material => material.dispose()) } }); return }
   model = gltf.scene
   model.traverse(object => {
    if (object instanceof THREE.Mesh) { object.castShadow = /Gateway|Counter|Concierge|Drone|Stepping/.test(object.name); object.receiveShadow = true }
    if (/Concierge|Optical_sensor|Drone_arm|Drone_rotor/.test(object.name)) moving.push({ object, y: object.position.y })
   })
   scene.add(model)
   lastRender = -1
   setReady(true)
  }, undefined, () => { /* Keep the inspected Blender poster when loading/WebGL fails. */ })
  let lastRender = -1
  let lastFrameTime = 0
  const frameInterval = new URLSearchParams(window.location.search).has("offline") ? 0 : 40
  function animate(now: number) {
   if (disposed) return
   const { elapsed: time, reduced: reduce } = motion.current
   const t = reduce ? 0 : Math.max(0, time - 3)
   const ease = (1 - Math.cos(Math.min(t / 5, 1) * Math.PI)) / 2
   camera.position.set(-12 + ease * 3.5, 11 - ease * 1.5, 22 - ease * 2)
   camera.lookAt(.5 + ease * .5, 2.6, -4)
   moving.forEach(({ object, y }) => { object.position.y = y + Math.sin(t * 2.2) * .22 })
   canvas!.dataset.sceneTime = t.toFixed(3)
   canvas!.dataset.cameraX = camera.position.x.toFixed(3)
   canvas!.dataset.movingObjects = String(moving.length)
   if ((time !== lastRender || !model) && now - lastFrameTime >= frameInterval) { renderer.render(scene, camera); lastRender = time; lastFrameTime = now }
   frame = requestAnimationFrame(animate)
  }
  frame = requestAnimationFrame(animate)
  return () => {
   disposed = true; cancelAnimationFrame(frame); observer.disconnect()
   model?.traverse(object => { if (object instanceof THREE.Mesh) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach(material => material.dispose()) } })
   renderer.dispose()
  }
 }, [reduced])
 return <div className={s.liveRealm} data-ready={ready && !reduced} data-renderer={ready && !reduced ? "webgl-original-blender-scene" : "static-fallback"}><img src="/vinclub/brand-lab/machinex/realm.png" alt="Cảnh quan 3D VinClub với cổng cam, bộ đếm cơ khí và capsule dịch vụ" /><canvas ref={canvasRef} aria-label="Cảnh 3D VinClub chuyển động: camera tiến và capsule bay lên xuống" /></div>
}
