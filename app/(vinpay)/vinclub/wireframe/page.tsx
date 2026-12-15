"use client"
import { color as dlsColors } from "../../../../packages/tokens/generated/color"


import { useEffect, useMemo, useRef, useState } from "react"
import { groups } from "./spec"
import { FLOWS } from "./flows"

/* Trình duyệt wireframe — đơn sắc, không dùng token brand. */

function FlowChart({ chart, id }: { chart: string; id: string }) {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let alive = true
    void (async () => {
      const mermaid = (await import("mermaid")).default
      mermaid.initialize({
        startOnLoad: false, securityLevel: "loose", theme: "base",
        themeVariables: {
          primaryColor: dlsColors["vp-light"]["color-component-wireframe-diagram-panel"], primaryBorderColor: dlsColors["vp-light"]["color-component-wireframe-diagram-ink"], primaryTextColor: dlsColors["vp-light"]["color-component-wireframe-diagram-ink"],
          lineColor: dlsColors["vp-light"]["color-component-wireframe-diagram-ink"], secondaryColor: dlsColors["vp-light"]["color-background-contextual-white"], tertiaryColor: dlsColors["vp-light"]["color-background-contextual-white"],
          fontFamily: "ui-sans-serif, system-ui, sans-serif", fontSize: "13px",
        },
      })
      const { svg } = await mermaid.render(`wf-${id}`, chart)
      if (alive && host.current) host.current.innerHTML = svg
    })()
    return () => { alive = false }
  }, [chart, id])
  return <div ref={host} className="flex w-full justify-center [&_svg]:h-auto [&_svg]:max-w-full" />
}

export default function WireframeBrowser() {
  const [tab, setTab] = useState<"ui" | "flow">("ui")
  const [groupId, setGroupId] = useState("shared")
  const [screenId, setScreenId] = useState("S01")
  const [state, setState] = useState("")
  const [flowId, setFlowId] = useState("JQ1")

  const screens = useMemo(() => groups.flatMap(g => g.screens), [])
  const screen = screens.find(s => s.id === screenId)
  const states = screen ? Object.keys(screen.states) : []
  const active = state && states.includes(state) ? state : states[0] ?? ""
  const src = `/vinclub/wireframe/s/${screenId}?state=${encodeURIComponent(active)}`
  const flow = FLOWS.find(f => f.id === flowId) ?? FLOWS[0]
  const total = screens.reduce((n, s) => n + Object.keys(s.states).length, 0)

  function pick(gid: string, sid: string) { setGroupId(gid); setScreenId(sid); setState("") }

  return <div className="flex h-dvh bg-[color:var(--vp-color-background-contextual-white)] text-neutral-900">
    {/* Sidebar */}
    <aside className="flex w-[320px] shrink-0 flex-col border-r border-neutral-300">
      <div className="border-b border-neutral-300 p-[var(--vp-space-card-padding)]">
        <h1 className="text-[15px] font-semibold">VinClub · Wireframe</h1>
        <p className="mt-[var(--vp-space-stack-xs)] text-[12px] text-neutral-500">IA v1.1 · {screens.length} màn · {total} trạng thái</p>
        <div className="mt-[var(--vp-space-stack-md)] flex gap-[var(--vp-space-inline-xs)]">
          {(["ui", "flow"] as const).map(t => <button key={t} onClick={() => setTab(t)}
            className={`h-[30px] flex-1 rounded-md border text-[12px] ${tab === t ? "border-neutral-900 bg-neutral-900 text-[color:var(--vp-color-foreground-white)]" : "border-neutral-300 bg-[color:var(--vp-color-background-contextual-white)] text-neutral-600"}`}>
            {t === "ui" ? "Màn" : "Luồng"}</button>)}
        </div>
      </div>
      <nav className="min-h-0 flex-1 overflow-y-auto p-[var(--vp-space-inline-md)]">
        {tab === "ui" ? groups.map(g => <div key={g.id} className="mb-[var(--vp-space-stack-sm)]">
          <p className="px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-stack)] text-[11px] font-semibold uppercase tracking-wide text-neutral-500">{g.title}</p>
          {g.screens.length === 0 && <p className="px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-stack)] text-[12px] text-neutral-400">chưa dựng</p>}
          {g.screens.map(s => <div key={s.id}>
            <button onClick={() => pick(g.id, s.id)}
              className={`flex w-full items-center gap-[var(--vp-space-inline-md)] rounded-md px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-stack)] text-left text-[12px] ${screenId === s.id ? "bg-neutral-900 text-[color:var(--vp-color-foreground-white)]" : "hover:bg-neutral-100"}`}>
              <span className="w-[30px] shrink-0 font-mono text-[11px] opacity-70">{s.id}</span>
              <span className="min-w-0 flex-1 truncate">{s.title}</span>
            </button>
            {screenId === s.id && <div className="mb-[var(--vp-space-stack-xs)] ml-[var(--vp-space-section-break)] flex flex-col">
              {Object.keys(s.states).map(st => <button key={st} onClick={() => setState(st)}
                className={`rounded px-[var(--vp-space-inline-sm)] py-[var(--vp-space-stack-xs)] text-left text-[11px] ${active === st ? "bg-neutral-200 text-neutral-900" : "text-neutral-500 hover:bg-neutral-100"}`}>{st}</button>)}
            </div>}
          </div>)}
        </div>) : groups.map(g => {
          const fs = FLOWS.filter(f => f.group === g.id)
          if (!fs.length) return null
          return <div key={g.id} className="mb-[var(--vp-space-stack-sm)]">
            <p className="px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-stack)] text-[11px] font-semibold uppercase tracking-wide text-neutral-500">{g.title}</p>
            {fs.map(f => <button key={f.id} onClick={() => setFlowId(f.id)}
              className={`flex w-full gap-[var(--vp-space-inline-md)] rounded-md px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-stack)] text-left text-[12px] ${flowId === f.id ? "bg-neutral-900 text-[color:var(--vp-color-foreground-white)]" : "hover:bg-neutral-100"}`}>
              <span className="w-[30px] shrink-0 font-mono text-[11px] opacity-70">{f.id}</span>
              <span className="min-w-0 flex-1">{f.title}</span>
            </button>)}
          </div>
        })}
      </nav>
    </aside>

    {/* Stage */}
    <main className="min-w-0 flex-1 overflow-y-auto bg-neutral-100">
      {tab === "ui" ? <div className="flex flex-col items-center gap-[var(--vp-space-stack-md)] p-[var(--vp-space-section-gap)]">
        <div className="flex w-full max-w-[420px] items-baseline justify-between">
          <span className="text-[13px] font-medium">{screen?.id} · {screen?.title}</span>
          <span className="text-[12px] text-neutral-500">{active}</span>
        </div>
        <div className="w-[390px] overflow-hidden rounded-[var(--vp-radius-card)] border border-neutral-300 bg-[color:var(--vp-color-background-contextual-white)] shadow-sm">
          <iframe key={src} src={src} title={`${screenId} ${active}`} className="h-[844px] w-[390px]" />
        </div>
        <p className="max-w-[420px] text-center text-[12px] text-neutral-500">{screen?.purpose}</p>
      </div> : <div className="p-[var(--vp-space-section-gap)]">
        <p className="mb-[var(--vp-space-stack-xs)] text-[13px] font-medium">{flow.id} · {flow.title}</p>
        <div className="rounded-lg border border-neutral-300 bg-[color:var(--vp-color-background-contextual-white)] p-[var(--vp-space-section-gap)]"><FlowChart chart={flow.chart} id={flow.id} /></div>
      </div>}
    </main>
  </div>
}
