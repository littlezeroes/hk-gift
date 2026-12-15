"use client"
import { color as dlsColors } from "../../../../packages/tokens/generated/color"

import * as React from "react"
import { spacing } from "../../../../packages/tokens/generated/tokens"
import { flowColors } from "@core/lib/flow-explorer-colors"
import { useState, useEffect, useRef } from "react"

/* ── Data ─────────────────────────────────────────────────────── */
interface Screen {
  screen: string
  route: string
  states: { label: string; param: string }[]
}

interface Epic {
  id: string
  title: string
  desc: string
  color: string
  screens: Screen[]
}

const EPICS: Epic[] = [
  {
    id: "e1",
    title: "Epic 1 — Kich hoat",
    desc: "S1 → S2 → S3 → S4",
    color: flowColors.routeAccent,
    screens: [
      {
        screen: "S1: Product Page",
        route: "/sinhloi/intro",
        states: [
          { label: "default (da eKYC)", param: "" },
          { label: "chua eKYC", param: "?state=no-ekyc" },
          { label: "error", param: "?state=error" },
          { label: "rate-changed", param: "?state=rate-changed" },
        ],
      },
      {
        screen: "S2: Xac nhan kich hoat",
        route: "/sinhloi/activate",
        states: [
          { label: "default (unchecked)", param: "" },
          { label: "valid (both checked)", param: "?state=valid" },
          { label: "loading", param: "?state=loading" },
        ],
      },
      {
        screen: "S3: OTP",
        route: "/sinhloi/otp",
        states: [
          { label: "sent (empty)", param: "?context=activate" },
          { label: "wrong", param: "?context=activate&state=wrong" },
          { label: "expired", param: "?context=activate&state=expired" },
          { label: "api-error", param: "?context=activate&state=api-error" },
        ],
      },
      {
        screen: "S4: Ket qua kich hoat",
        route: "/sinhloi/result/activate",
        states: [
          { label: "success", param: "?status=success" },
          { label: "failed", param: "?status=failed" },
          { label: "processing", param: "?status=processing" },
          { label: "non-retryable", param: "?status=failed&error=non-retryable" },
        ],
      },
    ],
  },
  {
    id: "e3",
    title: "Epic 3 — Nap/Rut tien",
    desc: "S7 → S8 → S10",
    color: dlsColors["vp-light"]["color-component-flow-explorer-pending-accent"],
    screens: [
      {
        screen: "S7: Nap/Rut tien",
        route: "/sinhloi/deposit-withdraw",
        states: [
          { label: "Nap - empty", param: "?tab=deposit" },
          { label: "Nap - valid", param: "?tab=deposit&state=valid" },
          { label: "Nap - exceed", param: "?tab=deposit&state=exceed" },
          { label: "Rut - valid", param: "?tab=withdraw&state=valid" },
          { label: "Rut - exceed", param: "?tab=withdraw&state=exceed" },
        ],
      },
      {
        screen: "S8: Xac nhan giao dich",
        route: "/sinhloi/confirm-tx",
        states: [
          { label: "Nap ready", param: "?type=deposit&amount=5000000" },
          { label: "Rut ready", param: "?type=withdraw&amount=1000000" },
          { label: "loading", param: "?type=deposit&amount=5000000&state=loading" },
        ],
      },
      {
        screen: "S10: Ket qua giao dich (Nap)",
        route: "/sinhloi/result/deposit",
        states: [
          { label: "success", param: "?amount=5000000&status=success" },
          { label: "failed", param: "?amount=5000000&status=failed" },
        ],
      },
      {
        screen: "S10: Ket qua giao dich (Rut)",
        route: "/sinhloi/result/withdraw",
        states: [
          { label: "processing", param: "?amount=1000000&status=processing" },
          { label: "failed", param: "?amount=1000000&status=failed" },
        ],
      },
    ],
  },
  {
    id: "e4",
    title: "Epic 4 — Lich su giao dich",
    desc: "S11 · S12",
    color: dlsColors["vp-light"]["color-component-flow-explorer-earning-accent"],
    screens: [
      {
        screen: "S11: Lich su giao dich",
        route: "/sinhloi/history",
        states: [
          { label: "loaded", param: "" },
          { label: "empty", param: "?state=empty" },
          { label: "loading", param: "?state=loading" },
        ],
      },
      {
        screen: "S12: Chi tiet giao dich (success)",
        route: "/sinhloi/history/t1",
        states: [
          { label: "loaded", param: "" },
        ],
      },
      {
        screen: "S12: Chi tiet giao dich (failed)",
        route: "/sinhloi/history/t10",
        states: [
          { label: "loaded", param: "" },
        ],
      },
      {
        screen: "S12: Chi tiet giao dich (not found)",
        route: "/sinhloi/history/tx-invalid",
        states: [
          { label: "not-found", param: "" },
        ],
      },
    ],
  },
  {
    id: "e5",
    title: "Epic 5 — Huy sinh loi",
    desc: "S15 → S3(cancel) → S16",
    color: flowColors.failureAccent,
    screens: [
      {
        screen: "S15: Xac nhan huy",
        route: "/sinhloi/cancel",
        states: [
          { label: "co so du", param: "" },
          { label: "loading", param: "?state=loading" },
        ],
      },
      {
        screen: "S16: Ket qua huy",
        route: "/sinhloi/result/cancel",
        states: [
          { label: "success", param: "?status=success" },
          { label: "failed", param: "?status=failed" },
        ],
      },
    ],
  },
  {
    id: "e6",
    title: "Epic 6 — Chi tiet tai khoan",
    desc: "S19",
    color: dlsColors["vp-light"]["color-component-flow-explorer-pending-accent"],
    screens: [
      {
        screen: "S19: Chi tiet tai khoan",
        route: "/sinhloi/account-detail",
        states: [
          { label: "default", param: "" },
        ],
      },
    ],
  },
  {
    id: "e7",
    title: "Epic 7 — Cai dat (Merged)",
    desc: "S20: Cai dat + Hang + FAQ",
    color: dlsColors["vp-light"]["color-component-flow-explorer-member-accent"],
    screens: [
      {
        screen: "S20: Cai dat — Tab Cai dat",
        route: "/sinhloi/settings",
        states: [
          { label: "default", param: "" },
        ],
      },
    ],
  },
]

/* ── Flow charts per epic ─────────────────────────────────────── */
const FLOW_CHARTS: Record<string, string> = {
  e1: `flowchart TD
  START((Vao\\nSinh loi)) --> S1[S1: Product Page\\nGioi thieu san pham]
  S1 --> D1{Da eKYC?}
  D1 -->|No| EKYC[Chuyen sang eKYC]
  EKYC --> S1
  D1 -->|Yes| S2[S2: Xac nhan kich hoat\\nThong tin + Dieu khoan]
  S2 --> D2{Dong y\\ndieu khoan?}
  D2 -->|No| S1
  D2 -->|Yes| S3[S3: Nhap OTP\\n6 so tu SMS]
  S3 --> D3{OTP dung?}
  D3 -->|No| D3B{Het lan thu?}
  D3B -->|No| S3
  D3B -->|Yes| S4F[S4: THAT BAI]
  D3 -->|Yes| S4S[S4: THANH CONG]
  S4S --> DASH((Dashboard))
  S4F --> S1
  classDef st fill:${flowColors.routeAccent},stroke:${flowColors.routeEdge},color:${flowColors.labelOnAccent}
  classDef sc fill:${flowColors.screenSurface},stroke:${flowColors.screenEdge},color:${flowColors.primaryLabel}
  classDef dc fill:${flowColors.decisionSurface},stroke:${flowColors.routeAccent},color:${flowColors.routeLabel}
  classDef ok fill:${flowColors.successSurface},stroke:${flowColors.successAccent},color:${flowColors.successLabel}
  classDef fl fill:${flowColors.failureSurface},stroke:${flowColors.failureAccent},color:${flowColors.failureLabel}
  classDef dl fill:${flowColors.routeSurface},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-inline-route"]},color:${flowColors.routeLabel}
  class START,DASH st
  class S1,S2,S3 sc
  class D1,D2,D3,D3B dc
  class S4S ok
  class S4F fl
  class EKYC dl`,

  e2: `flowchart TD
  DASH((Vao\\nDashboard)) --> S5[S5: Dashboard\\nSo du + Chart + GD]
  S5 --> D5{Hanh dong?}
  D5 -->|Nap tien| NAP[Go Epic 3:\\nNhap so tien Nap]
  D5 -->|Rut tien| D5B{So du > 0?}
  D5B -->|No| O7[Dialog:\\nChua co so du]
  O7 --> S5
  D5B -->|Yes| RUT[Go Epic 3:\\nNhap so tien Rut]
  D5 -->|Xem lich su| LS[Go Epic 4:\\nLich su GD]
  D5 -->|Tat sinh loi| HUY[Go Epic 5:\\nXac nhan huy]
  D5 -->|Dieu khoan| TERMS[S14: Dieu khoan\\n& Hop dong]
  TERMS --> S5
  classDef st fill:${flowColors.successAccent},stroke:${flowColors.successEdge},color:${flowColors.labelOnAccent}
  classDef sc fill:${flowColors.screenSurface},stroke:${flowColors.screenEdge},color:${flowColors.primaryLabel}
  classDef dc fill:${flowColors.decisionSurface},stroke:${flowColors.successAccent},color:${flowColors.successHint}
  classDef dl fill:${flowColors.routeSurface},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-inline-route"]},color:${flowColors.routeLabel}
  classDef lk fill:${flowColors.linkSurface},stroke:${flowColors.linkAccent},color:${flowColors.linkLabel}
  class DASH st
  class S5,TERMS sc
  class D5,D5B dc
  class O7 dl
  class NAP,RUT,LS,HUY lk`,

  e3: `flowchart TD
  START((Tu\\nDashboard)) --> S7[S7: Nhap so tien\\nNap hoac Rut]
  S7 --> D7{So tien\\nhop le?}
  D7 -->|No| S7
  D7 -->|Yes| S8[S8: Xac nhan GD\\nSo tien + Phi]
  S8 --> D8{Xac nhan?}
  D8 -->|No| S7
  D8 -->|Yes| S10S[S10: THANH CONG]
  S8 -->|That bai| S10F[S10: THAT BAI]
  S10S --> DASH((Dashboard))
  S10F --> DASH
  classDef st fill:${dlsColors["vp-light"]["color-component-flow-explorer-pending-accent"]},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-pending-edge"]},color:${flowColors.labelOnAccent}
  classDef sc fill:${flowColors.screenSurface},stroke:${flowColors.screenEdge},color:${flowColors.primaryLabel}
  classDef dc fill:${flowColors.decisionSurface},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-pending-accent"]},color:${dlsColors["vp-light"]["color-component-flow-explorer-pending-label"]}
  classDef ok fill:${flowColors.successSurface},stroke:${flowColors.successAccent},color:${flowColors.successLabel}
  classDef fl fill:${flowColors.failureSurface},stroke:${flowColors.failureAccent},color:${flowColors.failureLabel}
  class START,DASH st
  class S7,S8 sc
  class D7,D8 dc
  class S10S ok
  class S10F fl`,

  e4: `flowchart TD
  START((Tu\\nDashboard)) --> S11[S11: Lich su GD\\nDanh sach]
  S11 --> D11{Hanh dong?}
  D11 -->|Chon 1 GD| S12[S12: Chi tiet GD\\nSo tien, ngay, TT]
  D11 -->|Quay lai| DASH((Dashboard))
  S12 --> S11
  classDef st fill:${dlsColors["vp-light"]["color-component-flow-explorer-earning-accent"]},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-earning-edge"]},color:${flowColors.labelOnAccent}
  classDef sc fill:${flowColors.screenSurface},stroke:${flowColors.screenEdge},color:${flowColors.primaryLabel}
  classDef dc fill:${flowColors.decisionSurface},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-earning-accent"]},color:${dlsColors["vp-light"]["color-component-flow-explorer-earning-label"]}
  class START,DASH st
  class S11,S12 sc
  class D11 dc`,

  e5: `flowchart TD
  START((Tu\\nCai dat)) --> S15[S15: Xac nhan huy\\nSo du + Lai du kien]
  S15 --> D15{Quyet dinh?}
  D15 -->|Giu tinh nang| DASH((Dashboard))
  D15 -->|Tat sinh loi| S3[S3: Nhap OTP\\n6 so tu SMS]
  S3 --> D3{OTP dung?}
  D3 -->|Sai| D3R{Het\\nlan thu?}
  D3R -->|Chua| S3
  D3R -->|Het| S16F[S16: HUY THAT BAI\\nVui long thu lai]
  D3 -->|Dung| DB{Co so du?}
  DB -->|Co| REFUND[Tra so du + lai\\nve Vi VinPay]
  DB -->|Khong| SKIP[Khong can\\nhoan tien]
  REFUND --> S16S[S16: HUY THANH CONG]
  SKIP --> S16S
  S16S --> HOME((Trang chu))
  S16F --> S15
  classDef st fill:${flowColors.failureAccent},stroke:${flowColors.failureEdge},color:${flowColors.labelOnAccent}
  classDef sc fill:${flowColors.screenSurface},stroke:${flowColors.screenEdge},color:${flowColors.primaryLabel}
  classDef dc fill:${flowColors.decisionSurface},stroke:${flowColors.failureAccent},color:${flowColors.failureHint}
  classDef ok fill:${flowColors.successSurface},stroke:${flowColors.successAccent},color:${flowColors.successLabel}
  classDef fl fill:${flowColors.failureSurface},stroke:${flowColors.failureAccent},color:${flowColors.failureLabel}
  classDef hm fill:${flowColors.routeAccent},stroke:${flowColors.routeEdge},color:${flowColors.labelOnAccent}
  classDef ac fill:${flowColors.linkSurface},stroke:${flowColors.linkAccent},color:${flowColors.linkLabel}
  class START st
  class DASH,HOME hm
  class S15,S3 sc
  class D15,D3,D3R,DB dc
  class S16S ok
  class S16F fl
  class REFUND,SKIP ac`,

  e6: `flowchart TD
  START((Tu\\nDashboard)) --> S19[S19: Chi tiet tai khoan\\nBreakdown + Settings]
  S19 --> D19{Hanh dong?}
  D19 -->|Xem lich su| LS[Go Epic 4]
  D19 -->|Cai dat| S20[Go S20: Cai dat]
  classDef st fill:${dlsColors["vp-light"]["color-component-flow-explorer-pending-accent"]},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-pending-edge"]},color:${flowColors.labelOnAccent}
  classDef sc fill:${flowColors.screenSurface},stroke:${flowColors.screenEdge},color:${flowColors.primaryLabel}
  classDef dc fill:${flowColors.decisionSurface},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-pending-accent"]},color:${dlsColors["vp-light"]["color-component-flow-explorer-pending-label"]}
  classDef lk fill:${flowColors.linkSurface},stroke:${flowColors.linkAccent},color:${flowColors.linkLabel}
  class START st
  class S19 sc
  class D19 dc
  class LS,S20 lk`,

  e7: `flowchart TD
  START((Tu\\nDashboard)) --> S20[S20: Cai dat\\n3 tabs merged]
  S20 --> D20{Tab?}
  D20 -->|Cai dat| T1[Toggles + Phap ly\\n+ Huy dich vu]
  D20 -->|Hang thanh vien| T2[Hang + Quyen loi\\n+ Nang cap lai suat]
  D20 -->|FAQ| T3[Chu de + Q&A\\n+ Chinh sach]
  T1 --> S20
  T2 --> S20
  T3 --> S20
  T1 -->|Huy dich vu| HUY[Go Epic 5:\\nXac nhan huy]
  classDef st fill:${dlsColors["vp-light"]["color-component-flow-explorer-member-accent"]},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-member-edge"]},color:${flowColors.labelOnAccent}
  classDef sc fill:${flowColors.screenSurface},stroke:${flowColors.screenEdge},color:${flowColors.primaryLabel}
  classDef dc fill:${flowColors.decisionSurface},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-member-accent"]},color:${dlsColors["vp-light"]["color-component-flow-explorer-member-label"]}
  classDef ac fill:${flowColors.linkSurface},stroke:${flowColors.linkAccent},color:${flowColors.linkLabel}
  classDef lk fill:${flowColors.routeSurface},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-inline-route"]},color:${flowColors.routeLabel}
  class START st
  class S20 sc
  class D20 dc
  class T1,T2,T3 ac
  class HUY lk`,
}

/* Flatten for Prev/Next navigation */
const ALL_SCREENS = EPICS.flatMap((e) => e.screens)
const TOTAL_STATES = ALL_SCREENS.reduce((acc, s) => acc + s.states.length, 0)

function findEpicIdx(flatScreenIdx: number): number {
  let count = 0
  for (let i = 0; i < EPICS.length; i++) {
    count += EPICS[i].screens.length
    if (flatScreenIdx < count) return i
  }
  return 0
}

/* ── Shared styles ────────────────────────────────────────────── */
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const tabStyle = (active: boolean): React.CSSProperties => ({
  padding: "var(--vp-space-stack-sm) var(--vp-space-card-padding)",
  fontSize: 12,
  fontWeight: 600,
  fontFamily: FONT,
  border: "none",
  borderBottom: active ? "2px solid var(--foreground)" : "2px solid transparent",
  background: "transparent",
  color: active ? "var(--foreground)" : "var(--muted-foreground)",
  cursor: "pointer",
  letterSpacing: "0.5px",
})

/* ── Mermaid renderer ─────────────────────────────────────────── */
function FlowRenderer({ chart, epicId }: { chart: string; epicId: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    async function render() {
      const mermaid = (await import("mermaid")).default
      const isDark = document.documentElement.classList.contains("dark")
      mermaid.initialize({
        startOnLoad: false,
        theme: isDark ? "dark" : "neutral",
        themeVariables: isDark ? {
          darkMode: true,
          primaryColor: flowColors.routeAccent,
          primaryTextColor: flowColors.primaryLabel,
          primaryBorderColor: flowColors.routeEdge,
          lineColor: flowColors.guide,
          secondaryColor: flowColors.routeSurface,
          tertiaryColor: flowColors.decisionSurface,
          fontSize: "13px",
          fontFamily: FONT,
        } : {
          darkMode: false,
          primaryColor: dlsColors["vp-light"]["color-component-flow-explorer-light-panel"],
          primaryTextColor: dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"],
          primaryBorderColor: flowColors.secondaryLabel,
          lineColor: flowColors.secondaryLabel,
          secondaryColor: dlsColors["vp-light"]["color-component-flow-explorer-light-panel"],
          tertiaryColor: dlsColors["vp-light"]["color-component-flow-explorer-light-canvas"],
          fontSize: "13px",
          fontFamily: FONT,
        },
        flowchart: {
          htmlLabels: true,
          curve: "basis",
          padding: spacing["space-surface-inline-inset"],
          nodeSpacing: spacing["space-section-heading-inset"],
          rankSpacing: spacing["space-section-break"] + spacing["space-stack-xs"],
        },
      })
      if (cancelled || !ref.current) return
      /* Swap classDef fills for light mode — monochrome */
      let finalChart = chart
      if (!isDark) {
        finalChart = finalChart.replace(/classDef\s+\w+\s+fill:[^;\n]+/g, (match) => {
          const name = match.match(/classDef\s+(\w+)/)?.[1]
          const mono: Record<string, string> = {
            st: `classDef st fill:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},color:${flowColors.labelOnAccent}`,
            sc: `classDef sc fill:${dlsColors["vp-light"]["color-component-flow-explorer-light-panel"]},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-light-edge"]},color:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]}`,
            dc: `classDef dc fill:${flowColors.labelOnAccent},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},color:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]}`,
            ok: `classDef ok fill:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},color:${flowColors.labelOnAccent}`,
            fl: `classDef fl fill:${flowColors.labelOnAccent},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},color:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},stroke-dasharray:5 3`,
            dl: `classDef dl fill:${flowColors.primaryLabel},stroke:${flowColors.secondaryLabel},color:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]}`,
            lk: `classDef lk fill:${flowColors.primaryLabel},stroke:${flowColors.secondaryLabel},color:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]}`,
            ac: `classDef ac fill:${flowColors.primaryLabel},stroke:${flowColors.secondaryLabel},color:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]}`,
            hm: `classDef hm fill:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},stroke:${dlsColors["vp-light"]["color-component-flow-explorer-primary-ink"]},color:${flowColors.labelOnAccent}`,
          }
          return name && mono[name] ? mono[name] : match
        })
      }
      const uid = `flow-${epicId}-${Date.now()}`
      const { svg } = await mermaid.render(uid, finalChart)
      if (cancelled || !ref.current) return
      ref.current.innerHTML = svg
      const svgEl = ref.current.querySelector("svg")
      if (svgEl) { svgEl.style.maxWidth = "100%"; svgEl.style.height = "auto" }
    }
    render()
    return () => { cancelled = true }
  }, [chart, epicId])

  return <div ref={ref} style={{ display: "flex", justifyContent: "center", overflow: "auto" }} />
}

/* ── Sidebar (shared between UI and Flow) ─────────────────────── */
function Sidebar({
  epics,
  expandedEpic,
  setExpandedEpic,
  activeEpicId,
  onSelectEpic,
  mode,
  /* UI mode props */
  screenIdx,
  stateIdx,
  onSelectScreen,
  onSelectState,
  getFlatIdx,
}: {
  epics: Epic[]
  expandedEpic: string
  setExpandedEpic: (id: string) => void
  activeEpicId?: string
  onSelectEpic?: (id: string) => void
  mode: "ui" | "flow"
  screenIdx?: number
  stateIdx?: number
  onSelectScreen?: (flatIdx: number) => void
  onSelectState?: (idx: number) => void
  getFlatIdx?: (epicIdx: number, localScreenIdx: number) => number
}) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "var(--vp-space-stack-xs) 0" }}>
      {epics.map((epic, eIdx) => {
        const isExpanded = expandedEpic === epic.id
        const epicStateCount = epic.screens.reduce((a, s) => a + s.states.length, 0)

        return (
          <div key={epic.id}>
            <button
              onClick={() => {
                setExpandedEpic(isExpanded ? "" : epic.id)
                if (mode === "flow" && onSelectEpic) onSelectEpic(epic.id)
              }}
              style={{
                display: "flex", alignItems: "center", gap: "var(--vp-space-inline-md)",
                width: "100%", textAlign: "left", padding: "var(--vp-space-surface-block-inset) var(--vp-space-card-padding)",
                background: isExpanded ? "var(--secondary)" : "transparent",
                border: "none", borderLeft: `3px solid ${isExpanded ? "var(--foreground)" : "transparent"}`,
                color: isExpanded ? "var(--foreground)" : "var(--foreground-secondary)",
                fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: FONT, letterSpacing: "0.3px",
              }}
            >
              <span style={{ transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.15s", fontSize: 10 }}>&#9654;</span>
              <span style={{ flex: 1 }}>{epic.title}</span>
              <span style={{ fontSize: 10, color: "var(--foreground-secondary)", fontWeight: 400 }}>
                {mode === "ui" ? epicStateCount : `${epic.screens.length} screens`}
              </span>
            </button>

            {isExpanded && (
              <div style={{ padding: "0 var(--vp-space-card-padding) var(--vp-space-detail-stack) var(--vp-space-section-heading-inset)", fontSize: 10, color: "var(--foreground-secondary)" }}>{epic.desc}</div>
            )}

            {/* UI mode: show screens + state pills */}
            {mode === "ui" && isExpanded && getFlatIdx && onSelectScreen && onSelectState &&
              epic.screens.map((screen, sIdx) => {
                const flatIdx = getFlatIdx(eIdx, sIdx)
                const isActive = flatIdx === screenIdx
                return (
                  <div key={sIdx}>
                    <button
                      onClick={() => onSelectScreen(flatIdx)}
                      style={{
                        display: "block", width: "100%", textAlign: "left",
                        padding: "var(--vp-space-detail-stack) var(--vp-space-card-padding) var(--vp-space-detail-stack) var(--vp-space-section-heading-inset)",
                        background: isActive ? "var(--secondary)" : "transparent",
                        border: "none", color: isActive ? "var(--foreground)" : "var(--foreground-secondary)",
                        fontSize: 12, fontWeight: isActive ? 600 : 400, cursor: "pointer", fontFamily: FONT,
                      }}
                    >
                      {screen.screen}
                    </button>
                    {isActive && (
                      <div style={{ padding: "var(--vp-space-stack-xs) var(--vp-space-card-padding) var(--vp-space-stack-sm) var(--vp-space-section-break)", display: "flex", flexWrap: "wrap", gap: "var(--vp-space-inline-xs)" }}>
                        {screen.states.map((s, idx) => {
                          const isStateActive = idx === stateIdx
                          return (
                            <button
                              key={idx}
                              onClick={() => onSelectState(idx)}
                              style={{
                                padding: "var(--vp-space-detail-gap) var(--vp-space-surface-block-inset)", borderRadius: "var(--vp-radius-control-round)", border: "none",
                                fontSize: 10, fontWeight: isStateActive ? 600 : 400,
                                background: isStateActive ? "var(--foreground)" : "var(--secondary)",
                                color: isStateActive ? "var(--background)" : "var(--foreground-secondary)",
                                cursor: "pointer", fontFamily: FONT,
                              }}
                            >
                              {s.label}
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })
            }

            {/* Flow mode: show screen list (no states) */}
            {mode === "flow" && isExpanded &&
              epic.screens.map((screen, sIdx) => (
                <div
                  key={sIdx}
                  style={{
                    padding: "var(--vp-space-stack-xs) var(--vp-space-card-padding) var(--vp-space-stack-xs) var(--vp-space-section-heading-inset)", fontSize: 11, color: "var(--foreground-secondary)", fontFamily: FONT,
                  }}
                >
                  {screen.screen}
                </div>
              ))
            }
          </div>
        )
      })}
    </div>
  )
}

/* ── Page ──────────────────────────────────────────────────────── */
export default function AllStatesPage() {
  const [tab, setTab] = useState<"ui" | "flow">("ui")
  const [isDark, setIsDark] = useState(false)
  /* Brand preview — passed to the iframe as ?brand=, shell stays monochrome */
  const [brand, setBrand] = useState<"vsp" | "gsm">("vsp")

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains("dark"))
    check()
    const obs = new MutationObserver(check)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => obs.disconnect()
  }, [])

  /* UI mode state */
  const [screenIdx, setScreenIdx] = useState(0)
  const [stateIdx, setStateIdx] = useState(0)
  const [expandedEpicUI, setExpandedEpicUI] = useState("e1")

  /* Flow mode state */
  const [flowEpicId, setFlowEpicId] = useState("e1")
  const [expandedEpicFlow, setExpandedEpicFlow] = useState("e1")

  const currentScreen = ALL_SCREENS[screenIdx]
  const currentState = currentScreen.states[stateIdx]
  const screenSrc = `${currentScreen.route}${currentState.param}`
  const iframeSrc = `${screenSrc}${screenSrc.includes("?") ? "&" : "?"}brand=${brand}`
  const currentEpicIdx = findEpicIdx(screenIdx)
  const currentEpic = EPICS[currentEpicIdx]
  const flowEpic = EPICS.find((e) => e.id === flowEpicId) || EPICS[0]

  function selectScreen(flatIdx: number) {
    setScreenIdx(flatIdx)
    setStateIdx(0)
    setExpandedEpicUI(EPICS[findEpicIdx(flatIdx)].id)
  }

  function getFlatIdx(epicIdx: number, localScreenIdx: number): number {
    let flat = 0
    for (let i = 0; i < epicIdx; i++) flat += EPICS[i].screens.length
    return flat + localScreenIdx
  }

  const globalStatePos =
    ALL_SCREENS.slice(0, screenIdx).reduce((acc, s) => acc + s.states.length, 0) + stateIdx + 1

  return (
    <div style={{ display: "flex", height: "100vh", background: "var(--background)", color: "var(--foreground)", fontFamily: FONT }}>
      {/* ── Sidebar ── */}
      <div style={{ width: 300, minWidth: 300, borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "var(--vp-space-card-padding-spacious) var(--vp-space-card-padding) 0", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--foreground)", letterSpacing: "0.5px" }}>
            SINH LOI TU DONG v2
          </div>
          <div style={{ fontSize: 11, color: "var(--foreground-secondary)", marginTop: "var(--vp-space-stack-xs)" }}>
            7 epics &middot; {ALL_SCREENS.length} screens &middot; {TOTAL_STATES} states
          </div>
          {/* Tab bar */}
          <div style={{ display: "flex", gap: 0, marginTop: "var(--vp-space-stack-md)" }}>
            <button style={tabStyle(tab === "ui")} onClick={() => setTab("ui")}>UI</button>
            <button style={tabStyle(tab === "flow")} onClick={() => setTab("flow")}>Flow</button>
            <div style={{ flex: 1 }} />
            {(["vsp", "gsm"] as const).map((b) => (
              <button key={b} style={tabStyle(brand === b)} onClick={() => setBrand(b)} title="Brand (Figma Global Themes mode)">
                {b.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Sidebar content */}
        {tab === "ui" ? (
          <Sidebar
            epics={EPICS}
            expandedEpic={expandedEpicUI}
            setExpandedEpic={setExpandedEpicUI}
            mode="ui"
            screenIdx={screenIdx}
            stateIdx={stateIdx}
            onSelectScreen={selectScreen}
            onSelectState={setStateIdx}
            getFlatIdx={getFlatIdx}
          />
        ) : (
          <Sidebar
            epics={EPICS}
            expandedEpic={expandedEpicFlow}
            setExpandedEpic={(id) => { setExpandedEpicFlow(id); if (id) setFlowEpicId(id) }}
            activeEpicId={flowEpicId}
            onSelectEpic={setFlowEpicId}
            mode="flow"
          />
        )}
      </div>

      {/* ── Main area ── */}
      {tab === "ui" ? (
        /* ── Device Preview ── */
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", gap: "var(--vp-space-stack-md)", padding: "var(--vp-space-card-padding-spacious) var(--vp-space-section-group-gap)", overflow: "auto" }}>
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--foreground)" }}>{currentScreen.screen}</div>
            <div style={{ fontSize: 11, color: "var(--foreground-secondary)", marginTop: "var(--vp-space-detail-gap)" }}>{currentState.label} &mdash; {iframeSrc}</div>
          </div>

          {(() => {
            const SCALE = 0.78, W = 390, H = 844, PAD = 8
            const frameW = Math.round(W * SCALE) + PAD * 2
            const frameH = Math.round(H * SCALE) + PAD * 2
            return (
              <div style={{ width: frameW, height: frameH, borderRadius: Math.round(52 * SCALE), background: flowColors.panel, border: `1px solid ${flowColors.frameEdge}`, padding: PAD, boxShadow: "0 25px 60px rgb(from var(--vp-color-component-surface-shadow-pigment) r g b / 0.3), 0 0 0 1px var(--vp-color-component-rest-shadow)", position: "relative", flexShrink: 0 }}>
                <div style={{ position: "absolute", top: Math.round(12 * SCALE) + PAD, left: "50%", transform: "translateX(-50%)", width: Math.round(120 * SCALE), height: Math.round(36 * SCALE), borderRadius: "var(--vp-radius-card-compact)", background: flowColors.deviceInset, zIndex: 10 }} />
                <div style={{ width: Math.round(W * SCALE), height: Math.round(H * SCALE), borderRadius: Math.round(44 * SCALE), overflow: "hidden", background: flowColors.deviceInset }}>
                  <iframe key={iframeSrc} src={iframeSrc} style={{ width: W, height: H, border: "none", transform: `scale(${SCALE})`, transformOrigin: "0 0" }} title={`${currentScreen.screen} — ${currentState.label}`} />
                </div>
              </div>
            )
          })()}

          <div style={{ display: "flex", gap: "var(--vp-space-inline-md)", alignItems: "center", flexShrink: 0 }}>
            <button
              onClick={() => { if (stateIdx > 0) { setStateIdx(stateIdx - 1) } else if (screenIdx > 0) { const prev = ALL_SCREENS[screenIdx - 1]; selectScreen(screenIdx - 1); setStateIdx(prev.states.length - 1) } }}
              disabled={screenIdx === 0 && stateIdx === 0}
              style={{ padding: "var(--vp-space-detail-stack) var(--vp-space-card-padding)", borderRadius: "var(--vp-radius-surface-key)", border: "1px solid var(--border-bold)", background: "var(--secondary)", color: screenIdx === 0 && stateIdx === 0 ? "var(--muted-foreground)" : "var(--foreground)", fontSize: 12, cursor: screenIdx === 0 && stateIdx === 0 ? "not-allowed" : "pointer", fontFamily: FONT }}
            >
              ← Prev
            </button>
            <span style={{ fontSize: 11, color: "var(--foreground-secondary)", minWidth: 60, textAlign: "center" }}>{globalStatePos} / {TOTAL_STATES}</span>
            <button
              onClick={() => { if (stateIdx < currentScreen.states.length - 1) { setStateIdx(stateIdx + 1) } else if (screenIdx < ALL_SCREENS.length - 1) { selectScreen(screenIdx + 1) } }}
              disabled={screenIdx === ALL_SCREENS.length - 1 && stateIdx === currentScreen.states.length - 1}
              style={{ padding: "var(--vp-space-detail-stack) var(--vp-space-card-padding)", borderRadius: "var(--vp-radius-surface-key)", border: "1px solid var(--border-bold)", background: "var(--secondary)", color: screenIdx === ALL_SCREENS.length - 1 && stateIdx === currentScreen.states.length - 1 ? "var(--muted-foreground)" : "var(--foreground)", fontSize: 12, cursor: screenIdx === ALL_SCREENS.length - 1 && stateIdx === currentScreen.states.length - 1 ? "not-allowed" : "pointer", fontFamily: FONT }}
            >
              Next →
            </button>
          </div>
        </div>
      ) : (
        /* ── Flow view (no device frame) ── */
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Flow header */}
          <div style={{ padding: "var(--vp-space-card-padding-spacious) var(--vp-space-section-group-gap) var(--vp-space-card-padding)", borderBottom: "1px solid var(--border)", flexShrink: 0 }}>
            <div style={{ marginBottom: "var(--vp-space-detail-stack)" }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: "var(--foreground)" }}>{flowEpic.title}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--foreground-secondary)" }}>{flowEpic.desc}</div>
            {/* Legend */}
            <div style={{ display: "flex", gap: "var(--vp-space-item-gap)", marginTop: "var(--vp-space-stack-md)", flexWrap: "wrap" }}>
              {[
                { style: "solid", label: "Screen" },
                { style: "dashed", label: "Decision" },
                { style: "double", label: "Thanh cong" },
                { style: "dotted", label: "That bai" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "var(--vp-space-inline-xs)", fontSize: 11 }}>
                  <div style={{ width: 12, height: 12, borderRadius: item.style === "dashed" ? "50%" : 3, background: "var(--background)", border: `1.5px ${item.style === "double" ? "solid" : item.style} var(--foreground-secondary)`, ...(item.style === "double" ? { outline: "1.5px solid var(--foreground-secondary)", outlineOffset: 1 } : {}) }} />
                  <span style={{ color: "var(--foreground-secondary)" }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mermaid chart */}
          <div style={{ flex: 1, overflow: "auto", padding: "var(--vp-space-section-group-gap)", display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
            <FlowRenderer key={flowEpicId} chart={FLOW_CHARTS[flowEpicId]} epicId={flowEpicId} />
          </div>
        </div>
      )}
    </div>
  )
}
