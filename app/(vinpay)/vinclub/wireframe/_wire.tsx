"use client"

/**
 * Wireframe trắng đen cho IA VinClub v1.1.
 * Chỉ 4 giá trị màu: bg-background, bg-secondary, text-foreground, text-foreground-secondary.
 * Không token brand, không màu trạng thái — sắc độ là thứ duy nhất phân biệt khối.
 * Mọi màn mô tả bằng mảng Block, không tự viết markup.
 */

import type { ReactNode } from "react"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


export type Block =
  | { k: "section"; t: string; action?: string }
  | { k: "text"; t: string; size?: "title" | "body" | "caption" }
  | { k: "box"; h: number; t?: string }
  | { k: "chips"; items: string[]; active?: number }
  | { k: "tabs"; items: string[]; active?: number }
  | { k: "search"; t?: string }
  | { k: "card"; t: string; sub?: string; meta?: string; img?: boolean; cta?: string }
  | { k: "list"; rows: { t: string; sub?: string; meta?: string }[] }
  | { k: "kv"; rows: [string, string][] }
  | { k: "field"; label: string; value?: string }
  | { k: "note"; t: string }
  | { k: "empty"; t: string; sub?: string }
  | { k: "code"; t: string; sub?: string }
  | { k: "cta"; items: { t: string; primary?: boolean }[] }
  /* Khối cho màn game chiến dịch — 15 khối trên là ngữ pháp trang app tuyến tính,
     không tả nổi một sảnh game, nên thêm đúng 5 khối dưới đây. */
  | { k: "hud"; items: { t: string; bar?: number }[] }
  | { k: "hero"; t?: string; say?: string }
  | { k: "gates"; items: { t: string; meta: string; state: "open" | "locked" | "done" }[] }
  | { k: "dock"; items: { t: string; meta: string }[] }
  | { k: "sheet"; t: string }

export type WireScreen = {
  id: string
  title: string
  purpose: string
  tab?: boolean
  states: Record<string, Block[]>
}

const frame = "border border-border bg-secondary"

function Box({ h, t }: { h: number; t?: string }) {
  return <div className={`flex items-center justify-center rounded-14 ${frame}`} style={{ height: h }}>
    {t && <span className="px-[var(--vp-space-card-padding-compact)] text-center typo-caption-m text-foreground-secondary">{t}</span>}
  </div>
}

function Pill({ t, active }: { t: string; active?: boolean }) {
  return <span className={`inline-flex h-[32px] shrink-0 items-center rounded-28 px-[var(--vp-space-card-padding-compact)] typo-caption-m ${active ? "bg-foreground text-background" : `${frame} text-foreground-secondary`}`}>{t}</span>
}

function Btn({ t, primary }: { t: string; primary?: boolean }) {
  return <div className={`flex h-[48px] w-full items-center justify-center rounded-28 typo-title-xs ${primary ? "bg-foreground text-background" : `${frame} text-foreground`}`}>{t}</div>
}

function Pad({ children, gap = 12 }: { children: ReactNode; gap?: number }) {
  return <div className="flex flex-col px-[var(--vp-space-card-padding)]" style={{ gap }}>{children}</div>
}

function renderBlock(b: Block, i: number) {
  switch (b.k) {
    case "section":
      return <div key={i} className="flex items-baseline justify-between gap-[var(--vp-space-inline-md)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">
        <span className="typo-title-s">{b.t}</span>
        {b.action && <span className="typo-caption-m text-foreground-secondary">{b.action}</span>}
      </div>
    case "text":
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><p className={b.size === "title" ? "typo-title-m" : b.size === "caption" ? "typo-caption-m text-foreground-secondary" : "typo-body-s text-foreground-secondary"}>{b.t}</p></div>
    case "box":
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><Box h={b.h} t={b.t} /></div>
    case "chips":
      return <div key={i} className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-xs)]">{b.items.map((t, n) => <Pill key={t} t={t} active={n === (b.active ?? -1)} />)}</div>
    case "tabs":
      return <div key={i} className="flex gap-[var(--vp-layout-empty-inset)] overflow-x-auto border-b border-border px-[var(--vp-space-card-padding)]">{b.items.map((t, n) => <span key={t} className={`flex h-[40px] shrink-0 items-center whitespace-nowrap px-[var(--vp-space-card-padding-compact)] typo-caption-m ${n === (b.active ?? 0) ? "border-b-2 border-foreground text-foreground" : "text-foreground-secondary"}`}>{t}</span>)}</div>
    case "search":
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><div className={`flex h-[44px] items-center gap-[var(--vp-space-inline-md)] rounded-28 px-[var(--vp-space-card-padding)] ${frame}`}><div className="size-[16px] rounded-full border-2 border-foreground/40" /><span className="typo-body-s text-foreground-secondary">{b.t ?? "Tìm kiếm"}</span></div></div>
    case "card":
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><div className={`flex flex-col gap-[var(--vp-space-stack-md)] rounded-28 p-[var(--vp-space-card-padding)] ${frame}`}>
        {b.img && <Box h={120} t="ảnh" />}
        <span className="typo-title-xs">{b.t}</span>
        {b.sub && <span className="typo-body-s text-foreground-secondary">{b.sub}</span>}
        {b.meta && <span className="typo-caption-m text-foreground-secondary">{b.meta}</span>}
        {b.cta && <Btn t={b.cta} />}
      </div></div>
    case "list":
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><div className={`flex flex-col rounded-28 ${frame}`}>
        {b.rows.map((r, n) => <div key={n} className={`flex min-h-[56px] items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding-compact)] ${n ? "border-t border-border" : ""}`}>
          <div className="size-[24px] shrink-0 rounded-8 bg-foreground/20" />
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-stack-xs)]"><span className="typo-title-xs">{r.t}</span>{r.sub && <span className="typo-caption-m text-foreground-secondary">{r.sub}</span>}</div>
          {r.meta && <span className="shrink-0 typo-caption-m text-foreground-secondary">{r.meta}</span>}
          <div className="size-[8px] shrink-0 rotate-45 border-r-2 border-t-2 border-foreground/40" />
        </div>)}
      </div></div>
    case "kv":
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><div className={`flex flex-col gap-[var(--vp-space-stack-md)] rounded-28 p-[var(--vp-space-card-padding)] ${frame}`}>
        {b.rows.map(([k, v], n) => <div key={n} className="flex items-start justify-between gap-[var(--vp-space-inline-lg)]">
          <span className="typo-body-s text-foreground-secondary">{k}</span><span className="text-right typo-title-xs">{v}</span>
        </div>)}
      </div></div>
    case "field":
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><div className={`flex h-[56px] flex-col justify-center gap-[var(--vp-space-detail-gap)] rounded-14 px-[var(--vp-space-card-padding)] ${frame}`}>
        <span className="typo-caption-m text-foreground-secondary">{b.label}</span>
        <span className={`typo-body-s ${b.value ? "text-foreground" : "text-foreground-secondary/60"}`}>{b.value || "Nhập nội dung"}</span>
      </div></div>
    case "note":
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><div className="flex gap-[var(--vp-space-inline-lg)] rounded-14 bg-foreground/8 p-[var(--vp-space-card-padding-compact)]">
        <div className="shrink-0 self-stretch rounded-full border-l-[3px] border-foreground/40" />
        <p className="typo-body-s">{b.t}</p>
      </div></div>
    case "empty":
      return <div key={i} className="flex flex-col items-center gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-group-gap)] text-center">
        <div className={`size-[64px] rounded-28 ${frame}`} />
        <span className="typo-title-s">{b.t}</span>
        {b.sub && <span className="typo-body-s text-foreground-secondary">{b.sub}</span>}
      </div>
    case "code":
      return <div key={i} className="flex flex-col items-center gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)]">
        <div className={`flex size-[180px] items-center justify-center rounded-14 ${frame}`}><span className="typo-caption-m text-foreground-secondary">{b.t}</span></div>
        {b.sub && <span className="typo-caption-m text-foreground-secondary">{b.sub}</span>}
      </div>
    case "cta":
      return <div key={i}><Pad gap={8}>{b.items.map(c => <Btn key={c.t} t={c.t} primary={c.primary} />)}</Pad></div>
    case "hud":
      /* Hàng chỉ số ở tầng đỉnh. Mỗi chip là một lối vào, không phải chữ tĩnh. */
      return <div key={i} className="flex flex-wrap gap-[var(--vp-space-inline-md)] px-[var(--vp-space-card-padding)]">
        {b.items.map(h => <span key={h.t} className={`inline-flex h-[32px] items-center gap-[var(--vp-space-inline-md)] rounded-28 px-[var(--vp-space-card-padding-compact)] typo-caption-m ${frame}`}>
          <span className="text-foreground">{h.t}</span>
          {h.bar !== undefined && <span className="relative block h-[6px] w-[64px] overflow-hidden rounded-full bg-foreground/15">
            <span className="absolute inset-y-0 left-0 rounded-full bg-foreground/60" style={{ width: `${h.bar}%` }} />
          </span>}
        </span>)}
      </div>
    case "hero":
      /* Linh vật là nhân vật chính của sảnh, chiếm tầng giữa. */
      return <div key={i} className="flex flex-col items-center gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding)]">
        {/* Lời dẫn là lời của linh vật nên bong bóng nằm TRÊN đầu nó, không nằm dưới. */}
        {b.say && <span className={`max-w-[280px] rounded-28 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-detail-stack)] text-center typo-caption-m text-foreground-secondary ${frame}`}>{b.say}</span>}
        <div className={`flex h-[200px] w-[200px] items-center justify-center rounded-full ${frame}`}>
          <span className="typo-caption-m text-foreground-secondary">{b.t ?? "linh vật"}</span>
        </div>
      </div>
    case "gates":
      /* Dãy cửa: luôn hiện đủ, khoá chỉ đổi MỘT dấu hiệu. Chiều rộng chia đều,
         không để chiều cao ảnh quyết định — đó là lỗi làm tràn hàng ở bản dựng. */
      return <div key={i} className="flex gap-[var(--vp-space-inline-sm)] px-[var(--vp-space-card-padding)]">
        {b.items.map(g => <div key={g.t} className="flex min-w-0 flex-1 flex-col items-center gap-[var(--vp-space-stack-xs)]">
          <div className={`flex h-[72px] w-full items-center justify-center rounded-t-full ${frame} ${g.state === "locked" ? "opacity-50" : ""}`}>
            <span className="typo-caption-2xs text-foreground-secondary">{g.state === "locked" ? "khoá" : g.state === "done" ? "xong" : "mở"}</span>
          </div>
          <span className="truncate text-center typo-caption-2xs text-foreground">{g.t}</span>
          <span className="typo-caption-2xs text-foreground-secondary">{g.meta}</span>
        </div>)}
      </div>
    case "dock":
      /* Thanh lối vào ở tầng đáy. Tối đa 3 ô. */
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><div className={`grid grid-flow-col auto-cols-fr gap-[var(--vp-space-inline-xs)] rounded-28 p-[var(--vp-space-inline-md)] ${frame}`}>
        {b.items.map(d => <div key={d.t} className="flex min-w-0 flex-col items-center gap-[var(--vp-space-detail-gap)] py-[var(--vp-space-stack-xs)]">
          <div className="size-[28px] rounded-8 bg-foreground/15" />
          <span className="truncate typo-caption-2xs text-foreground">{d.t}</span>
          <span className="typo-caption-2xs text-foreground-secondary">{d.meta}</span>
        </div>)}
      </div></div>
    case "sheet":
      /* Màn này mở dạng half-sheet trên sảnh, không phải trang riêng. */
      return <div key={i} className="px-[var(--vp-space-card-padding)]"><div className="flex items-center gap-[var(--vp-space-inline-md)] rounded-14 bg-foreground/8 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)]">
        <span className="h-[4px] w-[32px] shrink-0 rounded-full bg-foreground/30" />
        <span className="typo-caption-m text-foreground-secondary">Mở dạng half-sheet trên {b.t}</span>
      </div></div>
  }
}

/* 4 tab + Quét QR ở giữa. Khóa theo mã IA, không theo title — title phải trùng model.ts. */
const tabBar: [string, string][] = [["S01", "Trang chủ"], ["V01", "Ưu đãi"], ["S07", "Quét QR"], ["G01", "Thử thách"], ["M03", "Hội viên"]]

export function WireScreenView({ screen, state }: { screen: WireScreen; state: string }) {
  const blocks = screen.states[state] ?? screen.states[Object.keys(screen.states)[0]] ?? []
  return <div className="mx-auto flex min-h-dvh w-full max-w-[390px] flex-col bg-background text-foreground">
    {/* Status bar */}
    <div className="flex h-[54px] shrink-0 items-end justify-between px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-sm)] typo-caption-m text-foreground-secondary"><span>9:41</span><span>▮▮▮</span></div>
    {/* Nav bar */}
    <div className="flex min-h-[56px] shrink-0 items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
      {!screen.tab && <div className="size-[10px] rotate-[-135deg] border-r-2 border-t-2 border-foreground" aria-hidden />}
      <span className="min-w-0 flex-1 text-balance typo-title-m leading-[1.2]">{screen.title}</span>
      <span className={`shrink-0 rounded-8 px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] typo-caption-m ${frame} text-foreground-secondary`}>{screen.id}</span>
    </div>
    <div className="flex-1 pb-[var(--vp-space-section-gap)] pt-[var(--vp-space-stack-sm)]">
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]">{blocks.map(renderBlock)}</div>
    </div>
    {screen.tab && <div className="flex h-[56px] shrink-0 items-center justify-around border-t border-border px-[var(--vp-space-inline-md)]">
      {tabBar.map(([id, t]) => <span key={id} className={`typo-caption-m ${id === screen.id ? "text-foreground" : "text-foreground-secondary"}`}>{t}</span>)}
    </div>}
    <div className="flex shrink-0 justify-center pb-[var(--vp-space-stack-sm)] pt-[var(--vp-space-stack-sm)]"><HomeIndicatorBar /></div>
  </div>
}
