"use client"

import dynamic from "next/dynamic"
import { isFlowPreview } from "@registry/lib/flow-preview"
import { useSyncExternalStore, type CSSProperties } from "react"
import css from "./hero.module.css"

const ShaderLayer = dynamic(() => import("./shader-layer"), { ssr: false })
function subscribe(notify: () => void) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
  preference.addEventListener("change", notify)
  return () => preference.removeEventListener("change", notify)
}
const supported = () => !isFlowPreview() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
const server = () => false

// Material textures are captured from the prototype's actual WebGPU
// FlowingGradient (seed 7), not from the different WebGL fallback program.
function PreviewShader({palette="noir",result=false}:{palette?:"wallet"|"noir"|"earn";result?:boolean}) {
  const material=palette==="earn"?"earn-green":result?"result-gold":"header-gold"
  return <div className={css.shaderLayer} data-wallet-shader-state="ready" data-flow-shader-poster data-flow-shader-palette={palette}>
    <img src={`/core-wallet/materials/${material}-shader.webp`} alt="" className={css.shaderCanvas}/>
  </div>
}

/** Kết quả giao dịch header: the same wallet shader as the payment frames (user 2026-11-17 "thêm shader vào").
 *  Own attribute so the Tiện ích host rule that hides [data-wallet-shader] does not hide it. */
export function ResultShader() {
  const animate = useSyncExternalStore(subscribe, supported, server)
  return <div aria-hidden="true" className={css.effect} data-result-shader style={{ height: "100%", WebkitMaskImage: "none", maskImage: "none", ["--wallet-shader-a" as string]: "var(--vp-color-component-header-payment-shader-a)", ["--wallet-shader-b" as string]: "var(--vp-color-component-header-payment-shader-b)", ["--wallet-shader-c" as string]: "var(--vp-color-component-header-payment-shader-c)", ["--wallet-shader-d" as string]: "var(--vp-color-component-header-payment-shader-d)" } as CSSProperties}>
    {isFlowPreview() ? <PreviewShader palette="noir" result/> : animate && <ShaderLayer />}
  </div>
}

/** One decorative shader, shared by every payment frame. CSS remains its fallback. */
export function WalletBackground({palette="wallet"}:{palette?:"wallet"|"noir"|"earn"} = {}) {
  const animate = useSyncExternalStore(subscribe, supported, server)
  return <div aria-hidden="true" className={css.effect} data-wallet-shader={animate ? "webgpu" : "static"}>
    {isFlowPreview() ? <PreviewShader palette={palette}/> : animate && <ShaderLayer />}
  </div>
}

/** Nền header đen dùng chung (user 2026-11-19 "các header đen thiếu shader"): ResultShader + đường foil vàng như header Kết quả.
 *  Hiện cả khi chạy trong host Tiện ích (không dùng [data-wallet-shader] bị host ẩn). Đặt trong khung relative + isolate. */
export function HeaderBackdrop() {
  return <div aria-hidden="true" data-header-backdrop className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [background:var(--pay-header-surface)]">
    <ResultShader />
    <svg viewBox="0 0 480 370" className="absolute inset-x-0 top-0 h-auto w-full opacity-[.14] text-[var(--vp-color-component-header-payment-foil)] [mask-image:linear-gradient(black,transparent_95%)]"><g fill="none" stroke="currentColor" strokeWidth=".55">{Array.from({ length: 45 }, (_, i) => <path key={i} d={`M${-170 + i * 16} -40 C${-320 + i * 16} 160 ${-90 + i * 16} 210 ${-260 + i * 16} 410`} />)}</g></svg>
  </div>
}

/** Sinh lời: shared animated wallet shader with the existing green palette. */
export function EarnShader() {
  const animate = useSyncExternalStore(subscribe, supported, server)
  return <div aria-hidden="true" data-earn-shader className={css.effect} style={{ height: "100%", background: "var(--wallet-earn-shader-a)", WebkitMaskImage: "none", maskImage: "none", ["--wallet-shader-a" as string]: "var(--wallet-earn-shader-a)", ["--wallet-shader-b" as string]: "var(--wallet-earn-shader-b)", ["--wallet-shader-c" as string]: "var(--wallet-earn-shader-c)", ["--wallet-shader-d" as string]: "var(--wallet-earn-shader-d)" } as CSSProperties}>
    {isFlowPreview() ? <PreviewShader palette="earn"/> : animate && <ShaderLayer />}
  </div>
}
