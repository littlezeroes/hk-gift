"use client"

import { useEffect, useRef, useState } from "react"
import { Box, Move, RotateCcw } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import styles from "./concept.module.css"

type Destination = "stay" | "home" | "car" | "care"
export const destinations: { id: Destination; title: string; description: string }[] = [
  { id: "stay", title: "Những kỳ nghỉ", description: "Vinpearl · lưu trú và vui chơi" },
  { id: "home", title: "Một nơi gọi là nhà", description: "Vinhomes · tìm hiểu và trải nghiệm" },
  { id: "car", title: "Hành trình mới", description: "VinFast · khám phá và lái thử" },
  { id: "care", title: "Chăm sóc cho nhau", description: "VinCare · những giá trị được sẻ chia" },
]

export function LacquerScene({ mode = "card", selected = "stay", onSelect, member = "LINH NGUYỄN" }: { mode?: "card" | "world"; selected?: Destination; onSelect?: (id: Destination) => void; member?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const reset = useRef<(() => void) | null>(null)
  const selection = useRef(onSelect)
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { selection.current = onSelect }, [onSelect])

  useEffect(() => {
    const el = host.current
    if (!el) return
    let disposed = false
    let release: (() => void) | undefined
    const start = async () => {
      const [THREE, { OrbitControls }, { RoomEnvironment }] = await Promise.all([
        import("three"), import("three/addons/controls/OrbitControls.js"), import("three/addons/environments/RoomEnvironment.js"),
      ])
      await document.fonts.ready
      if (disposed) return
      const cs = getComputedStyle(el)
      const color = (name: string) => new THREE.Color(cs.getPropertyValue(name).trim())
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
      renderer.setSize(el.clientWidth, el.clientHeight)
      renderer.setClearAlpha(0)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.05
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      renderer.domElement.className = styles.viewer
      renderer.domElement.setAttribute("aria-hidden", "true")
      el.appendChild(renderer.domElement)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(mode === "card" ? 32 : 37, el.clientWidth / el.clientHeight, .1, 60)
      camera.position.set(mode === "card" ? .1 : 5, mode === "card" ? .2 : 4.6, mode === "card" ? 5.8 : 6)
      const target = new THREE.Vector3(0, 0, 0)
      const controls = new OrbitControls(camera, renderer.domElement)
      controls.target.copy(target)
      controls.enablePan = false
      controls.enableZoom = mode === "world"
      controls.enableDamping = true
      controls.dampingFactor = .08
      controls.minDistance = mode === "card" ? 4.5 : 6
      controls.maxDistance = mode === "card" ? 10 : 12
      if (mode === "world") { controls.minPolarAngle = .5; controls.maxPolarAngle = 1.2 }
      const pmrem = new THREE.PMREMGenerator(renderer)
      const room = new RoomEnvironment()
      const env = pmrem.fromScene(room, .04)
      scene.environment = env.texture
      scene.environmentIntensity = .65
      const key = new THREE.DirectionalLight(color("--vc-gold-light"), 1.8)
      key.position.set(-3, 7, 6); key.castShadow = true
      key.shadow.mapSize.set(1024, 1024)
      key.shadow.camera.left = -6; key.shadow.camera.right = 6; key.shadow.camera.top = 6; key.shadow.camera.bottom = -6
      scene.add(key, new THREE.AmbientLight(color("--vc-gold-light"), .7))
      const rim = new THREE.DirectionalLight(color("--vc-on-dark"), 1.2); rim.position.set(5, 3, -3); scene.add(rim)
      const gold = new THREE.MeshStandardMaterial({ color: color("--vc-gold"), metalness: .78, roughness: .29 })
      const lacquer = new THREE.MeshPhysicalMaterial({ color: color("--vc-dark"), metalness: .08, roughness: .35, clearcoat: .8, clearcoatRoughness: .22 })
      const stone = new THREE.MeshStandardMaterial({ color: color("--vc-stone"), roughness: .75 })
      const red = new THREE.MeshPhysicalMaterial({ color: color("--brand"), roughness: .35, clearcoat: .7 })
      const teal = new THREE.MeshStandardMaterial({ color: color("--vc-teal"), roughness: .55 })
      const group = new THREE.Group(); scene.add(group)
      const rounded = (w: number, h: number, d: number, r: number) => {
        const s = new THREE.Shape()
        s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
        s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2)
        s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r)
        s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)
        return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, steps: 1, curveSegments: 12 })
      }
      const clickable: import("three").Object3D[] = []
      if (mode === "card") {
        const card = new THREE.Mesh(rounded(3.38, 2.08, .035, .17), lacquer)
        card.castShadow = true; group.add(card)
        const canvas = document.createElement("canvas"); canvas.width = 1352; canvas.height = 832
        const ctx = canvas.getContext("2d")!
        ctx.fillStyle = cs.getPropertyValue("--vc-dark"); ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.strokeStyle = cs.getPropertyValue("--vc-gold"); ctx.lineWidth = 2
        ctx.beginPath(); ctx.moveTo(760, 0); ctx.bezierCurveTo(790, 220, 1020, 360, 1352, 370); ctx.stroke()
        ctx.beginPath(); ctx.moveTo(930, 0); ctx.bezierCurveTo(850, 240, 1140, 460, 1352, 420); ctx.stroke()
        ctx.fillStyle = cs.getPropertyValue("--vc-gold-light"); ctx.font = '600 62px "Barlow Condensed", sans-serif'; ctx.fillText("VINCLUB", 90, 135)
        ctx.font = '400 24px "Bricolage Grotesque", sans-serif'; ctx.letterSpacing = "5px"; ctx.fillText("A LIFE WELL CONNECTED", 92, 183)
        ctx.font = '500 34px "Bricolage Grotesque", sans-serif'; ctx.letterSpacing = "1px"; ctx.fillText(member, 90, 675)
        ctx.font = '400 24px "Bricolage Grotesque", sans-serif'; ctx.letterSpacing = "3px"; ctx.fillText("GOLD  ·  TỪ 2024", 90, 735)
        const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4
        const surface = new THREE.Mesh(new THREE.PlaneGeometry(3.32, 2.02), new THREE.MeshPhysicalMaterial({ map: texture, roughness: .48, metalness: .05, clearcoat: .35 }))
        surface.position.z = .058; group.add(surface)
        const bloom = new THREE.Group()
        for (let i = 0; i < 5; i++) {
          const petal = new THREE.Mesh(new THREE.SphereGeometry(.18, 24, 18), gold)
          const a = i * Math.PI * 2 / 5
          petal.scale.set(.7, 1.65, .22); petal.position.set(Math.sin(a) * .2, Math.cos(a) * .2, 0); petal.rotation.z = -a
          bloom.add(petal)
        }
        bloom.position.set(.96, -.23, .12); bloom.rotation.z = -.15; group.add(bloom)
        group.rotation.set(-.12, -.2, -.12)
      } else {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.2, .16, 72), stone); base.position.y = -.7; base.receiveShadow = true; group.add(base)
        const lake = new THREE.Mesh(new THREE.CylinderGeometry(.76, .82, .09, 48), teal); lake.position.set(.08, -.57, .2); group.add(lake)
        const land = (id: Destination, x: number, z: number) => { const node = new THREE.Group(); node.position.set(x, -.58, z); node.userData.destination = id; group.add(node); return node }
        const building = (parent: import("three").Group, x: number, z: number, w: number, h: number, d: number, material: import("three").Material) => {
          const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material); mesh.position.set(x, h / 2, z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh)
          const roof = new THREE.Mesh(new THREE.BoxGeometry(w + .07, .045, d + .07), gold); roof.position.set(x, h + .02, z); parent.add(roof)
          clickable.push(mesh)
          return mesh
        }
        const resort = land("stay", -1.35, -.75)
        building(resort, -.3, 0, .52, .5, .7, lacquer); building(resort, .35, 0, .52, .8, .7, lacquer)
        const pool = new THREE.Mesh(new THREE.BoxGeometry(1.35, .035, .45), teal); pool.position.set(0, .035, .7); resort.add(pool)
        const homes = land("home", 1.2, -1)
        building(homes, -.27, 0, .48, 1.45, .55, stone); building(homes, .34, .2, .48, 1.05, .55, lacquer)
        for (const x of [-.27,.34]) for (let y = .3; y < 1; y += .24) { const stripe = new THREE.Mesh(new THREE.BoxGeometry(.49, .026, .57), gold); stripe.position.set(x,y,x < 0 ? 0 : .2); homes.add(stripe) }
        const car = land("car", 1.2, 1.12)
        building(car, 0, 0, 1.1, .14, .6, stone)
        const body = building(car, 0, 0, .82, .29, .38, red); body.position.y = .35
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(.4, .18, .32), lacquer); cabin.position.set(-.08,.56,0); car.add(cabin)
        for (const x of [-.25,.25]) for (const z of [-.21,.21]) { const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.055,24), lacquer); wheel.rotation.x = Math.PI / 2; wheel.position.set(x,.28,z); car.add(wheel) }
        const garden = land("care", -1.15, 1.1)
        building(garden, 0, 0, .6, .4, .55, stone)
        for (const x of [-.55,.5]) { const stem = new THREE.Mesh(new THREE.CylinderGeometry(.035,.04,.35,12), gold); stem.position.set(x,.175,0); garden.add(stem); const crown = new THREE.Mesh(new THREE.SphereGeometry(.23,24,18), teal); crown.position.set(x,.48,0); garden.add(crown); clickable.push(crown) }
        const disc = new THREE.Mesh(new THREE.TorusGeometry(.61,.016,8,64), gold); disc.rotation.x = -Math.PI / 2
        const where: Record<Destination, [number,number]> = {stay:[-1.35,-.75],home:[1.2,-1],car:[1.2,1.12],care:[-1.15,1.1]}
        disc.position.set(where[selected][0],-.55,where[selected][1]);group.add(disc)
        group.rotation.y = -.2
      }
      const raycaster = new THREE.Raycaster()
      let down: {x:number;y:number}|null = null
      const pointerDown = (e: PointerEvent) => { down = {x:e.clientX,y:e.clientY} }
      const pointerUp = (e: PointerEvent) => {
        if (mode !== "world" || !down || Math.hypot(e.clientX-down.x,e.clientY-down.y)>8) return
        const rect=renderer.domElement.getBoundingClientRect()
        raycaster.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),camera)
        let object: import("three").Object3D | undefined=raycaster.intersectObjects(clickable,true)[0]?.object
        while (object && !object.userData.destination) object=object.parent ?? undefined
        if (object?.userData.destination) selection.current?.(object.userData.destination)
      }
      renderer.domElement.addEventListener("pointerdown",pointerDown); renderer.domElement.addEventListener("pointerup",pointerUp)
      const original = camera.position.clone()
      reset.current = () => { camera.position.copy(original); controls.target.copy(target); controls.update() }
      let frame = 0
      const draw = () => { if(disposed)return;controls.update();renderer.render(scene,camera);frame=requestAnimationFrame(draw) }
      const observer = new ResizeObserver(()=>{if(!el.clientWidth||!el.clientHeight)return;renderer.setSize(el.clientWidth,el.clientHeight);camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix()});observer.observe(el)
      draw();setLoaded(true)
      release=()=>{cancelAnimationFrame(frame);observer.disconnect();controls.dispose();renderer.domElement.removeEventListener("pointerdown",pointerDown);renderer.domElement.removeEventListener("pointerup",pointerUp);scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const materials=Array.isArray(o.material)?o.material:[o.material];for(const m of materials){const map=(m as import("three").MeshStandardMaterial).map;map?.dispose();m.dispose()}}});env.dispose();room.dispose();pmrem.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();reset.current=null}
    }
    start().catch(()=>{if(!disposed)setFailed(true)})
    return ()=>{disposed=true;release?.()}
  },[mode,selected,member])
  return <div className="relative h-full w-full">
    <div ref={host} className="h-full w-full" data-three-scene={mode} />
    {(!loaded||failed)&&<div className="absolute inset-0 flex flex-col items-center justify-center gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)] text-foreground-secondary" role="status"><Box size={32}/><p className="typo-body-s">{failed?"Khám phá bằng danh sách bên dưới":"Đang mở không gian của bạn…"}</p></div>}
    {loaded&&!failed&&<div className="absolute bottom-[var(--vp-space-stack-sm)] inset-x-0 flex items-center justify-center gap-[var(--vp-space-inline-md)] pointer-events-none"><span className="inline-flex items-center gap-[var(--vp-space-inline-sm)] rounded-full bg-background/90 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-detail-stack)] typo-body-xs text-foreground-secondary"><Move size={12}/>{mode==="card"?"Kéo để ngắm thẻ":"Kéo để xoay · chạm để khám phá"}</span><Button variant="secondary" size="32" className="pointer-events-auto size-[44px] p-0" aria-label="Đặt lại góc nhìn 3D" onClick={()=>reset.current?.()}><RotateCcw size={14}/></Button></div>}
  </div>
}
