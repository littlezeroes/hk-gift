"use client"

/* eslint-disable @next/next/no-img-element */
import Image from "next/image"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { ArrowDown01Icon, Camera01Icon, CancelCircleIcon, InformationCircleIcon, ReceiptTextIcon, ArrowReloadHorizontalIcon, Tick02Icon } from "@hugeicons/core-free-icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Terms } from "@vsp/design-system/components/composite/terms/terms"
import { cn } from "@core/lib/utils"
import { ContractSummary, CtaBar, HeaderBack, Icon, InfoRow, InsuranceStepper, PartnerMark, PhoneShell, ProviderSheet, ScreenSection } from "../_ui"
import { saveContract, todayVN } from "../_store"
import { useInsuranceHost } from "../_host"
import { InsurancePayment, LOW_BALANCE, WALLET_BALANCE, writeLedger, type PaymentInput } from "../tnds/payment"
import type { Outcome, PayStep } from "../tnds/model"
import { PaymentDock, VoucherSheet } from "../../vas/_components/payment-sheet"
import {
  ANGLES, BENEFITS, DEMO_VEHICLE, MODELS, PRODUCT_TITLE, PROVIDER, PURPOSES, STEPS, STORAGE_KEY, VEHICLE_TYPES, YEARS,
  EKYC, dateISO, displayDate, endDate, initialForm, isElectric, money, price, suggestedValue, validate, weightEnabled,
  type Errors, type Form, type Photo, type Step,
} from "./model"
import { BenefitSheet, BrandSheet, CoverageSheet, GarageSheet, MaterialBenefitsSheet, ModelSheet, OptionSheet, PhotoGuideSheet, PhotoTips, SpecsGuideSheet, ValueSheet, VehicleTermsSheet } from "./sheets"
import { CameraCapture } from "./camera"
import { DEMO_STATES } from "./states"

/* Bảo hiểm Vật chất xe ô tô — Figma "[Financial] Insurance" 49:6195 (bước nghiệp vụ giữ nguyên).
   Teams 30/11 (Ngọc Ái, hạn 04/12): chạy trên SDK VinPay trong VinClub, "không thay đổi so với luồng Vật chất xe hiện hữu,
   chỉ áp dụng đồng bộ với luồng sản phẩm VinPay trên VinClub" → khung theo TNDS VinClub (tnds-flow.tsx, 30/11):
   Header = tên bảo hiểm · Stepper nhãn 2 dòng ở mọi bước · Xác nhận thông tin = tóm tắt HĐ + thông tin gom/expand + điều khoản
   + PaymentDock · bấm Thanh toán → Face ID → Smart OTP (SmartPinSheet khi Face ID sai 2 lần) → kết quả receipt chung (tnds/payment.tsx).
   Bỏ sheet "Xác nhận giao dịch" riêng của Vật chất (D040 áp cho Bảo hiểm VinClub: không có màn xác nhận giao dịch). */

type Sheet = "provider" | "coverage" | "specs" | "purpose" | "make" | "model" | "vehicleType" | "year" | "value" | "garage" | "photoGuide" | "benefits" | "terms-rules" | "terms-privacy" | null
type CameraTarget = { angle: number; intro: boolean }
/* Quyền camera (handoff WIP 40025332:61167): live hỏi một lần mỗi phiên — đồng ý thì ghi sessionStorage và không hỏi lại. */
const CAMERA_PERMISSION_KEY = "vsp-insurance-camera-permission"
const NONE = "Không có"

const brandLabel = (b: string) => b === "VINFAST" ? "VinFast" : b.charAt(0) + b.slice(1).toLowerCase()

export default function VehicleFlow() {
  const params = useSearchParams()
  const host = useInsuranceHost()
  const [ready, setReady] = useState(false)
  const [form, setForm] = useState<Form>(initialForm)
  const [step, setStep] = useState<Step>(0)
  const [reached, setReached] = useState<Step>(0)
  const [valueKey, setValueKey] = useState("")
  const [photos, setPhotos] = useState<(Photo | null)[]>(Array(5).fill(null))
  const [errors, setErrors] = useState<Errors>({})
  const [sheet, setSheet] = useState<Sheet>(null)
  const [paymentSheet, setPaymentSheet] = useState<"voucher" | "details" | null>(null)
  const [benefit, setBenefit] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)
  const [consents, setConsents] = useState([false, false, false])
  const [consentError, setConsentError] = useState(false)
  const [camera, setCamera] = useState<CameraTarget | null>(null)
  const [askCamera, setAskCamera] = useState<CameraTarget | null>(null)
  const cameraGranted = useRef(false) // chế độ ?state=: chỉ nhớ trong phiên xem, không đụng storage
  const [photoGuideThen, setPhotoGuideThen] = useState<null | (() => void)>(null)
  const [pay, setPay] = useState<PayStep | null>(null)
  /* ?state=<key>: mở thẳng một trạng thái (Design Engine / review), không đụng hồ sơ dở. */
  const demoKey = params.get("state")
  const demo = demoKey ? DEMO_STATES[demoKey] : undefined
  /* Demo: "Xem hợp đồng" ở kết quả mở HĐ Vật chất mẫu 1234567892 (_store DETAIL_ONLY_CONTRACTS). */
  const [contractId] = useState(() => (demo ? "1234567892" : String(Date.now()).slice(-10)))
  const contentRef = useRef<HTMLDivElement>(null)

  const total = price(form)
  const done = photos.filter(Boolean).length
  const rejected = photos.filter(p => p?.rejected).length
  const suggested = suggestedValue(form)
  const electric = isElectric(form)
  const benefitsShown = BENEFITS.filter(b => b.id !== "battery" || electric)

  /* Khôi phục hồ sơ dở: "Lần trước user nhập ở bước nào thì quay lại bước đó". */
  useEffect(() => {
    if (demo) {
      const base = initialForm()
      const filled: Form = demo.fill === "none" ? base : { ...base, ...DEMO_VEHICLE, ...(demo.fill === "all" ? { value: String(suggestedValue({ model: "VF 8", year: "2024" })) } : {}) }
      if (demo.owner === "business") Object.assign(filled, { ownerType: "business", name: "Công ty TNHH An Phát", identity: "0312345678" })
      if (demo.owner === "invoice") Object.assign(filled, { invoice: true, invoiceEmail: "" })
      if (demo.owner === "business-invoice") Object.assign(filled, { ownerType: "business", name: "Công ty TNHH An Phát", identity: "0312345678", invoice: true, invoiceEmail: "" })
      if (demo.benefits) filled.benefits = demo.benefits === "all" ? BENEFITS.filter(b => b.id !== "battery" || isElectric(filled)).map(b => b.id) : [...demo.benefits]
      if (demo.owner === "empty") Object.assign(filled, { name: "", identity: "", phone: "", address: "", invoice: true, invoiceEmail: "" })
      if (demo.fill === "all" && !demo.owner) Object.assign(filled, { ...EKYC, email: "an@example.com" })
      if (demo.make) filled.make = demo.make
      setForm(filled)
      setValueKey("VF 8-2024")
      setStep(demo.step); setReached(demo.step)
      const n = demo.photos ?? 0
      setPhotos(ANGLES.map((a, i) => (i < n ? { src: a.sample, sample: true, ...(demo.rejected?.includes(i) ? { rejected: true } : {}) } : null)))
      if (demo.editing) setEditing(true)
      if (demo.sheet) setSheet(demo.sheet)
      if (demo.benefit) setBenefit(demo.benefit)
      if (demo.camera) setCamera({ angle: demo.camera === "next" ? 1 : 0, intro: demo.camera === "intro" })
      if (demo.cameraPermission) setAskCamera({ angle: 0, intro: true })
      setReady(true)
      /* lỗi / tick điều khoản / bước thanh toán áp sau effect reset theo step */
      const t = setTimeout(() => {
        if (demo.errors) { const e = validate(filled, demo.step); setErrors(e) }
        if (demo.owner === "business-invoice") document.getElementById("vat-note")?.scrollIntoView({ block: "end" })
        if (demo.consent) setConsents([true, true, true])
        if (demo.consentError) { setConsentError(true); setTimeout(() => document.getElementById("consents")?.scrollIntoView({ block: "center" }), 60) }
        if (demo.pay) setPay(demo.pay)
      }, 60)
      return () => clearTimeout(t)
    }
    try {
      if (params.get("new") === "1") localStorage.removeItem(STORAGE_KEY)
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const d = JSON.parse(raw)
        if (d.version === 4 && d.form) {
          setForm({ ...initialForm(), ...d.form })
          setStep(Math.min(4, Math.max(0, d.step ?? 0)) as Step)
          setReached(Math.min(4, Math.max(0, d.reached ?? 0)) as Step)
          setValueKey(d.valueKey ?? "")
          if (Array.isArray(d.photos) && d.photos.length === 5) setPhotos(d.photos.map((p: string | null) => p ? { src: p, sample: true } : null))
        }
      }
    } catch { /* storage không khả dụng → bắt đầu mới */ }
    setReady(true)
  }, [params])

  useEffect(() => {
    if (!ready || pay === "result" || demo) return
    const touched = step > 0 || !!(form.plate || form.make || form.chassis)
    if (!touched) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 4, step, reached, valueKey, updatedAt: todayVN(), form, photos: photos.map(p => (p?.sample ? p.src : null)) }))
    } catch { /* bỏ qua: bản trải nghiệm vẫn chạy trong phiên */ }
  }, [ready, form, step, reached, valueKey, photos, pay, demo])

  useEffect(() => { contentRef.current?.scrollTo({ top: 0 }); setErrors({}); setConsentError(false) }, [step])

  function update<K extends keyof Form>(key: K, value: Form[K]) {
    setForm(prev => {
      const next = { ...prev, [key]: value }
      if (key === "make") { next.model = ""; next.benefits = prev.benefits.filter(b => b !== "battery" || value === "VINFAST") }
      if (!weightEnabled(next)) next.weight = ""
      if (key === "ownerType") { next.name = ""; next.identity = "" }
      return next
    })
    setErrors(prev => ({ ...prev, [key]: undefined }))
    setConsents([false, false, false])
  }

  function focusFirstError(e: Errors) {
    const first = Object.keys(e)[0]
    if (first) setTimeout(() => { const el = document.getElementById(`f-${first}`); el?.scrollIntoView({ behavior: "smooth", block: "center" }); el?.focus() }, 30)
  }

  function goNext() {
    if (step <= 2) {
      const e = validate(form, step)
      setErrors(e)
      if (Object.keys(e).length) { focusFirstError(e); return }
    }
    if (editing) { setEditing(false); setStep(4); return }
    if (step === 0) {
      const key = `${form.model}-${form.year}`
      if (!form.value || key !== valueKey) { setForm(p => ({ ...p, value: String(suggested) })); setValueKey(key) }
    }
    if (step === 3 && rejected) return
    if (step === 3 && done < 5) { startPhotos(); return }
    const next = (step + 1) as Step
    setReached(r => (Math.max(r, next) as Step))
    setStep(next)
  }
  /* Như TNDS VinClub: back ở bước đầu về tab Sản phẩm của hub Bảo hiểm. */
  function back() {
    if (editing) { setEditing(false); setStep(4); return }
    if (step === 0) host.go("/insurance?tab=products")
    else setStep((step - 1) as Step)
  }

  /* Ảnh thẩm định: "Bắt đầu chụp" → S8 → "Đã hiểu" → camera (C1 xoay ngang lần đầu). */
  function startPhotos(angle = photos.findIndex(p => !p)) {
    const target = angle < 0 ? 0 : angle
    setPhotoGuideThen(() => () => openCamera({ angle: target, intro: done === 0 }))
    setSheet("photoGuide")
  }
  /* Trước khi mở camera: chưa có quyền thì hiện Dialog "Cho phép truy cập camera" (40025332:61167). */
  function openCamera(target: CameraTarget) {
    let granted = cameraGranted.current
    if (!demo) try { granted = sessionStorage.getItem(CAMERA_PERMISSION_KEY) === "1" } catch { /* noop */ }
    if (granted) setCamera(target)
    else setAskCamera(target)
  }
  function grantCamera() {
    const target = askCamera
    cameraGranted.current = true
    if (!demo) try { sessionStorage.setItem(CAMERA_PERMISSION_KEY, "1") } catch { /* noop */ }
    setAskCamera(null)
    if (target) setCamera(target)
  }
  const acceptPhoto = useCallback((angle: number, photo: Photo) => {
    setPhotos(prev => {
      const next = prev.map((p, i) => (i === angle ? photo : p))
      if (next.every(Boolean)) setTimeout(() => setCamera(null), 0)
      return next
    })
    setConsents([false, false, false])
  }, [])

  const allConsent = consents.every(Boolean)
  /* Như TNDS (Figma 1:14739 → 1:14740, 4:36588): Thanh toán khoá tới khi tick đủ; bấm → kiểm lại hồ sơ → Face ID ngay (không sheet xác nhận giao dịch). */
  function pressPay() {
    if (!allConsent) { setConsentError(true); document.getElementById("consents")?.scrollIntoView({ behavior: "smooth", block: "center" }); return }
    for (const s of [0, 1, 2] as Step[]) { const e = validate(form, s); if (Object.keys(e).length) { setEditing(true); setStep(s); setTimeout(() => { setErrors(e); focusFirstError(e) }, 50); return } }
    if (done < 5 || rejected) { setStep(3); return }
    setPay("start")
  }

  const end = endDate(form.start)
  const payment: PaymentInput = useMemo(() => ({
    service: PRODUCT_TITLE, provider: PROVIDER.name, amount: total.total,
    contract: { id: contractId, years: 1, start: displayDate(form.start), end: displayDate(end) },
  }), [total.total, form.start, end, contractId])

  /* Sau Smart OTP (giống TNDS): thành công → lưu HĐ Đang phát hành + sổ ví + xoá nháp; thất bại → giữ hồ sơ để "Thử lại". */
  const onPaid = (outcome: Outcome) => {
    if (demo) return { contractId: "1234567892", transaction: "VSP4326746805", time: `09:41 • ${todayVN()}` }
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} • ${todayVN()}`
    const transaction = `VSP${contractId}`
    if (outcome === "success") {
      saveContract({
        id: contractId, product: PRODUCT_TITLE, category: "car", provider: PROVIDER.name, plate: form.plate, holder: form.name, phone: form.phone, email: form.email, address: form.address,
        updatedAt: todayVN(), validUntil: displayDate(end), start: displayDate(form.start), end: displayDate(end), status: "issuing", amount: total.total,
        vehicle: { chassis: form.chassis, engine: form.engine, purpose: form.purpose, make: brandLabel(form.make), model: form.model, type: form.vehicleType, year: form.year, value: money(Number(form.value)), weight: form.weight ? `${form.weight} tấn` : undefined, seats: `${form.seats} chỗ` },
        benefits: form.benefits,
      })
      writeLedger({ id: transaction, title: PRODUCT_TITLE, amount: total.total, contractId, plate: form.plate })
      try { localStorage.removeItem(STORAGE_KEY) } catch { /* noop */ }
    }
    return { contractId, transaction, time }
  }

  if (!ready) return <PhoneShell><div className="flex-1" aria-busy /></PhoneShell>

  const isConfirm = step === 4 && !editing
  const cta = editing ? "Lưu thay đổi" : step === 3 ? (rejected ? "Tiếp tục" : done === 5 ? "Dùng 5 ảnh này" : done ? `Chụp tiếp · ${done}/5` : "Bắt đầu chụp") : "Tiếp tục"

  return <PhoneShell>
    {/* Như TNDS VinClub (review 30/11): header = tên bảo hiểm; tên bước nằm ở stepper có nhãn, hiện ở mọi bước kể cả Xác nhận. */}
    <Header hostTypography variant="default" showStatusBar={host.statusBar} title={PRODUCT_TITLE} leading={<HeaderBack onClick={back} />} />
    <InsuranceStepper variant="labeled" steps={STEPS} current={step} />

    <div ref={contentRef} className="flex-1 overflow-y-auto overscroll-contain pb-[var(--vp-space-section-gap)]" inert={pay ? true : undefined}>
      {step === 0 && <VehicleStep form={form} errors={errors} update={update} openSheet={setSheet} />}
      {step === 1 && <QuoteStep form={form} errors={errors} update={update} benefits={benefitsShown} openSheet={setSheet} openBenefit={setBenefit} />}
      {step === 2 && <OwnerStep form={form} errors={errors} update={update} />}
      {step === 3 && <PhotoStep photos={photos} onShoot={i => startPhotos(i)} onGuide={() => { setPhotoGuideThen(null); setSheet("photoGuide") }} />}
      {isConfirm && <ConfirmStep form={form} photos={photos} consents={consents} consentError={consentError}
        setConsent={(i, v) => { setConsents(c => c.map((x, j) => (j === i ? v : x))); setConsentError(false) }} openSheet={setSheet}
        onEditVehicle={() => { setEditing(true); setStep(0) }} onEditOwner={() => { setEditing(true); setStep(2) }} onBenefits={() => setSheet("benefits")} defaultOpen={!!demo?.expanded} />}
    </div>

    {/* [VSP] fixedBottom — cùng kiểu TNDS: bước báo giá = Số tiền + Tiếp tục · Xác nhận = PaymentDock (nguồn ví, ưu đãi, chi tiết) */}
    <CtaBar>
      {isConfirm
        ? <PaymentDock amount={total.total} balance={demo?.lowBalance ? LOW_BALANCE : WALLET_BALANCE} short={demo?.lowBalance ? Math.max(0, total.total - LOW_BALANCE) : 0} onVoucher={() => setPaymentSheet("voucher")} onDetails={() => setPaymentSheet("details")} onPay={pressPay} disabled={!allConsent} />
        : step === 1 && !editing
          ? <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]">
            <div className="min-w-0"><p className="vp-type-body-xs">Số tiền</p><p className="vp-type-title-m" aria-live="polite">{money(total.total)}</p></div>
            <Button variant="primary" className="w-[150px] shrink-0" onClick={goNext}>Tiếp tục</Button>
          </div>
          : <Button variant="primary" className="w-full" disabled={step === 3 && rejected > 0 && !editing} onClick={goNext}>{cta}</Button>}
    </CtaBar>

    {/* Sheets */}
    <ProviderSheet open={sheet === "provider"} onClose={() => setSheet(null)} name={PROVIDER.name} about={PROVIDER.about} />
    <CoverageSheet open={sheet === "coverage"} onClose={() => setSheet(null)} />
    <SpecsGuideSheet open={sheet === "specs"} onClose={() => setSheet(null)} />
    <OptionSheet open={sheet === "purpose"} title="Mục đích sử dụng" options={PURPOSES} value={form.purpose} onClose={() => setSheet(null)} onSelect={v => update("purpose", v)} />
    <OptionSheet open={sheet === "vehicleType"} title="Loại xe" options={VEHICLE_TYPES} value={form.vehicleType} onClose={() => setSheet(null)} onSelect={v => update("vehicleType", v)} />
    <OptionSheet open={sheet === "year"} title="Năm sản xuất" options={YEARS} value={form.year} onClose={() => setSheet(null)} onSelect={v => update("year", v)} />
    {/* Figma "Chọn xong → Dòng xe": chọn hãng xong mở luôn sheet Dòng xe (onSelect chạy trước onClose của BrandSheet). */}
    <BrandSheet open={sheet === "make"} value={form.make} initialQuery={demo?.sheet === "make" ? demo.query : undefined} holdLoading={demo?.sheet === "make" && !!demo.loading} onClose={() => setSheet(s => (s === "make" ? null : s))} onSelect={v => { update("make", v); setSheet("model") }} />
    <ModelSheet open={sheet === "model"} initialQuery={demo?.sheet === "model" ? demo.query : undefined} holdLoading={demo?.sheet === "model" && !!demo.loading} brand={form.make} models={MODELS[form.make] ?? []} value={form.model} onClose={() => setSheet(null)} onSelect={v => update("model", v)} />
    <ValueSheet open={sheet === "value"} suggested={suggested} value={Number(form.value) || suggested} onClose={() => setSheet(null)} onSave={v => update("value", String(v))} focus={!!demo?.valueFocus} initialDraft={demo?.valueDraft} />
    <GarageSheet open={sheet === "garage"} onClose={() => setSheet(null)} initialQuery={demo?.sheet === "garage" ? demo.query : undefined} />
    <BenefitSheet benefitId={benefit} onClose={() => setBenefit(null)} />
    <MaterialBenefitsSheet open={sheet === "benefits"} onClose={() => setSheet(null)} selected={form.benefits} deductible={PROVIDER.deductible} onGarage={() => setSheet("garage")} />
    <PhotoGuideSheet open={sheet === "photoGuide"} onClose={() => { setSheet(null); const then = photoGuideThen; setPhotoGuideThen(null); then?.() }} />
    <VehicleTermsSheet kind={sheet === "terms-rules" || sheet === "terms-privacy" ? sheet : null} onClose={() => setSheet(null)} />
    {paymentSheet === "voucher" && <VoucherSheet onClose={() => setPaymentSheet(null)} />}
    <BottomSheet open={paymentSheet === "details"} onClose={() => setPaymentSheet(null)} title="Chi tiết thanh toán" onBack={() => setPaymentSheet(null)} closeIcon="x"><div className="flex flex-col gap-[var(--vp-space-stack-md)] py-[var(--vp-space-stack-lg)]"><InfoRow label="Sản phẩm" value={PRODUCT_TITLE} /><InfoRow label="Nhà cung cấp" value={PROVIDER.name} /><InfoRow label="Phí bảo hiểm" value={money(total.total)} /><InfoRow label="Phí giao dịch" value="Miễn phí" /><InfoRow label="Tổng thanh toán" value={money(total.total)} /></div></BottomSheet>

    {camera && <CameraCapture photos={photos} startAngle={camera.angle} showIntro={camera.intro} demoInvalid={params.get("invalid") === "1"} startInvalid={demo?.camera === "invalid"} skipGuide={demo?.camera === "shoot" || demo?.camera === "next"} startReview={demo?.camera === "review"} guidePaused={sheet === "photoGuide"}
      onOpenGuide={() => { setPhotoGuideThen(null); setSheet("photoGuide") }} onAccept={acceptPhoto} onClose={() => setCamera(null)} />}

    {/* Dialog DLS — nút xếp dọc như Figma (primary trên, secondary dưới) */}
    <Dialog open={!!askCamera} onClose={() => setAskCamera(null)} title="Cho phép truy cập camera" description="Ứng dụng chưa được cấp quyền truy cập camera. Vui lòng cho phép để tiếp tục sử dụng tính năng này"
      primaryLabel="Mở cài đặt" secondaryLabel="Để sau"
      footerProps={{ className: "flex-col-reverse items-stretch", primaryProps: { onClick: grantCamera }, secondaryProps: { onClick: () => setAskCamera(null) } }} />

    {pay && <InsurancePayment input={payment} initial={pay} outcome={demo?.outcome ?? "success"} lowBalance={demo?.lowBalance} detail={demo?.detail}
      onCancel={() => setPay(null)} onPaid={onPaid}
      onContract={id => host.go(`/insurance/contract/${id}`)} onHome={() => host.go("/insurance?tab=products")} />}
  </PhoneShell>
}


/* ── Field helpers ───────────────────────────────────────────────────── */
type Update = <K extends keyof Form>(key: K, value: Form[K]) => void

/* Trường chọn mở sheet — như PickField của TNDS VinClub: DLS TextField chỉ đọc + trailing ArrowDown01 (Figma [VSP]TextField có chevron),
   thay nút tự dựng theo [VSP] Dropdown cũ để hai sản phẩm Bảo hiểm cùng một kiểu ô chọn. */
function SelectField({ id, label, value, error, disabled, onOpen }: { id: string; label: string; value: string; error?: string; disabled?: boolean; onOpen: () => void }) {
  return <div className={cn("min-w-0", !disabled && "cursor-pointer")} onClick={() => !disabled && onOpen()}>
    <TextField id={`f-${id}`} label={label} aria-label={label} aria-haspopup="dialog" readOnly inputMode="none" value={value} error={error} disabled={disabled} className="cursor-pointer"
      trailingIcon={<Icon icon={ArrowDown01Icon} size={20} />} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen() } }} />
  </div>
}

function Field({ data, errors, update, k, label, ...rest }: { data: Form; errors: Errors; update: Update; k: keyof Form; label: string } & Omit<React.ComponentProps<typeof TextField>, "label" | "value" | "onChange" | "error">) {
  return <TextField id={`f-${k}`} label={label} aria-label={label} value={String(data[k] ?? "")} error={errors[k]} onChange={e => update(k, e.target.value as never)} {...rest} />
}

/* ── 1. Thông tin xe ─────────────────────────────────────────────────── */
function VehicleStep({ form, errors, update, openSheet }: { form: Form; errors: Errors; update: Update; openSheet: (s: Sheet) => void }) {
  const weightOn = weightEnabled(form)
  return <>
    <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]">
      <ItemListItem prefixType="avatar" label={PROVIDER.name} subtitle="Nhà cung cấp bảo hiểm" prefix={<PartnerMark name={PROVIDER.name} fill />} showChevron onPress={() => openSheet("provider")} />
    </div>
    <ScreenSection title="Thông tin xe">
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
        <div className="rounded-14 bg-decor-green-subtle px-[var(--vp-space-card-padding-compact)]">
          <ItemListItem label={PRODUCT_TITLE} sublabel="Bảo vệ xe trước 6 nhóm rủi ro" suffix={<Image src="/insurance/misc/coverage-card.png" alt="" width={56} height={56} className="size-[56px] object-contain -my-[var(--vp-space-stack-sm)]" />} onPress={() => openSheet("coverage")} />
        </div>
        <SelectField id="purpose" label="Mục đích sử dụng xe" value={form.purpose} error={errors.purpose} onOpen={() => openSheet("purpose")} />
        <Field data={form} errors={errors} update={update} k="plate" label="Biển số xe" autoCapitalize="characters" />
        <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
          <SelectField id="make" label="Hãng xe" value={form.make ? brandLabel(form.make) : ""} error={errors.make} onOpen={() => openSheet("make")} />
          <SelectField id="model" label="Dòng xe" value={form.model} error={errors.model} disabled={!form.make} onOpen={() => openSheet("model")} />
        </div>
        <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
          <SelectField id="vehicleType" label="Loại xe" value={form.vehicleType} error={errors.vehicleType} onOpen={() => openSheet("vehicleType")} />
          <SelectField id="year" label="Năm sản xuất" value={form.year} error={errors.year} onOpen={() => openSheet("year")} />
        </div>
        <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)] items-start">
          <Field data={form} errors={errors} update={update} k="seats" label="Số chỗ ngồi" inputMode="numeric" helpText="2-56 chỗ" />
          <TextField id="f-weight" label="Trọng tải" aria-label="Trọng tải (tấn)" inputMode="decimal" disabled={!weightOn} value={form.weight} error={errors.weight} helpText="0.5-50 tấn" onChange={e => update("weight", e.target.value.replace(",", "."))} />
        </div>
        <Field data={form} errors={errors} update={update} k="chassis" label="Số khung" autoCapitalize="characters" />
        <Field data={form} errors={errors} update={update} k="engine" label="Số máy" autoCapitalize="characters" />
        <TextButton size="20" variant="secondary" leftIcon={<Icon icon={InformationCircleIcon} size={16} />} className="self-start" onClick={() => openSheet("specs")}>Cách tìm số khung, số máy</TextButton>
      </div>
    </ScreenSection>
  </>
}

/* ── 2. Gói & báo giá ────────────────────────────────────────────────── */
function QuoteStep({ form, errors, update, benefits, openSheet, openBenefit }: { form: Form; errors: Errors; update: Update; benefits: readonly (typeof BENEFITS)[number][]; openSheet: (s: Sheet) => void; openBenefit: (id: string) => void }) {
  const allOn = benefits.every(b => form.benefits.includes(b.id))
  return <>
    <ScreenSection title="Giá trị tham gia bảo hiểm" paddingTop={false} className="pt-[var(--vp-space-card-padding)]">
      <div className="relative rounded-14 border border-border bg-sub-primary p-[var(--vp-space-card-padding-compact)] overflow-hidden">
        <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]">
          <p className="typo-body-xs text-foreground-secondary">{brandLabel(form.make)} {form.model} · {form.year}</p>
          <Button variant="secondary" size="32" onClick={() => openSheet("value")}>Chỉnh sửa</Button>
        </div>
        <p className="typo-heading-m mt-[var(--vp-space-stack-xs)] relative z-10">{money(Number(form.value))}</p>
        <Image src="/insurance/illus-v2/shield.png" alt="" width={56} height={56} className="absolute right-[4px] -bottom-[8px] size-[56px] object-contain" />
      </div>
      <p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Đây là số tiền tối đa công ty bảo hiểm sẽ chi trả cho bạn nếu xe gặp sự cố.</p>
    </ScreenSection>

    <ScreenSection title="Quyền lợi nâng cao" action={{ label: allOn ? "Bỏ chọn tất cả" : "Chọn tất cả", onClick: () => update("benefits", allOn ? [] : benefits.map(b => b.id)) }}>
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">{benefits.map(b => {
        const on = form.benefits.includes(b.id)
        return <div key={b.id} className={cn("rounded-14 border p-[var(--vp-space-card-padding-compact)] flex items-start gap-[var(--vp-space-inline-lg)]", on ? "border-border-success" : "border-border")}>
          <Image src={`/insurance/benefits/${b.id}.png`} alt="" width={48} height={48} className="size-[48px] object-contain shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center">
              <label htmlFor={`b-${b.id}`} className="typo-title-xs cursor-pointer">{b.title}</label>
              <IconButton icon={InformationCircleIcon} iconSize={16} label={`Chi tiết · ${b.title}`} onClick={() => openBenefit(b.id)} className="-my-[var(--vp-space-stack-md)] -mr-[var(--vp-space-inline-lg)]" />
            </div>
            <label htmlFor={`b-${b.id}`} className="block typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-xs)] cursor-pointer">{b.description}</label>
            {b.id === "garage" && <TextButton size="20" className="mt-[var(--vp-space-stack-xs)]" onClick={() => openSheet("garage")}>Xem danh sách garage</TextButton>}
          </div>
          <Checkbox id={`b-${b.id}`} aria-label={b.title} checked={on} onChange={v => update("benefits", v ? [...form.benefits, b.id] : form.benefits.filter(x => x !== b.id))} />
        </div>
      })}</div>
    </ScreenSection>

    <ScreenSection title="Thời hạn bảo hiểm (1 năm)">
      <label className={cn("relative flex items-center h-[58px] rounded-12 border px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)] gap-[var(--vp-space-item-gap)]", errors.start ? "border-danger border-[1.5px]" : "border-border")}>
        <span className="flex-1"><span className="block typo-body-xs text-foreground-secondary">Ngày bắt đầu</span><span className="block typo-title-xs-subtle">{displayDate(form.start)}</span></span>
        <Icon icon={ArrowDown01Icon} size={20} />
        {/* dls-allow: raw-input — date picker hệ điều hành phủ trong suốt lên field kiểu Dropdown; DLS chưa có DatePicker */}
        <input id="f-start" type="date" aria-label="Ngày bắt đầu" min={dateISO()} max={dateISO(90)} value={form.start} onChange={e => e.target.value && update("start", e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer" />
      </label>
      {errors.start && <p className="typo-body-xs text-foreground-danger mt-[var(--vp-space-stack-xs)] px-[var(--vp-space-surface-inline-inset)]">{errors.start}</p>}
      <div className="flex items-center justify-between py-[var(--vp-space-stack-md)]"><span className="typo-body-s">Ngày kết thúc</span><span className="typo-title-xs">{displayDate(endDate(form.start))}</span></div>
      <p className="typo-body-xs text-foreground-secondary">Ngày bắt đầu là ngày mong muốn. Hiệu lực chính thức theo giấy chứng nhận sau khi đối tác thẩm định và phát hành.</p>
    </ScreenSection>
  </>
}

/* ── 3. Thông tin chủ xe ─────────────────────────────────────────────── */
function OwnerStep({ form, errors, update }: { form: Form; errors: Errors; update: Update }) {
  const business = form.ownerType === "business"
  return <ScreenSection title="Thông tin chủ xe" paddingTop={false} className="pt-[var(--vp-space-card-padding)]">
    <InformMessage hierarchy="primary" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Chủ hợp đồng phải đồng thời là chủ xe trên Cavet. Vui lòng nhập đúng thông tin." />
    <div role="radiogroup" aria-label="Loại chủ xe" className="grid grid-cols-2 py-[var(--vp-space-stack-xl)]">
      {([["personal", "Cá nhân"], ["business", "Doanh nghiệp"]] as const).map(([v, l]) => <label key={v} htmlFor={`owner-${v}`} className="flex items-center gap-[var(--vp-space-inline-lg)] cursor-pointer typo-title-s">
        <Radio id={`owner-${v}`} aria-label={l} checked={form.ownerType === v} onPress={() => form.ownerType !== v && update("ownerType", v)} />{l}
      </label>)}
    </div>
    <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
      <Field data={form} errors={errors} update={update} k="name" label={business ? "Tên doanh nghiệp" : "Họ và tên chủ xe"} autoComplete={business ? "organization" : "name"} />
      <Field data={form} errors={errors} update={update} k="identity" label={business ? "Mã số thuế" : "Số CCCD"} inputMode="numeric" />
      <Field data={form} errors={errors} update={update} k="phone" label="Số điện thoại" type="tel" autoComplete="tel" />
      <Field data={form} errors={errors} update={update} k="address" label="Địa chỉ" autoComplete="street-address" />
      <Field data={form} errors={errors} update={update} k="email" label="Email (không bắt buộc)" type="email" autoComplete="email" />
      <div className="rounded-14 border border-border p-[var(--vp-space-card-padding-compact)]">
        <label htmlFor="f-invoice" className="flex items-center gap-[var(--vp-space-inline-lg)] cursor-pointer"><Icon icon={ReceiptTextIcon} size={20} /><span className="flex-1 typo-title-xs">Yêu cầu xuất hoá đơn</span><Checkbox id="f-invoice" aria-label="Yêu cầu xuất hoá đơn" checked={form.invoice} onChange={v => update("invoice", v)} /></label>
        {form.invoice && <div className="pt-[var(--vp-space-stack-md)] flex flex-col gap-[var(--vp-space-stack-md)]">
          <p className="typo-body-xs text-foreground-secondary">Công ty bảo hiểm sẽ mặc định xuất hóa đơn theo thông tin Chủ hợp đồng</p>
          <div data-align-exempt="TextField lồng trong khối hoá đơn có viền (Figma 51:9061): ô nhập là bề mặt lồng trong card padding 12, không phải dialog"><Field data={form} errors={errors} update={update} k="invoiceEmail" label="Email nhận hoá đơn" type="email" /></div>
          {/* Note handoff 40025368:88057: "Xuất hoá đơn cho doanh nghiệp thì hiện thêm lưu ý" */}
          {business && <InformMessage id="vat-note" hierarchy="primary" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Đối với hóa đơn cho doanh nghiệp có giá trị từ 5.000.000 đồng trở lên, để đáp ứng điều kiện khấu trừ thuế GTGT theo quy định, doanh nghiệp tự chịu trách nhiệm về việc thu thập đủ hồ sơ/ chứng từ thanh toán liên quan." />}
        </div>}
      </div>
    </div>
  </ScreenSection>
}

/* ── 4. Ảnh thẩm định ────────────────────────────────────────────────── */
function Brackets() {
  const c = "absolute size-[12px] border-foreground-success"
  return <span aria-hidden className="absolute inset-0 pointer-events-none">
    <span className={cn(c, "left-0 top-0 border-l-2 border-t-2 rounded-tl-3")} /><span className={cn(c, "right-0 top-0 border-r-2 border-t-2 rounded-tr-3")} />
    <span className={cn(c, "left-0 bottom-0 border-l-2 border-b-2 rounded-bl-3")} /><span className={cn(c, "right-0 bottom-0 border-r-2 border-b-2 rounded-br-3")} />
  </span>
}

function PhotoStep({ photos, onShoot, onGuide }: { photos: (Photo | null)[]; onShoot: (i: number) => void; onGuide: () => void }) {
  const done = photos.filter(Boolean).length
  if (done === 0) return <section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-lg)]">
    {/* dls-allow: raw-heading-header — tiêu đề khối nội dung Title/L theo Figma 51:9489, không phải tiêu đề màn (Header đã có)  · dls-allow: hand-made-large-title — tiêu đề khối nội dung trong bước Ảnh thẩm định (Figma 51:9489), không phải tiêu đề màn; FeedbackState không có lưới ảnh góc chụp */}
    <h2 className="typo-title-l">Chụp 5 ảnh để thẩm định xe</h2>
    <div className="rounded-14 bg-sub-primary p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-md)]">
      <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{ANGLES.slice(0, 2).map(a => <figure key={a.title} className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
        <span className="relative block w-full h-[88px] p-[var(--vp-space-inline-md)]"><img src={a.illus} alt="" className="w-full h-full object-contain" /><Brackets /></span>
        <figcaption className="typo-body-xs">{a.short}</figcaption>
      </figure>)}</div>
      <div className="grid grid-cols-3 gap-[var(--vp-space-inline-md)]">{ANGLES.slice(2).map(a => <figure key={a.title} className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
        <span className="relative block w-full h-[60px] p-[var(--vp-space-inline-xs)]"><img src={a.illus} alt="" className="w-full h-full object-contain" /><Brackets /></span>
        <figcaption className="typo-body-xs">{a.short}</figcaption>
      </figure>)}</div>
    </div>
    <PhotoTips className="pt-[var(--vp-space-stack-sm)]" />
  </section>

  const tile = (i: number) => {
    const a = ANGLES[i], p = photos[i]
    return <div key={a.title} className="flex flex-col gap-[var(--vp-space-stack-xs)]">
      <div className={cn("relative h-[100px] rounded-12 overflow-hidden", p ? "bg-secondary" : "bg-sub-primary")} data-align-exempt="Ô ảnh thẩm định: ảnh tràn viền ô (Figma 51:9839)">
        {p ? <><img src={p.src} alt={a.title} className="w-full h-full object-cover" />{p.rejected
          ? <span className="absolute inset-x-0 bottom-0 bg-danger text-foreground-white typo-caption-s px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] flex items-center gap-[var(--vp-space-inline-xs)]"><Icon icon={CancelCircleIcon} size={12} className="shrink-0" />Ảnh chưa rõ hoặc chưa đúng góc chụp</span>
          : <span className="absolute inset-x-0 bottom-0 bg-success text-foreground-white typo-caption-s px-[var(--vp-space-inline-md)] flex items-center gap-[var(--vp-space-inline-xs)]"><Icon icon={Tick02Icon} size={12} />Ảnh hợp lệ</span>}</>
          : <span className="absolute inset-[8px]"><img src={a.illus} alt="" className="w-full h-full object-contain" /><Brackets /></span>}
      </div>
      <p className="typo-title-xs">{a.group}</p>
      {a.side && <p className="typo-body-xs text-foreground-secondary">{a.side}</p>}
      {(!p || p.rejected || rejected.length === 0) && <Button variant="secondary" size="32" className="w-full mt-[var(--vp-space-stack-xs)]" leftIcon={<Icon icon={p ? ArrowReloadHorizontalIcon : Camera01Icon} size={16} />} onClick={() => onShoot(i)}>{p ? "Chụp lại" : "Chụp"}</Button>}
    </div>
  }
  const grid = (idx: number[]) => <div className="grid grid-cols-2 gap-x-[var(--vp-space-inline-lg)] gap-y-[var(--vp-space-stack-lg)]">{idx.map(tile)}</div>
  const all = ANGLES.map((_, i) => i)
  const rejected = all.filter(i => photos[i]?.rejected)

  /* Đối tác từ chối ảnh sau thẩm định (handoff 40025367:87230): nhóm ảnh chưa đạt + ảnh hợp lệ, Tiếp tục disabled tới khi chụp lại. */
  if (rejected.length) {
    const ok = all.filter(i => photos[i] && !photos[i]!.rejected)
    return <>
      <ScreenSection title={`${rejected.length}/5 ảnh chưa đạt yêu cầu`} action={{ label: "Xem hướng dẫn", onClick: onGuide }} paddingTop={false} className="pt-[var(--vp-space-card-padding)]">
        <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">
          <InformMessage hierarchy="warning" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Vui lòng chụp lại các ảnh chưa đạt yêu cầu để tiếp tục" />
          {grid(rejected)}
        </div>
      </ScreenSection>
      <ScreenSection title={`${ok.length}/5 ảnh yêu cầu`}>{grid(ok)}</ScreenSection>
    </>
  }

  return <ScreenSection title={done === 5 ? "Kiểm tra ảnh xe" : "Ảnh xe"} action={{ label: "Xem hướng dẫn", onClick: onGuide }} paddingTop={false} className="pt-[var(--vp-space-card-padding)]">
    {grid(all)}
  </ScreenSection>
}

/* ── 5. Xác nhận thông tin + điều khoản — khung như TNDS VinClub (tnds-flow ConfirmStep, 30/11) ─────────────
   Tóm tắt HĐ (ContractSummary + Xem quyền lợi) → card "Thông tin chủ xe và xe" thu gọn mặc định, "Xem chi tiết" mở đủ
   (giữ nguyên nội dung + nút Chỉnh sửa của luồng Vật chất) → 3 điều khoản (Terms, link = TextButton mở sheet) → PaymentDock ở CtaBar. */
type ConsentLink = (kind: "terms-rules" | "terms-privacy") => void
const CONSENTS: ((open: ConsentLink) => ReactNode)[] = [
  open => <>Tôi xác nhận đã đọc và hiểu <TextButton size="20" variant="secondary" onClick={() => open("terms-rules")}>Quy tắc bảo hiểm tự nguyện xe ô tô</TextButton>, cam kết các thông tin tôi cung cấp là chính xác.</>,
  open => <>Tôi xác nhận đã đọc và đồng ý cho VinPay chia sẻ dữ liệu cá nhân của tôi với đối tác bảo hiểm theo <TextButton size="20" variant="secondary" onClick={() => open("terms-privacy")}>Chính sách quyền riêng tư</TextButton></>,
  () => <>Tôi xác nhận đã đọc và hiểu lưu ý về điều kiện khấu trừ thuế GTGT theo quy định, doanh nghiệp cần lưu giữ đầy đủ chứng từ thanh toán không dùng tiền mặt cho giá trị giao dịch từ 5 triệu đồng trở lên.</>,
]

function ConfirmStep({ form, photos, consents, consentError, setConsent, openSheet, onEditVehicle, onEditOwner, onBenefits, defaultOpen = false }: { defaultOpen?: boolean; form: Form; photos: (Photo | null)[]; consents: boolean[]; consentError: boolean; setConsent: (i: number, v: boolean) => void; openSheet: (s: Sheet) => void; onEditVehicle: () => void; onEditOwner: () => void; onBenefits: () => void }) {
  const business = form.ownerType === "business"
  const [open, setOpen] = useState(defaultOpen)
  const group = (title: string, onEdit?: () => void) => <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] pt-[var(--vp-space-stack-md)]"><p className="vp-type-title-xs">{title}</p>{onEdit && <TextButton size="20" variant="secondary" className="shrink-0" onClick={onEdit}>Chỉnh sửa</TextButton>}</div>
  return <>
    <ContractSummary title={PRODUCT_TITLE} provider={PROVIDER.name} status="pending" plan="1 năm" period={`${displayDate(form.start)} - ${displayDate(endDate(form.start))}`} onBenefits={onBenefits} />
    <div className="mx-[var(--vp-space-screen-inset)] mt-[var(--vp-space-section-gap)] rounded-[var(--vp-radius-card-compact)] bg-background p-[var(--vp-space-card-padding-compact)]">
      <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]"><p className="vp-type-title-s">Thông tin chủ xe và xe</p><TextButton size="24" variant="secondary" className="shrink-0" onClick={() => setOpen(o => !o)}>{open ? "Thu gọn" : "Xem chi tiết"}</TextButton></div>
      {open && <div className="mt-[var(--vp-space-stack-sm)]">
        {group("Thông tin chủ xe", onEditOwner)}
        <InfoRow label={business ? "Tên doanh nghiệp" : "Họ và tên"} value={form.name} />
        <InfoRow label={business ? "Mã số thuế" : "Số CCCD"} value={form.identity} />
        <InfoRow label="Số điện thoại" value={form.phone} />
        <InfoRow label="Email" value={form.email.trim() || NONE} />
        <InfoRow label="Địa chỉ" value={form.address} />
        {form.invoice && <>
          {group("Thông tin xuất hoá đơn")}
          <p className="vp-type-body-s text-foreground-secondary py-[var(--vp-space-stack-xs)]">Công ty bảo hiểm sẽ mặc định xuất hóa đơn theo thông tin Chủ hợp đồng</p>
          <InfoRow label="Email" value={form.invoiceEmail} />
        </>}
        {group("Thông tin xe", onEditVehicle)}
        <InfoRow label="Biển số xe" value={form.plate} />
        <InfoRow label="Số khung" value={form.chassis} />
        <InfoRow label="Số máy" value={form.engine} />
        <InfoRow label="Mục đích sử dụng xe" value={form.purpose} />
        <InfoRow label="Hãng xe" value={brandLabel(form.make)} />
        <InfoRow label="Dòng xe" value={form.model} />
        <InfoRow label="Loại xe" value={form.vehicleType} />
        <InfoRow label="Năm sản xuất" value={form.year} />
        <InfoRow label="Số chỗ ngồi" value={`${form.seats} chỗ`} />
        {form.weight && <InfoRow label="Trọng tải" value={`${form.weight} tấn`} />}
        <InfoRow label="Giá trị xe" value={money(Number(form.value))} />
        {group("Hình ảnh xe")}
        <div className="vp-scroll-fade -mx-[var(--vp-space-card-padding-compact)] px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-stack-sm)] flex gap-[var(--vp-space-inline-lg)] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{photos.map((p, i) => p && <img key={i} src={p.src} alt={ANGLES[i].title} className="size-[80px] rounded-[var(--vp-radius-surface-compact)] object-cover shrink-0" />)}</div>
      </div>}
    </div>
    <ScreenSection id="consents" className="scroll-mt-[var(--vp-space-section-gap)]">
      <div data-insurance-consents className="pb-[var(--vp-space-stack-sm)]">
        {CONSENTS.map((text, i) => <Terms key={i} withCheckbox variant="fixed-bottom" checked={consents[i]} onChange={v => setConsent(i, v)} aria-invalid={consentError && !consents[i]}>{text(k => openSheet(k))}</Terms>)}
        {consentError && !consents.every(Boolean) && <p role="alert" className="vp-type-body-xs text-foreground-danger">Chọn vào ô bên trên để tiếp tục</p>}
      </div>
    </ScreenSection>
  </>
}
