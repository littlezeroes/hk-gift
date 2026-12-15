"use client"

/*
 * Cash Loan · Đăng ký khoản vay · Bước 1 "Bổ sung thông tin"
 * Figma mVajVpHwBLc8e54qVQQFkD — 64:215996 / 64:215406 (form tổng), 64:214882 (Thông tin khoản vay),
 * 64:214886 (Thông tin nghề nghiệp), 64:214748 (Thông tin người liên hệ khẩn cấp).
 * Một màn form dài: Thông tin khoản vay → Nghề nghiệp → Địa chỉ hiện tại → Tài khoản nhận tiền → Người liên hệ.
 * Địa chỉ + Tài khoản chi tiết do nhóm bo-sung-2 dựng (link ra ngoài).
 * Pixel-perfect theo Figma (gutter 10px, card radius 16px, fixedBottom px 22px) — ngoại lệ spacing chỉ cho flow này.
 * Màn tổng: "Tiếp tục" để cuối form, không sticky (ghi chú Figma). Các frame chi tiết (nghề nghiệp / liên hệ) vẽ CTA dính đáy.
 */

import { useEffect, useRef, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowLeft01Icon, ArrowLeft02Icon, Cancel01Icon, Contact01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { cn } from "@core/lib/utils"
import { useDC } from "../../_ui"
import { FormNumberPad } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"


const OUT = {
  back: "/driver-care/vay-nhanh/gioi-thieu/offering",
  diaChi: "/driver-care/vay-nhanh/bo-sung-2/dia-chi",
  taiKhoan: "/driver-care/vay-nhanh/bo-sung-2/tai-khoan",
  xacNhan: "/driver-care/vay-nhanh/hop-dong/xac-nhan",
}
const STORE = "vay-nhanh-bo-sung-1"

const OPTIONS = {
  job: ["Công chức nhà nước", "Công nhân", "Nhân viên công ty", "Kinh doanh tự do", "Sinh viên", "Hưu trí", "Khác"],
  position: ["Quản lý cấp cao", "Trưởng phòng/Giám sát", "Nhân viên", "Thực tập sinh/Khác"],
  purpose: ["Mua phương tiện đi lại", "Mua đồ dùng, trang thiết bị gia đình", "Chi phí học tập", "Chi phí khám, chữa bệnh", "Chi phí du lịch, văn hóa", "Chi phí thể dục, thể thao", "Chi phí sửa chữa nhà ở"],
  relation: ["Bố/Mẹ", "Vợ/Chồng", "Anh/Chị/Em", "Bạn bè/Đồng nghiệp"],
}
const SHEET_TITLE = { job: "Nghề nghiệp", position: "Chức vụ", purpose: "Mục đích vay", relation1: "Mối quan hệ", relation2: "Mối quan hệ" }

type Draft = {
  job: string; position: string; income: string; purpose: string
  sameAddress: boolean; accountDone: boolean
  name1: string; relation1: string; phone1: string
  name2: string; relation2: string; phone2: string
}
type SheetKey = keyof typeof SHEET_TITLE
type KeyField = "income" | "phone1" | "phone2"

const EMPTY: Draft = {
  job: "Công nhân", position: "Nhân viên", income: "", purpose: "Mua đồ dùng, trang thiết bị gia đình",
  sameAddress: true, accountDone: false,
  name1: "", relation1: "", phone1: "", name2: "", relation2: "", phone2: "",
}
const FILLED_CONTACTS = { name1: "Nguyễn Văn B", relation1: "Bố/Mẹ", phone1: "0123456789", name2: "Nguyễn Thị C", relation2: "Bố/Mẹ", phone2: "0123456789" }
/** Frame chi tiết Figma vẽ trên nền 64:215406: tắt "Giống địa chỉ thường trú", địa chỉ đã nhập. */
const DETAIL = { sameAddress: false }
const PRESET: Record<string, Partial<Draft>> = {
  partial: { ...DETAIL },
  done: { income: "2", accountDone: true, ...FILLED_CONTACTS },
  "thu-nhap-typing": { ...DETAIL, income: "2" },
  "thu-nhap-filled": { ...DETAIL, income: "2" },
  "sdt-focus": { ...DETAIL, income: "2", accountDone: true, name1: "Nguyễn Văn B", relation1: "Bố/Mẹ" },
  "danh-ba": { ...DETAIL, income: "2", accountDone: true, name1: "Nguyễn Văn B", relation1: "Bố/Mẹ" },
  "ten-focus": { ...DETAIL, income: "2", accountDone: true },
  filled: { ...DETAIL, income: "2", accountDone: true, ...FILLED_CONTACTS },
  "error-lien-he": { ...DETAIL, income: "2", accountDone: true },
}
/** Vị trí cuộn của từng frame Figma: [phần tử, toạ độ y mép trên trong viewport 844]. */
const SCROLL: Record<string, [string, number]> = {
  "thu-nhap-focus": ["job", 174], "thu-nhap-typing": ["job", 174], "thu-nhap-filled": ["section:nghe", 85], error: ["job", 174],
  "lien-he": ["section:lienhe", 291], "ten-focus": ["section:lienhe", 163], "sdt-focus": ["section:lienhe", 163], "danh-ba": ["section:lienhe", 163],
  "error-lien-he": ["section:lienhe", 184], filled: ["section:account", 163],
}

/** Thu nhập: user chỉ nhập số triệu, app tự thêm ".000.000" (ghi chú Figma). */
const incomeText = (millions: string) => (millions ? Number(millions).toLocaleString("vi-VN") + ".000.000" : "")

function Icon({ icon, size = 24, className }: { icon: IconSvgElement; size?: number; className?: string }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} color="currentColor" className={cn("shrink-0", className)} />
}

export type FormFocus = "tong" | "nghe-nghiep" | "lien-he"

export function BoSungForm({ focus = "tong" }: { focus?: FormFocus }) {
  const router = useRouter()
  const { href, state } = useDC()
  const detail = focus !== "tong"
  const [draft, setDraft] = useState<Draft>(() => ({ ...EMPTY, ...(detail ? DETAIL : {}), ...(PRESET[state] ?? {}) }))
  const [loanOpen, setLoanOpen] = useState(state === "loan-expanded")
  const [submitted, setSubmitted] = useState(state === "error" || state === "error-lien-he")
  const [sheet, setSheet] = useState<SheetKey | null>(
    state === "sheet-nghe-nghiep" ? "job" : state === "sheet-chuc-vu" ? "position" : state === "sheet-muc-dich" ? "purpose" : state === "sheet-quan-he" ? "relation1" : null,
  )
  const [keypad, setKeypad] = useState<KeyField | null>(
    state === "thu-nhap-focus" || state === "thu-nhap-typing" ? "income" : state === "sdt-focus" ? "phone1" : null,
  )
  const [contactsDialog, setContactsDialog] = useState(state === "danh-ba")
  const refs = useRef<Record<string, HTMLElement | null>>({})

  // Giữ dữ liệu khi đi sang form Địa chỉ / Tài khoản (bo-sung-2) rồi quay lại — chỉ khi không xem state cố định.
  useEffect(() => {
    if (state !== "default") return
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null")
      if (saved && typeof saved === "object") setDraft(d => ({ ...d, ...saved }))
    } catch { /* preview store unavailable */ }
  }, [state])
  useEffect(() => {
    if (state !== "default") return
    try { sessionStorage.setItem(STORE, JSON.stringify(draft)) } catch { /* ignore */ }
  }, [draft, state])

  const scrollTo = (key: string, y: number, smooth = false) => {
    const el = refs.current[key]
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - y, behavior: smooth ? "smooth" : "auto" })
  }
  // Frame chi tiết = cùng form đã cuộn tới khối tương ứng.
  useEffect(() => {
    const target = SCROLL[state] ?? (state === "default" && focus === "lien-he" ? SCROLL["lien-he"] : null)
    if (target) scrollTo(...target)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft(d => ({ ...d, [key]: value }))
  const required = (key: keyof Draft) => (submitted && !draft[key] ? "Thông tin bắt buộc" : undefined)
  const submit = () => {
    setSubmitted(true)
    const keys: (keyof Draft)[] = ["job", "position", "income", "purpose", "accountDone", "name1", "relation1", "phone1", "name2", "relation2", "phone2"]
    const first = keys.find(k => !draft[k])
    if (!first) { router.push(href(OUT.xacNhan)); return }
    scrollTo(first, 174, true)
  }
  const goOut = (path: string, flag?: "accountDone") => {
    if (flag) set(flag, true)
    try { sessionStorage.setItem(STORE, JSON.stringify(flag ? { ...draft, [flag]: true } : draft)) } catch { /* ignore */ }
    router.push(href(path))
  }
  const pressKey = (digit: string) => {
    if (!keypad) return
    if (keypad === "income") set("income", (draft.income + digit).replace(/^0+/, "").slice(0, 4))
    else set(keypad, (draft[keypad] + digit).slice(0, 10))
  }
  const reg = (key: string) => (el: HTMLElement | null) => { refs.current[key] = el }

  const cta = <Button variant="primary" className="w-full" onClick={submit}>Tiếp tục</Button>

  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-secondary text-foreground flex flex-col">
    {/* [Modify] Header — 44 status + 56 nav + 72 stepper = 172 */}
    <div className="sticky top-0 z-20 bg-background">
      <Header hostTypography
        title="Đăng ký khoản vay"
        className="[&_p.typo-title-m]:mx-auto"
        leading={<button type="button" aria-label="Quay lại" className="-ml-[var(--vp-space-detail-gap)] flex size-[44px] items-center justify-center text-foreground" onClick={() => router.push(href(OUT.back))}>
          <Icon icon={detail ? ArrowLeft01Icon : ArrowLeft02Icon} />
        </button>}
        trailing={<span className="block size-[44px]" aria-hidden="true" />}
      />
      <Stepper current={0} />
    </div>

    <div className={cn("flex-1 flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-surface-block-inset)] pt-[var(--vp-space-card-padding-compact)] pb-[var(--vp-space-card-padding-compact)]", detail && "pb-[var(--vp-layout-clearance-tabbar)]", keypad && "pb-[var(--vp-layout-clearance-loan-number-pad)]")}>
      {/* Thông tin khoản vay — mặc định thu gọn (64:214882) */}
      <Card>
        <button type="button" aria-expanded={loanOpen} onClick={() => setLoanOpen(v => !v)} className="flex w-full items-start gap-[var(--vp-space-inline-md)] text-left">
          <span className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-xs)]">
            <span className="typo-title-s">Thông tin khoản vay</span>
            <span className="typo-body-s text-foreground-secondary">12.000.000đ • 6 tháng</span>
          </span>
          <Icon icon={ArrowDown01Icon} size={20} className={cn("text-foreground-tertiary transition-transform", loanOpen && "rotate-180")} />
        </button>
        {loanOpen && <dl className="flex flex-col gap-[var(--vp-space-stack-md)]">
          {[["Lãi suất (2,7%/tháng)", "1.996.800đ"], ["Tạm tính phải trả mỗi tháng", "2.342.800đ"], ["Ngày bắt đầu trả", "12/08/2026"], ["Tổng dự kiến phải trả", "14.056.800đ"]].map(([k, v]) =>
            <div key={k} className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]"><dt className="typo-body-s">{k}</dt><dd className="typo-title-xs">{v}</dd></div>)}
        </dl>}
      </Card>

      {/* Thông tin nghề nghiệp (64:214886) */}
      <Card title="Thông tin nghề nghiệp" sectionRef={reg("section:nghe")}>
        <SelectField fieldRef={reg("job")} label="Nghề nghiệp" value={draft.job} error={required("job")} onOpen={() => setSheet("job")} />
        <SelectField fieldRef={reg("position")} label="Chức vụ" value={draft.position} error={required("position")} onOpen={() => setSheet("position")} />
        <div ref={reg("income")} onClick={() => setKeypad("income")}>
          <TextField label="Thu nhập" inputMode="none" placeholder=".000.000" value={incomeText(draft.income)}
            autoFocus={keypad === "income"} readOnly error={required("income")} />
        </div>
        <SelectField fieldRef={reg("purpose")} label="Mục đích vay" value={draft.purpose} error={required("purpose")} onOpen={() => setSheet("purpose")} />
      </Card>

      {/* Địa chỉ hiện tại — chi tiết ở bo-sung-2 */}
      <Card title="Địa chỉ hiện tại">
        <div className="flex items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-list-group)] bg-sub-primary px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-stack-md)]">
          <div className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-xs)]">
            <p className="typo-title-xs-subtle">Giống địa chỉ thường trú</p>
            <p className="typo-body-xs text-foreground-secondary">24 Nguyễn Văn Trỗi, Phường 17, Quận 1,<br />TP. Hồ Chí Minh</p>
          </div>
          <Toggle aria-label="Giống địa chỉ thường trú" checked={draft.sameAddress} onChange={on => on ? set("sameAddress", true) : goOut(OUT.diaChi)} />
        </div>
        {!draft.sameAddress && <>
          <SelectField label="Tỉnh / Thành phố" value="Hồ Chí Minh" onOpen={() => goOut(OUT.diaChi)} />
          <SelectField label="Phường / Xã" value="Phường 17" onOpen={() => goOut(OUT.diaChi)} />
          <SelectField label="Số nhà, tên đường" value="24 Nguyễn Văn Trỗi" hideChevron onOpen={() => goOut(OUT.diaChi)} />
        </>}
      </Card>

      {/* Tài khoản nhận tiền — chi tiết ở bo-sung-2 */}
      {draft.accountDone
        ? <Card title="Phương thức giải ngân" sectionRef={reg("section:account")}>
            <SelectField label="Phương thức giải ngân" value="VinPay" onOpen={() => goOut(OUT.taiKhoan, "accountDone")} />
          </Card>
        : <section ref={reg("section:account")} className="flex flex-col gap-[var(--vp-space-stack-xs)] rounded-[var(--vp-radius-card-compact)] bg-background px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-sm)]">
            <h2 className="typo-title-s">Tài khoản nhận tiền</h2>
            <div className="flex flex-col gap-[var(--vp-space-stack-md)] py-[var(--vp-space-stack-xs)]">
              <SelectField fieldRef={reg("accountDone")} label="Chọn ngân hàng" value="" error={required("accountDone")} onOpen={() => goOut(OUT.taiKhoan, "accountDone")} />
              <SelectField label="Số tài khoản" value="" hideChevron error={required("accountDone")} onOpen={() => goOut(OUT.taiKhoan, "accountDone")} />
            </div>
          </section>}

      {/* Thông tin người liên hệ khẩn cấp (64:214748) */}
      <Card title="Thông tin người liên hệ" sectionRef={reg("section:lienhe")}>
        <InformMessage hierarchy="primary" className="rounded-[var(--vp-radius-card-compact)]" icon={<Icon icon={InformationCircleIcon} size={20} />}
          body="Thông tin này được dùng để liên hệ chỉ khi khoản vay gặp vấn đề cần giải quyết. Dữ liệu được bảo mật theo quy định." />
        <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">
          {([1, 2] as const).map(n => {
            const name = `name${n}` as const, relation = `relation${n}` as const, phone = `phone${n}` as const
            return <div key={n} className="contents">
              {n === 2 && <Divider />}
              <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
                <div ref={reg(name)}>
                  <TextField label={`Họ và tên người liên hệ khẩn cấp ${n}`} value={draft[name]} autoFocus={state === "ten-focus" && n === 1}
                    onChange={e => set(name, e.target.value)} error={required(name)} />
                </div>
                <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)] items-start">
                  <SelectField fieldRef={reg(relation)} label="Mối quan hệ" value={draft[relation]} error={required(relation)} onOpen={() => setSheet(relation)} />
                  <div ref={reg(phone)} onClick={() => setKeypad(phone)} className="[&_label]:whitespace-nowrap">
                    <TextField label="Số điện thoại" inputMode="none" readOnly value={draft[phone]} autoFocus={keypad === phone} error={required(phone)}
                      trailingIcon={<button type="button" aria-label="Chọn từ danh bạ" onClick={e => { e.stopPropagation(); setContactsDialog(true) }} className="text-foreground"><Icon icon={Contact01Icon} /></button>} />
                  </div>
                </div>
              </div>
            </div>
          })}
        </div>
      </Card>
    </div>

    {keypad
      ? <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[var(--vp-layout-screen-width)]"><FormNumberPad doneLabel="Xong" onPress={pressKey} onDone={() => setKeypad(null)} /></div>
      : <FixedBottom showHomeIndicator className={cn("px-[var(--vp-space-screen-inset)] max-w-[390px] mx-auto", !detail && "static")}>{cta}</FixedBottom>}

    <BottomSheet open={sheet !== null} onClose={() => setSheet(null)} title={sheet ? SHEET_TITLE[sheet] : ""} className="relative max-w-[390px] [&>div:first-child>div]:px-[var(--vp-space-screen-inset)] [&>div:nth-child(2)]:px-[var(--vp-space-screen-inset)] [&>div:nth-child(2)]:pb-[var(--vp-space-card-padding-spacious)]">
      <button type="button" aria-label="Đóng" onClick={() => setSheet(null)} className="absolute left-[var(--vp-space-screen-inset)] top-[var(--vp-space-section-gap)] text-foreground"><Icon icon={Cancel01Icon} /></button>
      {sheet && <ul className="flex flex-col">
        {OPTIONS[sheet === "relation1" || sheet === "relation2" ? "relation" : sheet].map(opt => {
          const checked = draft[sheet] === opt
          return <li key={opt}>
            <button type="button" onClick={() => { set(sheet, opt); setSheet(null) }} className="flex w-full items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)] text-left">
              <span className="flex-1 typo-body-m">{opt}</span>
              <Radio checked={checked} aria-label={opt} className="pointer-events-none" />
            </button>
          </li>
        })}
      </ul>}
    </BottomSheet>

    {contactsDialog && <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay px-[var(--vp-space-card-padding)]" onClick={() => setContactsDialog(false)}>
      <div role="dialog" aria-modal="true" aria-labelledby="danh-ba-title" className="w-full max-w-[358px] rounded-[var(--vp-radius-card)] bg-background overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex flex-col gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-section-gap)] pt-[var(--vp-space-stack-xl)] pb-[var(--vp-space-stack-sm)] text-center">
          <h2 id="danh-ba-title" className="typo-title-m">Cho phép truy cập danh bạ</h2>
          <p className="typo-body-s">Ứng dụng chưa được cấp quyền truy cập danh bạ. Vui lòng cho phép để tiếp tục sử dụng tính năng này</p>
        </div>
        <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding-spacious)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-xl)]">
          <Button variant="primary" className="w-full" onClick={() => setContactsDialog(false)}>Mở cài đặt</Button>
          <Button variant="secondary" className="w-full" onClick={() => setContactsDialog(false)}>Để sau</Button>
        </div>
      </div>
    </div>}
  </main>
}

/* ── Local building blocks (compose components/ui) ── */

function Card({ title, children, sectionRef }: { title?: string; children: ReactNode; sectionRef?: (el: HTMLElement | null) => void }) {
  return <section ref={sectionRef} className="flex flex-col gap-[var(--vp-space-stack-md)] rounded-[var(--vp-radius-card-compact)] bg-background p-[var(--vp-space-card-padding-compact)]">
    {title && <h2 className="typo-title-s">{title}</h2>}
    {children}
  </section>
}

/** Field chọn (mở bottom sheet / màn khác) — TextField readOnly + arrow-down-01, giống Figma textField dropdown. */
function SelectField({ label, value, error, onOpen, hideChevron, fieldRef }: {
  label: string; value: string; error?: string; onOpen: () => void; hideChevron?: boolean; fieldRef?: (el: HTMLElement | null) => void
}) {
  return <div ref={fieldRef} onClick={onOpen} className="cursor-pointer [&_*]:cursor-pointer">
    <TextField label={label} value={value} readOnly error={error} onFocus={e => e.currentTarget.blur()}
      trailingIcon={hideChevron ? undefined : <Icon icon={ArrowDown01Icon} className="text-foreground" />} />
  </div>
}

function Stepper({ current }: { current: number }) {
  const steps = [["Thông tin", "bổ sung"], ["Xác nhận", "thông tin"], ["Ký hợp đồng"]]
  return <ol aria-label="Tiến trình đăng ký" className="relative flex h-[72px] gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-md)]">
    <li aria-hidden="true" className="absolute left-[calc(50%+0.5px)] top-[12px] flex h-px w-[257px] -translate-x-1/2">
      {[0, 1].map(i => <span key={i} className={cn("h-full flex-1", i < current ? "bg-brand" : "bg-tertiary")} />)}
    </li>
    {steps.map((label, i) => <li key={i} aria-current={i === current ? "step" : undefined} className="relative flex flex-1 flex-col items-center gap-[var(--vp-space-stack-xs)]">
      <span className={cn("flex size-[24px] items-center justify-center rounded-full typo-caption-m",
        i < current ? "bg-brand text-brand-foreground" : i === current ? "border-[1.5px] border-brand bg-background text-foreground-brand" : "border border-tertiary bg-background text-foreground-tertiary")}>{i + 1}</span>
      <span className="typo-caption-s text-center text-foreground-secondary">{label.map((l, j) => <span key={j} className="block">{l}</span>)}</span>
    </li>)}
  </ol>
}
