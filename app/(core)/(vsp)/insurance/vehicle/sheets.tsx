"use client"

/* Bottom sheet của luồng ô tô — compose DLS: BottomSheet (sheetHeader X + title) · SearchBar · Skeleton · FeedbackState
   · SelectBox (lưới hãng) · ItemList + Radio · Button · InformMessage. Icon: Hugeicons. */

import Image from "next/image"
import { useEffect, useMemo, useState, type ReactNode } from "react"
import { Camera01Icon, GarageIcon, Image01Icon, InformationCircleIcon, SearchRemoveIcon, SecurityCheckIcon, SmartPhoneLandscapeIcon } from "@hugeicons/core-free-icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { cn } from "@core/lib/utils"
import { Icon } from "../_ui"
import { ALL_BRANDS, BASIC_BENEFITS, BENEFIT_LABELS, BENEFITS, COVERAGE, GARAGES, PHOTO_TIPS, POPULAR_BRANDS, VALUE_RANGE, digits, money } from "./model"

const SHEET = "max-w-[430px] bg-background"

function TitledSheet({ open, onClose, title, children, height = "hug" }: { open: boolean; onClose: () => void; title: string; children: ReactNode; height?: "hug" | "max" }) {
  return <BottomSheet open={open} onClose={onClose} title={title} onBack={onClose} closeIcon="x" height={height} className={SHEET}>{children}</BottomSheet>
}

/* Caption/M-Caps — tiêu đề nhóm trong sheet chọn (Figma "HÃNG XE PHỔ BIẾN"). */
function GroupLabel({ children }: { children: ReactNode }) {
  return <p className="vp-type-caption-m-caps text-foreground-secondary pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-xs)]">{children}</p>
}

/* hold: state demo "Skeleton loading" (328:21722 · 328:16313) — giữ skeleton, không hẹn giờ. */
function useSearchLoading(query: string, hold = false) {
  const [loading, setLoading] = useState(false)
  useEffect(() => { if (hold || !query) { setLoading(false); return } setLoading(true); const t = setTimeout(() => setLoading(false), 400); return () => clearTimeout(t) }, [query, hold])
  return hold || loading
}

/** Props state demo của sheet tìm kiếm: chữ gõ sẵn trong SearchBar (theo frame Figma) và giữ skeleton. */
type SearchDemo = { initialQuery?: string; holdLoading?: boolean }

/* Hàng chọn một: ItemList + Radio atom; cả hàng chạm được, Radio giữ vai trò/trạng thái a11y. */
function RadioRow({ label, checked, onSelect }: { label: string; checked: boolean; onSelect: () => void }) {
  return <div onClick={onSelect} className="cursor-pointer">
    <ItemListItem label={label} suffix={<Radio checked={checked} onPress={onSelect} aria-label={label} />} />
  </div>
}

function ListSkeleton({ rows = 3 }: { rows?: number }) {
  return <div aria-busy aria-label="Đang tải">{Array.from({ length: rows }, (_, i) => <div key={i} className="flex items-center justify-between py-[var(--vp-space-stack-lg)]"><Skeleton width={128} /><Skeleton variant="circle" width={24} height={24} /></div>)}</div>
}

const Empty = ({ title, description }: { title: string; description?: string }) => <EmptyState emptyKind="search" title={title} description={description} />

/* Chọn hãng xe — Figma 328:19978 · 328:20951 · 328:21722 · 328:22494 · 328:23509 */
export function BrandSheet({ open, value, onClose, onSelect, initialQuery = "", holdLoading = false }: { open: boolean; value: string; onClose: () => void; onSelect: (brand: string) => void } & SearchDemo) {
  const [query, setQuery] = useState(initialQuery)
  const loading = useSearchLoading(query, holdLoading)
  useEffect(() => { if (open) setQuery(initialQuery) }, [open, initialQuery])
  const results = useMemo(() => ALL_BRANDS.filter(b => b.toLowerCase().includes(query.trim().toLowerCase())), [query])
  const pick = (b: string) => { onSelect(b); onClose() }
  return <TitledSheet open={open} onClose={onClose} title="Chọn hãng xe" height="max">
    <div className="sticky top-0 z-10 bg-background pb-[var(--vp-space-stack-xs)]"><SearchBar value={query} onChange={setQuery} onClear={() => setQuery("")} placeholder="Tìm theo tên hãng xe" autoFocus aria-label="Tìm theo tên hãng xe" /></div>
    {loading && !query ? <>
        {/* 328:21722 — skeleton cả lưới hãng phổ biến và danh sách */}
        <GroupLabel>Hãng xe phổ biến</GroupLabel>
        <div aria-busy aria-label="Đang tải" className="grid grid-cols-4 gap-[var(--vp-space-inline-md)] pt-[var(--vp-space-stack-sm)]">{POPULAR_BRANDS.map(b => <Skeleton key={b.id} variant="rect" height={72} className="w-full" />)}</div>
        <GroupLabel>Tất cả hãng xe</GroupLabel><ListSkeleton />
      </>
      : loading ? <><GroupLabel>Tất cả hãng xe</GroupLabel><ListSkeleton /></>
      : query ? (results.length ? <><GroupLabel>Tất cả hãng xe</GroupLabel><ItemList role="radiogroup" aria-label="Hãng xe">{results.map(b => <RadioRow key={b} label={b} checked={value === b} onSelect={() => pick(b)} />)}</ItemList></>
        : <Empty title="Không tìm thấy kết quả" />)
      : <>
        <GroupLabel>Hãng xe phổ biến</GroupLabel>
        <div role="radiogroup" aria-label="Hãng xe phổ biến" className="grid grid-cols-4 gap-[var(--vp-space-inline-md)] pt-[var(--vp-space-stack-sm)]">{POPULAR_BRANDS.map(b => <SelectBox key={b.id} role="radio" aria-checked={value === b.id} aria-label={b.id} selected={value === b.id} onSelectedChange={() => pick(b.id)} className="w-full px-[var(--vp-space-inline-xs)] py-[var(--vp-space-card-padding-compact)] rounded-[var(--vp-radius-action-tile)]">
          <Image src={b.logo} alt="" width={40} height={28} loading="eager" className="h-[28px] w-[40px] object-contain" />
          <span className="vp-type-caption-s text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{b.id}</span>
        </SelectBox>)}</div>
        <GroupLabel>Tất cả hãng xe</GroupLabel>
        <ItemList role="radiogroup" aria-label="Tất cả hãng xe">{ALL_BRANDS.map(b => <RadioRow key={b} label={b} checked={value === b} onSelect={() => pick(b)} />)}</ItemList>
      </>}
  </TitledSheet>
}

/* Chọn dòng xe — Figma 327:15733 · 328:18144 · 328:16313 · 328:17458 */
export function ModelSheet({ open, brand, models, value, onClose, onSelect, initialQuery = "", holdLoading = false }: { open: boolean; brand: string; models: string[]; value: string; onClose: () => void; onSelect: (model: string) => void } & SearchDemo) {
  const [query, setQuery] = useState(initialQuery)
  const loading = useSearchLoading(query, holdLoading)
  useEffect(() => { if (open) setQuery(initialQuery) }, [open, initialQuery])
  const results = models.filter(m => m.toLowerCase().includes(query.trim().toLowerCase()))
  return <TitledSheet open={open} onClose={onClose} title="Chọn dòng xe" height="max">
    <div className="sticky top-0 z-10 bg-background pb-[var(--vp-space-stack-xs)]"><SearchBar value={query} onChange={setQuery} onClear={() => setQuery("")} placeholder="Tìm theo tên dòng xe" autoFocus aria-label="Tìm theo tên dòng xe" /></div>
    {loading ? (query ? <><GroupLabel>Dòng xe {brand}</GroupLabel><ListSkeleton rows={4} /></> : <ListSkeleton rows={8} />)
      : results.length ? <><GroupLabel>Dòng xe {brand}</GroupLabel><ItemList role="radiogroup" aria-label="Dòng xe">{results.map(m => <RadioRow key={m} label={m} checked={value === m} onSelect={() => { onSelect(m); onClose() }} />)}</ItemList></>
        : <Empty title="Không tìm thấy kết quả" />}
  </TitledSheet>
}

export function OptionSheet({ open, title, options, value, onClose, onSelect }: { open: boolean; title: string; options: string[]; value: string; onClose: () => void; onSelect: (v: string) => void }) {
  return <TitledSheet open={open} onClose={onClose} title={title}>
    <ItemList role="radiogroup" aria-label={title} className="pt-[var(--vp-space-stack-sm)]">{options.map(o => <RadioRow key={o} label={o} checked={value === o} onSelect={() => { onSelect(o); onClose() }} />)}</ItemList>
  </TitledSheet>
}

/* S1 — Xe được bảo vệ trước (191:8036) */
export function CoverageSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <TitledSheet open={open} onClose={onClose} title="Xe được bảo vệ trước">
    <p className="vp-type-body-s text-foreground-secondary pt-[var(--vp-space-stack-sm)]">6 nhóm rủi ro thuộc phạm vi bảo hiểm cơ bản. Điều kiện áp dụng theo hợp đồng của đối tác.</p>
    <ul className="pt-[var(--vp-space-stack-sm)]">{COVERAGE.map(c => <li key={c} className="flex gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)] vp-type-body-m"><Icon icon={SecurityCheckIcon} size={20} className="text-foreground-info mt-[var(--vp-space-detail-gap)]" />{c}</li>)}</ul>
    <Button variant="secondary" className="w-full mt-[var(--vp-space-stack-lg)]" onClick={onClose}>Đã hiểu</Button>
  </TitledSheet>
}

/* [Modal] Vehicle specs guide (319:20350) */
export function SpecsGuideSheet({ open, onClose, reason }: { open: boolean; onClose: () => void; reason?: string }) {
  return <BottomSheet open={open} onClose={onClose} title="" onBack={onClose} closeIcon="x" className={SHEET}>
    {/* sheetHeader X như mọi sheet Core Wallet; slot BottomSheet px 22 = trục nội dung */}
    <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">
      {/* review 01/12 v.aintn2 BH-tnds-moto-specs: đóng khung vùng Số máy + Số khung trên ảnh cà vẹt. Ảnh giữ tỉ lệ gốc (w-full h-auto) để khung % luôn khớp; toạ độ đo trên ảnh 1038×654. */}
      <div className="relative">
        <Image src="/insurance/misc/cavet.png" alt="Giấy chứng nhận đăng ký xe — vị trí số khung, số máy" width={1038} height={654} className="w-full h-auto rounded-[var(--vp-radius-surface-inset)]" />
        <span aria-hidden data-specs-highlight className="absolute left-[1.5%] top-[39.5%] w-[37%] h-[16.5%] border-2 border-[var(--vp-color-border-brand-secondary)] rounded-[var(--vp-radius-label)]" />
      </div>
      <div className="flex flex-col gap-[var(--vp-space-stack-xs)]"><p className="vp-type-title-xs">Cách nhanh nhất để tìm số khung, số máy?</p><p className="vp-type-body-s">Bạn có thể tìm trên giấy chứng nhận đăng ký xe, như hình hướng dẫn bên trên.</p></div>
      <div className="flex flex-col gap-[var(--vp-space-stack-xs)]"><p className="vp-type-title-xs">Tại sao cần cung cấp biển số xe, số khung, số máy?</p><p className="vp-type-body-s">{reason ?? "Theo quy định tại Thông tư 24/2023/TT-BCA, biển số xe được quản lý theo định danh chủ xe. Theo Nghị định 67/2023/NĐ-CP, khi mua bảo hiểm bắt buộc TNDS xe cơ giới, người mua cần cung cấp thêm thông tin số khung, số máy để xác định chính xác phương tiện được bảo hiểm."}</p></div>
      <Button variant="primary" className="w-full" onClick={onClose}>Đóng</Button>
    </div>
  </BottomSheet>
}

/* S3 · S3 Bàn phím · S3e — Giá trị tham gia bảo hiểm (319:21438 · 319:21762 · 200:17084).
   Field theo spec TextField (58, rounded-12, padX 14 — Figma field), slider ±10%, InformMessage. */
const STEPS_PCT = [-10, -5, 0, 5, 10]
/* State demo: focus = S3 Bàn phím (319:21762, ô nhập đang focus) · initialDraft = S3e (200:17084, nhập 50.000.000đ). */
export function ValueSheet({ open, suggested, value, onClose, onSave, focus = false, initialDraft }: { open: boolean; suggested: number; value: number; onClose: () => void; onSave: (v: number) => void; focus?: boolean; initialDraft?: number }) {
  const [draft, setDraft] = useState(String(initialDraft ?? value))
  useEffect(() => { if (open) setDraft(String(initialDraft ?? value)) }, [open, value, initialDraft])
  const { min, max } = VALUE_RANGE(suggested)
  const n = Number(draft) || 0
  const error = !draft ? "Nhập giá trị xe thực tế của bạn" : n < min || n > max ? `Giá trị xe phải từ ${money(min)} đến ${money(max)}` : ""
  const pct = Math.max(-10, Math.min(10, Math.round(((n - suggested) / suggested) * 100)))
  return <TitledSheet open={open} onClose={onClose} title="Giá trị tham gia bảo hiểm">
    <p className="vp-type-body-m pt-[var(--vp-space-stack-sm)]">Giá trị tham gia bảo hiểm là số tiền tối đa công ty bảo hiểm sẽ chi trả cho bạn nếu xe gặp sự cố, xác định dựa trên giá thị trường của xe tại thời điểm tham gia.</p>
    <div className="mt-[var(--vp-space-stack-lg)] rounded-[var(--vp-radius-card-compact)] bg-secondary p-[var(--vp-space-inline-xs)]">
      <div className="px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)]"><p className="vp-type-body-xs text-foreground-secondary">Giá trị bảo hiểm đề xuất</p><p className="vp-type-title-xs">{money(suggested)}</p></div>
      <div className="bg-background rounded-[var(--vp-radius-surface-inset)] p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-md)]">
        <TextField label="Giá trị xe thực tế của bạn" aria-label="Giá trị xe thực tế của bạn" inputMode="numeric" autoFocus={focus} value={draft ? `${digits(n)}đ` : ""} error={draft ? error || undefined : undefined} onChange={e => setDraft(e.target.value.replace(/\D/g, "").slice(0, 12))} />
        <div>
          {/* dls-allow: raw-input — thanh kéo ±10% giá trị (Figma 319:21438); DLS chưa có Slider */}
          <input type="range" min={-10} max={10} step={1} value={pct} aria-label="Điều chỉnh so với giá trị đề xuất" onChange={e => setDraft(String(Math.round(suggested * (1 + Number(e.target.value) / 100) / 1_000_000) * 1_000_000))} className="w-full accent-[var(--color-brand-secondary)]" />
          <div className="flex justify-between vp-type-body-xs text-foreground-secondary">{STEPS_PCT.map(s => <span key={s}>{s}%</span>)}</div>
        </div>
        <InformMessage hierarchy="secondary" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Phí bảo hiểm sẽ thay đổi theo giá trị xe thực tế của bạn." />
      </div>
    </div>
    <Button variant="primary" className="w-full mt-[var(--vp-space-stack-lg)]" disabled={!!error} onClick={() => { onSave(n); onClose() }}>Cập nhật</Button>
  </TitledSheet>
}

/* S4 — Chi tiết quyền lợi (200:17382). Body căn trái theo P-ALIGN-01 (Figma căn giữa → ghi nhận lệch). */
export function BenefitSheet({ benefitId, onClose }: { benefitId: string | null; onClose: () => void }) {
  const b = BENEFITS.find(x => x.id === benefitId)
  return <BottomSheet open={!!b} onClose={onClose} title={b?.title ?? ""} onBack={onClose} closeIcon="x" className={SHEET}>
    {b && <div className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-sm)]">
      <Image src={`/insurance/benefits/${b.id}.png`} alt="" width={96} height={96} className="size-[96px] object-contain" />
      <p className="vp-type-body-m">{b.detail}</p>
      <Button variant="primary" className="w-full" onClick={onClose}>Đóng</Button>
    </div>}
  </BottomSheet>
}

/* S5 · S5a · S5b — Danh sách garage (326:15366 · 333:166 · 333:946) */
export function GarageSheet({ open, onClose, initialQuery = "" }: { open: boolean; onClose: () => void; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery)
  useEffect(() => { if (open) setQuery(initialQuery) }, [open, initialQuery])
  const q = query.trim().toLowerCase()
  const list = GARAGES.filter(g => !q || g.name.toLowerCase().includes(q) || g.address.toLowerCase().includes(q))
  return <TitledSheet open={open} onClose={onClose} title="Danh sách garage" height="max">
    <div className="sticky top-0 z-10 bg-background pb-[var(--vp-space-stack-xs)]"><SearchBar value={query} onChange={setQuery} onClear={() => setQuery("")} placeholder="Tìm theo tên hoặc địa chỉ garage" aria-label="Tìm theo tên hoặc địa chỉ garage" /></div>
    {list.length ? <div className="pt-[var(--vp-space-stack-sm)]">{list.map(g => <div key={g.name} className="flex gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)]">
      <Icon icon={GarageIcon} className="text-foreground" />
      <div className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-xs)]"><p className="vp-type-title-s">{g.name}</p><p className="vp-type-body-s text-foreground-secondary">{g.address}</p></div>
    </div>)}</div> : <Empty title="Không tìm thấy garage phù hợp" description="Thử tìm bằng tên garage, tên phường hoặc tỉnh/thành khác." />}
  </TitledSheet>
}

/* S8 — Hướng dẫn chụp ảnh (199:17614) */
const TIP_ICON = { landscape: SmartPhoneLandscapeIcon, camera: Camera01Icon, image: Image01Icon }
export function PhotoTips({ className }: { className?: string }) {
  return <ul className={cn("flex flex-col gap-[var(--vp-space-stack-lg)]", className)}>{PHOTO_TIPS.map(t => <li key={t.text} className="flex items-center gap-[var(--vp-space-inline-lg)] vp-type-body-m"><Icon icon={TIP_ICON[t.icon]} />{t.text}</li>)}</ul>
}
export function PhotoGuideSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <TitledSheet open={open} onClose={onClose} title="Hướng dẫn chụp ảnh">
    <PhotoTips className="pt-[var(--vp-space-card-padding)]" />
    <Button variant="secondary" className="w-full mt-[var(--vp-space-section-gap)]" onClick={onClose}>Đã hiểu</Button>
  </TitledSheet>
}

/* Quyền lợi bảo hiểm · Vật chất ô tô (handoff 40025292:22764): quyền lợi cơ bản + quyền lợi nâng cao user đã chọn
   (note Figma: "User chọn quyền lợi nâng cao nào thì hiện quyền lợi đó"). Mở từ "Xem quyền lợi bảo hiểm" ở Xác nhận hợp đồng và Chi tiết hợp đồng. */
export function MaterialBenefitsSheet({ open, onClose, selected, deductible, onGarage }: { open: boolean; onClose: () => void; selected: readonly string[]; deductible: number; onGarage?: () => void }) {
  const extras = BENEFITS.filter(b => selected.includes(b.id))
  const Row = ({ children }: { children: ReactNode }) => <li className="flex gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-detail-stack)]"><Icon icon={SecurityCheckIcon} size={20} className="text-foreground-info shrink-0" /><div className="min-w-0 vp-type-body-m">{children}</div></li>
  return <BottomSheet open={open} onClose={onClose} title="" onBack={onClose} closeIcon="x" className={SHEET}>
    {/* sheetHeader X như mọi sheet Core Wallet; slot BottomSheet px 22 = trục nội dung */}
    <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
      <p className="vp-type-title-l">Quyền lợi bảo hiểm</p>
      <p className="vp-type-title-s pt-[var(--vp-space-stack-xs)]">Quyền lợi cơ bản</p>
      <ul>{BASIC_BENEFITS(money(deductible)).map(t => <Row key={t}>{t}</Row>)}</ul>
      {extras.length > 0 && <>
        <p className="vp-type-title-s pt-[var(--vp-space-stack-sm)]">Quyền lợi nâng cao</p>
        <ul>{extras.map(b => <Row key={b.id}>{BENEFIT_LABELS[b.id] ?? b.title}{b.id === "garage" && onGarage && <TextButton size="20" className="block mt-[var(--vp-space-detail-gap)]" onClick={onGarage}>Xem danh sách garage</TextButton>}</Row>)}</ul>
      </>}
      <Button variant="primary" className="w-full mt-[var(--vp-space-stack-md)]" onClick={onClose}>Đóng</Button>
    </div>
  </BottomSheet>
}

/* Điều khoản ở Xác nhận thông tin — cùng kiểu sheet TermsSheet của TNDS VinClub (BottomSheet X + đoạn Body/S).
   Chính sách quyền riêng tư: giữ nguyên câu chữ TNDS (tnds-flow TERMS) — chưa có bản riêng cho Vật chất (có gửi ảnh thẩm định) → hỏi PO.
   Quy tắc bảo hiểm tự nguyện xe ô tô: CHƯA CÓ NGUỒN nội dung (đối tác cung cấp html) → placeholder rõ ràng, chờ PO. */
export const VEHICLE_TERMS = {
  "terms-rules": { title: "Quy tắc bảo hiểm", body: [
    "[Chờ nội dung] Quy tắc bảo hiểm tự nguyện xe ô tô do đối tác bảo hiểm cung cấp dưới dạng html.",
  ] },
  "terms-privacy": { title: "Chính sách quyền riêng tư", body: [
    "VinPay chia sẻ họ tên, số điện thoại, email, địa chỉ và thông tin xe của bạn cho đối tác bảo hiểm để phát hành hợp đồng và giấy chứng nhận.",
    "Dữ liệu chỉ dùng cho mục đích cung cấp bảo hiểm, giải quyết bồi thường và chăm sóc khách hàng theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.",
    "Bạn có quyền yêu cầu xem, chỉnh sửa hoặc rút lại sự đồng ý bằng cách liên hệ VinPay.",
  ] },
} as const

export function VehicleTermsSheet({ kind, onClose }: { kind: keyof typeof VEHICLE_TERMS | null; onClose: () => void }) {
  const t = kind ? VEHICLE_TERMS[kind] : null
  return <BottomSheet open={!!t} onClose={onClose} title={t?.title ?? ""} onBack={onClose} closeIcon="x" className="max-w-[430px] bg-[var(--vp-color-background-surface-primary)]">
    <div className="flex flex-col gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)]">{t?.body.map(p => <p key={p} className="vp-type-body-s">{p}</p>)}</div>
  </BottomSheet>
}
