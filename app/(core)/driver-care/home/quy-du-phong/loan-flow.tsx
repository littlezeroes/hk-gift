"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, Check, CalendarDays, Coins, X } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@core/components/_shadcn/select"
import { useDC } from "../../_ui"
import { INITIAL_DRAFT, LOAN_BASE, TERMS, QUESTIONS, money, repayment, type LoanDraft } from "./loan-model"
import s from "./loan.module.css"

export type LoanStep = "home" | "offer" | "information" | "confirm" | "contract" | "otp" | "success" | "no-offer" | "history" | "faq"
type Panel = "partner" | "warning" | "schedule" | "total" | "early" | null
const art = "/driver-care/loan/"
const STORAGE = "driver-care-loan-preview"
const benefits = [
  ["17eb7.f679e992b5.webp", "Chỉ cần CCCD"],
  ["0e218.5c2ec1fd55.webp", "Phê duyệt & giải ngân trong 3 phút"],
  ["b2ded.ede1d8a98d.webp", "Trả trước / tất toán bất kỳ lúc nào"],
  ["9b85e.e6e420ab27.webp", "Không yêu cầu mua bảo hiểm khoản vay"],
]
function Art({ file, size = 24, className = "" }: { file: string; size?: number; className?: string }) {
  return <img decoding="async" src={driverAsset(art + file)} alt="" width={size} height={size} className={className} />
}
function Provider() {
  return <div className={s.provider}><span>Được cung cấp bởi</span><img decoding="async" src={driverAsset(art + "ad512.1e98cd13ba.webp")} alt="TNEX" width={60} height={20} /></div>
}
function Card({ title, children }: { title: string; children: ReactNode }) {
  return <section className={s.formCard}><h2 className="typo-title-s">{title}</h2>{children}</section>
}
function Rows({ rows }: { rows: [string, string][] }) {
  return <dl className={s.rows}>{rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
}
function Choice({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return <div className={s.field}><Select value={value} onValueChange={onChange}><SelectTrigger aria-label={label} className="w-full h-[58px] rounded-14"><span className="min-w-0 flex flex-col gap-[var(--vp-space-detail-gap)]"><span className="typo-body-xs text-foreground-secondary">{label}</span><SelectValue /></span></SelectTrigger><SelectContent>{options.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></div>
}
function Progress({ current }: { current: number }) {
  return <ol className={s.progress} aria-label="Tiến trình đăng ký">{["Bổ sung thông tin", "Xác nhận thông tin", "Ký hợp đồng"].map((label, i) => <li key={label} aria-current={current === i ? "step" : undefined} data-completed={current > i}><span>{current > i ? <Check size={14} /> : i + 1}</span><p>{label}</p></li>)}</ol>
}

export function LoanFlow({ step }: { step: LoanStep }) {
  const router = useRouter()
  const { href, state } = useDC()
  const [draft, setDraft] = useState<LoanDraft>(INITIAL_DRAFT)
  const [loaded, setLoaded] = useState(false)
  const [panel, setPanel] = useState<Panel>(null)
  const [consent, setConsent] = useState(false)
  const [read, setRead] = useState(false)
  const [otp, setOtp] = useState("")
  const [seconds, setSeconds] = useState(128)
  const [notified, setNotified] = useState(false)
  const [question, setQuestion] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const termsRef = useRef<HTMLDivElement>(null)
  const contractEnd = useRef<HTMLDivElement>(null)
  const modalRef = useRef<HTMLButtonElement>(null)
  const go = (next: LoanStep | "intro") => router.push(href(LOAN_BASE + (next === "home" ? "" : "/" + next)))
  const update = <K extends keyof LoanDraft>(key: K, value: LoanDraft[K]) => setDraft(d => ({ ...d, [key]: value }))
  const zeroOffer = draft.amount <= 3000000
  const availableTerms = zeroOffer ? [1, 2, 3].map(months => ({ months, monthly: draft.amount / months, rate: "0" })) : TERMS
  const figures = repayment(draft)
  const chooseAmount = (amount: number) => setDraft(d => ({ ...d, amount, months: amount <= 3000000 ? (d.months <= 3 ? d.months : 1) : (d.months >= 12 ? d.months : 12) }))
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE) ?? "null")
      if (saved && typeof saved === "object") {
        const next = { ...INITIAL_DRAFT }
        for (const key of Object.keys(next) as (keyof LoanDraft)[]) {
          if (typeof saved[key] === typeof next[key]) Object.assign(next, { [key]: saved[key] })
        }
        next.amount = Math.min(80000000, Math.max(500000, next.amount))
        if (next.amount <= 3000000) next.months = [1, 2, 3].includes(next.months) ? next.months : 1
        else if (!TERMS.some(t => t.months === next.months)) next.months = 12
        setDraft(next)
      }
    } catch { /* A blocked or stale preview store uses the Figma defaults. */ }
    setLoaded(true)
  }, [])
  useEffect(() => { if (loaded) { try { sessionStorage.setItem(STORAGE, JSON.stringify(draft)) } catch {} } }, [draft, loaded])
  useEffect(() => {
    if (step !== "otp") return
    const timer = window.setInterval(() => setSeconds(n => Math.max(0, n - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [step])
  useEffect(() => {
    if (step !== "otp" || otp.length !== 6) return
    const timer = window.setTimeout(() => router.push(href(LOAN_BASE + "/success")), 350)
    return () => window.clearTimeout(timer)
    // This prototype accepts six digits locally; it never sends an OTP or loan application.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp, step])
  useEffect(() => {
    if (!panel) return
    const previous = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => modalRef.current?.focus(), 50)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanel(null)
      if (event.key === "Tab") {
        const items = Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"] button, [role="dialog"] a, [role="dialog"] input')).filter(el => !el.hasAttribute("disabled"))
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus() }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus() }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => { clearTimeout(timer); window.removeEventListener("keydown", onKey); previous?.focus() }
  }, [panel])

  const formStep = ["information", "confirm", "contract"].includes(step)
  const resultStep = step === "success" || step === "no-offer"
  const navStep = step === "home" || step === "history" || step === "faq"
  const back = () => {
    if (question !== null) { setQuestion(null); return }
    const previous: Partial<Record<LoanStep, LoanStep>> = { offer: "home", information: "offer", confirm: "information", contract: "confirm", otp: "contract", faq: "home", history: "home" }
    if (previous[step]) go(previous[step]!)
    else router.push(href("/driver-care/opt/h4"))
  }
  const titles: Partial<Record<LoanStep, string>> = { home: "Vay nhanh", offer: "Vay nhanh", information: "Đăng ký khoản vay", confirm: "Đăng ký khoản vay", contract: "Đăng ký khoản vay", history: "Lịch sử thanh toán", faq: "Câu hỏi thường gặp" }
  const contactValid = (name: string, phone: string) => name.trim().split(/\s+/).length >= 2 && /^0\d{9}$/.test(phone)
  const valid = Boolean(draft.street.trim()) && contactValid(draft.contact1, draft.phone1) && contactValid(draft.contact2, draft.phone2) && draft.phone1 !== draft.phone2
  const primary = (label: string, onClick: () => void, disabled = false) => <FixedBottom showHomeIndicator className={s.footer}><Button variant="primary" className="w-full" disabled={disabled} onClick={onClick}>{label}</Button></FixedBottom>

  return <main data-zero-offer={zeroOffer} data-loan-step={step} className={[s.screen, formStep ? s.formScreen : "", step === "home" || step === "offer" ? s.gradient : ""].join(" ")}>
    {step === "offer" && zeroOffer && <div className={s.promoArt} aria-hidden="true"><Art file="20942.5df1bc9871.webp" size={449} /><Art file="65422.227d1d4344.webp" size={484} /></div>}
    <header className={s.header}>
      <Header hostTypography title={resultStep ? undefined : titles[step]} className={s.navHeader}
        leading={!resultStep ? <Button variant="secondary" aria-label="Quay lại" className={s.iconButton} onClick={back}><ChevronLeft size={22} /></Button> : undefined}
        trailing={step === "offer" ? <Button variant="secondary" aria-label="Trợ giúp" className={s.iconButton} onClick={() => go("faq")}><Art file="help.svg" /></Button> : undefined} />
      {formStep && <Progress current={["information", "confirm", "contract"].indexOf(step)} />}
    </header>

    {step === "home" && <>
      <section className={s.hero}><div><h1>Vay dễ dàng<br />Nhận tiền nhanh</h1><p>Hạn mức đến 100 triệu</p></div><Art file="aefe1.62af3aea6e.webp" size={108} /></section>
      <section className={s.landingCard}>
        <div className={s.benefits}>{benefits.map(([file, label]) => <div key={file}><Art file={file} size={64} /><p>{label}</p></div>)}</div>
        <Button variant="primary" className="w-full mt-[var(--vp-space-stack-md)]" onClick={() => state === "no-offer" ? go("no-offer") : go("intro")}>Kiểm tra gói vay</Button>
        <Provider />
      </section>
      <section className={s.utilities}>
        <ItemListItem label="Lịch sử khoản vay" prefixType="icon" prefix={<Art file="history.svg" />} showChevron onPress={() => go("history")} />
        <ItemListItem label="Đối tác giải ngân" prefixType="icon" prefix={<Art file="963f7.svg" />} showChevron onPress={() => setPanel("partner")} />
        <ItemListItem label="Cảnh báo lừa đảo" prefixType="icon" prefix={<Art file="warning.svg" />} showChevron onPress={() => setPanel("warning")} />
      </section>
      <p className={s.disclaimer}>Khoản vay nhanh được cung cấp và chịu trách nhiệm bởi công ty tài chính TNEX. GSM là giải pháp nền tảng.</p>
    </>}

    {step === "offer" && <>
      <section className={s.amountSection}>
        <h1>{zeroOffer ? "Gói vay ưu đãi 0% lãi suất" : "Bạn muốn vay"}</h1><output htmlFor="loan-amount">{money(draft.amount)}</output>
        {zeroOffer && <p className={s.promoNote}>Dành riêng cho bạn</p>}
        <div className={s.ruler}>
          <Art file={zeroOffer ? "901de.b5c282421f.webp" : "cc48e.svg"} size={40} className={s.pointer} />
          <div className={s.ticks} aria-hidden="true">{Array.from({ length: 19 }, (_, i) => <i key={i} data-major={i % 3 === 0} />)}</div>
          <div className={s.rulerLabels} aria-hidden="true">{(zeroOffer ? [-2, -1, 0, 1, 5] : [-10, -5, 0, 5, 10]).map(n => <span key={n} data-selected={n === 0}>{Math.max(.5, Math.min(80, draft.amount / 1000000 + n))}tr</span>)}</div>
          <input id="loan-amount" aria-label="Số tiền muốn vay" type="range" min={500000} max={80000000} step={500000} value={draft.amount} onChange={e => chooseAmount(Number(e.target.value))} />
        </div>
        <div className={s.bounds}><Button variant="secondary" size="32" onClick={() => chooseAmount(zeroOffer ? 500000 : 3000000)}>{zeroOffer ? "500k" : <>3tr <span className="text-foreground-warning">lãi suất 0%</span></>}</Button><Button variant="secondary" size="32" onClick={() => chooseAmount(80000000)}>80tr <ChevronRight size={16} className="text-foreground-brand" /></Button></div>
      </section>
      <section className={s.plans}>
        <h2>Kế hoạch trả hàng tháng</h2>
        <div className={s.termScroller} ref={termsRef}>{availableTerms.map(term => <Button variant="secondary" key={term.months} aria-pressed={draft.months === term.months} className={s.term} onClick={() => update("months", term.months)}><span><strong>{money(zeroOffer ? Math.round(draft.amount / term.months) : Math.round(term.monthly * draft.amount / 45000000))}</strong><b>x{term.months} kỳ</b><small>Lãi {term.rate}%/tháng</small></span>{draft.months === term.months && <Check size={16} className={s.termCheck} />}</Button>)}</div>
        <div className={s.offerRows}>
          <ItemListItem label="Tổng dự kiến phải trả*" metadata={money(figures.total)} showChevron onPress={() => setPanel("total")} />
          <ItemListItem label="Lịch thanh toán dự kiến" prefixType="icon" prefix={<CalendarDays size={20} />} showChevron onPress={() => setPanel("schedule")} />
          {!zeroOffer && <ItemListItem label="Tiết kiệm khi tất toán sớm!" prefixType="icon" prefix={<Coins size={20} />} showChevron onPress={() => setPanel("early")} />}
        </div>
      </section>
      {primary("Mở khoản vay", () => go("information"))}
    </>}

    {step === "information" && <form id="loan-information" className={s.formContent} onSubmit={event => { event.preventDefault(); setSubmitted(true); if (valid) go("confirm") }}>
      <Card title="Thông tin khoản vay"><ItemListItem label={money(draft.amount) + " • " + draft.months + " tháng"} showChevron onPress={() => go("offer")} className="py-0" /></Card>
      <Card title="Thông tin nghề nghiệp">
        <Choice label="Nghề nghiệp" value={draft.occupation} options={["Công nhân", "Tài xế", "Nhân viên công ty", "Kinh doanh tự do"]} onChange={v => update("occupation", v)} />
        <Choice label="Thu nhập hàng tháng" value={draft.income} options={["Từ 5.000.000đ", "Từ 10.000.000đ", "Từ 20.000.000đ"]} onChange={v => update("income", v)} />
        <Choice label="Mục đích vay" value={draft.purpose} options={["Mua đồ dùng, trang thiết bị gia đình", "Mua phương tiện đi lại", "Chi tiêu cá nhân"]} onChange={v => update("purpose", v)} />
      </Card>
      <Card title="Địa chỉ cư trú hiện tại">
        <div className="flex justify-between items-center gap-[var(--vp-space-inline-lg)] typo-body-s"><span>Giống địa chỉ thường trú</span><Toggle aria-label="Giống địa chỉ thường trú" checked={draft.sameAddress} onChange={value => { setDraft(d => ({ ...d, sameAddress: value, ...(value ? { city: INITIAL_DRAFT.city, district: INITIAL_DRAFT.district, ward: INITIAL_DRAFT.ward, street: INITIAL_DRAFT.street } : {}) })) }} /></div>
        <p className="typo-body-s text-foreground-secondary">24 Nguyễn Văn Trỗi, Phường 17, Quận 1, Thành phố Hồ Chí Minh</p>
        {!draft.sameAddress && <>
          <Choice label="Tỉnh / Thành phố" value={draft.city} options={["Thành phố Hồ Chí Minh", "Thành phố Hà Nội"]} onChange={v => setDraft(d => ({ ...d, city: v, district: v.includes("Hà Nội") ? "Cầu Giấy" : "Quận 1", ward: v.includes("Hà Nội") ? "Dịch Vọng" : "Phường 17" }))} />
          <div className={s.twoFields}><Choice label="Quận / Huyện" value={draft.district} options={draft.city.includes("Hà Nội") ? ["Cầu Giấy", "Đống Đa"] : ["Quận 1", "Quận 3"]} onChange={v => setDraft(d => ({ ...d, district: v, ward: v === "Đống Đa" ? "Láng" : v === "Cầu Giấy" ? "Dịch Vọng" : "Phường 17" }))} /><Choice label="Phường / Xã" value={draft.ward} options={draft.district === "Cầu Giấy" ? ["Dịch Vọng"] : draft.district === "Đống Đa" ? ["Láng"] : ["Phường 17", "Phường 1"]} onChange={v => update("ward", v)} /></div>
          <TextField label="Địa chỉ cụ thể" aria-label="Địa chỉ cụ thể" value={draft.street} onChange={e => update("street", e.target.value)} error={submitted && !draft.street.trim() ? "Vui lòng nhập địa chỉ" : undefined} />
        </>}
      </Card>
      <Card title="Tài khoản nhận giải ngân"><Choice label="Tài khoản nhận tiền" value={draft.bank} options={["VinPay", "Techcombank"]} onChange={v => update("bank", v)} /></Card>
      <Card title="Thông tin người liên hệ">
        <p className={s.info}>Thông tin này được dùng để liên hệ chỉ khi khoản vay gặp vấn đề cần giải quyết. Dữ liệu được bảo mật theo quy định.</p>
        {([1, 2] as const).map(n => {
          const name = n === 1 ? "contact1" : "contact2"; const phone = n === 1 ? "phone1" : "phone2"; const relation = n === 1 ? "relation1" : "relation2"
          return <div className={s.contact} key={n}><TextField label={"Họ và tên người liên hệ khẩn cấp " + n} aria-label={"Họ và tên người tham chiếu " + n} value={draft[name]} onChange={e => update(name, e.target.value)} error={submitted && draft[name].trim().split(/\s+/).length < 2 ? "Vui lòng nhập đầy đủ họ tên" : undefined} /><div className={s.twoFields}><Choice label={"Mối quan hệ " + n} value={draft[relation]} options={["Bố/Mẹ", "Vợ/Chồng", "Anh/Chị/Em", "Bạn bè"]} onChange={v => update(relation, v)} /><TextField label="Số điện thoại" aria-label={"Số điện thoại người tham chiếu " + n} inputMode="tel" value={draft[phone]} maxLength={10} onChange={e => update(phone, e.target.value.replace(/\D/g, ""))} error={submitted && !/^0\d{9}$/.test(draft[phone]) ? "Nhập số điện thoại 10 chữ số" : undefined} /></div></div>
        })}
        {submitted && draft.phone1 && draft.phone1 === draft.phone2 && <p role="alert" className="typo-body-s text-foreground-danger">Hai người tham chiếu cần có số điện thoại khác nhau.</p>}
      </Card>
      <FixedBottom showHomeIndicator className={s.footer}><Button variant="primary" type="submit" className="w-full">Tiếp tục</Button></FixedBottom>
    </form>}

    {step === "confirm" && <>
      <div className={s.formContent}>
        <Card title="Thông tin khoản vay"><Rows rows={[["Số tiền vay", money(draft.amount)], ["Thời hạn vay", draft.months + " tháng"], ["Tổng lãi dự kiến", money(figures.total - draft.amount)], ["Lãi suất", figures.rate + "%/tháng"], ["Thanh toán hàng tháng", money(figures.monthly)], ["Ngày thanh toán đầu tiên", "12/08/2026"], ["Tổng tiền phải trả", money(figures.total)]]} /></Card>
        <Card title="Thông tin cá nhân"><Rows rows={[["Họ và tên", "NGUYỄN VĂN A"], ["Số điện thoại", "0987654321"], ["Giới tính", "Nam"], ["Ngày sinh", "12/12/2000"], ["Số căn cước công dân", "079079079079"], ["Số CMND cũ", "079777999"], ["Ngày cấp", "10/10/2025"], ["Ngày hết hạn", "12/12/2040"], ["Nơi cấp", "Bộ Công An"], ["Địa chỉ thường trú", "24 Nguyễn Văn Trỗi, Phường 17, Quận 1, Thành phố Hồ Chí Minh"], ["Địa chỉ cư trú hiện tại", [draft.street, draft.ward, draft.district, draft.city].join(", ")]]} /></Card>
        <Card title="Thông tin nghề nghiệp"><Rows rows={[["Mục đích vay", draft.purpose], ["Nghề nghiệp", draft.occupation], ["Thu nhập hàng tháng", draft.income]]} /></Card>
        <Card title="Tài khoản nhận giải ngân"><Rows rows={[["Ngân hàng / Ví", draft.bank], ["Số tài khoản", "0123456789"], ["Tên chủ tài khoản", "NGUYỄN VĂN A"]]} /></Card>
        <Card title="Thông tin người tham chiếu">{([1, 2] as const).map(n => <div key={n}><h3 className="typo-title-xs mb-[var(--vp-space-stack-md)]">Người tham chiếu {n}</h3><Rows rows={[["Họ và tên", draft[n === 1 ? "contact1" : "contact2"] || "—"], ["Mối quan hệ", draft[n === 1 ? "relation1" : "relation2"]], ["Số điện thoại", draft[n === 1 ? "phone1" : "phone2"] || "—"]]} /></div>)}</Card>
      </div>
      {primary("Xác nhận thông tin", () => go("contract"))}
    </>}

    {step === "contract" && <>
      <section className={s.contract}><div className={s.contractPaper}>HTML<div ref={contractEnd} /></div></section>
      <FixedBottom showHomeIndicator className={s.footer}>
        {!read && <Button variant="secondary" size="32" className="w-full mb-[var(--vp-space-stack-md)]" onClick={() => { contractEnd.current?.scrollIntoView({ behavior: "smooth" }); setRead(true) }}>Bấm để cuộn xuống</Button>}
        <div className={s.consent}><Checkbox id="loan-contract-consent" checked={consent} disabled={!read} onChange={setConsent} /><div><label htmlFor="loan-contract-consent">Tôi đã đọc, hiểu rõ và đồng ý với:</label><ul><li>Hợp đồng tín dụng với công ty tài chính TNEX.</li><li>Điều khoản và điều kiện về bảo vệ, xử lý dữ liệu cá nhân của tôi và người tham chiếu.</li></ul></div></div>
        <Button variant="primary" className="w-full" disabled={!read || !consent} onClick={() => go("otp")}>Xác nhận và ký hợp đồng</Button>
      </FixedBottom>
    </>}

    {step === "otp" && <>
      <section className={s.otp}><h1>Nhập mã OTP</h1><p>Vui lòng nhập mã OTP được gửi đến <b>0327724959</b></p><PinInput length={6} value={otp} onChange={setOtp} className={s.pin} /><Button variant="secondary" className={s.textButton} disabled={seconds > 0} onClick={() => { setSeconds(128); setOtp("") }}>{seconds > 0 ? "Gửi lại mã (" + seconds + "s)" : "Gửi lại mã"}</Button></section>
      <FixedBottom showHomeIndicator className={[s.footer, s.keyboard].join(" ")}><KeypadIOS onPress={digit => setOtp(v => (v + digit).slice(0, 6))} onDel={() => setOtp(v => v.slice(0, -1))} /></FixedBottom>
    </>}

    {resultStep && <>
      <section className={s.result}><Art file={step === "success" ? "e63e0.b321ed2b7e.webp" : "07ec9.d89e83ed8c.webp"} size={160} /><h1>{step === "success" ? "Duyệt thành công" : "Rất tiếc, bạn chưa có gói vay phù hợp lúc này"}</h1>{step === "success" ? <><strong>{money(draft.amount)}</strong><p>Khoản vay của bạn đã được phê duyệt.<br />Tiền sẽ được chuyển vào tài khoản nhận giải ngân.</p><Provider /></> : <p>Chúng tôi sẽ thông báo khi có gói vay phù hợp dành cho bạn.</p>}</section>
      {step === "success" ? primary("Về trang chủ", () => router.push(href("/driver-care/opt/h4"))) : <FixedBottom showHomeIndicator className={s.footer}><Button variant="primary" className="w-full" aria-pressed={notified} onClick={() => setNotified(v => !v)}>{notified ? "Tắt thông báo" : "Nhận thông báo"}</Button><Button variant="secondary" className="w-full mt-[var(--vp-space-stack-md)]" onClick={() => go("home")}>Đóng</Button></FixedBottom>}
    </>}

    {step === "history" && <section className={s.history}>{["08", "07"].map((month, i) => <div key={month}><h2>Tháng {month}/2026</h2><ItemListItem prefixType="avatar" label="Nhận tiền Vay nhanh" subtitle={"12/" + month + "/2026 • 10:30"} prefix={<Art file="63c1f.859f3dae31.webp" size={44} />} metadata="+3.000.000đ" subMetadata={i ? "Thất bại" : "Thành công"} className={i ? s.failed : s.paid} /></div>)}</section>}
    {step === "faq" && <section className={s.faq}>{question === null ? QUESTIONS.map((q, i) => <ItemListItem key={q} label={q} showChevron onPress={() => setQuestion(i)} />) : <><h1>{QUESTIONS[question]}</h1><p>Nội dung giải đáp đang được cập nhật trong bản thiết kế. Bạn có thể liên hệ TNEX qua tổng đài 1900 6954 để được hỗ trợ.</p><Button variant="secondary" onClick={() => setPanel("partner")}>Thông tin đối tác</Button></>}</section>}

    {navStep && <><FixedBottom showHomeIndicator className={[s.footer, s.indicatorOnly].join(" ")} /><GlassBar className={s.glass} activeItem={step} onItemChange={v => go(v as LoanStep)} items={[{ label: "Vay nhanh", value: "home", icon: <Art file="61f7b.svg" size={20} /> }, { label: "Lịch sử", value: "history", icon: <Art file="d1a17.svg" size={20} /> }, { label: "Trợ giúp", value: "faq", icon: <Art file="b699e.svg" size={20} /> }]} /></>}

    <BottomSheet open={panel !== null} onClose={() => setPanel(null)} title={panel === "schedule" ? "Lịch thanh toán dự kiến" : panel === "total" ? "Tổng dự kiến phải trả" : panel === "early" ? "Tiết kiệm khi tất toán sớm!" : ""} headerRight={<Button ref={modalRef} variant="secondary" aria-label="Đóng chi tiết" className={s.iconButton} onClick={() => setPanel(null)}><X size={24} /></Button>} className={s.sheet}>
      {panel === "partner" && <div className={s.sheetContent}><Art file="d62e7.8f9f8287fa.webp" size={80} /><h2>Đối tác giải ngân</h2><p>Là Công ty Tài chính TNHH MTV TNEX (TNEX Finance), công ty được cấp phép và hoạt động theo luật các tổ chức tín dụng tại Việt Nam.</p><div className={s.partnerContacts}>{[["Địa chỉ", "Tầng 20, Tòa nhà số 54A Nguyễn Chí Thanh, phường Láng, Hà Nội."], ["Tổng đài CSKH", "19006954"], ["Website", "https://tnexfinance.com.vn/"]].map(([label, value], i) => <ItemListItem prefixType="avatar" key={label} label={label} sublabel={value} prefix={<span className={s.partnerSprite} data-icon={i}><Art file="3c479.9022a07274.webp" size={160} /></span>} className="[&>div:first-child]:bg-transparent [&>div:first-child]:rounded-none [&>div:first-child]:size-[32px] [&_p]:whitespace-normal" />)}</div></div>}
      {panel === "warning" && <div className={s.sheetContent}><Art file="f5ebc.988132cc4d.webp" size={100} /><h2>Cảnh báo lừa đảo</h2><p>Để đảm bảo quyền lợi của mình, bạn cần đặc biệt lưu ý:</p><ul><li>Chỉ tải ứng dụng chính thức từ CH Play (Android) hoặc App Store (iOS).</li><li>Không cung cấp thông tin cá nhân hoặc mã OTP cho bất kỳ ai qua mạng xã hội, điện thoại, ứng dụng lạ hoặc đường link không rõ nguồn gốc.</li><li>Không chuyển bất kỳ khoản phí nào để được giải ngân hoặc xét duyệt hồ sơ dưới bất kỳ hình thức nào.</li><li>Kiểm tra kỹ tên công ty cho vay trước khi thực hiện giao dịch.</li><li>Khi nghi ngờ có dấu hiệu lừa đảo, hãy liên hệ hotline 19006954 của TNEX Finance để được tư vấn và hỗ trợ kịp thời.</li></ul></div>}
      {panel === "schedule" && <><div className={s.schedule}><table><thead><tr><th>Kỳ</th><th>Ngày đến hạn</th><th>Dư nợ</th></tr></thead><tbody>{Array.from({ length: draft.months }, (_, i) => <tr key={i}><td>{String(i + 1).padStart(2, "0")}</td><td>{new Date(2026, 7 + i, 12).toLocaleDateString("vi-VN")}</td><td>{money(figures.monthly)}</td></tr>)}</tbody></table></div><p className="typo-body-xs text-foreground-secondary py-[var(--vp-space-stack-lg)]">Lịch thanh toán dự kiến. Số liệu trong bản xem trước dùng để minh họa giao diện.</p></>}
      {panel === "total" && <Rows rows={[["Số tiền vay", money(draft.amount)], ["Tổng lãi dự kiến", money(figures.total - draft.amount)], ["Tổng dự kiến phải trả", money(figures.total)]]} />}
      {panel === "early" && <div className={s.sheetContent}><p>Nếu tất toán sớm sau khi giải ngân, số tiền thanh toán sẽ được tính theo thời điểm tất toán và điều kiện trong hợp đồng.</p><p className="text-foreground-secondary">Chi tiết phí tất toán sẽ hiển thị trước khi bạn xác nhận thanh toán.</p></div>}
      <Button variant="primary" className="w-full mt-[var(--vp-space-section-gap)]" onClick={() => setPanel(null)}>{panel === "schedule" ? "Đóng" : "Đã hiểu"}</Button>
    </BottomSheet>
  </main>
}
