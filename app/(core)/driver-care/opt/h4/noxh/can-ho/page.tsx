"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Check, ChevronLeft } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { useDC } from "../../../../_ui"
import { assets, UNITS, DISCOUNT_TIERS, READY, readyLabel, readyHint, netPrice, roadmap, fmt, trd, type Unit } from "../_data"

/* ② Danh sách căn + ưu đãi từng căn → chọn tiền có sẵn (sheet) → ③ lộ trình đề xuất. */
const FILTERS = ["Tất cả", "Studio", "1PN", "2PN", "3PN"] as const
/* "Trả từ": mức trả tháng thấp nhất của lộ trình khi đã có sẵn nhiều nhất. */
const payFrom = (u: Unit) => { const p = roadmap(netPrice(u), READY[READY.length - 1]); return Math.min(p.early, p.later) }

export default function NoxhUnits() {
  const router = useRouter()
  const { href } = useDC()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tất cả")
  const [picked, setPicked] = useState<Unit | null>(null)
  const [ready, setReady] = useState<number | "khac">(READY[1])
  const [amount, setAmount] = useState("") // đồng (chỉ chữ số), khi chọn "Số tiền khác"
  const co = ready === "khac" ? Number(amount) / 1_000_000 : ready // triệu
  const units = filter === "Tất cả" ? UNITS : UNITS.filter(u => u.type === filter)

  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground pb-[var(--vp-space-section-break)]">
    <Header hostTypography title="Chọn căn hộ" leading={<SurfaceIconButton type="button" aria-label="Quay lại" glyphSize="regular" onClick={() => router.push(href("/driver-care/opt/h4/noxh"))}><ChevronLeft /></SurfaceIconButton>} />
    <section aria-labelledby="noxh-units">
      <h2 id="noxh-units" className="sr-only">Căn hộ dành cho bác tài</h2>
      <div role="group" aria-label="Loại căn" className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)] [scrollbar-width:none]">
        {FILTERS.map(f => <Chip key={f} size="sm" selected={filter === f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</Chip>)}
      </div>
      <div className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-md)]">
        {units.map(u => <button key={u.id} type="button" onClick={() => setPicked(u)}
          className="flex w-full items-stretch gap-[var(--vp-space-inline-lg)] rounded-28 bg-background border border-border-bold p-[var(--vp-space-card-padding-compact)] text-left tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {/* Ảnh cao bằng khối chữ → mép trên/dưới thẳng hàng */}
          <span className="relative w-[96px] shrink-0">
            <img loading="lazy" decoding="async" src={assets + u.image} alt={u.name} width={96} height={116} className="absolute inset-0 size-full rounded-14 object-cover bg-secondary" />
            <span className="absolute left-[var(--vp-space-inline-sm)] top-[var(--vp-space-detail-stack)] rounded-full bg-brand px-[var(--vp-space-inline-sm)] typo-caption-m font-semibold text-brand-foreground">-{fmt(u.discount, 1)}%</span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block typo-body-m">{u.name}{u.area ? ` · ${u.area}m²` : ""}</span>
            {/* Giá sau ưu đãi + giá gốc luôn 2 dòng riêng → mọi card cùng nhịp, không cắt chữ giá tỷ */}
            <span className="block typo-title-s text-foreground-brand whitespace-nowrap">{trd(netPrice(u))}</span>
            <span className="block typo-body-xs text-foreground-tertiary line-through">{trd(u.price)}</span>
            <span className="flex flex-col gap-[var(--vp-space-detail-gap)] pt-[var(--vp-space-stack-xs)]">
              {[`Giảm đến ${fmt(DISCOUNT_TIERS[1].pct, 1)}% khi tích lũy đủ lâu`, `Trả từ ${trd(payFrom(u))}/tháng`].map(t => <span key={t} className="flex items-center gap-[var(--vp-space-inline-sm)] typo-body-s text-foreground-secondary">
                <Check size={14} strokeWidth={1.5} className="shrink-0 text-foreground-brand" />{t}
              </span>)}
            </span>
          </span>
        </button>)}
      </div>
    </section>

    <BottomSheet open={picked !== null} onClose={() => setPicked(null)} title="Bác đang có sẵn bao nhiêu?">
      <div role="radiogroup" aria-label="Tiền có sẵn" className="flex flex-col py-[var(--vp-space-stack-sm)]">
        {READY.map(r => <label key={r} className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)] cursor-pointer">
          <span className="min-w-0 flex-1">
            <span className="block typo-body-m">{readyLabel(r)}</span>
            <span className="block typo-body-s text-foreground-secondary pt-[var(--vp-space-detail-gap)]">{readyHint(r)}</span>
          </span>
          <Radio checked={ready === r} onPress={() => setReady(r)} aria-label={readyLabel(r)} />
        </label>)}
        <label className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)] cursor-pointer">
          <span className="min-w-0 flex-1">
            <span className="block typo-body-m">Số tiền khác</span>
            <span className="block typo-body-s text-foreground-secondary pt-[var(--vp-space-detail-gap)]">Nhập số tiền bác đang có</span>
          </span>
          <Radio checked={ready === "khac"} onPress={() => setReady("khac")} aria-label="Số tiền khác" />
        </label>
        {ready === "khac" && <TextField autoFocus label="Số tiền (đ)" inputMode="numeric" value={amount ? fmt(Number(amount)) : ""}
          onChange={e => setAmount(e.target.value.replace(/\D/g, "").slice(0, 11))} />}
      </div>
      <Button variant="primary" className="w-full mt-[var(--vp-space-stack-sm)] mb-[var(--vp-space-stack-lg)]" disabled={ready === "khac" && !co} onClick={() => picked && router.push(href("/driver-care/opt/h4/noxh/lo-trinh", { can: picked.id, co: String(co) }))}>Xem lộ trình</Button>
    </BottomSheet>
  </main>
}
