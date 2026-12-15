"use client"

/*
 * Bổ sung thông tin — "đăng ký khoản vay" (bước 1/3)
 * Figma B59vkwL2oTi5tjhBfNij3p
 *   64:215406 / 484:49111 → form đầy đủ (section 64:215995 · 64:214747)
 *   64:214882 → [Section] Thông tin khoản vay (mặc định thu gọn)
 *   64:214886 → Thông tin nghề nghiệp (sheet Nghề nghiệp / Chức vụ / Mục đích vay, Thu nhập autofill 6 số 0)
 *   64:215001 → Địa chỉ hiện tại (toggle "Giống địa chỉ thường trú", sheet Tỉnh → tự chuyển sheet Phường/Xã)
 *   64:215159 → Phương thức giải ngân (sheet Ngân hàng có search, check số tài khoản khi đóng bàn phím)
 *   64:214748 → Thông tin người liên hệ (sheet Mối quan hệ, dialog quyền danh bạ)
 *
 * Logic theo chú thích Figma (64:215405 …):
 *   - Nút "Tiếp tục" để ở cuối, không sticky.
 *   - Bỏ trống / field lỗi + nhấn "Tiếp tục" → báo "Thông tin bắt buộc" và scroll tới field lỗi đầu tiên.
 *   - Thu nhập: autofill ".000.000", user chỉ nhập số hàng triệu.
 *   - Chọn Ngân hàng → hiện "Số tài khoản"; nhấn Xong / đóng bàn phím → check tài khoản (loading).
 * Demo check tài khoản: đuôi 000 → "không tồn tại", đuôi 111 → "không chính chủ", còn lại → tìm thấy.
 *
 * State dựng sẵn (preset → id route, xem index.ts):
 *   account-checking 64:215266 · account-mismatch 64:215321 · account-notfound 64:215349 (cuộn tới thẻ giải ngân)
 *   contacts-permission 64:214881 (dialog quyền danh bạ) · address-same 64:215038 (bật "Giống địa chỉ thường trú")
 *   option-sheet 64:214887 · province-sheet 64:215003 · search-empty 64:215005 · bank-sheet 64:215163
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Contact01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader, LoanStepper } from "../_kit/ui"
import { FormCard, LoanSummaryCard, OptionSheet, SelectField } from "./parts"
import {
  BANKS, METHODS, OCCUPATIONS, PERMANENT_ADDRESS, POSITIONS, PROVINCES, PURPOSES, RELATIONS, wardsOf,
} from "./data"

const REQUIRED = "Thông tin bắt buộc"
const INCOME_SUFFIX = ".000.000"

type SheetId =
  | "occupation" | "position" | "purpose" | "province" | "ward"
  | "method" | "bank" | "relation1" | "relation2"

type AccountStatus = "idle" | "checking" | "found" | "mismatch" | "notfound"

interface Contact { name: string; relation: string; phone: string }

interface FormState {
  occupation: string
  position: string
  incomeMillions: string // chỉ phần hàng triệu, vd "20" = 20.000.000
  purpose: string
  sameAddress: boolean
  province: string
  ward: string
  street: string
  method: string
  bank: string
  account: string
  contacts: [Contact, Contact]
}

const EMPTY_CONTACT: Contact = { name: "", relation: "", phone: "" }

const DEFAULT: FormState = {
  // Figma để sẵn giá trị nghề nghiệp/chức vụ/mục đích (prefill), các field khác trống
  occupation: "Công nhân",
  position: "Nhân viên",
  incomeMillions: "",
  purpose: "Mua đồ dùng, trang thiết bị gia đình",
  sameAddress: false,
  province: "",
  ward: "",
  street: "",
  method: "Ngân hàng",
  bank: "",
  account: "",
  contacts: [EMPTY_CONTACT, EMPTY_CONTACT],
}

const FILLED: FormState = {
  occupation: "Công nhân",
  position: "Nhân viên",
  incomeMillions: "20",
  purpose: "Mua đồ dùng, trang thiết bị gia đình",
  sameAddress: false,
  province: "Hồ Chí Minh",
  ward: "Phường 17",
  street: "24 Nguyễn Văn Trỗi",
  method: "Ngân hàng",
  bank: "Techcombank",
  account: "0123456789",
  contacts: [
    { name: "Nguyễn Văn B", relation: "Bố/Mẹ", phone: "0123456789" },
    { name: "Nguyễn Thị C", relation: "Bố/Mẹ", phone: "0123456789" },
  ],
}

const fmtMillions = (m: string) => (m ? Number(m).toLocaleString("vi-VN").replace(/,/g, ".") : "")
const digits = (s: string) => s.replace(/\D/g, "")

function checkAccount(account: string): AccountStatus {
  if (account.endsWith("000")) return "notfound"
  if (account.endsWith("111")) return "mismatch"
  return "found"
}

export type BoSungPreset =
  | "default" | "error" | "filled"
  | "account-checking" | "account-mismatch" | "account-notfound"
  | "contacts-permission" | "address-same"
  | "option-sheet" | "province-sheet" | "search-empty" | "bank-sheet"

/** Giá trị khởi tạo của từng preset: form, trạng thái check tài khoản, sheet/dialog mở sẵn, field cần cuộn tới. */
interface PresetInit {
  form: FormState
  account: AccountStatus
  sheet?: SheetId
  dialog?: boolean
  /** Ô tìm kiếm của sheet gõ sẵn (search-empty) */
  query?: string
  /** data-field của ô cần cuộn thẻ chứa nó lên đầu (state Figma đang cuộn giữa form) */
  scrollTo?: string
}

const ACCOUNT_PRESET: Partial<Record<BoSungPreset, [account: string, status: AccountStatus]>> = {
  "account-checking": ["0123456789", "checking"],
  "account-mismatch": ["0123456111", "mismatch"],
  "account-notfound": ["0123456000", "notfound"],
}

function presetInit(preset: BoSungPreset): PresetInit {
  const acc = ACCOUNT_PRESET[preset]
  if (acc) {
    const [account, status] = acc
    return { form: { ...DEFAULT, incomeMillions: "20", bank: "Techcombank", account }, account: status, scrollTo: "method" }
  }
  switch (preset) {
    case "filled": return { form: FILLED, account: "found" }
    case "contacts-permission": return { form: DEFAULT, account: "idle", dialog: true }
    case "address-same": return { form: { ...DEFAULT, incomeMillions: "2", sameAddress: true }, account: "idle", scrollTo: "occupation" }
    case "option-sheet": return { form: DEFAULT, account: "idle", sheet: "occupation" }
    case "province-sheet": return { form: DEFAULT, account: "idle", sheet: "province" }
    case "search-empty": return { form: DEFAULT, account: "idle", sheet: "province", query: "z" }
    case "bank-sheet": return { form: DEFAULT, account: "idle", sheet: "bank" }
    default: return { form: DEFAULT, account: "idle" }
  }
}

export function BoSungForm({ preset = "default" }: { preset?: BoSungPreset }) {
  const { go, back } = useFlow()
  const [init] = useState(() => presetInit(preset))
  const [form, setForm] = useState<FormState>(init.form)
  const [sheet, setSheet] = useState<SheetId | null>(init.sheet ?? null)
  const [showErrors, setShowErrors] = useState(preset === "error")
  const [submitCount, setSubmitCount] = useState(0)
  const [account, setAccount] = useState<AccountStatus>(init.account)
  const [contactDialog, setContactDialog] = useState(!!init.dialog)
  const bodyRef = useRef<HTMLDivElement>(null)
  const incomeRef = useRef<HTMLInputElement>(null)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }))
  const setContact = (i: 0 | 1, patch: Partial<Contact>) =>
    setForm((f) => {
      const contacts = [...f.contacts] as [Contact, Contact]
      contacts[i] = { ...contacts[i], ...patch }
      return { ...f, contacts }
    })

  const isBank = form.method === "Ngân hàng"

  /* ── Lỗi từng field ─────────────────────────────────────────────── */
  const req = (v: string) => (showErrors && !v.trim() ? REQUIRED : undefined)
  const accountError =
    account === "notfound"
      ? "Tài khoản ngân hàng không tồn tại"
      : account === "mismatch"
        ? "Thông tin chủ tài khoản và người đăng ký vay chưa trùng khớp"
        : req(form.account)

  const isValid = () => {
    const f = form
    const filled = [f.occupation, f.position, f.incomeMillions, f.purpose, f.method]
    if (!f.sameAddress) filled.push(f.province, f.ward, f.street)
    if (isBank) filled.push(f.bank, f.account)
    f.contacts.forEach((c) => filled.push(c.name, c.relation, c.phone))
    return filled.every((v) => v.trim() !== "") && (!isBank || account === "found")
  }

  // State Figma vẽ giữa form (vd. thẻ Phương thức giải ngân) → cuộn thẻ chứa field đó lên đầu vùng cuộn
  useEffect(() => {
    if (!init.scrollTo) return
    const card = bodyRef.current?.querySelector(`[data-field="${init.scrollTo}"]`)?.closest("section")
    card?.scrollIntoView({ block: "start" })
  }, [init.scrollTo])

  // Sau khi nhấn "Tiếp tục" mà còn lỗi → scroll tới field lỗi đầu tiên
  useEffect(() => {
    if (!submitCount) return
    const el = bodyRef.current?.querySelector<HTMLElement>("[data-error]")
    el?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [submitCount])

  const submit = () => {
    if (isBank && form.account && account === "idle") runAccountCheck()
    if (isValid()) {
      go("xac-nhan-info")
      return
    }
    setShowErrors(true)
    setSubmitCount((n) => n + 1)
  }

  /* ── Check số tài khoản khi đóng bàn phím (blur / Xong) ─────────── */
  const runAccountCheck = () => {
    if (form.account.length < 6) return
    setAccount("checking")
    window.setTimeout(() => setAccount(checkAccount(form.account)), 1200)
  }

  /* ── Thu nhập: user chỉ nhập số hàng triệu, ".000.000" tự điền ───── */
  const incomeDisplay = form.incomeMillions ? fmtMillions(form.incomeMillions) + INCOME_SUFFIX : ""
  const onIncomeChange = (raw: string) => {
    const d = digits(raw)
    // Con trỏ luôn đứng trước ".000.000" nên đuôi 6 số 0 còn nguyên → bỏ đuôi lấy phần hàng triệu.
    // Lỡ xoá vào đuôi (còn 5 số 0) → giữ nguyên phần hàng triệu. Xoá hết / dán số mới → lấy nguyên.
    const m = d.endsWith("000000") ? d.slice(0, -6) : d.length >= 6 && d.endsWith("00000") ? d.slice(0, -5) : d
    set("incomeMillions", m.replace(/^0+/, "").slice(0, 4))
  }
  // Giữ con trỏ trước phần ".000.000" để gõ tiếp hàng triệu
  useLayoutEffect(() => {
    const el = incomeRef.current
    if (!el || document.activeElement !== el) return
    const pos = fmtMillions(form.incomeMillions).length
    el.setSelectionRange(pos, pos)
  }, [form.incomeMillions])

  const openSheet = (id: SheetId) => () => setSheet(id)
  const closeSheet = () => setSheet(null)

  return (
    <Screen
      className="bg-secondary"
      bodyClassName="pb-0"
      header={
        <FlowHeader title="Đăng ký khoản vay" onNav={back}>
          <LoanStepper current={1} />
        </FlowHeader>
      }
    >
      <div ref={bodyRef} className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-md)]">
        <LoanSummaryCard />

        {/* ── Thông tin nghề nghiệp ── */}
        <FormCard title="Thông tin nghề nghiệp">
          <SelectField field="occupation" label="Nghề nghiệp" value={form.occupation} error={req(form.occupation)} onOpen={openSheet("occupation")} />
          <SelectField field="position" label="Chức vụ" value={form.position} error={req(form.position)} onOpen={openSheet("position")} />
          <TextField
            ref={incomeRef}
            label="Thu nhập"
            inputMode="numeric"
            enterKeyHint="done"
            value={incomeDisplay}
            error={req(form.incomeMillions)}
            onChange={(e) => onIncomeChange(e.target.value)}
            onFocus={(e) => {
              const pos = fmtMillions(form.incomeMillions).length
              requestAnimationFrame(() => e.target.setSelectionRange(pos, pos))
            }}
          />
          <SelectField field="purpose" label="Mục đích vay" value={form.purpose} error={req(form.purpose)} onOpen={openSheet("purpose")} />
        </FormCard>

        {/* ── Địa chỉ hiện tại ── */}
        <FormCard title="Địa chỉ hiện tại">
          <label className="flex cursor-pointer items-center gap-[var(--vp-space-inline-lg)] rounded-12 bg-secondary px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-stack-md)]">
            <span className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-detail-gap)]">
              <span className="typo-title-xs-subtle text-foreground">Giống địa chỉ thường trú</span>
              <span className="typo-body-xs text-foreground-secondary">{PERMANENT_ADDRESS}</span>
            </span>
            <Toggle checked={form.sameAddress} onChange={(v) => set("sameAddress", v)} />
          </label>
          {!form.sameAddress && (
            <>
              <SelectField field="province" label="Tỉnh / Thành phố" value={form.province} error={req(form.province)} onOpen={openSheet("province")} />
              <SelectField
                field="ward"
                label="Phường / Xã"
                value={form.ward}
                error={req(form.ward)}
                onOpen={openSheet(form.province ? "ward" : "province")}
              />
              <TextField
                label="Số nhà, tên đường"
                value={form.street}
                error={req(form.street)}
                enterKeyHint="done"
                onChange={(e) => set("street", e.target.value)}
              />
            </>
          )}
        </FormCard>

        {/* ── Phương thức giải ngân ── */}
        <FormCard title="Phương thức giải ngân">
          <SelectField field="method" label="Phương thức giải ngân" value={form.method} error={req(form.method)} onOpen={openSheet("method")} />
          {isBank && (
            <SelectField field="bank" label="Ngân hàng" value={form.bank} error={req(form.bank)} onOpen={openSheet("bank")} />
          )}
          {isBank && form.bank && (
            <>
              <TextField
                label="Số tài khoản"
                inputMode="numeric"
                enterKeyHint="done"
                maxLength={19}
                value={form.account}
                error={accountError}
                onChange={(e) => {
                  set("account", digits(e.target.value))
                  setAccount("idle")
                }}
                onBlur={runAccountCheck}
                onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
              />
              {(account === "found" || account === "mismatch") && (
                <TextField disabled label="Tên người thụ hưởng" value={account === "found" ? "Nguyen Van A" : "Tran Van X"} readOnly />
              )}
            </>
          )}
        </FormCard>

        {/* ── Thông tin người liên hệ ── */}
        <FormCard title="Thông tin người liên hệ">
          <InformMessage
            hierarchy="primary"
            className="rounded-12"
            icon={<HugeiconsIcon icon={InformationCircleIcon} size={20} />}
            body="Thông tin này được dùng để liên hệ chỉ khi khoản vay gặp vấn đề cần giải quyết. Dữ liệu được bảo mật theo quy định."
          />
          {([0, 1] as const).map((i) => {
            const c = form.contacts[i]
            return (
              <div key={i} className="flex flex-col gap-[var(--vp-space-stack-md)]">
                {i === 1 && <Divider />}
                <TextField
                  label={`Họ và tên người liên hệ khẩn cấp ${i + 1}`}
                  value={c.name}
                  error={req(c.name)}
                  autoComplete="off"
                  onChange={(e) => setContact(i, { name: e.target.value })}
                />
                <div className="grid grid-cols-2 items-start gap-[var(--vp-space-inline-lg)]">
                  <SelectField
                    field={`relation${i + 1}`}
                    label="Mối quan hệ"
                    value={c.relation}
                    error={req(c.relation)}
                    onOpen={openSheet(i === 0 ? "relation1" : "relation2")}
                  />
                  <TextField
                    label="Số điện thoại"
                    wrapperClassName="[&_.vsp-text-field-floating-label]:whitespace-nowrap"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={c.phone}
                    error={req(c.phone)}
                    onChange={(e) => setContact(i, { phone: digits(e.target.value) })}
                    trailingIcon={
                      <IconButton size="24" icon={Contact01Icon} label="Chọn từ danh bạ" tone="default" onClick={() => setContactDialog(true)} />
                    }
                  />
                </div>
              </div>
            )
          })}
        </FormCard>
      </div>

      {/* Nút "Tiếp tục" để ở cuối nội dung, không sticky (chú thích Figma 64:215405) */}
      <FixedBottom showHomeIndicator className="static">
        <Button className="w-full" onClick={submit} isLoading={account === "checking"}>
          Tiếp tục
        </Button>
      </FixedBottom>

      {/* ── Sheets ── */}
      <OptionSheet open={sheet === "occupation"} title="Nghề nghiệp" options={OCCUPATIONS} value={form.occupation}
        onSelect={(v) => { set("occupation", v); closeSheet() }} onClose={closeSheet} />
      <OptionSheet open={sheet === "position"} title="Chức vụ" options={POSITIONS} value={form.position}
        onSelect={(v) => { set("position", v); closeSheet() }} onClose={closeSheet} />
      <OptionSheet open={sheet === "purpose"} title="Mục đích vay" options={PURPOSES} value={form.purpose}
        onSelect={(v) => { set("purpose", v); closeSheet() }} onClose={closeSheet} />
      <OptionSheet
        open={sheet === "province"}
        title="Tỉnh / Thành phố"
        searchPlaceholder="Tìm tên Tỉnh / Thành phố"
        initialQuery={init.query}
        options={PROVINCES}
        value={form.province}
        onClose={closeSheet}
        // Chọn Tỉnh xong chuyển luôn sang sheet Phường/Xã
        onSelect={(v) => {
          setForm((f) => ({ ...f, province: v, ward: v === f.province ? f.ward : "" }))
          setSheet("ward")
        }}
      />
      <OptionSheet
        open={sheet === "ward"}
        title="Phường / Xã"
        searchPlaceholder="Tìm tên Phường / Xã"
        options={wardsOf(form.province)}
        value={form.ward}
        onBack={() => setSheet("province")}
        onClose={closeSheet}
        onSelect={(v) => { set("ward", v); closeSheet() }}
      />
      <OptionSheet open={sheet === "method"} title="Phương thức giải ngân" options={METHODS} value={form.method}
        onSelect={(v) => { set("method", v); closeSheet() }} onClose={closeSheet} />
      <OptionSheet
        open={sheet === "bank"}
        variant="bank"
        title="Ngân hàng"
        searchPlaceholder="Tìm tên Ngân hàng"
        options={BANKS}
        value={form.bank}
        onClose={closeSheet}
        onSelect={(v) => {
          if (v !== form.bank) {
            setForm((f) => ({ ...f, bank: v, account: "" }))
            setAccount("idle")
          }
          closeSheet()
        }}
      />
      {([0, 1] as const).map((i) => (
        <OptionSheet
          key={i}
          open={sheet === (i === 0 ? "relation1" : "relation2")}
          title="Mối quan hệ"
          options={RELATIONS}
          value={form.contacts[i].relation}
          onSelect={(v) => { setContact(i, { relation: v }); closeSheet() }}
          onClose={closeSheet}
        />
      ))}

      {/* Chưa cấp quyền danh bạ (64:214881) */}
      <Dialog
        open={contactDialog}
        onClose={() => setContactDialog(false)}
        title="Cho phép truy cập danh bạ"
        description="Ứng dụng chưa được cấp quyền truy cập danh bạ. Vui lòng cho phép để tiếp tục sử dụng tính năng này"
        primaryLabel="Mở cài đặt"
        secondaryLabel="Để sau"
        footerProps={{
          primaryProps: { onClick: () => setContactDialog(false) },
          secondaryProps: { onClick: () => setContactDialog(false) },
        }}
      />

      {/* Đang check số tài khoản (64:215266) */}
      {account === "checking" && (
        <div role="status" aria-label="Đang kiểm tra tài khoản" className="fixed inset-0 z-50 flex items-center justify-center bg-overlay">
          <span className="size-[40px] animate-spin rounded-full border-[3px] border-background border-t-transparent" />
        </div>
      )}
    </Screen>
  )
}

export const BoSungFormScreen = () => <BoSungForm />
export const BoSungFormErrorScreen = () => <BoSungForm preset="error" />
export const BoSungFormFilledScreen = () => <BoSungForm preset="filled" />
export const BoSungAccountCheckingScreen = () => <BoSungForm preset="account-checking" />
export const BoSungAccountMismatchScreen = () => <BoSungForm preset="account-mismatch" />
export const BoSungAccountNotFoundScreen = () => <BoSungForm preset="account-notfound" />
export const BoSungContactsPermissionScreen = () => <BoSungForm preset="contacts-permission" />
export const BoSungAddressSameScreen = () => <BoSungForm preset="address-same" />
export const BoSungOptionSheetScreen = () => <BoSungForm preset="option-sheet" />
export const BoSungProvinceSheetScreen = () => <BoSungForm preset="province-sheet" />
export const BoSungSearchEmptyScreen = () => <BoSungForm preset="search-empty" />
export const BoSungBankSheetScreen = () => <BoSungForm preset="bank-sheet" />
