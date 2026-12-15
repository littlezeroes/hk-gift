"use client"

/* Thông tin hóa đơn — cùng khuôn với bước "Chuyển tiền [logo] Techcombank" của Chuyển tiền (core-wallet/flows AccountScreen):
   tiêu đề lớn mang icon + tên dịch vụ, các ô TextField xếp dọc (ô chọn có mũi tên xuống, ô nhập có Dán / xoá, lỗi dưới ô), CTA Tiếp tục.
   Logic tra cứu / lưu / dialog giữ nguyên. Bản câu văn cũ: ../../_sentence-backup. */

import { useEffect, useRef, useState } from "react"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ArrowRight01Icon, ClipboardPasteIcon, ContactBookIcon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { CarrierLogo } from "./carrier-logo"
import { VasScreen } from "./vas-screen"
import { VasKeyboard } from "./sentence-field"
import { ServiceHeading } from "./service-heading"
import { ProviderLogo } from "./provider-logo"
import { VasSheet } from "./vas-sheet"
import { SelectField } from "../../core-wallet/flows/_select-field"
import { NoDueDialog, NoDueSaveDialog, NotFoundDialog } from "./confirm-dialogs"
import { useVasParams, useVasRouter } from "../_lib/nav"
import { useSavedBills, useSavedPhones, vasStore } from "../_lib/store"
import { showVasToast } from "./vas-toast"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { money } from "@core/lib/money"
import { defaultProvider, digitsOf, getProvider, isValidCustomerCode, isValidPhone, LOAN_CONTRACTS, lookupBill, SAMPLE_CCCD, serviceOfType, VAS_COPY, type LookupMethod } from "../_lib/data"

const METHOD_LABEL: Record<LookupMethod, string> = { contract: "Mã hợp đồng", cccd: "CCCD/CMND" }

export function BillInputScreen({ onBack }: { /** Back from this step when it is shown inline on Home (default: history back). */ onBack?: () => void } = {}) {
  const p = useVasParams(), r = useVasRouter(), bills = useSavedBills(), phones = useSavedPhones(), type = serviceOfType(p.get("type"))
  const provider = getProvider(p.get("provider")) ?? defaultProvider(type)
  const loan = type === "loan"
  /* Cước trả sau (VAS3_21): the bill is identified by the postpaid phone number — digits only, exactly 10. */
  const phone = type === "postpaid"
  const methods = provider.methods?.length ?? 0
  /* Loan: looked up by contract code unless another method is picked in the "Tra cứu theo" dropdown. */
  const method = (p.get("method") as LookupMethod | null) ?? (loan ? "contract" : null)
  const sample = method === "cccd" ? SAMPLE_CCCD : provider.sampleCode
  /* Catalog states: invalid = wrong format (red under the field) · loading = "Tiếp tục" spinning · provider-error = toast ·
     contract-sheet = CCCD with ≥ 2 contracts. Loan "not-found" is the inline error under the field (PRD US_VAS_03), not a dialog. */
  const filledStates = ["filled", "loading", "provider-error", "contract-sheet"]
  const [code, setCode] = useState(p.get("code") ?? (p.state === "no-due" ? "PE09876543210" : p.state === "no-due-save" ? "PE00000123450" : p.state === "not-found" ? "999999" : p.state === "invalid" ? "a!" : filledStates.includes(p.state ?? "") ? sample : ""))
  const [busy, setBusy] = useState(p.state === "loading"), [invalid, setInvalid] = useState(loan && p.state === "not-found"), [keyboard, setKeyboard] = useState(true)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const valid = phone ? isValidPhone(code) : method === "cccd" ? /^(\d{9}|\d{12})$/.test(code) : isValidCustomerCode(code)
  const close = () => r.set({ state: code ? "filled" : null })
  const lookup = lookupBill(type, provider.id, code, bills)
  /* "Tiếp tục" goes straight on: a bill to pay opens the bill page at once (keyboard stays until the page changes, the
     page prints the bill). Only an answer that stays here (not found / no debt) closes the keyboard for its dialog. */
  const submit = () => {
    if (!valid || busy || invalid) return
    /* Fixture: a code containing "5555" = provider error / timeout → toast, stay here (PRD VAS UI v2). */
    if (code.includes("5555")) { setBusy(true); timer.current = setTimeout(() => { setBusy(false); showVasToast({ type: "error", title: VAS_COPY.checkError }) }, 400); return }
    /* CCCD may match several contracts (PRD Viettel ListContractItem[]): pick one, then its bill prints. */
    if (method === "cccd" && lookup.status === "due") { setKeyboard(false); r.set({ state: "contract-sheet" }); return }
    if (lookup.status === "due") {
      if (lookup.saved) vasStore.checkBill(lookup.bill.id)
      setBusy(true)
      r.push("/vas/bill-detail", { type, provider: provider.id, code, id: lookup.saved ? lookup.bill.id : null, state: lookup.saved ? "due" : "unsaved", print: 1 })
      return
    }
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false); setKeyboard(false)
      if (lookup.status === "not-found") { if (loan) setInvalid(true); else r.set({ state: "not-found" }); return }
      r.set({ state: lookup.saved ? "no-due" : "no-due-save" })
    }, 400)
  }
  const change = (v: string) => { setCode(phone ? digitsOf(v).slice(0, 10) : v); setInvalid(false) }

  if (p.state?.startsWith("photoview")) return (
    <VasScreen id="bill-input" close onBack={close} inset={false} headerTone="white" className="vas-photo">
      <div className="flex flex-1 items-center overflow-auto">
        <Button variant="secondary" motion="none" aria-label={p.state === "photoview-zoom" ? "Thu nhỏ ảnh" : "Phóng to ảnh"} className="h-auto w-full shrink-0 rounded-none bg-transparent p-0" onClick={() => r.set({ state: p.state === "photoview-zoom" ? "photoview" : "photoview-zoom" })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* Guide image failed: viewer closes, toast on the input screen (PRD VAS UI v2). */}
          <img onError={() => r.set({ state: "guide-failed" })} src={`/vas/guides/${type}.png`} alt="Hướng dẫn vị trí mã khách hàng trên hóa đơn" className={p.state === "photoview-zoom" ? "w-[280%] max-w-none" : "w-full"} />
        </Button>
      </div>
    </VasScreen>
  )

  /* PO Thành 01/12: cắt tính năng chuyển service: no service sheet; the X on the service pill goes back. */
  const overlay = p.state === "not-found" && !loan ? <NotFoundDialog onClose={close} />
    : p.state === "no-due" ? <NoDueDialog variant="lookup" loan={loan} onClose={close} />
    : p.state === "contacts" ? <VasSheet title="Danh bạ đã lưu" onClose={close}><div className="pb-[var(--vp-space-stack-lg)]">{phones.map(x => <ItemListItem prefixType="avatar" key={x.id} label={x.nickname ?? x.phone} sublabel={x.nickname ? x.phone : undefined} prefix={<CarrierLogo carrierId={x.carrierId} />} onPress={() => { change(x.phone); r.set({ state: null }) }} />)}</div></VasSheet>
    : p.state === "contract-sheet" ? <VasSheet title="Chọn hợp đồng" onClose={close}><div className="pb-[var(--vp-space-stack-lg)]">{LOAN_CONTRACTS.map(item => <ItemListItem key={item.code} label={item.code} sublabel={item.customerName} suffix={<span className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)] text-right">{item.due ? money(item.due) : <span className="text-foreground-secondary">Không nợ</span>}</span> /* số tiền đến hạn của từng hợp đồng */} onPress={() => r.push("/vas/bill-detail", { type, provider: provider.id, code: item.code, state: item.due ? "unsaved" : "no-due", print: 1 })} />)}</div></VasSheet>
    : p.state === "method-sheet" ? <VasSheet title="Tra cứu theo" onClose={close}><div className="pb-[var(--vp-space-stack-lg)]">{(provider.methods ?? []).map(option => <ItemListItem key={option} label={METHOD_LABEL[option]} suffix={option === method ? <Icon icon={Tick02Icon} size={24} className="text-foreground-success" aria-label="Đang chọn" /> : undefined} onPress={() => { setCode(""); setInvalid(false); r.set({ method: option, state: null }) }} />)}</div></VasSheet>
    : p.state === "no-due-save" ? <NoDueSaveDialog loan={loan} onClose={close} onSave={() => { if (lookup.status !== "not-found") { vasStore.saveBill(lookup.bill); r.push("/vas/home") } }} />
    : null

  const openProvider = () => r.back(`/vas/bill/provider?type=${type}`)
  const openMethod = () => r.set({ state: "method-sheet" })
  const codeLabel = phone ? "Số điện thoại" : method === "cccd" ? "Số CCCD/CMND" : loan ? "Mã hợp đồng" : provider.codeLabel ?? "Mã khách hàng"
  const toast = p.state === "provider-error" ? VAS_COPY.checkError : p.state === "guide-failed" ? VAS_COPY.guideError : null
  const error = invalid ? "Không hợp lệ hoặc không tìm thấy khoản nợ" : code && !valid ? phone ? VAS_COPY.phoneLength : (method === "cccd" ? "Nhập 9 số CMND hoặc 12 số CCCD" : "Mã gồm 3–50 ký tự: chữ, số, _ hoặc -") : undefined

  return (
    <VasScreen id="bill-input" onBack={onBack} largeTitle={<ServiceHeading service={type} />}
      overlay={overlay} toast={toast ? { type: "error", title: toast } : null}
      keyboard={keyboard && phone ? <KeypadIOS onPress={digit => change(code + digit)} onDel={() => change(code.slice(0, -1))} /> : keyboard ? <VasKeyboard onKey={k => change(k === "delete" ? code.slice(0, -1) : code + k)} onSubmit={submit} /> : undefined}
      footer={<Button variant="primary" className="w-full" disabled={!valid || invalid} isLoading={busy} onClick={submit}>Tiếp tục</Button>}>
      <div className="flex flex-col gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-lg)]">
        <SelectField label="Nhà cung cấp" value={provider.name} logo={<ProviderLogo providerId={provider.id} size={24} />}
          onOpen={openProvider} openLabel="Chọn nhà cung cấp" />
        <>
          {loan && <SelectField label="Tra cứu theo" value={METHOD_LABEL[method ?? "contract"]} onOpen={methods > 1 ? openMethod : undefined} openLabel="Đổi cách tra cứu" />}
          <TextField label={codeLabel} aria-label={codeLabel} autoFocus value={code} maxLength={phone ? 10 : 50} inputMode={phone ? "numeric" : undefined} error={error}
            onChange={e => change(e.target.value)} onFocus={() => setKeyboard(true)} onKeyDown={e => { if (e.key === "Enter") submit() }}
            /* Filled: the DS TextField's own solid clear (ClearIcon) while focused — no outline X drawn here (user 2026-11-26). */
            onClear={() => change("")}
            trailingIcon={code ? undefined
              /* Phone (Cước trả sau): contacts icon like every VAS phone field; other codes keep the "Dán" chip. */
              : phone ? <IconButton icon={ContactBookIcon} size="24" label="Danh bạ" onClick={() => r.set({ state: "contacts" })} />
              : <span className="flex w-full justify-end whitespace-nowrap"><TextButton size="20" leftIcon={<Icon icon={ClipboardPasteIcon} size={16} aria-hidden />} onClick={() => change(sample)}>Dán</TextButton></span>} />
          {!phone && <TextButton className="h-[40px] self-start text-foreground-secondary" leftIcon={<Icon icon={InformationCircleIcon} size={20} aria-hidden />} rightIcon={<Icon icon={ArrowRight01Icon} size={20} aria-hidden />} onClick={() => r.set({ state: "photoview" })}>Cách tra cứu mã</TextButton>}
        </>
      </div>
    </VasScreen>
  )
}
