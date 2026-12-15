"use client"


import * as React from "react"
import { useParams, useSearchParams } from "next/navigation"
import { ChevronLeft, Copy, Check } from "lucide-react"
import QRCode from "qrcode"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { MapPin, Shield, Crown } from "../../../../_icons"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { useDC } from "../../../../_ui"
import { personaOf, rankTier, TIERS } from "../../../../_persona"
import { TierRules } from "../../hang/vinclub-benefits"
import { reached, PHASE_LABEL } from "../../../../_content"
import { VOUCHER_DETAILS, USAGE_STEPS, voucherScene } from "../details"
import { DetailPage, DetailHero, TicketCard, DetailBlock, Steps, useBack } from "../../detail-kit"


const TERMS = ["Áp dụng tại các đối tác tham gia chương trình. Xác nhận dịch vụ và mức ưu đãi trước khi thanh toán.", "Mỗi lần sử dụng trừ 1 lượt. Voucher hết hiệu lực khi hết lượt hoặc quá hạn sử dụng.", "Khả năng kết hợp ưu đãi được cập nhật khi voucher chính thức phát hành.", "Mã và QR hiện là dữ liệu mẫu, chưa có giá trị thanh toán."]

export default function VoucherDetail() {
  const { id } = useParams<{ id: string }>()
  const back = useBack()
  const { phase, tier } = useDC()
  const sp = useSearchParams()
  const member = personaOf(tier, sp.get("persona"))
  const nextName = sp.get("nextTier") ?? TIERS.find(t => t.tier === rankTier(member.rank) + 1)?.rank ?? member.rank
  const vs = sp.get("vs")
  const unavailable = ["preparing", "used", "expired", "next"].includes(vs ?? "")
  const [rules, setRules] = React.useState(false)
  const [termsOpen, setTermsOpen] = React.useState(false)
  /* PRD SC_05 · 3a: lỗi tải chi tiết → E-PRM-003 (dialog chung "Có lỗi xảy ra"); ?state=error để xem */
  const [loadError, setLoadError] = React.useState(sp.get("state") === "error")
  const voucher = VOUCHER_DETAILS.find(v => v.id === id)
  const [qrOpen, setQrOpen] = React.useState(false)
  const [notice, setNotice] = React.useState("")
  const codeRef = React.useRef<HTMLInputElement>(null)
  const qrTrigger = React.useRef<HTMLElement | null>(null)
  const qrContent = React.useRef<HTMLDivElement>(null)
  const qrCloseButton = React.useRef<HTMLButtonElement>(null)
  const live = voucher ? reached(phase, voucher.from) : false
  const qr = React.useMemo(() => {
    if (!voucher) return null
    const { modules } = QRCode.create(voucher.code, { errorCorrectionLevel: "M" })
    let path = ""
    for (let y = 0; y < modules.size; y++) for (let x = 0; x < modules.size; x++) {
      if (modules.get(y, x)) path += `M${x + 4},${y + 4}h1v1h-1z`
    }
    return { path, size: modules.size + 8 }
  }, [voucher])
  React.useEffect(() => { setNotice(""); setQrOpen(false) }, [id, vs])
  React.useEffect(() => {
    if (!qrOpen) return
    qrCloseButton.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setQrOpen(false); qrTrigger.current?.focus() }
      if (event.key === "Tab") {
        const nodes = Array.from(qrContent.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input') ?? [])
        const first = nodes[0], last = nodes[nodes.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [qrOpen])
  async function copyCode() {
    if (!voucher || !live || unavailable) return
    try { await navigator.clipboard.writeText(voucher.code); setNotice("Đã sao chép mã voucher") }
    catch { codeRef.current?.focus(); codeRef.current?.select(); setNotice("Chưa sao chép được. Nhấn giữ mã để sao chép thủ công.") }
  }
  const closeQR = () => { setQrOpen(false); window.setTimeout(() => qrTrigger.current?.focus(), 0) }
  const useVoucher = () => { qrTrigger.current = document.activeElement as HTMLElement; setQrOpen(true) }
  const qrImage = (size: number) => qr && <svg role="img" aria-label="QR voucher" viewBox={`0 0 ${qr.size} ${qr.size}`} width={size} height={size} shapeRendering="crispEdges" className="max-w-full shrink-0 text-grey-1000"><rect width={qr.size} height={qr.size} fill="var(--color-grey-00)" /><path d={qr.path} fill="currentColor" /></svg>
  return <DetailPage id="voucher">
    {!voucher ? <><Header hostTypography title="Chi tiết voucher" leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={back} className="size-[44px] p-0 [&>span:first-child]:bg-transparent"><ChevronLeft size={22} /></Button>} /><FeedbackState title="Không tìm thấy voucher" description="Voucher này không còn trong danh sách ưu đãi." actionLabel="Về trang chủ" actionProps={{ onClick: back }} /></> : <>
      {/* Khuôn chi tiết chung (detail-kit): hero 2 lớp (nền cảnh theo nhóm + icon 3D) · vé răng cưa · khối trắng */}
      <DetailHero bg={voucherScene(voucher)} alt={voucher.label} leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={back}><ChevronLeft size={22} /></Button>} />
      {/* Vé (Figma [DC] Detail · Vé): trạng thái nằm trong vé; vs=soon = Sắp hết hạn → HSD đỏ "Còn N ngày" (minh hoạ, chờ API ngày hết hạn) */}
      <TicketCard title={voucher.label} desc={voucher.description ?? voucher.sub} titleId="voucher-title"
        tag={vs === "used" ? "Hết lượt" : voucher.uses !== undefined ? `Còn ${voucher.uses} lượt` : undefined} tagMuted={vs === "used"}
        status={unavailable ? (vs === "preparing" ? "Đang chuẩn bị · Ưu đãi đang được chuẩn bị. Vui lòng quay lại sau." : vs === "next" ? `Lên hạng ${nextName} để dùng ưu đãi này.` : `${vs === "used" ? "Đã dùng" : "Hết hạn"} · Voucher này không còn dùng được.`) : undefined}
        info={[vs === "soon" ? ["Hạn sử dụng", "Còn 3 ngày", "danger"] : ["Hạn sử dụng", voucher.expires ?? "Đang cập nhật"], ["Hình thức", voucher.channel === "online" ? "Online" : "Tại điểm"]]} />
      {/* Thông tin (Figma [DC] Detail · Thông tin voucher, 22/10): dòng itemList — Nơi áp dụng · Điều kiện, điều khoản › · Quy tắc khi đổi hạng › (sheet) */}
      <section aria-label="Thông tin ưu đãi" className="mx-[var(--vp-space-item-gap)] mt-[var(--vp-space-stack-sm)] rounded-28 bg-background px-[var(--vp-space-card-padding)]">
        <ItemListItem prefixType="icon" prefix={<MapPin size={24} className="text-foreground-brand" />} label="Nơi áp dụng" sublabel={`${voucher.name} · ${voucher.place}`} divider className="[&_p]:whitespace-normal" />
        <ItemListItem prefixType="icon" prefix={<Shield size={24} className="text-foreground-brand" />} label="Điều kiện, điều khoản" showChevron divider onPress={() => setTermsOpen(true)} />
        <ItemListItem prefixType="icon" prefix={<Crown size={24} className="text-foreground-brand" />} label="Quy tắc khi đổi hạng" showChevron onPress={() => setRules(true)} />
      </section>
      <DetailBlock title="Cách sử dụng" id="usage-title"><Steps items={USAGE_STEPS[voucher.channel].map(description => ({ description }))} /></DetailBlock>
      <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">
        {!["used", "expired", "next"].includes(vs ?? "") && <Button variant="primary" size="48" disabled={!live || vs === "preparing"} onClick={useVoucher} className="w-full">{vs === "preparing" || live ? "Sử dụng ngay" : `Mở từ ${PHASE_LABEL[voucher.from]}`}</Button>}
      </FixedBottom>
      <TierRules open={rules} onClose={() => setRules(false)} />
      <BottomSheet open={termsOpen} onClose={() => setTermsOpen(false)} title="Điều kiện, điều khoản" className="max-w-[390px]">
        <ul className="pl-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-gap)] typo-body-m list-disc flex flex-col gap-[var(--vp-space-stack-md)]">{TERMS.map(term => <li key={term}>{term}</li>)}</ul>
      </BottomSheet>
      <Dialog open={loadError} title="Có lỗi xảy ra" description="Vui lòng thử lại sau." primaryLabel="Thử lại" footerProps={{ showSecondary: false, primaryProps: { onClick: () => setLoadError(false) } }} />
      <BottomSheet open={qrOpen && !unavailable} onClose={closeQR} title="Sử dụng voucher" className="max-w-[390px]">
        <div ref={qrContent} className="flex flex-col gap-[var(--vp-space-stack-lg)] pb-[var(--vp-space-section-gap)]">
          <p className="typo-body-s text-foreground-secondary">Đưa mã cho nhân viên trước khi thanh toán.</p>
          <div className="self-center">{qrImage(232)}</div>
          <div className="rounded-14 bg-secondary p-[var(--vp-space-card-padding)]">
            <label htmlFor="voucher-code" className="typo-caption-m text-foreground-secondary">Mã voucher</label>
            <input ref={codeRef} id="voucher-code" readOnly value={voucher.code} className="mt-[var(--vp-space-stack-sm)] w-full min-w-0 bg-transparent text-foreground typo-title-s tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-8" />
            <TextButton size="20" onClick={copyCode} className="mt-[var(--vp-space-stack-md)] min-h-[32px] text-foreground-brand">{notice === "Đã sao chép mã voucher" ? <Check size={16} /> : <Copy size={16} />}<span className="ml-[var(--vp-space-inline-sm)]">{notice === "Đã sao chép mã voucher" ? "Đã sao chép" : "Sao chép mã"}</span></TextButton>
          </div>
          {notice && <p role="status" className="typo-body-xs text-foreground-brand">{notice}</p>}
          <p className="typo-body-xs text-foreground-secondary">Mã mẫu để trải nghiệm thao tác, chưa dùng để thanh toán.</p>
          <Button ref={qrCloseButton} variant="secondary" size="48" onClick={closeQR}>Đóng</Button>
        </div>
      </BottomSheet>
    </>}
    {!voucher && <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto" />}
  </DetailPage>
}
