"use client"

import { useState, useSyncExternalStore } from "react"
import { editableColor } from "@registry/lib/preview/style"
import { Shader, FlowingGradient } from "shaders/react"
import css from "./hero.module.css"
import { BrandShaderFallback } from "./brand-shader-fallback"

function subscribeTokens(notify: () => void) {
  const observer = new MutationObserver(notify)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-brand", "style"] })
  return () => observer.disconnect()
}
const tokenSnapshot = () => `${document.documentElement.className}:${document.documentElement.dataset.brand}:${document.documentElement.getAttribute("style")}`
const serverSnapshot = () => ""

export default function ShaderLayer() {
  const [host, setHost] = useState<HTMLDivElement | null>(null)
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading")
  useSyncExternalStore(subscribeTokens, tokenSnapshot, serverSnapshot)
  const colors = (() => {
    const tokens = getComputedStyle(host ?? document.documentElement)
    return ["--wallet-shader-a", "--wallet-shader-b", "--wallet-shader-c", "--wallet-shader-d"].map(token => editableColor(tokens.getPropertyValue(token).trim()))
  })()

  return <div ref={setHost} className={css.shaderLayer} data-wallet-shader-state={state === "unavailable" ? "ready" : state}>
    {state === "unavailable" ? <BrandShaderFallback colors={colors} /> : (
    <Shader className={css.shaderCanvas} colorSpace="srgb" disableTelemetry
      onReady={() => setState("ready")} onUnavailable={() => setState("unavailable")}>
      <FlowingGradient colorA={colors[0]} colorB={colors[1]} colorC={colors[2]} colorD={colors[3]}
        speed={0.18} distortion={0.24} seed={7} />
    </Shader>)}
  </div>
}
