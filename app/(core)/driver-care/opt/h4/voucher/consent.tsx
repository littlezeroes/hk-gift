"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"

/* Consent VinClub (PRD Ưu đãi Driver Care, 20/10): trước khi vào màn Ưu đãi lần đầu, xin đồng ý
 *   ① Green SM chia sẻ hạng + loại xe với VinPay → cấp đúng bộ ưu đãi theo hạng
 *   ② VinPay chia sẻ SĐT với VinClub → tạo / liên kết tài khoản VinClub (voucher định danh)
 * Đồng ý → nhớ trong phiên rồi vào màn. Để sau → ở lại màn hiện tại.
 * Canvas: ?vc=ask mở sẵn sheet · ?vc=ok coi như đã đồng ý. Nội dung pháp lý chờ PO Consent / Legal chốt. */
const KEY = "dc-vinclub-consent"
const VOUCHER = "/driver-care/opt/h4/voucher"

export function useVinClubConsent() {
  const router = useRouter()
  const vc = useSearchParams().get("vc")
  const [target, setTarget] = React.useState<string | null>(null)
  React.useEffect(() => { if (vc === "ask") setTarget(VOUCHER + window.location.search) }, [vc])
  const agreed = () => {
    if (vc === "ok") return true
    try { return sessionStorage.getItem(KEY) === "1" } catch { return false }
  }
  /* Đi tới 1 màn Ưu đãi: chưa đồng ý → mở sheet, giữ lại đích đến */
  const go = (to: string) => to.includes(VOUCHER) && !agreed() ? setTarget(to) : router.push(to)
  /* Chặn mọi link tới /voucher trong cây con (thẻ ưu đãi, "Xem thêm") */
  const onClickCapture = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(`a[href*="${VOUCHER}"]`)
    if (!a || agreed()) return
    e.preventDefault(); e.stopPropagation(); setTarget(a.getAttribute("href"))
  }
  const accept = () => {
    try { sessionStorage.setItem(KEY, "1") } catch { /* storage có thể bị chặn */ }
    const to = target; setTarget(null)
    if (to) {
      const destination = new URL(to, window.location.origin)
      destination.searchParams.set("vc", "ok")
      router.push(destination.pathname + destination.search + destination.hash)
    }
  }
  const sheet = <VinClubConsentSheet open={target !== null} onClose={() => setTarget(null)} onAccept={accept} />
  return { go, onClickCapture, sheet }
}

const SHARES = [
  { from: "Green SM", to: "VinPay", data: "Hạng tài xế và loại xe", why: "để cấp đúng bộ ưu đãi theo hạng của bạn" },
  { from: "VinPay", to: "VinClub", data: "Số điện thoại", why: "để tạo hoặc liên kết tài khoản VinClub nhận ưu đãi" },
]

export function VinClubConsentSheet({ open, onClose, onAccept }: { open: boolean; onClose: () => void; onAccept: () => void }) {
  const [checked, setChecked] = React.useState(false)
  React.useEffect(() => { if (!open) setChecked(false) }, [open])
  return <BottomSheet open={open} onClose={onClose}>
    <div className="flex flex-col pt-[var(--vp-space-stack-sm)]" aria-labelledby="vc-consent-title">
      <img aria-hidden="true" decoding="async" src="/driver-care/visuals/gsm-voucher-icons/voucher-stack.webp" alt="" className="h-[96px] w-[120px] object-contain" />
      <h2 id="vc-consent-title" className="pt-[var(--vp-space-stack-lg)] typo-title-l">Nhận ưu đãi VinClub theo hạng</h2>
      <p className="pt-[var(--vp-space-stack-xs)] typo-body-s text-foreground-secondary">Ưu đãi được cấp sẵn theo hạng, dùng tại các P&amp;L Vingroup và cửa hàng trong Vincom. Để nhận ưu đãi, bạn cần đồng ý chia sẻ:</p>
      <ol className="mt-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-md)] rounded-14 bg-secondary p-[var(--vp-space-card-padding)]">
        {SHARES.map((s, i) => <li key={s.to} className="flex gap-[var(--vp-space-inline-lg)]">
          <span aria-hidden="true" className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-background typo-title-xs text-foreground-brand">{i + 1}</span>
          <div className="min-w-0">
            <p className="typo-title-xs">{s.data}</p>
            <p className="pt-[var(--vp-space-detail-gap)] typo-body-xs text-foreground-secondary">{s.from} chia sẻ với {s.to} {s.why}</p>
          </div>
        </li>)}
      </ol>
      <div className="flex items-start gap-[var(--vp-space-inline-lg)] pt-[var(--vp-space-stack-lg)]">
        <Checkbox id="vc-consent" checked={checked} onChange={setChecked} aria-label="Đồng ý chia sẻ dữ liệu" />
        <label htmlFor="vc-consent" className="typo-body-xs text-foreground-secondary">Tôi đồng ý với <span className="text-foreground-brand">Điều khoản chia sẻ dữ liệu cá nhân</span> giữa Green SM, VinPay và VinClub. Tôi có thể rút lại đồng ý trong phần Cài đặt.</label>
      </div>
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)] pt-[var(--vp-space-section-gap)]">
        <Button variant="primary" className="w-full" disabled={!checked} onClick={onAccept}>Đồng ý và xem ưu đãi</Button>
        <Button variant="secondary" className="w-full" onClick={onClose}>Để sau</Button>
      </div>
    </div>
  </BottomSheet>
}
