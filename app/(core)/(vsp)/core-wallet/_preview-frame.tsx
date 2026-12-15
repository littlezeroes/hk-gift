"use client"

import * as React from "react"

/** Same-origin screen adapter: retain its original route/components and sync preview tokens. */
export function PreviewFrame({ src, title, width, height, tokens }: {
  src: string; title: string; width: number; height: number; tokens?: React.CSSProperties
}) {
  const frame = React.useRef<HTMLIFrameElement>(null)
  const sync = React.useCallback(() => {
    const root = frame.current?.contentDocument?.documentElement
    if (!root) return
    root.dataset.walletCustomized = String(!!tokens)
    for (const key of ["--wallet-editor-primary", "--wallet-editor-secondary", "--wallet-editor-opacity", "--wallet-editor-radius"]) {
      const value = tokens?.[key as keyof React.CSSProperties]
      if (value) root.style.setProperty(key, String(value))
      else root.style.removeProperty(key)
    }
    const values: Record<string, string | undefined> = {
      "--brand": tokens?.["--wallet-editor-primary" as keyof React.CSSProperties] as string | undefined,
      "--btn-primary-bg": tokens?.["--wallet-editor-primary" as keyof React.CSSProperties] as string | undefined,
      "--primary": tokens?.["--wallet-editor-primary" as keyof React.CSSProperties] as string | undefined,
      "--foreground-brand": tokens?.["--wallet-editor-primary" as keyof React.CSSProperties] as string | undefined,
      "--btn-radius": tokens?.["--wallet-editor-radius" as keyof React.CSSProperties] as string | undefined,
      "--wallet-header-color": tokens?.["--wallet-editor-secondary" as keyof React.CSSProperties] as string | undefined,
      "--wallet-header-opacity": tokens?.["--wallet-editor-opacity" as keyof React.CSSProperties] as string | undefined,
      "--wallet-canvas-gradient": tokens ? "linear-gradient(to bottom,color-mix(in srgb,var(--wallet-editor-secondary) var(--wallet-editor-opacity),transparent),var(--background) 55%)" : undefined,
      "--wallet-header-start": tokens ? "color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent)" : undefined,
    }
    for (const [key, value] of Object.entries(values)) {
      if (value) root.style.setProperty(key, value)
      else root.style.removeProperty(key)
    }
  }, [tokens])
  React.useEffect(sync, [sync])
  return <iframe ref={frame} onLoad={sync} data-source-preview title={title} src={src}
    width={width} height={height} className="block border-0 bg-background" allow="clipboard-write" />
}
