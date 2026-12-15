"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronRight, Info, Loader2, SquareUser } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { useDC } from "@core-app/driver-care/_ui"
import { cn } from "@core/lib/utils"
import { ASSET, EmptyResult, HomeIndicator, NavHeader, OFFER, OVERVIEW, PickerSheet, RadioRow, SectionCard, SelectField, Stepper, norm } from "./_shared"

/*
 * Thông tin bổ sung — Figma "Thông tin bổ sung" frames of sections
 *   64:215001 Địa chỉ hiện tại   (route /dia-chi)
 *   64:215159 Tài khoản nhận tiền (route /tai-khoan)
 * Both routes render the same long form, scrolled to (and validating) their own section.
 * Reviewable states via ?state= — see routes.ts.
 */

export type Mode = "dia-chi" | "tai-khoan"

const PROVINCES = ["An Giang", "Bắc Ninh", "Cà Mau", "Cao Bằng", "Cần Thơ", "Đà Nẵng", "Đắk Lắk", "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Nội", "Hà Tĩnh", "Hải Phòng", "Hồ Chí Minh", "Huế", "Hưng Yên", "Khánh Hòa", "Lai Châu", "Lạng Sơn", "Lào Cai", "Lâm Đồng", "Nghệ An", "Ninh Bình", "Phú Thọ", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sơn La", "Tây Ninh", "Thái Nguyên", "Thanh Hóa", "Tuyên Quang", "Vĩnh Long"]
const WARDS: Record<string, string[]> = {
  "Hồ Chí Minh": ["Phường 17", "Phường Bến Thành", "Phường Sài Gòn", "Phường Tân Định", "Phường Võ Thị Sáu", "Phường Xuân Hòa", "Phường Bàn Cờ", "Phường Gia Định", "Phường Thạnh Mỹ Tây"],
  "Hà Nội": ["Phường Ba Đình", "Phường Cầu Giấy", "Phường Hoàn Kiếm", "Phường Láng", "Phường Ngọc Hà", "Phường Tây Hồ", "Phường Văn Miếu - Quốc Tử Giám"],
}
const wardsOf = (city: string) => WARDS[city] ?? ["Phường 1", "Phường 2", "Phường 3", "Xã An Phú", "Xã Bình Minh", "Xã Tân Lập", "Xã Hòa Bình"]

type Bank = { code: string; name: string; full: string; logo: string }
const BANKS: Bank[] = [
  { code: "ABBANK", name: "ABBANK", full: "NH TMCP An Bình", logo: "abbank.png" },
  { code: "TCB", name: "Techcombank", full: "NH TMCP Kỹ Thương Việt Nam", logo: "techcombank.png" },
  { code: "ABC", name: "ABC", full: "NH Nông Nghiệp Trung Quốc", logo: "abc.png" },
  { code: "ACB", name: "ACB", full: "NH TMCP Á Châu", logo: "bank-placeholder.png" },
  { code: "AGRIBANK", name: "AGRIBANK", full: "NH Nông Nghiệp & Phát Triển Nông Thôn Việt Nam", logo: "bank-placeholder.png" },
  { code: "ANZ", name: "ANZ", full: "NH ANZ Việt Nam", logo: "bank-placeholder.png" },
  { code: "BIDV", name: "BIDV", full: "NH TMCP Đầu Tư và Phát Triển Việt Nam", logo: "bank-placeholder.png" },
  { code: "MB", name: "MB", full: "NH TMCP Quân Đội", logo: "bank-placeholder.png" },
  { code: "VCB", name: "Vietcombank", full: "NH TMCP Ngoại Thương Việt Nam", logo: "bank-placeholder.png" },
  { code: "CTG", name: "VietinBank", full: "NH TMCP Công Thương Việt Nam", logo: "bank-placeholder.png" },
  { code: "VPB", name: "VPBank", full: "NH TMCP Việt Nam Thịnh Vượng", logo: "bank-placeholder.png" },
]

const REQUIRED = "Thông tin bắt buộc"
type Sheet = null | "tinh" | "phuong" | "bank"
type Check = "idle" | "loading" | "found" | "mismatch" | "not-found"
type Model = {
  same: boolean; city: string; ward: string; street: string; addrErrors: boolean
  bank: string; account: string; check: Check; accErrors: boolean
  sheet: Sheet; query: string; focus: null | "street" | "account"
}

const EMPTY: Model = { same: false, city: "", ward: "", street: "", addrErrors: false, bank: "", account: "", check: "idle", accErrors: false, sheet: null, query: "", focus: null }
const ADDRESS = { city: "Hồ Chí Minh", ward: "Phường 17", street: "24 Nguyễn Văn Trỗi" }
const TCB = { bank: "TCB" }

/** Preset per ?state= (Figma frame each one mirrors in the comment). */
function preset(mode: Mode, state: string): Model {
  if (mode === "dia-chi") switch (state) {
    case "tinh": return { ...EMPTY, sheet: "tinh" }                                   // 64:215003
    case "tinh-empty": return { ...EMPTY, sheet: "tinh", query: "z" }                 // 64:215005
    case "tinh-result": return { ...EMPTY, sheet: "tinh", query: "Hồ Chí Minh" }      // 64:215004
    case "phuong": return { ...EMPTY, city: ADDRESS.city, sheet: "phuong" }           // 64:215007
    case "phuong-empty": return { ...EMPTY, city: ADDRESS.city, sheet: "phuong", query: "z" }          // 64:215009
    case "phuong-result": return { ...EMPTY, city: ADDRESS.city, sheet: "phuong", query: "Phường 17" } // 64:215008
    case "typing": return { ...EMPTY, ...ADDRESS, focus: "street" }                   // 64:215060
    case "filled": return { ...EMPTY, ...ADDRESS }                                     // 64:215086
    case "error": return { ...EMPTY, addrErrors: true }                                // 64:215121
    case "same": return { ...EMPTY, same: true }                                       // 64:215038
    default: return EMPTY                                                              // 64:215016
  }
  switch (state) {
    case "bank": return { ...EMPTY, sheet: "bank" }                                    // 64:215163
    case "bank-empty": return { ...EMPTY, sheet: "bank", query: "z" }                  // 64:215162
    case "bank-result": return { ...EMPTY, sheet: "bank", query: "Tech" }              // 64:215161
    case "selected": return { ...EMPTY, ...TCB }                                        // 64:215164
    case "focus": return { ...EMPTY, ...TCB, focus: "account" }                         // 64:215188
    case "error": return { ...EMPTY, ...TCB, accErrors: true }                          // 64:215214
    case "typed": return { ...EMPTY, ...TCB, account: "0123456789", focus: "account" }  // 64:215240
    case "loading": return { ...EMPTY, ...TCB, account: "0123456789", check: "loading" } // 64:215266
    case "found": return { ...EMPTY, ...TCB, account: "0123456789", check: "found" }    // 64:215293
    case "mismatch": return { ...EMPTY, ...TCB, account: "0123456789", check: "mismatch" } // 64:215321
    case "not-found": return { ...EMPTY, ...TCB, account: "0123456789", check: "not-found" } // 64:215349
    default: return EMPTY                                                               // 64:215383
  }
}

/** Prototype lookup: numbers starting with 9 → name mismatch, fewer than 8 digits → not found, else found. */
const lookup = (acc: string): Check => acc.startsWith("9") ? "mismatch" : acc.length < 8 ? "not-found" : "found"

export function BoSungForm({ mode }: { mode: Mode }) {
  const { state } = useDC()
  return <FormInner key={mode + state} mode={mode} state={state} />
}

function FormInner({ mode, state }: { mode: Mode; state: string }) {
  const router = useRouter()
  const { href } = useDC()
  const [m, setM] = useState<Model>(() => preset(mode, state))
  const set = (patch: Partial<Model>) => setM(prev => ({ ...prev, ...patch }))
  const streetRef = useRef<HTMLInputElement>(null)
  const accountRef = useRef<HTMLInputElement>(null)
  const addrRef = useRef<HTMLDivElement>(null)
  const bankRef = useRef<HTMLDivElement>(null)

  /* Open on the section this route edits (Figma frames are scrolled there). */
  useEffect(() => {
    const el = (mode === "dia-chi" ? addrRef : bankRef).current
    el?.scrollIntoView({block: "start"})
    if (m.focus === "street") streetRef.current?.focus({ preventScroll: true })
    if (m.focus === "account") accountRef.current?.focus({ preventScroll: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Account-name lookup runs after "Xong" / keyboard dismiss. */
  useEffect(() => {
    if (m.check !== "loading" || state === "loading") return
    const t = window.setTimeout(() => setM(prev => ({ ...prev, check: lookup(prev.account) })), 1200)
    return () => window.clearTimeout(t)
  }, [m.check, state])

  const back = () => router.push(href(OVERVIEW))
  const bank = BANKS.find(b => b.code === m.bank)
  const addrMissing = { city: !m.city, ward: !m.ward, street: !m.street.trim() }
  const err = (missing: boolean) => m.addrErrors && !m.same && missing ? REQUIRED : undefined

  const doneAccount = () => {
    set({ focus: null, check: m.account ? "loading" : "idle" })
    accountRef.current?.blur()
  }

  const submit = () => {
    if (mode === "dia-chi") {
      const invalid = !m.same && (addrMissing.city || addrMissing.ward || addrMissing.street)
      if (invalid) {
        set({ addrErrors: true })
        const first = addrMissing.city ? "bs2-city" : addrMissing.ward ? "bs2-ward" : "bs2-street"
        requestAnimationFrame(() => {
          const el = document.getElementById(first)
          el?.scrollIntoView({block: "start", behavior: "smooth"})
        })
        return
      }
    } else {
      if (!m.bank || !m.account || m.check !== "found") {
        set({ accErrors: true })
        bankRef.current?.scrollIntoView({block: "start", behavior: "smooth"})
        return
      }
    }
    router.push(href(OVERVIEW))
  }

  const accountError = m.check === "mismatch" ? "Thông tin chủ tài khoản và người đăng ký vay chưa trùng khớp"
    : m.check === "not-found" ? "Tài khoản ngân hàng không tồn tại"
    : m.accErrors && !m.account ? REQUIRED : undefined
  const payee = m.check === "found" ? "Nguyen Van A" : m.check === "mismatch" ? "Tran Van X" : null

  /* Picker sheet data */
  const q = norm(m.query)
  /* Match from the start of any word ("tech" → Techcombank, "z" → nothing). */
  const hit = (text: string) => !q || (" " + norm(text)).includes(" " + q)
  const cities = PROVINCES.filter(hit)
  const wards = wardsOf(m.city).filter(hit)
  const banks = BANKS.filter(b => hit(b.name) || hit(b.full))

  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-secondary text-foreground">
    <header className="sticky top-0 z-20 bg-background">
      <NavHeader title="Đăng ký khoản vay" onBack={back} />
      <Stepper />
    </header>

    <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)] pb-[calc(var(--vp-layout-tab-bar)_+_var(--vp-space-section-break-spacious))]">
      <section aria-label="Thông tin khoản vay" className="rounded-28 bg-background p-[var(--vp-space-card-padding-compact)]">
        <button type="button" onClick={() => router.push(href(OFFER))} className="w-full flex items-center gap-[var(--vp-space-inline-md)] text-left">
          <span className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-xs)]">
            <span className="typo-title-s text-foreground">Thông tin khoản vay</span>
            <span className="typo-body-s text-foreground-secondary">12.000.000đ • 6 tháng</span>
          </span>
          <ChevronRight size={20} className="shrink-0 text-foreground-tertiary" />
        </button>
      </section>

      <SectionCard title="Thông tin nghề nghiệp">
        <SelectField label="Nghề nghiệp" value="Công nhân" />
        <SelectField label="Chức vụ" value="Nhân viên" />
        <TextField label="Thu nhập" defaultValue="2.000.000" inputMode="numeric" />
        <SelectField label="Mục đích vay" value="Mua đồ dùng, trang thiết bị gia đình" />
      </SectionCard>

      {/* ── Địa chỉ hiện tại ── */}
      <div ref={addrRef} className="scroll-mt-[var(--vp-layout-clearance-loan-form-header)] [&_input]:scroll-mt-[var(--vp-layout-clearance-loan-form-error)]">
        <SectionCard title="Địa chỉ hiện tại">
          <div className="rounded-14 bg-sub-primary px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-detail-gap)]">
            <div className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-surface-block-inset)]">
              <label htmlFor="bs2-same" className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-xs)]">
                <span className="typo-title-xs-subtle text-foreground">Giống địa chỉ thường trú</span>
                <span className="typo-body-xs text-foreground-secondary">24 Nguyễn Văn Trỗi, Phường 17, Quận 1,<br />TP. Hồ Chí Minh</span>
              </label>
              <Toggle id="bs2-same" aria-label="Giống địa chỉ thường trú" checked={m.same} onChange={v => set({ same: v, addrErrors: false })} />
            </div>
          </div>
          {!m.same && <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
            <SelectField id="bs2-city" label="Tỉnh / Thành phố" value={m.city} error={err(addrMissing.city)} onOpen={() => set({ sheet: "tinh", query: "" })} />
            <SelectField id="bs2-ward" label="Phường / Xã" value={m.ward} error={err(addrMissing.ward)} onOpen={() => set(m.city ? { sheet: "phuong", query: "" } : { sheet: "tinh", query: "" })} />
            <TextField id="bs2-street" ref={streetRef} label="Số nhà, tên đường" value={m.street} error={err(addrMissing.street)}
              onChange={e => set({ street: e.target.value })} enterKeyHint="done" autoComplete="street-address" />
          </div>}
        </SectionCard>
      </div>

      {/* ── Tài khoản nhận tiền / Phương thức giải ngân ── */}
      <div ref={bankRef} className="scroll-mt-[var(--vp-layout-clearance-loan-form-header)] [&_input]:scroll-mt-[var(--vp-layout-clearance-loan-form-error)]">
        <SectionCard title={bank ? "Phương thức giải ngân" : "Tài khoản nhận tiền"}>
          {bank && <SelectField label="Phương thức giải ngân" value="Ngân hàng" />}
          <SelectField label={bank ? "Ngân hàng" : "Chọn ngân hàng"} value={bank?.name} error={m.accErrors && !bank ? REQUIRED : undefined}
            onOpen={() => set({ sheet: "bank", query: "" })} />
          <TextField ref={accountRef} label="Số tài khoản" value={m.account} error={accountError}
            inputMode="none" enterKeyHint="done" maxLength={19}
            onFocus={() => set({ focus: "account" })}
            onKeyDown={e => { if (e.key === "Enter") doneAccount() }}
            onChange={e => set({ account: e.target.value.replace(/\D/g, ""), check: "idle", accErrors: false })} />
          {payee && <TextField label="Tên người thụ hưởng" value={payee} disabled readOnly />}
        </SectionCard>
      </div>

      <SectionCard title="Thông tin người liên hệ">
        <InformMessage hierarchy="primary" icon={<Info />} body="Thông tin này được dùng để liên hệ chỉ khi khoản vay gặp vấn đề cần giải quyết. Dữ liệu được bảo mật theo quy định." />
        {[1, 2].map(n => <div key={n} className="flex flex-col gap-[var(--vp-space-stack-md)]">
          <TextField label={`Họ và tên người liên hệ khẩn cấp ${n}`} />
          <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
            <SelectField label="Mối quan hệ" />
            <TextField label="Số điện thoại" inputMode="tel" wrapperClassName="[&_label]:whitespace-nowrap [&_label]:overflow-hidden" trailingIcon={<SquareUser size={22} className="text-foreground" />} />
          </div>
        </div>)}
      </SectionCard>
    </div>

    <FixedBottom showHomeIndicator className="mx-auto max-w-[390px]">
      <Button variant="primary" className="w-full" onClick={submit}>Tiếp tục</Button>
    </FixedBottom>

    {/* Numeric keypad with "Xong" accessory (Figma 64:215188 / 64:215240) */}
    {m.focus === "account" && <div className="fixed inset-x-0 bottom-0 z-[55] mx-auto max-w-[390px] bg-secondary">
      <div className="flex justify-end bg-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-block-inset)]">
        <TextButton size="20" onMouseDown={e => e.preventDefault()} onClick={doneAccount}>Xong</TextButton>
      </div>
      <div className="px-[var(--vp-space-inline-sm)]">
        <KeypadIOS onPress={d => set({ account: (m.account + d).slice(0, 19), check: "idle", accErrors: false })} onDel={() => set({ account: m.account.slice(0, -1), check: "idle" })} />
      </div>
      <HomeIndicator />
    </div>}

    {/* Account lookup loading (Figma 64:215266) */}
    {m.check === "loading" && <div role="status" aria-label="Đang kiểm tra tài khoản" className="fixed inset-0 z-[60] flex items-center justify-center bg-overlay">
      <Loader2 size={44} strokeWidth={2} className="animate-spin text-background" />
    </div>}

    {/* Chọn Tỉnh / Thành phố — after picking, goes straight to Phường / Xã */}
    <PickerSheet open={m.sheet === "tinh"} title="Tỉnh / Thành phố" placeholder="Tìm tên Tỉnh / Thành phố" query={m.query}
      onQuery={v => set({ query: v })} onClose={() => set({ sheet: null })}>
      {cities.length ? <div role="listbox" aria-label="Tỉnh / Thành phố">
        {cities.map(c => <RadioRow key={c} label={c} selected={m.city === c}
          onPick={() => set({ city: c, ward: m.city === c ? m.ward : "", sheet: "phuong", query: "" })} />)}
      </div> : <EmptyResult />}
    </PickerSheet>

    {/* Chọn Phường / Xã */}
    <PickerSheet open={m.sheet === "phuong"} title="Phường / Xã" placeholder="Tìm tên Phường / Xã" query={m.query}
      onQuery={v => set({ query: v })} onClose={() => set({ sheet: null })} onBack={() => set({ sheet: "tinh", query: "" })}>
      {wards.length ? <div role="listbox" aria-label="Phường / Xã">
        {wards.map(w => <RadioRow key={w} label={w} selected={m.ward === w}
          onPick={() => { set({ ward: w, sheet: null, query: "", focus: m.street ? null : "street" }); if (!m.street) setTimeout(() => streetRef.current?.focus(), 50) }} />)}
      </div> : <EmptyResult />}
    </PickerSheet>

    {/* Chọn Ngân hàng */}
    <PickerSheet open={m.sheet === "bank"} title="Ngân hàng" placeholder="Tìm tên Ngân hàng" query={m.query}
      onQuery={v => set({ query: v })} onClose={() => set({ sheet: null })}>
      {banks.length ? <div role="listbox" aria-label="Ngân hàng">
        {banks.map(b => <div key={b.code} role="option" aria-selected={m.bank === b.code} tabIndex={0}
          onClick={() => set({ bank: b.code, sheet: null, query: "", check: m.bank === b.code ? m.check : "idle", accErrors: false })}
          onKeyDown={e => { if (e.key === "Enter") set({ bank: b.code, sheet: null, query: "" }) }}
          className={cn("flex items-center gap-[var(--vp-space-item-gap)] py-[var(--vp-space-surface-block-inset)] cursor-pointer rounded-8 active:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>
          <img src={ASSET + b.logo} alt="" width={44} height={44} className="size-[44px] shrink-0 rounded-full border border-border-secondary object-cover" />
          <span className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-xs)]">
            <span className="typo-body-m text-foreground truncate">{b.name}</span>
            <span className="typo-body-xs text-foreground-secondary truncate">{b.full}</span>
          </span>
        </div>)}
      </div> : <EmptyResult />}
    </PickerSheet>
  </main>
}
