"use client"
/* Màn số tiền v2 (Huy 07/12 "apply hai option này vào các cây hiện tại nạp chuyển rút … tất cả các cây trong core wallet").
   Cùng một MoneyScreen cho Nạp · Rút · Chuyển · QR · Sinh lời; chỉ đổi phần trình bày. Logic (hạn mức, nguồn tiền, sheet,
   Face ID / Smart OTP, lỗi) vẫn là của MoneyScreen — màn này nhận kết quả đã tính sẵn.
   Huy 08/12 "Header bên nhận apply cho tất cả": header bên nhận là MẶC ĐỊNH cho mọi luồng ví (VinClub + GSM).
   So sánh: ?amountUi=ab (thẻ A → B) · ?amountUi=old (màn số tiền cũ). */
import * as React from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { AmountHero } from "@vsp/design-system/components/composite/payment-amount/payment-amount"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { NoteRow } from "../amount-v2/_note-row"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ArrowDown02Icon } from "@hugeicons/core-free-icons"
import { PayCta, PayHomeBar } from "../_parts"
import { WalletLogo } from "../_wallet-logo"
import { Phone, Button, TextButton, Identity, MerchantArt, SourceCards, useWalletName, useEarnName } from "./_ui"
import { historyStyles as h } from "./_history-parts"
import { lastDigits, money, purposeTitle, sourceOptions, totalOf, valueOf, type Draft } from "./_model"
import { cn } from "@core/lib/utils"
import s from "../amount-v2/amount-v2.module.css"

export type AmountUi = "ab" | "header"

/** Bố cục màn số tiền: mặc định "header"; ?amountUi=ab → thẻ A → B; ?amountUi=old → null (màn cũ). Không nhớ qua case khác. */
export function useAmountUi(): AmountUi | null {
  const v = useSearchParams().get("amountUi")
  return v === "old" ? null : v === "ab" ? "ab" : "header"
}

/** Logo bên nhận ở Header bên nhận (Huy 08/12 "logo để đó nhìn không ok… bỏ luôn… hay để góc trái giống Revolut"):
 *  Huy 08/12 (sau 3b537ee5, fd00f10b "logo nằm bên phải"): tên + dòng phụ ở giữa hàng header (vị trí title); mặc định logo nhỏ ở góc phải (slot trailing); ?amountHead=none = không logo. */
export function useAmountHead(): "logo" | "none" {
  return useSearchParams().get("amountHead") === "none" ? "none" : "logo"
}

type Party = { name: string; detail: string; bank?: string; merchant?: boolean; wallet?: boolean; earn?: boolean }

export function MoneyV2({ ui, draft, update, onBack, onKey, onPay, disabled, amountError, fixed, overlay, muted, openSource, openNote, showNote, noteLabel, extra, noLinked, noAdd, invalidSource, scenarioId, tint, onFund, authing, loading, fundingTab, wallets, offer }: {
  ui: AmountUi; draft: Draft; update: (patch: Partial<Draft>) => void; onBack: () => void; onKey: (k: string) => void; onPay: () => void
  disabled: boolean; amountError?: string; fixed: boolean; overlay?: React.ReactNode; muted: boolean
  openSource: () => void; openNote: () => void; showNote: boolean; noteLabel?: string; extra?: React.ReactNode
  noLinked: boolean; noAdd: boolean; invalidSource: boolean; scenarioId: string; tint?: "earn"
  /** Thiếu số dư ví: "Nạp thêm" cạnh lỗi (như màn cũ). */ onFund?: () => void
  /** Đang Face ID / PIN Smart OTP: bàn phím đóng. */ authing?: boolean
  /** Đang tải / đang tính phí: nút ở trạng thái tải. */ loading?: boolean
  /** Nạp / Rút: tab Nạp tiền | Rút tiền ở giữa header (thay tên bên nhận, không logo góc phải). */ fundingTab?: React.ReactNode
  /** Nạp / Rút: cụm ví trên số tiền — Tài khoản chính (main; không có ở luồng Sinh lời) và dải ví Earn trượt mở khi earnOpen. */
  wallets?: { main?: string; earn: string; earnOpen: boolean }
  /** Nạp: thẻ "Nạp vào Sinh lời" (Bật ngay / Tắt); nhận dòng số dư làm dòng chính của thẻ. */ offer?: (head?: React.ReactNode) => React.ReactNode
}) {
  /* Trạng thái bàn phím để xem từng khoảnh khắc trên Engine (?kb=closed · paying · review); bình thường không có. */
  const kb = useSearchParams().get("kb")
  const [step, setStep] = React.useState<"enter" | "review">(kb === "review" ? "review" : "enter")
  const wallet = useWalletName()
  const earnName = useEarnName()
  const head = useAmountHead()
  const [keypadOff, setKeypadOff] = React.useState(kb === "closed" || kb === "paying")
  /* Bấm "Xác thực giao dịch" khi bàn phím đang mở: bàn phím trượt xuống, nút giữ chỗ và quay loading; trượt xong mới mở Face ID / PIN. */
  const [paying, setPaying] = React.useState(kb === "paying")
  const lak = draft.currency === "LAK"
  const amount = Number(draft.amount || 0)
  const total = totalOf(draft)
  /* Huy 07/12: miễn phí → "Xác thực giao dịch" (trước là "Xác nhận giao dịch"), bấm là đóng bàn phím + xác thực; có phí (hoặc ngoại tệ) → "Tiếp tục",
     đóng bàn phím, hiện bảng tổng, rồi "Xác thực giao dịch". */
  const needsReview = draft.fee > 0 || lak
  const reviewing = amount > 0 && !amountError && (step === "review" || (fixed && needsReview))
  React.useEffect(() => { if (kb) return; if (!amount || amountError) { setStep("enter"); setKeypadOff(false) } }, [amount, amountError, kb])
  /* Huy 08/12 — bàn phím tự đóng khi: chạm nội dung / chọn thẻ nguồn tiền, mở sheet (Xem tất cả, nội dung, Chi tiết Sinh lời),
     popup lỗi (thiếu số dư, vượt hạn mức), đang Face ID / PIN. Mở lại khi: chạm số tiền, đóng sheet / popup, huỷ Face ID. */
  const keypadOpen = !fixed && step === "enter" && !keypadOff && !authing && !overlay
  const covered = !!authing || !!overlay
  const wasCovered = React.useRef(false)
  React.useEffect(() => {
    if (covered) { wasCovered.current = true; setPaying(false); return }
    if (wasCovered.current) { wasCovered.current = false; if (step === "enter" && !kb) setKeypadOff(false) }
  }, [covered, step, kb])
  /* Huy 10–11/12: nút bấm cuối (mở Face ID / Smart OTP) luôn là "Xác thực giao dịch"; có phí thì trước đó là "Tiếp tục". Cùng một kiểu CTA thường (Huy 11/12 bỏ khiên / glow / nền kim loại). */
  const finalCta = !(needsReview && !reviewing)
  const cta = finalCta ? "Xác thực giao dịch" : "Tiếp tục"
  const next = () => {
    if (needsReview && !reviewing) { setStep("review"); return }
    if (keypadOpen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setKeypadOff(true); setPaying(true); return }
    setKeypadOff(true)
    onPay()
  }
  const keypadClosed = (event: React.TransitionEvent) => {
    if (event.target !== event.currentTarget || !paying || kb) return
    setPaying(false); onPay()
  }
  const reopen = () => { if (fixed) return; setStep("enter"); setKeypadOff(false) }
  /* Chọn thẻ nguồn tiền = người dùng rời bàn phím → đóng (chạm số tiền để mở lại). */
  const pickSource = (patch: Partial<Draft>) => { if ("source" in patch) setKeypadOff(true); update(patch) }

  /* Bên gửi (A) / bên nhận (B) theo loại giao dịch. Nạp: ngân hàng → ví · Rút: ví → ngân hàng · Chuyển / QR: nguồn → người nhận. */
  const sel = sourceOptions(draft).find(o => o.id === draft.source)
  const earnSide = draft.product === "earn" || !!draft.viaEarn
  const walletSide: Party = earnSide ? { name: "Sinh lời", detail: `Số dư ${money(draft.earnBalance ?? 0)}đ`, earn: true } : { name: `Ví ${wallet}`, detail: `Số dư ${money(draft.walletBalance)}đ`, wallet: true }
  const selSide: Party = !sel ? walletSide : sel.bank ? { name: sel.name, detail: lastDigits(sel.detail), bank: sel.name }
    : { name: sel.id === "earn" ? "Sinh lời" : `Ví ${wallet}`, detail: `Số dư ${money(sel.balance ?? draft.walletBalance)}đ`, earn: sel.id === "earn", wallet: sel.id !== "earn" }
  const recipient: Party = draft.purpose === "merchant" ? { name: draft.beneficiary, detail: draft.account, merchant: true }
    : draft.bank === "VinPay" ? { name: draft.contactName ?? draft.beneficiary, detail: `Ví ${wallet} · ${draft.account}`, wallet: true /* Scan QR 10/12 (QD-open-empty, QD-open-insufficient): người nhận là ví → logo ví (vàng VinClub, V-Smart GSM), không chữ cái "VA" */ }
    : { name: draft.contactName ?? draft.beneficiary, detail: `${draft.bank} · ${draft.account}`, bank: draft.bank }
  const [from, to] = draft.purpose === "topup" ? [selSide, walletSide] : draft.purpose === "withdraw" ? [walletSide, selSide] : [selSide, recipient]
  /* "Thay đổi" nằm ở phía có thể đổi: Nạp / Chuyển / QR đổi nguồn (A), Rút đổi ngân hàng nhận (B). */
  const changeFrom = draft.purpose !== "withdraw"

  const art = (p: Party) => p.bank ? <span className={cn(h.partyLogo, s.partyLogo, s.partyMerchant)}><BankLogo variant="recipient" name={p.bank} size={28} /></span>
    : p.merchant ? <span className={cn(h.partyLogo, s.partyLogo, s.partyMerchant)}><MerchantArt className={s.merchantArt} /></span>
    : p.earn ? <span className={cn(h.partyLogo, s.partyLogo)}><Identity name="VinPay Earn" /></span>
    : p.wallet ? <span className={cn(h.partyLogo, s.partyLogo, s.partyMerchant)}><WalletLogo fit="avatar" /* Huy 10/12 "sao có chút xíu vậy": cỡ theo ô tròn như logo ngân hàng */ /></span>
    : <span className={cn(h.partyLogo, s.partyLogo)}><Identity name={p.name} /></span>
  const change = <Button size="32" variant="secondary" onClick={openSource}>Thay đổi</Button>
  const party = (p: Party, withChange: boolean) => <div className={h.party}>{art(p)}<div><strong>{p.name}</strong><p>{p.detail}</p></div>{withChange && !noLinked && change}</div>
  const abBlock = <div className={cn(h.detailCard, h.parties, s.ab)}>
    {party(from, changeFrom)}
    <div className={cn(h.direction, s.dir)}><Icon icon={ArrowDown02Icon} size={16} /></div>
    {party(to, !changeFrom)}
  </div>

  const header = ui === "header"
  /* Logo bên nhận (Identity DLS) ở góc phải hàng header; ?amountHead=none không có logo. */
  const avatar = to.bank ? <Identity size="sm" name={to.name} bank bankName={to.bank} /> : to.merchant ? <Identity size="sm" name={to.name} merchant /> : to.earn ? <Identity size="sm" name="VinPay Earn" /> : <Identity size="sm" name={to.wallet ? "VinPay" : to.name} />
  /* Huy 08/12 "tên ví nằm center phía trên header", "logo nằm bên phải": tên + dòng phụ ở vị trí title (giữa hàng header), logo nhỏ ở góc phải;
     ?amountHead=none bỏ logo. */
  const recipientTitle = <div className={s.recipientHeader} data-recipient-title data-wallet={to.wallet || undefined}><span className={s.headerName}>{to.name}</span><span className={s.headerDetail}>{to.wallet ? <span className={s.detailRow}><span className={s.detailBadge} aria-hidden><WalletLogo width={13} height={8} /></span>{/* Huy 10/12 "logo nhỏ thôi và có xám tròn ở ngoài" */}<span className={s.detailText}>{to.detail}</span></span> : to.detail}</span></div>

  /* Lời nhắn mặc định = câu điền sẵn lúc mở màn (theo luồng, _model): giữ nguyên → chữ nhạt; người dùng sửa → chữ thường. */
  const firstNote = React.useRef(draft.note)
  const footer = <div className={s.footer} data-core-footer data-earn={earnSide || undefined /* Huy 15/12 "nút rút sinh lời button theo màu sinh lời" */}>
    <PayCta cta={cta} onCta={next} disabled={disabled || paying || !!authing} loading={loading || paying || !!authing /* Huy 10/12 "lúc đang faceID phải loading button": từ lúc bấm tới khi xác thực xong */} secure={false} hidden={!amount /* chưa nhập: không hiện nút; nhập xong hiện; lỗi → disabled (Huy 10/12) */} />
    <div className={s.keypad} data-open={keypadOpen || undefined} aria-hidden={!keypadOpen} onTransitionEnd={keypadClosed}>
      <div className={s.keypadInner}><Keyboard variant="payment" onPress={onKey} onDel={() => onKey("del")} /></div>
    </div>
    <PayHomeBar />
  </div>

  return <Phone title={header ? "" : purposeTitle(draft)} headerCenter={header ? fundingTab ? <div className={s.fundingTab}>{fundingTab}</div> : recipientTitle : undefined} trailing={header && head === "logo" && !fundingTab && !to.wallet /* Huy 10/12 "logo để ở đây nhé trước vinpay": người nhận là ví → logo nằm đầu dòng phụ, không ở góc phải */ ? avatar : undefined} headerTint={tint}
    onBack={() => step === "review" && !fixed ? setStep("enter") : onBack()} scenarioId={scenarioId} headerTone="white" footer={footer} overlay={overlay}>
    <div className={s.screen} data-step={reviewing ? "review" : "enter"} data-layout={header ? undefined : "ab"} data-muted={muted || undefined}>
      {!header && abBlock}
      <div className={s.amount} onClick={reviewing || keypadOff ? reopen : undefined} data-editable={(reviewing || keypadOff) && !fixed || undefined}>
        {/* Huy 10/12 "tài khoản chính hay số dư sinh lời để thành 1 dòng text, trên số 0": một dòng chữ căn giữa ngay trên số tiền
            (không nền, không thẻ) — "Tài khoản chính: …" ↔ "VinPay Earn / V-Smart Earn: …"; Bật / Tắt Sinh lời thì dòng trượt dọc đổi chữ. */}
        {wallets && <div className={s.balanceLine} data-earn-open={wallets.earnOpen || undefined} data-single={!wallets.main || undefined} data-funding-balance>
          <div className={s.balanceTrack}>
            {wallets.main && <p className={s.balanceText} aria-hidden={wallets.earnOpen || undefined}>Tài khoản chính: <strong>{wallets.main}</strong></p>}
            <p className={s.balanceText} data-earn aria-hidden={!wallets.earnOpen || undefined}>{earnName}: <strong>{wallets.earn}</strong></p>
          </div>
        </div>}
        <AmountHero value={draft.amount ? money(amount) : ""} unit={lak ? "LAK" : "đ"} readOnly={!keypadOpen /* bàn phím đóng (kể cả dưới sheet / Face ID) thì số tiền không còn con trỏ */} invalid={!!amountError} />
        {lak && amount > 0 && <p className={s.subline}>≈ {money(valueOf(draft))}đ</p>}
        {amountError ? <div className={s.errorRow}><p className={s.error} role="alert">{amountError}</p>{onFund && <TextButton size="20" onClick={onFund}>Nạp thêm</TextButton>}</div>
          : amount > 0 && <p className={cn(s.subline, !draft.fee && s.free)}>{draft.fee ? `Phí giao dịch ${money(draft.fee)}đ` : "Miễn phí giao dịch"}</p> /* Huy 08/12: phí chỉ hiện sau khi nhập số tiền; trống thì không hiện gì */}
        {showNote && <NoteRow text={draft.note} placeholder={noteLabel} muted={draft.note === firstNote.current /* Huy 09/12 "default là có sẵn lời nhắn và màu nhạt" */} onEdit={openNote} />}
        {offer?.() /* Huy 09/12 "nằm dưới số 0": thẻ Nạp vào Sinh lời ngay dưới số tiền / phí; khối số dư vẫn ở trên */}
        {extra /* Huy 09/12 "card đó nằm trên gần số tiền hơn": thẻ Sinh lời ngay dưới số tiền/phí (đảo lại lần 08/12); nguồn tiền vẫn sát nút. */}
      </div>
      {/* Header bên nhận: nguồn tiền là hàng thẻ cũ (SourceCards — chỉ nguồn khả dụng, tự chuyển nguồn, Xem tất cả). */}
      {header && amount > 0 /* Huy 11/12 "chưa nhập thì ko có": chưa nhập số tiền thì chưa hiện cụm nguồn tiền (như nút, như trang thử) */ && <div className={s.methods}><SourceCards draft={draft} update={pickSource} onAll={openSource} noLinked={noLinked} noAdd={noAdd} invalid={invalidSource} /></div>}
      {reviewing && <div className={s.review}>
        {/* Huy 10/12 "bỏ dòng tỉ giá phí ra trên tổng phí": bảng sau Tiếp tục chỉ còn dòng Tổng (quy đổi ≈ đ vẫn ở dưới số tiền). */}
        <div className={cn(s.line, s.totalLine)}><span className={s.totalLabel}>{draft.purpose === "merchant" ? "Tổng thanh toán" : "Tổng số tiền"}</span><span className={s.totalValue}>{money(total)}đ</span></div>
      </div>}
    </div>
  </Phone>
}
