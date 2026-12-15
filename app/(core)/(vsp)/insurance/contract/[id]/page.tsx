"use client"

import { useParams, useSearchParams } from "@registry/lib/preview-navigation"
import { Suspense, useEffect, useState } from "react"
import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ContractSummary, CtaBar, HeaderBack, Icon, InfoRow, PhoneShell, ScreenSection, ScreenToast } from "../../_ui"
import { buyHref, demoContract, findContract, isTnds, type Contract } from "../../_store"
import { PROVIDER as VEHICLE_PROVIDER } from "../../vehicle/model"
import { GarageSheet, MaterialBenefitsSheet } from "../../vehicle/sheets"
import { useInsuranceHost } from "../../_host"

/* Chi tiết hợp đồng BH08 — PRD US06/US07 + Figma 1:14999 "Quản lý hợp đồng bh" (4:25083 xe máy hết hạn · 4:25089 ô tô hết hạn · 4:25086 đang hoạt động).
   TNDS + Vật chất xe ô tô (Teams 30/11): Vật chất dùng sheet Quyền lợi của luồng Vật chất (handoff 40025292:22764), như bản 18/11. Hết hạn: CTA primary "Tái tục" → luồng mua điền sẵn (chỉ HĐ Hết hạn, Figma 1:15019). Đang hoạt động / phát hành:
   "Xem giấy chứng nhận" → GCN chưa phát hành = toast chờ (1:15034) · lỗi tải = toast PRD + Thử lại · xem trong app (1:15043) + Tải về (PRD US06 (5)).
   ?state= : certificate · certificate-download · certificate-error · certificate-issuing · benefits (chỉ hợp đồng mẫu, không đọc localStorage). */

const STATES = ["certificate", "certificate-download", "certificate-error", "certificate-issuing", "benefits"] as const
type DetailState = (typeof STATES)[number]
const MSG_ISSUING = "Đang phát hành giấy chứng nhận bảo hiểm. Bạn có thể thử lại sau ít phút."
/* PRD 8.3: "Không tải được giấy chứng nhận. Vui lòng thử lại." (Q: theo PRD, không dùng toast Figma). */
const MSG_LOAD_ERROR = "Không tải được giấy chứng nhận. Vui lòng thử lại."
const MSG_SAVED = "Đã tải giấy chứng nhận về máy"

function ContractDetail() {
  const host = useInsuranceHost()
  const params = useSearchParams()
  const { id } = useParams<{ id: string }>()
  const rawState = params.get("state") ?? ""
  const state = (STATES as readonly string[]).includes(rawState) ? rawState as DetailState : null
  const [contract, setContract] = useState<Contract | null | undefined>(undefined)
  const [toast, setToast] = useState<{ message: string; type: "default" | "error"; retry?: boolean } | null>(
    state === "certificate-error" ? { message: MSG_LOAD_ERROR, type: "error", retry: true } : state === "certificate-issuing" ? { message: MSG_ISSUING, type: "default" } : null)
  const [benefits, setBenefits] = useState(state === "benefits")
  const [certificate, setCertificate] = useState(state === "certificate" || state === "certificate-download")
  const [garage, setGarage] = useState(false)
  const back = () => host.go("/insurance?tab=contracts")

  useEffect(() => { setContract(state ? demoContract(id) : findContract(id)) }, [id, state])
  useEffect(() => { if (!toast || state) return; const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t) }, [toast, state])

  if (contract === undefined) return <PhoneShell><div className="flex-1" aria-busy /></PhoneShell>
  if (!contract) return <PhoneShell>
    <Header hostTypography variant="default" showStatusBar={host.statusBar} title="Hợp đồng" leading={<HeaderBack onClick={back} />} />
    <EmptyState emptyKind="search" title="Không tìm thấy hợp đồng" description="Hợp đồng không tồn tại hoặc bị xóa" actionLabel="Về danh sách hợp đồng" actionProps={{ onClick: back }} />
  </PhoneShell>

  if (certificate) return <CertificateView contract={contract} statusBar={host.statusBar} saved={state === "certificate-download"} onBack={() => setCertificate(false)} />

  const issuing = contract.status === "issuing"
  const expired = contract.status === "expired"
  const v = contract.vehicle
  const viewCertificate = () => { if (issuing) setToast({ message: MSG_ISSUING, type: "default" }); else setCertificate(true) }

  return <PhoneShell>
    <Header hostTypography variant="default" showStatusBar={host.statusBar} title={`Hợp đồng #${contract.id}`} leading={<HeaderBack onClick={back} />} />
    <main className="flex-1 overflow-y-auto pb-[var(--vp-space-section-gap)]">
      <ContractSummary title={contract.product} provider={contract.provider} status={contract.status} period={`${contract.start} - ${contract.end}`} onBenefits={() => setBenefits(true)} />
      <ScreenSection title="Thông tin chủ hợp đồng">
        <InfoRow label="Họ và tên" value={contract.holder} />
        <InfoRow label="Số điện thoại" value={contract.phone} />
        <InfoRow label="Email" value={contract.email || "Không có"} />
        <InfoRow label="Địa chỉ" value={contract.address} />
      </ScreenSection>
      <ScreenSection title="Thông tin xe">
        <InfoRow label="Biển số xe" value={contract.plate} />
        {v && <>
          <InfoRow label="Số khung" value={v.chassis || "Không có"} />
          <InfoRow label="Số máy" value={v.engine || "Không có"} />
          {v.type && <InfoRow label="Loại xe" value={v.type} />}
          {v.year && <InfoRow label="Năm sản xuất" value={v.year} />}
          {v.purpose && <InfoRow label="Mục đích sử dụng xe" value={v.purpose} />}
          {v.make && <InfoRow label="Hãng xe" value={v.make} />}
          {v.model && <InfoRow label="Dòng xe" value={v.model} />}
          {v.weight && <InfoRow label="Trọng tải" value={v.weight} />}
          {v.seats && <InfoRow label="Số chỗ" value={v.seats} />}
          {v.passenger && <InfoRow label="Bảo hiểm người ngồi trên xe" value={v.passenger} />}
          {v.value && <InfoRow label="Giá trị xe" value={v.value} />}
        </>}
      </ScreenSection>
      {issuing && <ScreenSection><InformMessage hierarchy="primary" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Chúng tôi đang hoàn tất chứng nhận bảo hiểm. Bạn sẽ nhận thông báo khi giấy chứng nhận sẵn sàng." /></ScreenSection>}
    </main>

    <ScreenToast message={toast?.message ?? null} type={toast?.type} onClose={() => setToast(null)} actionLabel={toast?.retry ? "Thử lại" : undefined} onAction={() => { setToast(null); setCertificate(true) }} />

    <CtaBar>
      {expired
        ? <Button variant="primary" className="w-full" onClick={() => host.go(buyHref(contract))}>Tái tục</Button>
        : contract.status === "active"
          /* Review 30/11 "Thêm CTA: Yêu cầu bồi thường" — HĐ đang hiệu lực. Chưa có luồng bồi thường riêng: mở hướng dẫn "Khi xảy ra tai nạn cần làm gì?". */
          ? <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
            <Button variant="secondary" className="w-full min-w-0 px-[var(--vp-space-inline-md)]" onClick={viewCertificate}>Xem giấy chứng nhận</Button>
            <Button variant="primary" className="w-full min-w-0 px-[var(--vp-space-inline-md)]" onClick={() => host.go("/insurance/faq/tai-nan")}>Yêu cầu bồi thường</Button>
          </div>
          : <Button variant="secondary" className="w-full" onClick={viewCertificate}>Xem giấy chứng nhận</Button>}
    </CtaBar>

    {isTnds(contract) ? <BenefitsSheet open={benefits} onClose={() => setBenefits(false)} />
      : <MaterialBenefitsSheet open={benefits} onClose={() => setBenefits(false)} selected={contract.benefits ?? []} deductible={VEHICLE_PROVIDER.deductible} onGarage={() => { setBenefits(false); setGarage(true) }} />}
    <GarageSheet open={garage} onClose={() => setGarage(false)} />
  </PhoneShell>
}

/* Sheet Quyền lợi bảo hiểm TNDS = Nghị định 67 + hạn mức trách nhiệm (Figma 40021818:17875). */
function BenefitsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <BottomSheet open={open} onClose={onClose} title="" onBack={onClose} closeIcon="x" className="max-w-[430px] bg-background">
    {/* sheetHeader X như mọi sheet Core Wallet; slot BottomSheet px 22 = trục nội dung */}
    <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
      <p className="typo-title-l">Quyền lợi bảo hiểm</p>
      <div className="flex flex-col gap-[var(--vp-space-stack-md)] typo-body-s">
        <p>Bảo hiểm bắt buộc TNDS của chủ xe cơ giới (Xe máy, Ô tô) tuân thủ theo Nghị định 67/2023/NĐ-CP của Chính phủ ban hành ngày 06/09/2023.</p>
        <p><span className="typo-title-xs">Đối tượng:</span> Chủ xe cơ giới tham gia giao thông trên lãnh thổ Việt Nam.</p>
        <p><span className="typo-title-xs">Phạm vi:</span> Doanh nghiệp bảo hiểm bồi thường thiệt hại về tính mạng, thân thể và tài sản đối với người thứ ba và hành khách do xe cơ giới gây ra.</p>
        <p className="typo-title-s pt-[var(--vp-space-stack-xs)]">Hạn mức trách nhiệm:</p>
        <p><span className="typo-title-xs">Về người:</span> Tối đa 150 triệu đồng / 1 người / 1 vụ tai nạn.</p>
        <p><span className="typo-title-xs">Về tài sản:</span> Tối đa 50 triệu đồng / 1 vụ (xe máy), 100 triệu đồng / 1 vụ (ô tô).</p>
        <ul className="list-disc pl-[var(--vp-space-card-padding-spacious)] flex flex-col gap-[var(--vp-space-stack-xs)]">
          <li>Hình thức: Giấy chứng nhận bảo hiểm điện tử được chấp nhận thay cho bản giấy.</li>
          <li>Thời hạn: Tối thiểu 01 năm và tối đa 03 năm.</li>
        </ul>
      </div>
      <Button variant="primary" className="w-full mt-[var(--vp-space-stack-md)]" onClick={onClose}>Đóng</Button>
    </div>
  </BottomSheet>
}

/* [Screen] Giấy chứng nhận bảo hiểm (Figma 1:15043 webview; PRD US06: xem PDF trong app + Tải về lưu file vào máy, Q07).
   Bản trải nghiệm không có PDF đối tác nên dựng bản xem trước tài liệu bằng typography DLS trên nền Surface/Secondary. */
function CertificateView({ contract: c, statusBar, saved: savedInit, onBack }: { contract: Contract; statusBar: boolean; saved: boolean; onBack: () => void }) {
  const [saved, setSaved] = useState<string | null>(savedInit ? MSG_SAVED : null)
  useEffect(() => { if (!saved || savedInit) return; const t = setTimeout(() => setSaved(null), 3000); return () => clearTimeout(t) }, [saved, savedInit])
  const rows: [string, string][] = [
    ["Số giấy chứng nhận", `GCN-${c.id}`],
    ["Chủ xe", c.holder],
    ["Địa chỉ", c.address],
    ["Biển kiểm soát", c.plate],
    ...(c.vehicle ? [["Số khung", c.vehicle.chassis || "Không có"], ["Số máy", c.vehicle.engine || "Không có"]] as [string, string][] : []),
    ["Thời hạn bảo hiểm", `Từ ${c.start} đến ${c.end}`],
    ["Phí bảo hiểm", `${c.amount.toLocaleString("vi-VN")}đ`],
  ]
  const download = () => {
    const text = [`GIẤY CHỨNG NHẬN BẢO HIỂM — ${c.product}`, ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n")
    try {
      const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }))
      const a = document.createElement("a"); a.href = url; a.download = `GCN-${c.id}.txt`; a.click(); URL.revokeObjectURL(url)
    } catch { /* trình duyệt chặn tải: vẫn báo đã lưu như app */ }
    setSaved(MSG_SAVED)
  }
  return <PhoneShell>
    <Header hostTypography variant="default" showStatusBar={statusBar} title="Giấy chứng nhận bảo hiểm" leading={<HeaderBack onClick={onBack} />} />
    <main className="flex-1 overflow-y-auto bg-secondary px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-lg)]">
      <article aria-label="Giấy chứng nhận bảo hiểm" className="bg-background rounded-8 shadow-soft px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-section-gap)] flex flex-col gap-[var(--vp-space-stack-lg)]">
        <div className="flex flex-col items-center gap-[var(--vp-space-stack-xs)] text-center">
          <p className="typo-caption-m text-foreground-secondary">{c.provider}</p>
          <p className="typo-title-s">GIẤY CHỨNG NHẬN BẢO HIỂM</p>
          <p className="typo-body-xs text-foreground-secondary">{isTnds(c) ? "Trách nhiệm dân sự của chủ xe cơ giới · Nghị định 67/2023/NĐ-CP" : c.product}</p>
        </div>
        <dl className="flex flex-col border-t border-border pt-[var(--vp-space-stack-md)]">
          {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-detail-stack)]">
            <dt className="typo-body-xs text-foreground-secondary shrink-0">{k}</dt>
            <dd className="typo-title-xs text-right min-w-0 break-words">{v}</dd>
          </div>)}
        </dl>
        {isTnds(c) && <div className="border-t border-border pt-[var(--vp-space-stack-md)] flex flex-col gap-[var(--vp-space-stack-xs)]">
          <p className="typo-title-xs">Mức trách nhiệm bảo hiểm</p>
          <p className="typo-body-xs">Về người: 150.000.000đ/người/vụ tai nạn</p>
          <p className="typo-body-xs">Về tài sản: {c.category === "moto" ? "50.000.000" : "100.000.000"}đ/vụ tai nạn</p>
        </div>}
        <p className="typo-body-xs text-foreground-secondary text-center">Giấy chứng nhận bảo hiểm điện tử có giá trị như bản giấy.</p>
      </article>
    </main>
    <ScreenToast message={saved} type="success" onClose={() => setSaved(null)} />
    <CtaBar><Button variant="primary" className="w-full" onClick={download}>Tải về</Button></CtaBar>
  </PhoneShell>
}

export default function ContractDetailPage() {
  return <Suspense><ContractDetail /></Suspense>
}
