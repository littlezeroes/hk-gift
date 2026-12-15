"use client"

/* Bảo hiểm TNDS bắt buộc (xe máy / ô tô) — phiếu docs/payment/flows/insurance/brief.json (D040 · D035 · D031).
   D040: flow ĐÚNG Figma handoff 61BEI0v00V6pcV0XxcLyvy (xe máy 1:14647, ô tô 1:14790, UI 4:26766), chỉ bỏ màn xác nhận giao dịch.
   3 bước: 1 Thông tin chủ xe (tự điền eKYC ví, sửa được) → 2 Thông tin bảo hiểm → 3 Xác nhận thông tin + 2 điều khoản (nút Thanh toán)
   → bấm Thanh toán: Face ID nổi trên màn này → Smart OTP → kết quả chung (tnds/payment.tsx).
   DLS: Header · InsuranceStepper · Section v2 (ScreenSection) · Divider big · TextField · SelectBox · TextButton · InformMessage
   · Terms fixed-bottom · CtaBar (FixedBottom) · BottomSheet · Dialog · ToastBar. */

import { useSearchParams } from "@registry/lib/preview-navigation"
import { useEffect, useMemo, useRef, useState, type ComponentProps } from "react"
import { ArrowDown01Icon, Calendar03Icon, InformationCircleIcon, SecurityCheckIcon } from "@hugeicons/core-free-icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Input } from "@vsp/design-system/components/base/input/input"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { Terms } from "@vsp/design-system/components/composite/terms/terms"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { cn } from "@core/lib/utils"
import { ContractSummary, CtaBar, HeaderBack, Icon, InfoRow, InsuranceStepper, PartnerMark, PhoneShell, ScreenSection, ScreenToast } from "../_ui"
import { demoContract, findContract, saveContract, todayVN, type Contract } from "../_store"
import { useInsuranceHost } from "../_host"
import { MODELS } from "../vehicle/model"
import { BrandSheet, ModelSheet, OptionSheet, SpecsGuideSheet } from "../vehicle/sheets"
import { InsurancePayment, WALLET_BALANCE, LOW_BALANCE, writeLedger, type PaymentInput } from "./payment"
import { PaymentDock, VoucherSheet } from "../../vas/_components/payment-sheet"
import {
  DEMO_OWNER, DEMO_VEHICLE, DRAFT_KEY, MOTO_TYPES, PRODUCT, PROVIDERS, PURPOSES, STEPS, TNDS_STATES, TRUCK,
  brandLabel, digits, endISO, fee as feeOf, initialForm, isoDate, showDate, validate,
  type DemoSheet, type Draft, type Errors, type Form, type Outcome, type PayStep, type Product, type Step,
} from "./model"

/* review 01/12 v.aintn2 BH-tnds-moto-specs: nguyên văn BA cho câu "Tại sao cần cung cấp biển số xe, số khung, số máy?" */
const SPECS_REASON = "Theo Nghị định 67/2023/NĐ-CP, giấy chứng nhận bảo hiểm TNDS bắt buộc phải ghi biển số xe, số khung và số máy. Biển số được cấp theo chủ xe, nên số khung và số máy giúp xác định đúng chiếc xe được bảo hiểm."

export { TNDS_STATES }

type Sheet = DemoSheet | null
type Update = <K extends keyof Form>(key: K, value: Form[K]) => void
const NONE = "Không có"
const MSG_QUOTE_EXPIRED = "Báo giá đã hết hạn. Vui lòng kiểm tra lại thông tin để cập nhật phí bảo hiểm."

function readDraft(): Draft | null {
  try { const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null") as Draft | null; return d?.version === 4 ? d : null } catch { return null }
}

/* Tái tục (chỉ HĐ Hết hạn): vào luồng mua với dữ liệu điền sẵn từ hợp đồng cũ (PRD US07 (4)). */
function formFromContract(product: Product, c: Contract): Form {
  const v = c.vehicle
  const base = initialForm(product)
  return {
    ...base, name: c.holder, phone: c.phone, email: c.email, address: c.address, provider: PROVIDERS.find(p => p.name === c.provider)?.name ?? base.provider,
    plate: c.plate, chassis: v?.chassis ?? "", engine: v?.engine ?? "",
    motoType: MOTO_TYPES.find(t => t.label === v?.type)?.id ?? base.motoType,
    purpose: v?.purpose ?? "", weight: v?.weight?.replace(/[^\d.,]/g, "") ?? "", seats: v?.seats?.replace(/\D/g, "") ?? "", make: v?.make?.toUpperCase() ?? "", model: v?.model ?? "",
  }
}

export function TndsFlow() {
  const host = useInsuranceHost()
  const params = useSearchParams()
  const demoKey = params.get("state")
  const demo = demoKey ? TNDS_STATES[demoKey] : undefined
  const productKey: Product = demo?.car || params.get("product") === "o_to" ? "o_to" : "xe_may"
  const product = PRODUCT[productKey]
  const car = productKey === "o_to"

  const [ready, setReady] = useState(false)
  const [form, setForm] = useState<Form>(() => initialForm(productKey))
  const [errors, setErrors] = useState<Errors>({})
  const [step, setStep] = useState<Step>(0)
  const [sheet, setSheet] = useState<Sheet>(null)
  const [consents, setConsents] = useState([false, false])
  const [consentError, setConsentError] = useState(false)
  const contentRef=useRef<HTMLElement>(null)
  const [paymentSheet,setPaymentSheet]=useState<"voucher"|"details"|null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [maintenance, setMaintenance] = useState(false)
  const [pay, setPay] = useState<PayStep | null>(null)
  const [contractId] = useState(() => (demo ? "1234567894" : String(Date.now()).slice(-10)))

  useEffect(() => {
    if (demo) {
      const base: Form = { ...initialForm(productKey), ...(demo.emptyOwner ? { name: "", phone: "", address: "", email: "" } : {}) }
      const f: Form = { ...base, ...(demo.fill && demo.fill !== "none" ? DEMO_OWNER[productKey] : {}), ...(demo.fill === "all" ? DEMO_VEHICLE[productKey] : {}), ...(demo.sheet === "model" ? { make: "VINFAST" } : {}) }
      setForm(f); setStep(demo.step); setErrors(demo.errors ? validate(productKey, f, demo.step) : {})
      setConsents([!!demo.consent, !!demo.consent]); setConsentError(!!demo.consentError)
      setSheet(demo.sheet ?? null)
      if (demo.notice === "quote-expired") setToast(MSG_QUOTE_EXPIRED)
      if (demo.notice === "maintenance") setMaintenance(true)
      if (demo.pay) setPay(demo.pay)
      setReady(true)
      return
    }
    const renew = params.get("renew")
    if (renew) {
      const c = findContract(renew) ?? demoContract(renew)
      if (c) { setForm(formFromContract(productKey, c)); setStep(1) }
    } else if (params.get("resume") === "1") {
      /* "Tiếp tục mua": quay lại đúng bước đã dừng và nhảy tới ô còn trống (PRD ô tô 2.2 AC2). Không có hồ sơ dở trong máy
         → mở bước Xác nhận của hợp đồng Chờ thanh toán mẫu (Figma 1:14983 "Tiếp tục mua" → 1:14995). */
      const d = readDraft()
      if (d && d.product === productKey) {
        setForm({ ...initialForm(productKey), ...d.form }); setStep(d.step)
        const first = Object.keys(validate(productKey, d.form, d.step))[0]
        if (first) window.setTimeout(() => document.getElementById(`t-${first}`)?.focus(), 300)
      } else { setForm({ ...initialForm(productKey), ...DEMO_OWNER[productKey], ...DEMO_VEHICLE[productKey] }); setStep(2) }
    }
    setReady(true)
  }, [demo, productKey, params])

  /* Nháp dùng chung hai kênh (PRD US08): lưu khi đổi bước / ô; thanh toán thành công thì xoá. */
  useEffect(() => {
    if (!ready || demo || pay === "result") return
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ version: 4, product: productKey, step, form, updatedAt: todayVN() } satisfies Draft)) } catch { /* noop */ }
  }, [ready, demo, pay, productKey, step, form])
  useEffect(() => { if (!toast || demo) return; const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t) }, [toast, demo])
  /* review 30/11 v.aintn2 BH-tnds-moto-default "mất thông tin thời hạn bên dưới": màn cuộn đúng, nhưng Engine chụp khung 390×844 cố định
     → ?scroll=end mở sẵn ở cuối vùng cuộn để case review thấy phần dưới (Thời hạn, Ngày kết thúc). Không thu nhỏ màn. */
  const scrollEnd = params.get("scroll") === "end"
  useEffect(() => { if (ready && scrollEnd) contentRef.current?.scrollTo({ top: contentRef.current.scrollHeight }) }, [ready, scrollEnd, step])

  const update: Update = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: undefined })) }
  const amount = feeOf(productKey, form)
  const end = endISO(form.start, form.years)
  const allConsent = consents.every(Boolean)

  function next() {
    if (step === 2) return
    const e = validate(productKey, form, step)
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) { document.getElementById(`t-${first}`)?.focus(); return }
    setStep((step + 1) as Step)
  }

  /* Figma 1:14739 → 1:14740: Thanh toán khoá tới khi tick đủ; chạm khi còn khoá → nhắc đồng ý điều khoản (4:36588).
     D040: không có màn xác nhận giao dịch — bấm Thanh toán đi thẳng Face ID → Smart OTP. */
  function pressPay() {
    if (!allConsent) { setConsentError(true); return }
    setPay("start")
  }

  const payment: PaymentInput = useMemo(() => ({
    service: product.title, provider: form.provider, amount,
    contract: { id: contractId, years: form.years, start: showDate(form.start), end: showDate(end) },
  }), [product.title, form.provider, amount, form.years, form.start, end, contractId])

  /* Sau Smart OTP: thành công → lưu HĐ (Đang phát hành GCN) + sổ ví + xoá nháp. Thất bại → giữ hồ sơ để "Thử lại". */
  const onPaid = (outcome: Outcome) => {
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} • ${todayVN()}`
    const transaction = `VSP${contractId}`
    if (demo) return { contractId: "1234567894", transaction: "VSP4326746805", time: `09:41 • ${todayVN()}` }
    if (outcome === "success") {
      saveContract({
        id: contractId, product: product.title, category: product.category, provider: form.provider, plate: form.plate, holder: form.name, phone: form.phone, email: form.email,
        address: form.address,
        updatedAt: todayVN(), validUntil: showDate(end), start: showDate(form.start), end: showDate(end), status: "issuing", amount,
        vehicle: car
          ? { chassis: form.chassis, engine: form.engine, purpose: form.purpose, make: brandLabel(form.make), model: form.model, weight: form.weight ? `${form.weight} tấn` : undefined, seats: `${form.seats} chỗ` }
          : { chassis: form.chassis, engine: form.engine, type: MOTO_TYPES.find(t => t.id === form.motoType)?.label },
      })
      writeLedger({ id: transaction, title: product.title, amount, contractId, plate: form.plate })
      try { localStorage.removeItem(DRAFT_KEY) } catch { /* noop */ }
    }
    return { contractId, transaction, time }
  }

  const back = () => (step === 0 ? host.go("/insurance?tab=products") : setStep((step - 1) as Step))

  if (!ready) return <PhoneShell><div className="flex-1" aria-busy /></PhoneShell>

  return <PhoneShell>
    <Header hostTypography variant="default" showStatusBar={host.statusBar} title={product.title} leading={<HeaderBack onClick={back} />} />{/* Review 30/11: header = tên bảo hiểm; tên bước nằm ở stepper có nhãn. */}
    <InsuranceStepper variant="labeled" steps={STEPS} current={step} />

    <div className="relative flex flex-1 min-h-0">
    <main ref={contentRef} key={step} className="flex-1 overflow-y-auto overscroll-contain pb-[var(--vp-space-section-gap)]" inert={pay ? true : undefined}>
      {step === 0 && <OwnerStep product={productKey} form={form} errors={errors} update={update} />}
      {step === 1 && <InsuranceStep product={productKey} form={form} errors={errors} update={update} end={end} openSheet={setSheet} />}
      {step === 2 && <><ConfirmStep product={productKey} form={form} end={end} defaultOpen={!!demo?.expanded} onEditOwner={() => setStep(0)} onEditVehicle={() => setStep(1)} />      {/* user 30/11 "bỏ title điều khoản xác nhận" */}<ScreenSection><div data-insurance-consents className="pb-[var(--vp-space-stack-sm)]">
        <Terms withCheckbox variant="fixed-bottom" checked={consents[0]} onChange={v => { setConsents(c => [v, c[1]]); setConsentError(false) }}>
          Tôi xác nhận đã đọc và hiểu <TextButton size="20" variant="secondary" onClick={() => setSheet("terms-rules")}>Quy tắc bảo hiểm</TextButton>, cam kết các thông tin tôi cung cấp là chính xác.
        </Terms>
        <Terms withCheckbox variant="fixed-bottom" checked={consents[1]} onChange={v => { setConsents(c => [c[0], v]); setConsentError(false) }}>
          Tôi xác nhận đã đọc và đồng ý cho VinPay chia sẻ dữ liệu cá nhân của tôi với đối tác bảo hiểm theo <TextButton size="20" variant="secondary" onClick={() => setSheet("terms-privacy")}>Chính sách quyền riêng tư</TextButton>
        </Terms>
        {consentError && !allConsent && <p role="alert" className="[font-family:var(--vp-type-body-xs-family)] [font-size:var(--vp-type-body-xs-size)] [line-height:var(--vp-type-body-xs-line-height)] [font-weight:var(--vp-type-body-xs-weight)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-danger">Chọn vào ô bên trên để tiếp tục</p>}
      </div></ScreenSection>
</>}
    </main>
    </div>

    <ScreenToast message={toast} onClose={() => setToast(null)} />

    <CtaBar>
      {step === 0 && <Button variant="primary" className="w-full" onClick={next}>Tiếp tục</Button>}
      {step === 2 && <PaymentDock amount={amount} balance={demo?.lowBalance?LOW_BALANCE:WALLET_BALANCE} short={demo?.lowBalance?Math.max(0,amount-LOW_BALANCE):0} onVoucher={()=>setPaymentSheet("voucher")} onDetails={()=>setPaymentSheet("details")} onPay={pressPay} disabled={!allConsent}/>}
      {step === 1 && <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]">
        <div className="min-w-0"><p className="[font-family:var(--vp-type-body-xs-family)] [font-size:var(--vp-type-body-xs-size)] [line-height:var(--vp-type-body-xs-line-height)] [font-weight:var(--vp-type-body-xs-weight)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)]">Số tiền</p><p className="[font-family:var(--vp-type-title-m-family)] [font-size:var(--vp-type-title-m-size)] [line-height:var(--vp-type-title-m-line-height)] [font-weight:var(--vp-type-title-m-weight)] [letter-spacing:var(--vp-type-title-m-letter-spacing)]" aria-live="polite">{digits(amount)}đ</p></div>
        <Button variant="primary" className="w-[150px] shrink-0" onClick={next}>Tiếp tục</Button>
      </div>}
    </CtaBar>

    {paymentSheet==="voucher"&&<VoucherSheet onClose={()=>setPaymentSheet(null)}/>}
    <BottomSheet open={paymentSheet==="details"} onClose={()=>setPaymentSheet(null)} title="Chi tiết thanh toán" onBack={()=>setPaymentSheet(null)} closeIcon="x"><div className="flex flex-col gap-[var(--vp-space-stack-md)] py-[var(--vp-space-stack-lg)]"><InfoRow label="Sản phẩm" value={product.title}/><InfoRow label="Nhà cung cấp" value={form.provider}/><InfoRow label="Phí bảo hiểm" value={`${digits(amount)}đ`}/><InfoRow label="Phí giao dịch" value="Miễn phí"/><InfoRow label="Tổng thanh toán" value={`${digits(amount)}đ`}/></div></BottomSheet>
    {/* review 01/12 v.aintn2 BH-tnds-moto-specs: câu giải thích đúng nguyên văn BA (riêng TNDS; luồng ô tô vật chất giữ câu cũ) */}
    <SpecsGuideSheet open={sheet === "specs"} onClose={() => setSheet(null)} reason={SPECS_REASON} />
    <OptionSheet open={sheet === "purpose"} title="Mục đích sử dụng xe" options={PURPOSES} value={form.purpose} onClose={() => setSheet(null)}
      onSelect={v => { update("purpose", v); if (v !== TRUCK) update("weight", "") }} />
    {/* Figma: "Chọn xong" hãng xe → mở tiếp Dòng xe. BrandSheet gọi onSelect rồi onClose, nên onClose giữ sheet "model". */}
    <BrandSheet open={sheet === "make"} value={form.make} initialQuery={demo?.sheet === "make" ? demo.query : undefined} onClose={() => setSheet(s => (s === "make" ? null : s))}
      onSelect={v => { if (v !== form.make) update("model", ""); update("make", v); setSheet("model") }} />
    <ModelSheet open={sheet === "model"} initialQuery={demo?.sheet === "model" ? demo.query : undefined} brand={brandLabel(form.make)} models={MODELS[form.make] ?? []} value={form.model} onClose={() => setSheet(null)} onSelect={v => update("model", v)} />
    <TermsSheet kind={sheet === "terms-rules" || sheet === "terms-privacy" ? sheet : null} onClose={() => setSheet(null)} />
    {/* PRD US11: flag tắt giữa luồng → chặn ở lần gọi API kế tiếp, báo bảo trì, giữ nháp. */}
    <Dialog open={maintenance} onClose={() => setMaintenance(false)} type="icon" iconType="warning" title="Tính năng đang bảo trì" description="Thông tin bạn đã nhập được lưu lại để tiếp tục khi tính năng hoạt động trở lại." primaryLabel="Đã hiểu" intent="action"
      footerProps={{ showSecondary: false, primaryProps: { onClick: () => { setMaintenance(false); host.go("/insurance?tab=products") } } }} />
    {pay && <InsurancePayment input={payment} initial={pay} outcome={demo?.outcome ?? "success"} lowBalance={demo?.lowBalance} detail={demo?.detail}
      onCancel={() => setPay(null)} onPaid={onPaid}
      onContract={id => host.go(`/insurance/contract/${id}`)} onHome={() => host.go("/insurance?tab=products")} />}
  </PhoneShell>
}

/* ── Field helpers ─────────────────────────────────────────────────────── */
function Field({ data, errors, update, k, label, ...rest }: { data: Form; errors: Errors; update: Update; k: keyof Form; label: string } & Omit<ComponentProps<typeof TextField>, "label" | "value" | "onChange" | "error">) {
  return <TextField id={`t-${k}`} label={label} aria-label={label} value={String(data[k] ?? "")} error={errors[k]} onChange={e => update(k, e.target.value as never)} {...rest} />
}

/* Trường chọn (Figma [VSP]TextField có chevron) mở BottomSheet: TextField chỉ đọc + trailing ArrowDown01. */
function PickField({ id, label, value, error, disabled, onOpen }: { id: string; label: string; value: string; error?: string; disabled?: boolean; onOpen: () => void }) {
  return <div className={cn("min-w-0", !disabled && "cursor-pointer")} onClick={() => !disabled && onOpen()}>
    <TextField id={`t-${id}`} label={label} aria-label={label} aria-haspopup="dialog" readOnly inputMode="none" value={value} error={error} disabled={disabled} className="cursor-pointer"
      trailingIcon={<Icon icon={ArrowDown01Icon} size={20} />} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen() } }} />
  </div>
}

/* Card "Mức trách nhiệm bảo hiểm tối đa" (Figma 31:5588) — NĐ 67/2023: tài sản xe máy 50tr, ô tô 100tr. */
const LIABILITY: Record<Product, readonly (readonly [string, string, string])[]> = {
  xe_may: [["Thiệt hại về người", "150.000.000đ", "/người/vụ việc"], ["Thiệt hại về tài sản", "50.000.000đ", "/vụ việc"]],
  o_to: [["Thiệt hại về người", "150.000.000đ", "/người/vụ việc"], ["Thiệt hại về tài sản", "100.000.000đ", "/vụ việc"]],
}

/* ── 1. Thông tin chủ xe (xe máy 1:14735 · ô tô 1:14874 · lỗi 4:28269) ─────────
   Figma: tự điền eKYC ví, sửa được để mua cho người/xe khác. Cùng 4 ô cho xe máy và ô tô. */
function OwnerStep({ product, form, errors, update }: { product: Product; form: Form; errors: Errors; update: Update }) {
  return <ScreenSection paddingTop={false} className="pt-[var(--vp-space-card-padding)]">
    <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
      <InformMessage hierarchy="primary" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Bạn có thể chỉnh sửa thông tin để mua bảo hiểm cho người/xe khác" />
      <Field data={form} errors={errors} update={update} k="name" label="Họ và tên chủ xe" autoComplete="name" />
      <Field data={form} errors={errors} update={update} k="phone" label="Số điện thoại" type="tel" inputMode="tel" autoComplete="tel" />
      <Field data={form} errors={errors} update={update} k="address" label="Địa chỉ" autoComplete="street-address" />
      <Field data={form} errors={errors} update={update} k="email" label="Email (không bắt buộc)" type="email" autoComplete="email" helpText="*GCN bảo hiểm sẽ được gửi đến địa chỉ email này" />
      <div className="rounded-[var(--vp-radius-card-compact)] bg-[var(--vp-color-background-surface-primary)] shadow-card pb-[var(--vp-space-stack-sm)]">
        <p className="[font-family:var(--vp-type-title-xs-family)] [font-size:var(--vp-type-title-xs-size)] [line-height:var(--vp-type-title-xs-line-height)] [font-weight:var(--vp-type-title-xs-weight)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)] px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-lg)]">Mức trách nhiệm bảo hiểm tối đa cho mỗi vụ việc như sau:</p>
        <ul className="px-[var(--vp-space-card-padding-compact)]">
          {LIABILITY[product].map(([label, value, unit]) => <li key={label} className="flex items-start gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-detail-stack)]">
            <Icon icon={SecurityCheckIcon} className="text-foreground-info" />
            <span className="flex-1 min-w-0 [font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] pt-[var(--vp-space-detail-gap)]">{label}</span>
            <span className="text-right"><span className="block [font-family:var(--vp-type-title-xs-family)] [font-size:var(--vp-type-title-xs-size)] [line-height:var(--vp-type-title-xs-line-height)] [font-weight:var(--vp-type-title-xs-weight)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)]">{value}</span><span className="block [font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{unit}</span></span>
          </li>)}
        </ul>
      </div>
    </div>
  </ScreenSection>
}

/* ── 2. Thông tin bảo hiểm (xe máy 4:26774 · ô tô 4:26777 · đã điền 1:14710 / 1:14850 · lỗi 4:31808 / 4:32093) ── */
function InsuranceStep({ product, form, errors, update, end, openSheet }: { product: Product; form: Form; errors: Errors; update: Update; end: string; openSheet: (s: Sheet) => void }) {
  const car = product === "o_to"
  const weightOn = form.purpose === TRUCK
  const years = PRODUCT[product].years
  return <>
    {/* Figma 1:14672 · 1:14809: 2 thẻ nhà cung cấp, thẻ đầu chọn sẵn. */}
    <ScreenSection title="Công ty bảo hiểm" paddingTop={false} className="pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-section-gap)]">
      <div role="radiogroup" aria-label="Công ty bảo hiểm" className="grid grid-cols-2 gap-[var(--vp-space-item-gap)]">
        {PROVIDERS.map(p => <SelectBox key={p.name} role="radio" aria-checked={form.provider === p.name} selected={form.provider === p.name} onClick={() => update("provider", p.name)} className="w-full p-[var(--vp-space-surface-inline-inset)] rounded-[var(--vp-radius-control-option)] gap-[var(--vp-space-inline-md)]">
          <PartnerMark name={p.name} />
          <span className="[font-family:var(--vp-type-title-xs-subtle-family)] [font-size:var(--vp-type-title-xs-subtle-size)] [line-height:var(--vp-type-title-xs-subtle-line-height)] [font-weight:var(--vp-type-title-xs-subtle-weight)] [letter-spacing:var(--vp-type-title-xs-subtle-letter-spacing)] text-center mt-[var(--vp-space-stack-sm)]">{p.name}</span>
        </SelectBox>)}
      </div>
    </ScreenSection>

    <ScreenSection title="Thông tin xe" className="pb-[var(--vp-space-section-gap)]">
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
        {!car && <div role="radiogroup" aria-label="Loại xe" className="vp-scroll-fade flex gap-[var(--vp-space-inline-md)] overflow-x-auto -mx-[var(--vp-space-screen-inset)] px-[var(--vp-space-screen-inset)] [scrollbar-width:none]">
          {MOTO_TYPES.map(t => <SelectBox key={t.id} role="radio" aria-checked={form.motoType === t.id} selected={form.motoType === t.id} onClick={() => update("motoType", t.id)} className="w-auto p-[var(--vp-space-surface-inline-inset)] ">
            <span className="[font-family:var(--vp-type-title-xs-family)] [font-size:var(--vp-type-title-xs-size)] [line-height:var(--vp-type-title-xs-line-height)] [font-weight:var(--vp-type-title-xs-weight)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)] whitespace-nowrap">{t.label}</span>
          </SelectBox>)}
        </div>}
        {car && <>
          <PickField id="purpose" label="Mục đích sử dụng xe" value={form.purpose} error={errors.purpose} onOpen={() => openSheet("purpose")} />
          <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)] items-start">
            {/* Figma 1:14822: "Field nào bên cung cấp bảo hiểm không yêu cầu thì disabled" — Trọng tải chỉ mở khi Mục đích = Xe tải. */}
            <TextField id="t-weight" label="Trọng tải" aria-label="Trọng tải (tấn)" inputMode="decimal" disabled={!weightOn} value={form.weight} error={errors.weight} helpText="0.5-50 tấn" onChange={e => update("weight", e.target.value.replace(",", "."))} />
            <Field data={form} errors={errors} update={update} k="seats" label="Số chỗ ngồi" inputMode="numeric" helpText="2-56 chỗ" />
          </div>
          <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)] items-start">
            <PickField id="make" label="Hãng xe" value={brandLabel(form.make)} error={errors.make} onOpen={() => openSheet("make")} />
            <PickField id="model" label="Dòng xe" value={form.model} error={errors.model} onOpen={() => openSheet(form.make ? "model" : "make")} />
          </div>
        </>}
        <Field data={form} errors={errors} update={update} k="plate" label="Biển số xe" autoCapitalize="characters" />
        <Field data={form} errors={errors} update={update} k="chassis" label="Số khung" autoCapitalize="characters" />
        <Field data={form} errors={errors} update={update} k="engine" label="Số máy" autoCapitalize="characters" />
        {/* Review 30/11: thiếu icon info + phải xanh dương → TextButton secondary (foreground-info) + leftIcon InformationCircle. */}
        <TextButton size="24" variant="secondary" leftIcon={<Icon icon={InformationCircleIcon} size={20} />} className="self-start" onClick={() => openSheet("specs")}>Cách tìm số khung, số máy</TextButton>
      </div>
    </ScreenSection>

    <ScreenSection title="Thời hạn bảo hiểm">
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
        <div role="radiogroup" aria-label="Thời hạn bảo hiểm" className="grid grid-cols-3 gap-[var(--vp-space-inline-md)]">
          {years.map(y => <SelectBox key={y} role="radio" aria-checked={form.years === y} selected={form.years === y} onClick={() => update("years", y)} className={cn("w-full p-[var(--vp-space-surface-inline-inset)] ", years.length === 1 && "col-span-3 w-1/2")}>
            <span className="[font-family:var(--vp-type-title-xs-subtle-family)] [font-size:var(--vp-type-title-xs-subtle-size)] [line-height:var(--vp-type-title-xs-subtle-line-height)] [font-weight:var(--vp-type-title-xs-subtle-weight)] [letter-spacing:var(--vp-type-title-xs-subtle-letter-spacing)]">{y} năm</span>
          </SelectBox>)}
        </div>
        <div className="relative">
          <TextField id="t-start" label="Ngày bắt đầu" value={showDate(form.start)} readOnly tabIndex={-1} aria-hidden trailingIcon={<Icon icon={Calendar03Icon} />} />
          {/* Native date picker overlays the visible field. */}
          <Input type="date" aria-label="Ngày bắt đầu" min={isoDate()} max={isoDate(60)} value={form.start} onChange={e => e.target.value && update("start", e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer" />
        </div>
        <ItemList><ItemListItem label="Ngày kết thúc" metadata={showDate(end)} /></ItemList>
      </div>
    </ScreenSection>
  </>
}

/* ── 3. Xác nhận thông tin + điều khoản (xe máy 1:14739 / 1:14740 · ô tô 1:14878 / 1:14879 · lỗi T&C 4:36588) — thứ tự dòng theo Figma ─ */
function ConfirmStep({ product, form, end, defaultOpen = false, onEditOwner, onEditVehicle }: { product: Product; form: Form; end: string; defaultOpen?: boolean; onEditOwner: () => void; onEditVehicle: () => void }) {
  const p = PRODUCT[product]
  const car = product === "o_to"
  /* Review 30/11 "thông tin gom lại click vào expand để hiện consent": chủ HĐ + xe gom một khối, mặc định thu gọn hẳn (tự rà 30/11: 2 dòng vẫn đẩy ô đồng ý thứ 2 xuống dưới thanh thanh toán)
     để 2 điều khoản hiện ngay trên màn; "Xem chi tiết" mở đủ thông tin. */
  const [open, setOpen] = useState(defaultOpen)
  /* review 01/12 v.aintn2 BH-tnds-confirm-moto "chế độ xem full như hình" (Figma yUGm59 52:10157): xem đầy đủ chia nhóm
     Thông tin chủ xe / Thông tin xe, mỗi nhóm có Chỉnh sửa — cùng khung Xác nhận Vật chất (vehicle-flow ConfirmStep). */
  const group = (title: string, onEdit: () => void) => <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] pt-[var(--vp-space-stack-md)]"><p className="vp-type-title-xs">{title}</p><TextButton size="20" variant="secondary" className="shrink-0" onClick={onEdit}>Chỉnh sửa</TextButton></div>
  return <>
    <ContractSummary title={p.title} provider={form.provider} status="pending" plan={`${form.years} năm`} period={`${showDate(form.start)} - ${showDate(end)}`} />
    {/* user 30/11 "làm card trong box để align text": cùng kiểu card tóm tắt HĐ ở trên (Card tone primary, inner 12) để chữ thẳng trục card */}
    <div className="mx-[var(--vp-space-screen-inset)] mt-[var(--vp-space-section-gap)] rounded-[var(--vp-radius-card-compact)] bg-background p-[var(--vp-space-card-padding-compact)]">
      <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]"><p className="vp-type-title-s">Thông tin chủ xe và xe</p><TextButton size="24" variant="secondary" className="shrink-0" onClick={() => setOpen(o => !o)}>{open ? "Thu gọn" : "Xem chi tiết"}</TextButton></div>
      {open && <div className="mt-[var(--vp-space-stack-sm)]">
        {group("Thông tin chủ xe", onEditOwner)}
        <InfoRow label="Họ và tên" value={form.name} />
        <InfoRow label="Số điện thoại" value={form.phone} />
        <InfoRow label="Email" value={form.email.trim() || NONE} />
        <InfoRow label="Địa chỉ" value={form.address} />
        {group("Thông tin xe", onEditVehicle)}
        <InfoRow label="Biển số xe" value={form.plate} />
        <InfoRow label="Số khung" value={form.chassis.trim() || NONE} />
        <InfoRow label="Số máy" value={form.engine.trim() || NONE} />
        {car ? <>
          <InfoRow label="Mục đích sử dụng xe" value={form.purpose} />
          <InfoRow label="Hãng xe" value={brandLabel(form.make)} />
          <InfoRow label="Dòng xe" value={form.model} />
          <InfoRow label="Trọng tải" value={form.weight ? `${form.weight} tấn` : NONE} />
          <InfoRow label="Số chỗ" value={`${form.seats} chỗ`} />
        </> : <InfoRow label="Loại xe" value={MOTO_TYPES.find(t => t.id === form.motoType)?.label ?? ""} />}
      </div>}
    </div>
  </>
}

/* PRD: "Người dùng có thể xem Quy tắc bảo hiểm và Quyền dữ liệu dưới dạng html" — nội dung html đối tác, dựng bằng typo DLS. */
const TERMS = {
  "terms-rules": { title: "Quy tắc bảo hiểm", body: [
    "Bảo hiểm bắt buộc trách nhiệm dân sự của chủ xe cơ giới thực hiện theo Nghị định 67/2023/NĐ-CP ngày 06/09/2023 của Chính phủ.",
    "Phạm vi bồi thường: thiệt hại về sức khoẻ, tính mạng và tài sản của bên thứ ba; thiệt hại về sức khoẻ, tính mạng của hành khách do xe cơ giới gây ra.",
    "Không bồi thường: hành vi cố ý gây thiệt hại; người lái xe không có giấy phép lái xe hợp lệ hoặc sử dụng rượu bia, chất kích thích; chiến tranh, khủng bố.",
    "Thời hạn bảo hiểm tối thiểu 01 năm, tối đa bằng thời hạn kiểm định an toàn kỹ thuật của xe (xe máy tối đa 03 năm).",
  ] },
  "terms-privacy": { title: "Chính sách quyền riêng tư", body: [
    "VinPay chia sẻ họ tên, số điện thoại, email, địa chỉ và thông tin xe của bạn cho đối tác bảo hiểm để phát hành hợp đồng và giấy chứng nhận.",
    "Dữ liệu chỉ dùng cho mục đích cung cấp bảo hiểm, giải quyết bồi thường và chăm sóc khách hàng theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.",
    "Bạn có quyền yêu cầu xem, chỉnh sửa hoặc rút lại sự đồng ý bằng cách liên hệ VinPay.",
  ] },
} as const

function TermsSheet({ kind, onClose }: { kind: keyof typeof TERMS | null; onClose: () => void }) {
  const t = kind ? TERMS[kind] : null
  return <BottomSheet open={!!t} onClose={onClose} title={t?.title ?? ""} onBack={onClose} closeIcon="x" className="max-w-[430px] bg-[var(--vp-color-background-surface-primary)]">
    <div className="flex flex-col gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)]">{t?.body.map(p => <p key={p} className="[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]">{p}</p>)}</div>
  </BottomSheet>
}
