"use client";
import {useEffect,useState,type ComponentType} from "react";
import { Spiral, spiralPresets, Swirl, swirlPresets, Warp, warpPresets, Waves, wavesPresets, Voronoi, voronoiPresets, NeuroNoise, neuroNoisePresets, SimplexNoise, simplexNoisePresets, PerlinNoise, perlinNoisePresets, SmokeRing, smokeRingPresets, DotOrbit, dotOrbitPresets, DotGrid, dotGridPresets, Metaballs, metaballsPresets, GodRays, godRaysPresets, Dithering, ditheringPresets, ColorPanels, colorPanelsPresets, PulsingBorder, pulsingBorderPresets, GrainGradient, grainGradientPresets, MeshGradient, meshGradientPresets, StaticMeshGradient, staticMeshGradientPresets, StaticRadialGradient, staticRadialGradientPresets } from "@paper-design/shaders-react"
import {tierShader} from "../../../../(vinclub)/vinclub-home/vinpay-header-backdrop";

const SHADERS = {
  spiral: { label: "Xoắn ốc", Shader: Spiral as unknown as ComponentType<Record<string, unknown>>, params: spiralPresets[0].params as unknown as Record<string, unknown> },
  swirl: { label: "Xoáy", Shader: Swirl as unknown as ComponentType<Record<string, unknown>>, params: swirlPresets[0].params as unknown as Record<string, unknown> },
  warp: { label: "Khói", Shader: Warp as unknown as ComponentType<Record<string, unknown>>, params: warpPresets[0].params as unknown as Record<string, unknown> },
  waves: { label: "Sóng", Shader: Waves as unknown as ComponentType<Record<string, unknown>>, params: wavesPresets[0].params as unknown as Record<string, unknown> },
  voronoi: { label: "Tế bào", Shader: Voronoi as unknown as ComponentType<Record<string, unknown>>, params: voronoiPresets[0].params as unknown as Record<string, unknown> },
  neuroNoise: { label: "Mạng thần kinh", Shader: NeuroNoise as unknown as ComponentType<Record<string, unknown>>, params: neuroNoisePresets[0].params as unknown as Record<string, unknown> },
  simplexNoise: { label: "Nhiễu mềm", Shader: SimplexNoise as unknown as ComponentType<Record<string, unknown>>, params: simplexNoisePresets[0].params as unknown as Record<string, unknown> },
  perlinNoise: { label: "Nhiễu Perlin", Shader: PerlinNoise as unknown as ComponentType<Record<string, unknown>>, params: perlinNoisePresets[0].params as unknown as Record<string, unknown> },
  smokeRing: { label: "Vòng khói", Shader: SmokeRing as unknown as ComponentType<Record<string, unknown>>, params: smokeRingPresets[0].params as unknown as Record<string, unknown> },
  dotOrbit: { label: "Chấm quỹ đạo", Shader: DotOrbit as unknown as ComponentType<Record<string, unknown>>, params: dotOrbitPresets[0].params as unknown as Record<string, unknown> },
  dotGrid: { label: "Lưới chấm", Shader: DotGrid as unknown as ComponentType<Record<string, unknown>>, params: dotGridPresets[0].params as unknown as Record<string, unknown> },
  metaballs: { label: "Giọt lỏng", Shader: Metaballs as unknown as ComponentType<Record<string, unknown>>, params: metaballsPresets[0].params as unknown as Record<string, unknown> },
  godRays: { label: "Tia sáng", Shader: GodRays as unknown as ComponentType<Record<string, unknown>>, params: godRaysPresets[0].params as unknown as Record<string, unknown> },
  dithering: { label: "Dithering", Shader: Dithering as unknown as ComponentType<Record<string, unknown>>, params: ditheringPresets[0].params as unknown as Record<string, unknown> },
  colorPanels: { label: "Tấm màu", Shader: ColorPanels as unknown as ComponentType<Record<string, unknown>>, params: colorPanelsPresets[0].params as unknown as Record<string, unknown> },
  pulsingBorder: { label: "Viền phát sáng", Shader: PulsingBorder as unknown as ComponentType<Record<string, unknown>>, params: pulsingBorderPresets[0].params as unknown as Record<string, unknown> },
  grainGradient: { label: "Hạt màu", Shader: GrainGradient as unknown as ComponentType<Record<string, unknown>>, params: grainGradientPresets[0].params as unknown as Record<string, unknown> },
  meshGradient: { label: "Mesh", Shader: MeshGradient as unknown as ComponentType<Record<string, unknown>>, params: meshGradientPresets[0].params as unknown as Record<string, unknown> },
  staticMeshGradient: { label: "Mesh tĩnh", Shader: StaticMeshGradient as unknown as ComponentType<Record<string, unknown>>, params: staticMeshGradientPresets[0].params as unknown as Record<string, unknown> },
  staticRadialGradient: { label: "Radial tĩnh", Shader: StaticRadialGradient as unknown as ComponentType<Record<string, unknown>>, params: staticRadialGradientPresets[0].params as unknown as Record<string, unknown> },
}

function mix(hex: string, target: string, amount: number) {
  const channel = (value: string, at: number) => parseInt(value.slice(at, at + 2), 16)
  return "#" + [1, 3, 5].map(at => Math.round(channel(hex, at) * (1 - amount) + channel(target, at) * amount).toString(16).padStart(2, "0")).join("")
}

/* Restraint: never a pattern. Only slow, low-contrast light in the brand colour, so the wallet stays the hero. */
/* frozen: screens other than Home hold one still frame, lifted toward white in light mode and deepened in dark mode so header text reads. */
const FROZEN_FRAME = 12000
/* VinClub Tiện ích: nền shader theo hạng, cùng bộ màu với Home (tierShader). Đọc hạng + kiểu nền từ trang cha (data-tier, data-tier-bg)
   để đổi hạng trên menu là nền đổi ngay; ?tier=&tierBg= khi mở riêng. Kiểu nền 0 (Tắt) → giữ navy. */
function useHostTier() {
  const [info, setInfo] = useState<{ tier: string; option: number } | null>(null)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    let page: HTMLElement | null = null
    try { page = window.parent !== window ? window.parent.document.querySelector<HTMLElement>(".vk-page") : null } catch { page = null }
    const read = () => {
      const tier = page?.dataset.tier ?? q.get("tier") ?? ""
      const option = Number(page ? page.dataset.tierBg ?? 0 : q.get("tierBg") ?? 2)
      setInfo(tier ? { tier, option } : null)
      /* Thẻ VPoint trong ví = mặt kim loại thẻ hạng ở Home (cùng ảnh anodized) */
      const pageNode = document.querySelector<HTMLElement>(".vh-page")
      if (pageNode) { if (tier) pageNode.dataset.hostMetal = tier === "Bạc" || tier === "Thành viên" ? "member" : tier === "Bạch Kim" ? "platinum" : tier === "Kim Cương" ? "diamond" : "gold"; else delete pageNode.dataset.hostMetal }
    }
    read()
    if (!page) return
    const observer = new MutationObserver(read)
    observer.observe(page, { attributes: true, attributeFilter: ["data-tier", "data-tier-bg"] })
    return () => observer.disconnect()
  }, [])
  return info
}

export default function ShaderBackdrop({ kind, color, dark, strong, cream, frozen, unified = false, navy = false, green = false, vpoint = false }: { green?: boolean; vpoint?: boolean; navy?: boolean; unified?: boolean; kind: string; color: string; dark: boolean; strong: boolean; cream: boolean; frozen?: boolean }) {
  const [still, setStill] = useState(false)
  useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), [])
  const [greenColors, setGreenColors] = useState<string[]>([])
  const [goldColors, setGoldColors] = useState<string[]>([])
  useEffect(() => {
    if (!green) return;
    const tokens = getComputedStyle(document.documentElement);
    setGreenColors(["--color-grey-1000", "--color-green-950", "--color-green-900", "--color-green-800"].map(token => tokens.getPropertyValue(token).trim()));
    setGoldColors(["--color-yellow-50", "--color-yellow-200", "--color-orange-100", "--color-yellow-400"].map(token => tokens.getPropertyValue(token).trim()));
  }, [green])
  const hostTier = useHostTier()
  const tierPalette = hostTier && hostTier.option ? tierShader(hostTier.option, hostTier.tier, dark) : null
  /* Chữ header theo độ sáng của nền hạng */
  useEffect(() => { const pageNode = document.querySelector<HTMLElement>(".vh-page"); if (!pageNode) return; delete pageNode.dataset.tierTone }, [navy, tierPalette?.tone])
  const fill = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const
  const [vpointSeen, setVpointSeen] = useState(vpoint)
  useEffect(() => { if (vpoint) setVpointSeen(true) }, [vpoint])
  const base = dark ? "#0b0b0b" : "#ffffff" /* dls-allow: hex-color — artwork: shader mesh-gradient backdrop palette */
  const lit = (hex: string) => (!frozen || unified) ? hex : dark ? mix(hex, "#000000", .42) : mix(hex, "#ffffff", .5) /* dls-allow: hex-color — artwork: shader mesh-gradient backdrop palette */
  const back = lit(mix(color, base, strong ? (dark ? .84 : .74) : dark ? .94 : .9))
  const soft = lit(mix(color, base, strong ? (dark ? .58 : .3) : dark ? .82 : .58))
  const lift = lit(mix(color, base, strong ? (dark ? .24 : 0) : dark ? .64 : .22))
  const speed = (value: number) => still || frozen ? 0 : value
  const hold = frozen ? { frame: FROZEN_FRAME } : {}
  /* VinClub Tiện ích: Sáng = xanh nhạt (chữ tối), Tối = navy sâu như card Vinhomes. */
  /* User chốt 04/11: Tiện ích = "nền theo service" (xanh nhạt / navy), KHÔNG theo hạng. Nhánh nền theo hạng tắt cho Tiện ích. */
  if (false && navy && tierPalette) return <div className="vh-shader" data-kind="tier" data-tone={tierPalette!.tone} aria-hidden><MeshGradient {...hold} style={fill} colors={tierPalette!.colors} speed={speed(.25)} distortion={.8} swirl={.3} /></div>
  /* VPoint in front: a yellow mesh cross-fades over the blue (mounted on first use, then kept so it can fade back). */
  if (green) return <div className="vh-shader" data-kind="green-black" aria-hidden>{greenColors.length > 0 && <MeshGradient {...hold} style={fill} colors={greenColors} speed={speed(.22)} distortion={.75} swirl={.28}/>} {vpointSeen && goldColors.length > 0 && <div className="vh-shader-vpoint" data-on={vpoint || undefined}><MeshGradient {...hold} style={fill} colors={goldColors} speed={speed(.22)} distortion={.75} swirl={.28}/></div>}</div>
  if (navy) return <div className="vh-shader" data-kind="navy" aria-hidden><MeshGradient {...hold} style={fill} colors={(dark ? ["#070c18", "#111d35", "#0a1222", "#1a2a4d"] : ["#eaf2ff", "#d5e5fd", "#f5f9ff", "#c3d9fb"])} speed={speed(.25)} distortion={.7} swirl={.25} /> {/* dls-allow: hex-color — artwork: shader mesh-gradient backdrop palette */}
    {vpointSeen && <div className="vh-shader-vpoint" data-on={vpoint || undefined}><MeshGradient {...hold} style={fill} colors={(dark ? ["#171003", "#3a2a08", "#120c02", "#5a4210"] : ["#fff9e6", "#fdeaa8", "#fffbef", "#f9dc7c"])} speed={speed(.25)} distortion={.7} swirl={.25} /></div>}</div> /* dls-allow: hex-color — artwork: shader mesh-gradient backdrop palette */
  /* Dark mode VinPay: hand-picked amber gold. */
  if (cream && kind === "glow") {
    const colors = (dark ? ["#241505", "#a8701f", "#f2cf8e", "#5c3a10"] : ["#fffbf3", "#f8eedb", "#efe0c4", "#fbf4e6"]).map(lit) /* dls-allow: hex-color — artwork: shader mesh-gradient backdrop palette */
    return <div className="vh-shader" data-kind={kind} aria-hidden><MeshGradient {...hold} style={fill} colors={colors} speed={speed(.3)} distortion={.85} swirl={.35} /></div>
  }
  const entry = SHADERS[kind as keyof typeof SHADERS]
  if (entry) {
    const props: Record<string, unknown> = { ...entry.params }
    for (const [key, value] of Object.entries(entry.params)) {
      if (key === "colors" && Array.isArray(value)) props.colors = value.map((_, index) => [lift, soft, back][index % 3])
      else if (key === "colorBack") props.colorBack = back
      else if (key.startsWith("color")) props[key] = lift
    }
    if (typeof props.speed === "number") props.speed = speed(props.speed * .6)
    return <div className="vh-shader" data-kind={kind} aria-hidden><entry.Shader style={fill} {...props} {...hold} /></div>
  }
  return <div className="vh-shader" data-kind={kind} aria-hidden>
    {kind === "glow" && <MeshGradient {...hold} style={fill} colors={[back, soft, lift, soft]} speed={speed(.3)} distortion={.8} swirl={.3} />}
    {kind === "drift" && <MeshGradient {...hold} style={fill} colors={[back, back, soft, lift, back]} speed={speed(.4)} distortion={1} swirl={.7} />}
    {kind === "grain" && <MeshGradient {...hold} style={fill} colors={[back, soft, lift, soft]} speed={speed(.3)} distortion={.8} swirl={.3} grainOverlay={.18} />}
  </div>
}

