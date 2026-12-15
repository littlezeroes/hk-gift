"use client"

/* Màn số tiền v2 (Huy 07/12/2026 — kết hợp Revolut × Phantom, bản thử, không thay MoneyScreen hiện tại).
   Một màn, hai trạng thái, mỗi trạng thái một việc:
   1. Nhập số tiền: số to ở giữa + một pill nguồn tiền + (chuyển tiền) lời nhắn + nút + bàn phím. Không phí, không ưu đãi.
   2. Bấm nút → bàn phím đóng.
      · Miễn phí, không ưu đãi → vào xác thực luôn.
      · Có phí / có ưu đãi → hiện các dòng chọn (Nguồn · phí, Voucher, VPoint) + "Tổng thanh toán"; nút ghi đúng số cuối cùng.
        Không phải bước xác nhận: bấm nút là xác thực. Chạm số tiền để quay lại sửa.
   Phí cộng thêm: tổng = số tiền + phí − voucher − VPoint. Copy trong file này là bản nháp, chờ ux-writer + Huy duyệt. */

import * as React from "react"
import { useEarnServiceIcon } from "@core-app/(vsp)/sinhloi/earn-service-icon"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { AmountHero } from "@vsp/design-system/components/composite/payment-amount/payment-amount"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { PayCta, PayHomeBar } from "../_parts"
import { Phone, Sheet, Button, TextButton, Identity, MerchantArt } from "../flows/_ui"
import { historyStyles as h } from "../flows/_history-parts"
import { WalletLogo } from "../_wallet-logo"
import { MethodCards } from "@vsp/design-system/components/composite/payment-sources/payment-sources"
import { FaceIdHud } from "../flows/_auth-layout"
import { cn } from "@core/lib/utils"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ArrowDown02Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { NoteRow } from "./_note-row"
import s from "./amount-v2.module.css"

type SourceId = "wallet" | "vietinbank" | "techcombank" | "mb" | "earn"
/* Ngân hàng liên kết: không biết số dư → luôn khả dụng, thẻ ghi số tài khoản rút gọn (logic SourceCards cũ). */
type Source = { id: SourceId; name: string; balance?: number; detail?: string; bank?: boolean }
const SOURCES: Record<SourceId, Source> = {
  wallet: { id: "wallet", name: "Ví VinPay", balance: 5_000_000 },
  vietinbank: { id: "vietinbank", name: "VietinBank", detail: "*122", bank: true },
  techcombank: { id: "techcombank", name: "Techcombank", detail: "*789", bank: true },
  mb: { id: "mb", name: "MB Bank", detail: "*456", bank: true },
  earn: { id: "earn", name: "Sinh lời", balance: 3_250_000 },
}
const PAY_SOURCES: SourceId[] = ["wallet", "vietinbank", "techcombank", "mb"]
const srcDesc = (o: Source) => o.bank ? o.detail ?? "" : `${fmt(o.balance ?? 0)}đ`
type Voucher = { id: string; code: string; off: number; detail: string }
const VOUCHERS: Voucher[] = [
  { id: "v50", code: "GIAM50K", off: 50_000, detail: "Đơn từ 500.000đ" },
  { id: "v20", code: "HIGHLANDS20", off: 20_000, detail: "Đơn từ 100.000đ" },
]

type CaseId = "deposit" | "withdraw" | "transfer-wallet" | "transfer-bank" | "qr-pay" | "qr-fixed" | "intl"
type Case = {
  title: string; cta: string; recipient: { name: string; detail: string; bank?: boolean; merchant?: boolean; flag?: string }
  sources: SourceId[]; source: SourceId; fee: (src: SourceId, amount: number) => number
  offers?: boolean; vpoint?: boolean; note?: string; fixed?: number; preset?: number
  /** QR quốc tế: số nhập là ngoại tệ, quy đổi ra đồng. */ foreign?: { unit: string; rate: number }
}
const CASES: Record<CaseId, Case> = {
  deposit: { title: "Nạp tiền", cta: "Nạp tiền", recipient: { name: "Ví VinPay", detail: "Số dư 5.000.000đ" }, sources: ["vietinbank"], source: "vietinbank", fee: () => 0 },
  withdraw: { title: "Rút tiền", cta: "Rút tiền", recipient: { name: "VietinBank", detail: "*4821", bank: true }, sources: ["wallet"], source: "wallet", fee: () => 0 },
  "transfer-wallet": { title: "Chuyển tiền", cta: "Chuyển tiền", recipient: { name: "Nguyễn Văn An", detail: "Ví VinPay · 0912 *** 678" }, sources: [...PAY_SOURCES, "earn"], source: "wallet", fee: () => 0, note: "Nguyen Van An chuyen tien" },
  "transfer-bank": { title: "Chuyển tiền", cta: "Chuyển tiền", recipient: { name: "Trần Thị Bình", detail: "Techcombank · *7120", bank: true }, sources: PAY_SOURCES, source: "wallet", fee: src => src === "wallet" ? 2_000 : 0, note: "Nguyen Van An chuyen tien" },
  "qr-pay": { title: "Thanh toán", cta: "Thanh toán", recipient: { name: "Highlands Coffee", detail: "Vincom Bà Triệu", merchant: true }, sources: PAY_SOURCES, source: "wallet", fee: () => 0, offers: true },
  "qr-fixed": { title: "Thanh toán", cta: "Thanh toán", recipient: { name: "Highlands Coffee", detail: "Vincom Bà Triệu", merchant: true }, sources: PAY_SOURCES, source: "wallet", fee: src => src === "vietinbank" ? 1_100 : 0, offers: true, fixed: 685_000 },
  intl: { title: "Thanh toán", cta: "Thanh toán", recipient: { name: "Lao Coffee House", detail: "Viêng Chăn, Lào", merchant: true }, sources: PAY_SOURCES, source: "wallet", fee: () => 12_000, foreign: { unit: "₭", rate: 1.2 } },
}

const fmt = (n: number) => Math.round(n).toLocaleString("vi-VN")
const digits = (v: string) => v.replace(/\D/g, "")

export default function AmountV2() {
  const params = useSearchParams()
  const earnIcon = useEarnServiceIcon()
  const id = (params.get("case") as CaseId) in CASES ? params.get("case") as CaseId : "transfer-bank"
  /* Config (Huy 07/12 "thiếu miễn phí / có phí / số tiền có sẵn — làm dùng config"):
     ?fee=0|1 · ?fixed=0|1 số tiền nhập / có sẵn · ?foreign=0|1 ngoại tệ (LAK) · ?voucher=0|1 ưu đãi · ?vpoint=0|1. Không truyền = theo luồng. */
  const cfg = (k: string) => params.get(k), on = (k: string, dflt?: boolean) => cfg(k) === "1" ? true : cfg(k) === "0" ? false : Boolean(dflt)
  const feeCfg = cfg("fee"), fixedCfg = cfg("fixed")
  const foreign = on("foreign", Boolean(CASES[id].foreign))
  const base0: Case = { ...CASES[id], foreign: foreign ? CASES.intl.foreign : undefined, ...(foreign && !CASES[id].foreign ? { recipient: CASES.intl.recipient, fee: CASES.intl.fee } : {}) }
  const flatFee = base0.foreign ? 12_000 : 2_000
  const c: Case = {
    ...base0,
    fee: feeCfg === "0" ? () => 0 : feeCfg === "1" ? (src, b) => base0.fee(src, b) || flatFee : base0.fee,
    fixed: fixedCfg === "0" ? undefined : fixedCfg === "1" ? Number(digits(params.get("amount") ?? "")) || base0.fixed || 500_000 : base0.fixed,
    offers: on("voucher", base0.offers),
    vpoint: on("vpoint", base0.offers),
  }
  /* Huy 07/12: header chỉ có tiêu đề ("Chuyển tiền"), dưới là thẻ A → B y như Kết quả giao dịch (cùng class receipt), A có nút Thay đổi. ?layout=revolut = bản header Revolut cũ. */
  /* Phương án C (Huy 07/12, ?layout=header): bỏ tiêu đề; header chỉ có icon + 2 dòng (tên · mô tả) bên nhận.
     Chưa chọn nguồn → mặc định Ví VinPay, ghi số dư dưới số tiền; bấm Tiếp tục → hàng nguồn thanh toán vuốt ngang (MethodCards) như cũ. */
  const headerMode = params.get("layout") === "header"
  const ab = !headerMode && params.get("layout") !== "revolut"
  const [raw, setRaw] = React.useState(String(c.fixed ?? (params.get("amount") ? digits(params.get("amount")!) : "")))
  const [step, setStep] = React.useState<"enter" | "review">("enter")
  const [source, setSource] = React.useState<SourceId>(c.source)
  const [voucher, setVoucher] = React.useState<string | null>(c.offers ? "v50" : null)
  const [usePoints, setUsePoints] = React.useState(Boolean(c.vpoint))
  const [note, setNote] = React.useState(c.note ?? "")
  const [draftNote, setDraftNote] = React.useState(note)
  const [sheet, setSheet] = React.useState<null | "source" | "voucher" | "note">(null)
  const [keypadOff, setKeypadOff] = React.useState(false)
  const [auth, setAuth] = React.useState<null | "pending" | "done">(null)

  const typed = Number(raw || 0)
  const base = c.foreign ? Math.round(typed * c.foreign.rate) : typed
  const fee = typed ? c.fee(source, base) : 0
  const v = c.offers ? VOUCHERS.find(x => x.id === voucher && base >= (x.off * 10)) ?? null : null
  const points = c.vpoint && usePoints && typed ? Math.min(2_000, Math.max(0, base + fee - (v?.off ?? 0))) : 0
  const total = Math.max(0, base + fee - (v?.off ?? 0) - points)
  const differs = total !== typed || Boolean(c.foreign)
  const needsReview = fee > 0 || Boolean(v) || points > 0 || Boolean(c.foreign)
  /* Logic SourceCards cũ (PRD 18/11): hàng nguồn chỉ hiện nguồn khả dụng; nguồn đang chọn không đủ số dư → tự chuyển sang nguồn khả dụng đầu tiên
     (thường là ngân hàng). Không nguồn nào khả dụng → giữ ví ở trạng thái không đủ số dư. Nguồn không khả dụng chỉ thấy trong "Xem tất cả". */
  const walletLow = params.get("wallet") === "low"
  const balanceOf = (o: Source) => o.id === "wallet" && walletLow ? 100_000 : o.balance
  const usable = (sid: SourceId) => { const b = balanceOf(SOURCES[sid]); return b === undefined || b >= total }
  const available = c.sources.filter(usable)
  React.useEffect(() => {
    if (typed > 0 && available.length && !available.includes(source)) setSource(available[0])
  }, [typed, available, source])
  const src = { ...SOURCES[source], balance: balanceOf(SOURCES[source]) }
  const short = typed > 0 && src.balance !== undefined && src.balance < total
  /* Số tiền có sẵn: không có bàn phím; có phí / ưu đãi thì các dòng hiện ngay từ đầu. */
  const reviewing = (step === "review" || (Boolean(c.fixed) && needsReview)) && typed > 0

  const pay = () => { setAuth("pending"); window.setTimeout(() => setAuth("done"), 1100); window.setTimeout(() => setAuth(null), 2600 /* check bay lên xong → trang thử quay lại màn nhập */) }
  const next = () => {
    if (!typed || short) return
    if (step === "enter" && needsReview && !reviewing) { setStep("review"); return }
    /* Miễn phí: bàn phím đóng, màn giữ nguyên (không hiện dòng nào), vào xác thực luôn. */
    if (step === "enter") setKeypadOff(true)
    pay()
  }
  const key = (k: string) => {
    if (c.fixed) return
    setRaw(prev => {
      if (k === "del") return prev.slice(0, -1)
      const nextRaw = (prev + k).replace(/^0+/, "")
      return nextRaw.length > 10 ? prev : nextRaw
    })
  }

  /* Huy 07/12: nút mở Face ID luôn là "Xác nhận giao dịch" (miễn phí: ngay bước nhập; có phí: sau khi hiện bảng). Có phí ở bước nhập = "Tiếp tục". */
  /* Huy 10–11/12: nút bấm cuối luôn là "Xác thực giao dịch", cùng kiểu CTA thường như "Tiếp tục". */
  const finalCta = !(needsReview && !reviewing)
  const cta = finalCta ? "Xác thực giao dịch" : "Tiếp tục"
  const keypadOpen = step === "enter" && !c.fixed && !keypadOff

  const overlay = auth ? <FaceIdHud done={auth === "done"} />
    : sheet === "source" ? <Sheet title={c.title === "Nạp tiền" ? "Nạp tiền từ" : "Nguồn tiền"} onClose={() => setSheet(null)}>
        <div>{c.sources.map(sid => {
          const o = SOURCES[sid], f = typed ? c.fee(sid, base) : 0
          return <ItemListItem key={sid} prefixType={o.bank ? undefined : "avatar"} prefix={o.bank ? <BankLogo variant="recipient" name={o.name} /> : <Identity name={o.id === "earn" ? "VinPay Earn" : "VinPay"} />}
            label={o.name} sublabel={usable(sid) ? `${srcDesc({ ...o, balance: balanceOf(o) })}${f ? ` · phí ${fmt(f)}đ` : ""}` : `${fmt(balanceOf(o) ?? 0)}đ · Không đủ số dư`} disabled={!usable(sid)}
            suffix={<Radio checked={source === sid} disabled={!usable(sid)} onPress={() => { setSource(sid); setSheet(null) }} aria-label={`Chọn ${o.name}`} />} />
        })}</div>
      </Sheet>
    : sheet === "voucher" ? <Sheet title="Ưu đãi" onClose={() => setSheet(null)}>
        <div>{VOUCHERS.map(x => <ItemListItem key={x.id} label={`${x.code} · giảm ${fmt(x.off)}đ`} sublabel={x.detail} disabled={base < x.off * 10}
            suffix={<Radio checked={voucher === x.id} onPress={() => { setVoucher(x.id); setSheet(null) }} aria-label={`Chọn ${x.code}`} />} />)}
          <ItemListItem label="Không dùng voucher" suffix={<Radio checked={!voucher} onPress={() => { setVoucher(null); setSheet(null) }} aria-label="Không dùng voucher" />} /></div>
      </Sheet>
    : sheet === "note" ? <Sheet title="Lời nhắn" onClose={() => setSheet(null)}>
        <TextField label="Lời nhắn" value={draftNote} onChange={e => setDraftNote(e.target.value)} maxLength={50} clearable />
        <Button className="w-full" onClick={() => { setNote(draftNote); setSheet(null) }}>Lưu</Button>
      </Sheet>
    : null

  const footer = <div className={s.footer} data-core-footer>
    <PayCta cta={cta} onCta={next} disabled={!typed || short} loading={!!auth /* Huy 10/12: đang Face ID → nút loading */} secure={false} hidden={!typed} />
    <div className={s.keypad} data-open={keypadOpen || undefined} aria-hidden={!keypadOpen}>
      <div className={s.keypadInner}><Keyboard variant="payment" onPress={key} onDel={() => key("del")} /></div>
    </div>
    <PayHomeBar />
  </div>

  const pickSource = c.sources.length > 1 ? () => setSheet("source") : undefined

  /* Theo sát Phantom (Huy 07/12 "tham khảo sát phantom"):
     Nhập  = dòng đích · số tiền to căn trái · khoảng trống · một dòng nguồn tiền (mờ) · nút · bàn phím.
     Chọn  = số tiền to căn trái (chạm để sửa) · khoảng trống · danh sách dòng "nhãn nhỏ / giá trị" dồn đáy ngay trên nút
             (Phantom Review Send: Recipient · Payment "Cash · $0.20 fee" · They Get). */
  /* Header theo Revolut (Huy 07/12): giữa là tên người nhận + tài khoản, phải là ảnh người nhận; thay dòng "Đến …". */
  const headerCenter = <div className={s.headerCenter}><span className={s.headerName}>{c.recipient.name}</span><span className={s.headerDetail}>{c.recipient.detail}</span></div>
  const headerAvatar = <Identity size="sm" name={c.recipient.name === "Ví VinPay" ? "VinPay" : c.recipient.name} bank={c.recipient.bank} bankName={c.recipient.bank ? c.recipient.detail.split(" ·")[0] : undefined} merchant={c.recipient.merchant} />
  const srcLogo = src.bank ? <BankLogo variant="recipient" name={src.name} /> : <Identity name={src.id === "earn" ? "VinPay Earn" : "VinPay"} />
  /* Logo bên gửi / bên nhận theo đúng thẻ parties của Kết quả giao dịch (registry/features/history/screens.tsx ReceiptParties). */
  const partyArt = (kind: { wallet?: boolean; earn?: boolean; bank?: string; merchant?: boolean }) =>
    kind.bank ? <span className={cn(h.partyLogo, s.partyLogo, s.partyMerchant)}><BankLogo variant="recipient" name={kind.bank} size={28} /></span>
    : kind.merchant ? <span className={cn(h.partyLogo, s.partyLogo, s.partyMerchant)}><MerchantArt className={s.merchantArt} /></span>
    : kind.earn ? <img src={earnIcon} alt="" width={44} height={44} />
    : <span className={cn(h.partyLogo, s.partyLogo, s.partyMerchant)}><WalletLogo fit="avatar" /* Huy 10/12 "sao có chút xíu vậy": cỡ theo ô tròn như logo ngân hàng */ /></span>
  const fromArt = partyArt(src.bank ? { bank: src.name } : { earn: src.id === "earn", wallet: src.id === "wallet" })
  const toArt = partyArt(c.recipient.bank ? { bank: c.recipient.detail.split(" ·")[0] } : c.recipient.merchant ? { merchant: true } : c.recipient.name === "Ví VinPay" ? { wallet: true } : { bank: undefined })
  const chevron = <Icon icon={ArrowRight01Icon} size={16} strokeWidth={1.75} aria-hidden="true" />
  const abBlock = <div className={cn(h.detailCard, h.parties, s.ab)}>
    <div className={h.party}>{fromArt}<div><strong>{src.name}</strong><p>{src.bank ? src.detail : `Số dư ${fmt(src.balance ?? 0)}đ`}</p></div>
      {pickSource && <Button size="32" variant="secondary" onClick={pickSource}>Thay đổi</Button>}</div>
    <div className={cn(h.direction, s.dir)}><Icon icon={ArrowDown02Icon} size={16} /></div>
    <div className={h.party}>{c.recipient.merchant || c.recipient.bank || c.recipient.name === "Ví VinPay" ? toArt : <span className={cn(h.partyLogo, s.partyLogo)}><Identity name={c.recipient.name} /></span>}<div><strong>{c.recipient.name}</strong><p>{c.recipient.detail}</p></div></div>
  </div>

  /* Huy 08/12 "logo cho về giữa trên cái Highlands Coffee": logo bên nhận căn giữa, trên tên + mô tả (dài quá thì "…"). */
  const recipientTop = <div className={s.recipientTop}><div className={s.recipientHeader}><span className={s.headerName}>{c.recipient.name}</span><span className={s.headerDetail}>{c.recipient.detail}</span></div></div>
  return <Phone title={headerMode ? "" : c.title} headerCenter={headerMode ? React.cloneElement(headerAvatar, { size: "lg" }) : ab ? undefined : headerCenter} trailing={ab || headerMode ? undefined : headerAvatar} onBack={() => step === "review" && !c.fixed ? setStep("enter") : history.back()} scenarioId={`amount-v2-${id}`} headerTone="white" footer={footer} overlay={overlay}>
    <div className={s.screen} data-step={reviewing ? "review" : "enter"} data-layout={ab ? "ab" : undefined}>
      {ab && abBlock}
      {headerMode && recipientTop}
      <div className={s.amount} onClick={() => { if (reviewing && !c.fixed) setStep("enter") }} data-editable={reviewing && !c.fixed || undefined}>
        <AmountHero value={raw ? fmt(typed) : ""} unit={c.foreign?.unit ?? "đ"} readOnly={Boolean(c.fixed) || reviewing || keypadOff} invalid={short} />
        {c.foreign && typed > 0 && <p className={s.subline}>≈ {fmt(base)}đ</p>}
        {/* Huy 07/12 "phí giao dịch phải để dưới số tiền": có phí thì một dòng ngay dưới số tiền (cả lúc nhập); miễn phí không hiện gì. */}
        {/* Huy 07/12: dưới số tiền luôn có dòng phí — có phí ghi số, miễn phí ghi "Miễn phí giao dịch". */}
        {!short && <p className={cn(s.subline, fee === 0 && s.free)}>{fee > 0 ? `Phí giao dịch ${fmt(fee)}đ` : "Miễn phí giao dịch"}</p>}
        {/* Huy 07/12: nhập nội dung nằm ngay dưới số tiền (và dòng phí), ở cả bước nhập lẫn sau khi bàn phím đóng. */}
        {c.note !== undefined && <NoteRow text={note} muted={note === (c.note ?? "")} onEdit={() => { setDraftNote(note); setSheet("note") }} />}
        {short && <p className={s.error} role="alert">Số dư {src.name} không đủ</p>}
      </div>

      {!ab && !headerMode && !reviewing && <ItemListItem className={s.sourceRow}
        label={`${src.name} · ${srcDesc(src)}`} showChevron={Boolean(pickSource)} onPress={pickSource} />}

      {/* Bảng phí kiểu biên lai (Huy 07/12 "hierarchy typography, alignment, scan thông tin"):
          nhãn trái (body-m, phụ) · giá trị phải (body-m, chính, số thẳng cột) · cột cuối cố định cho › / công tắc,
          nên mọi số tiền cùng một mép phải. Tổng thanh toán là dòng đậm nhất, chỉ sau số tiền to. */}
      {/* Huy 07/12 chọn phương án B: số tiền căn phải; mọi số (ưu đãi, VPoint, tổng) thẳng một cột phải, nhãn thẳng một mép trái.
          Ưu đãi = nút chữ có › (bấm chọn ưu đãi); VPoint = công tắc ngay cạnh nhãn, không chiếm cột số. Tổng to và đậm nhất bảng. */}
      {/* Huy 07/12: bỏ dòng chữ "Ví VinPay · Số dư"; dùng thẻ nguồn như bản cũ — đang nhập chỉ thẻ đang chọn (mặc định Ví VinPay), bấm Tiếp tục thì bày hết các thẻ cuộn ngang. */}
      {headerMode && typed > 0 && <div className={s.methods}><MethodCards label={c.title === "Nạp tiền" ? "Nạp tiền từ" : "Nguồn thanh toán"} selectedId={source} onSelect={id => { if (id in SOURCES && usable(id as SourceId)) setSource(id as SourceId) }}
        options={[...(available.length ? available : ["wallet" as SourceId]).map(sid => { const o = SOURCES[sid]; return { id: sid, name: o.name, desc: srcDesc({ ...o, balance: balanceOf(o) }), bank: o.bank, icon: o.bank ? <BankLogo variant="recipient" name={o.name} /> : o.id === "earn" ? <Identity name="VinPay Earn" /> : <WalletLogo width={22.4} height={13.48} /> } }), { id: "add", name: "Thêm liên kết", action: true }]} onSeeAll={() => setSheet("source")} invalid={short} /></div>}
      {reviewing && <div className={s.review}>
        {!ab && !headerMode && <div className={s.line}><TextButton rightIcon={chevron} onClick={pickSource}>{src.name}</TextButton></div>}
        {/* Huy 07/12: ưu đãi và VPoint — điều khiển (› / công tắc) ở cuối dòng; số giảm đi kèm nhãn. */}
        {c.offers && <ItemListItem className={s.offerLine} label={v ? `Ưu đãi ${v.code}` : "Chọn ưu đãi"} suffix={<span className={s.lineEnd}>{v && <span className={s.lineMinus}>−{fmt(v.off)}đ</span>}{chevron}</span>} onPress={() => setSheet("voucher")} />}
        {c.vpoint && <div className={s.line}><span className={s.lineLabel}>Dùng 2.000 VPoint</span><span className={s.lineEnd}>{points > 0 && <span className={s.lineMinus}>−{fmt(points)}đ</span>}<Toggle checked={usePoints} onChange={setUsePoints} aria-label="Dùng VPoint" /></span></div>}
        <div className={cn(s.line, s.totalLine)}><span className={s.totalLabel}>Tổng thanh toán</span><span className={s.totalValue}>{fmt(total)}đ</span></div>
      </div>}
    </div>
  </Phone>
}
