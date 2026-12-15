"use client"
import { useEffect,useRef,useState } from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Add01Icon,ContactBookIcon,MinusSignIcon } from "@hugeicons/core-free-icons"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { AmountOption } from "@vsp/design-system/components/composite/amount-option/amount-option"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { money } from "@core/lib/money"
import { VasScreen } from "./vas-screen"
import { VasSheet } from "./vas-sheet"
import { ServiceHeading } from "./service-heading"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { CarrierLogo } from "./carrier-logo"
import { MaintenanceDialog } from "./confirm-dialogs"
import { PAYMENT_STEPS, PaymentDetailsSheet, PaymentDock, VoucherSheet, usePayment } from "./payment-sheet"
import { useVasParams,useVasRouter } from "../_lib/nav"
import { useSavedPhones,useVasStore,vasStore } from "../_lib/store"
import { dataPackageName,dataPackagesOf,detectCarrier,digitsOf,getCarrier,isValidPhone,SELLABLE_CARRIERS,WALLET,CARD_DENOMINATIONS,LAST_CARD,salePrice,LAST_TOPUP_AMOUNT,VAS_COPY,RELEASE_31_1,type Carrier } from "../_lib/data"
import {promotionFor} from "../_lib/promotion"
type MobileKind="topup"|"data"|"card"
/** error = carrier query failed (generic error + Thử lại, no maintenance dialog, no default amount) · empty = no denomination / package. */
type LoadState="ok"|"loading"|"maintenance"|"unknown"|"unsupported"|"error"|"empty"
/* Catalog states (?state=) → load state. */
const LOAD_STATES:Record<string,LoadState>={loading:"loading",maintenance:"maintenance","maintenance-dialog":"maintenance",unknown:"unknown",unsupported:"unsupported","query-error":"error","no-packages":"empty","no-denomination":"empty"}
/* Nạp tiền / Mua data / Mua mã thẻ — same build as the bill steps and "Chuyển tiền [ngân hàng]": large title with the service
   pill, the carrier grid (all carriers, no dropdown — PO 03/12), DLS TextField for the phone, saved-phone chips, then the options.
   Old sentence version: ../_sentence-backup/mobile-service.tsx.txt */
export function MobileService({service,onBack}:{service:MobileKind;/** Back when shown inline on Home. */onBack?:()=>void}){
 const p=useVasParams(),r=useVasRouter(),phones=useSavedPhones(),stored=useVasStore();const s=p.state??"autofill"
 const firstPhone=p.get("phone")??(s==="prefilled"?"0939399222":s==="typing"?"098765":s==="cleared"?"":s==="chip-selected"?"0912345678":s==="maintenance-dialog"?"0991234567":WALLET.phone)
 const [phone,setPhone]=useState(firstPhone)
 /* no-carrier / query-error: no carrier selected, never a wrong default (PRD US_VAS_09).
    Preselect (benchmark 05/12, PO v.thanhmt12 VS-card-last-purchase): MoMo, ZaloPay đi theo thứ tự chọn nhà mạng → mệnh giá trên một màn,
    không có bước xác nhận riêng; hướng dẫn công khai không nêu luật chọn sẵn. Chọn hướng: đã mua → nhà mạng + mệnh giá lần trước
    (mua lại thường lặp lại đúng thẻ cũ, một chạm là xong); chưa mua → nhà mạng của số đăng ký ví + 50.000đ; không nhận ra nhà mạng → để
    trống. Cả lưới nhà mạng và mệnh giá luôn hiện nên đổi chỉ một chạm, chọn sẵn sai không phải mở dropdown để sửa. */
 const [carrierId,setCarrierId]=useState(p.get("carrier")??(s==="updated"||s==="tap"?"mobifone":s==="maintenance"?(service==="card"?"vinaphone":"gmobile"):s==="maintenance-dialog"?"gmobile":s==="unsupported"?"itel":s==="no-carrier"||s==="query-error"?"":s==="history"&&service==="card"?LAST_CARD.carrierId:detectCarrier(firstPhone,service).carrier?.id??(service==="card"?"":"viettel")))
 const [status,setStatus]=useState<LoadState>(LOAD_STATES[s]??"ok")
 const carrier=getCarrier(carrierId)
 /* Default amount 50.000đ (PRD: Nạp tiền and, first purchase, Mua mã thẻ); last-amount / history = the last transaction's amount. */
 const [amount,setAmount]=useState(Number(p.get("amount"))||(s==="last-amount"?LAST_TOPUP_AMOUNT:s==="history"&&service==="card"?LAST_CARD.amount:50000))
 /* Mua data: no package chosen until the user taps one (PRD US_VAS_04); a catalog payment step (?sheet=pay…) shows the first. */
 const [packId,setPackId]=useState<string|null>(null)
 /* Mua mã thẻ: số lượng thẻ, mặc định & tối thiểu 1 (PO 23/11). Tối đa CARD_QUANTITY_MAX (chưa có PRD, chờ PO). */
 /* Release 31/1 (?release=31-1): no quantity yet — one card per purchase, no "Số lượng" row (Teams 01/12: dev Lê Sỹ Hội
    "remove phần chọn số lượng", PO Mai Tấn Thành "tách UI giúp anh, release 31/1 sẽ chưa có số lượng"). Without it: the full version. */
 const singleCard=service==="card"&&p.get("release")===CARD_RELEASE_NO_QUANTITY
 const [quantity,setQuantity]=useState(()=>singleCard?1:Math.min(CARD_QUANTITY_MAX,Math.max(1,Math.floor(Number(p.get("quantity"))||1))))
 const [keyboard,setKeyboard]=useState(["keyboard","cleared","typing","complete"].includes(s))
 const [maintenanceDialog,setMaintenanceDialog]=useState(s==="maintenance-dialog")
 const chips=useRef<HTMLDivElement>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const initialized=useRef(false)
 useEffect(()=>{if(initialized.current)return;initialized.current=true
  if(p.live&&!p.get("amount")&&stored.tx?.kind===service&&(service==="card"||stored.tx.phone===firstPhone)){setAmount(stored.tx.amount);if(service==="card"&&stored.tx.carrierId)setCarrierId(stored.tx.carrierId)}
  if(s==="chips-swiped"&&chips.current)chips.current.scrollLeft=chips.current.scrollWidth
 },[p.live,p,stored.tx,service,firstPhone,s])
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[])
 const packages=dataPackagesOf(carrierId),pack=packages.find(x=>x.id===packId)??(PAYMENT_STEPS.includes(p.sheet as (typeof PAYMENT_STEPS)[number])||p.sheet==="vouchers"||p.sheet==="breakdown"?packages[0]:null)
 const valid=service==="card"||isValidPhone(phone)
 const denominations=service==="card"?CARD_DENOMINATIONS:carrier?.denominations??[]
 const selectedAmount=denominations.includes(amount)?amount:denominations.includes(50000)?50000:denominations[0]??0
 const payable=valid&&status==="ok"&&!!carrier&&!carrier.unsupported&&!carrier.maintenance[service]&&(service!=="data"||!!pack)
 const price=service==="data"?salePrice(pack?.price??0):service==="card"?salePrice(selectedAmount)*quantity:salePrice(selectedAmount) /* pays the giá bán, not the mệnh giá */
 const promotion=promotionFor(p,price)
 /* Payment source picked in the dock (?source= for catalog states): the CTA and the auth steps follow it. */
 const [source,setSource]=useState(p.get("source")??"wallet")
 const draft={service,amount:price,discount:promotion.discount,promotionCode:promotion.code,source,carrierId,phone:service==="card"?undefined:phone,packageName:service==="data"&&pack?dataPackageName(pack):undefined,saved:phones.some(x=>x.phone===phone),back:`/vas/${service}?phone=${phone}&carrier=${carrierId}&amount=${selectedAmount}${service==="card"?singleCard?`&release=${CARD_RELEASE_NO_QUANTITY}`:`&quantity=${quantity}`:""}`}
 const payment=usePayment(draft)
 const close=()=>r.set({sheet:null})
 const detect=(value:string,manual?:Carrier)=>{
  if(timer.current)clearTimeout(timer.current)
  setStatus("loading");setPackId(null)
  timer.current=setTimeout(()=>{timer.current=null;const result=manual?{carrier:manual,status:manual.maintenance[service]?"maintenance" as const:"ok" as const}:detectCarrier(value,service)
   setCarrierId(result.carrier?.id??"");setStatus(result.status)
   if(service==="topup"&&result.status==="maintenance")setMaintenanceDialog(true)
  },500)
 }
 const change=(value:string)=>{const next=digitsOf(value).slice(0,10);setPhone(next);setKeyboard(true)
  if(timer.current){clearTimeout(timer.current);timer.current=null}
  if(isValidPhone(next))detect(next);else{setStatus("ok");setCarrierId("")}
 }
 const pick=(c:Carrier)=>{if(c.maintenance[service])return;close();setKeyboard(false);detect(phone,c)}
 const choosePhone=(value:string)=>{change(value);setKeyboard(false);vasStore.touchPhone(value)}
 /* Same payment module as the bill page (PaymentDock): voucher · source · [amount | CTA]; the screen is the confirmation,
    CTA goes straight to Face ID — no confirmation sheet (bỏ 26/11). Not payable yet: only [amount | CTA]. */
 const cta=service==="topup"?"Nạp ngay":"Thanh toán",shown=price&&status!=="error"&&status!=="empty"?payment.total:0
 const pay=()=>{setKeyboard(false);payment.start()}
 const footer=keyboard||!payable?<div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]"><div className="min-w-0"><p className="[font-family:var(--vp-type-body-xs-family)] [font-size:var(--vp-type-body-xs-size)] [line-height:var(--vp-type-body-xs-line-height)] [font-weight:var(--vp-type-body-xs-weight)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary">Số tiền</p><p className="[font-family:var(--vp-type-title-m-family)] [font-size:var(--vp-type-title-m-size)] [line-height:var(--vp-type-title-m-line-height)] [font-weight:var(--vp-type-title-m-weight)] [letter-spacing:var(--vp-type-title-m-letter-spacing)] tabular-nums">{shown?money(shown):"—"}</p></div>
  <Button variant="primary" className="w-[168px] shrink-0" disabled={!payable} onClick={pay}>{cta}</Button></div>
  :<PaymentDock label={cta} amount={payment.total} balance={payment.balance} short={Math.max(0,payment.total-payment.balance)} source={source} onSource={setSource} promotion={promotion.discount} onVoucher={()=>r.set({sheet:"vouchers"})} onDetails={()=>r.set({sheet:"breakdown"})} disabled={payment.insufficient} onPay={pay}/>
 let overlay=payment.overlay
 if(p.sheet==="vouchers")overlay=<VoucherSheet available={promotion.available} applied={promotion.applied} onApply={()=>r.set({promotion:"applied",sheet:null})} onRemove={()=>r.set({promotion:"available",sheet:null})} onClose={close}/>
 if(p.sheet==="breakdown"&&payable)overlay=<PaymentDetailsSheet draft={draft} fee={payment.fee} onClose={close}/>
 /* PO Thành 01/12: cắt tính năng chuyển service — no "Chọn dịch vụ" sheet here; the X on the service pill goes back (26/11). */
 if(p.sheet==="carrier"||p.sheet==="carrier-pick")overlay=<VasSheet title={p.sheet==="carrier-pick"?"Chọn nhà mạng":"Thay đổi nhà mạng"} onClose={close}>
  <p className="[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] rounded-[var(--vp-radius-surface-inset)] bg-info-subtle p-[var(--vp-space-card-padding-compact)] my-[var(--vp-space-stack-lg)]">Vui lòng chỉ thay đổi nhà mạng khi bạn đã đăng ký chuyển mạng giữ số.</p>
  <div className="pb-[var(--vp-space-stack-sm)]">{SELLABLE_CARRIERS.map(c=><ItemListItem prefixType="avatar" key={c.id} label={c.name} prefix={<CarrierLogo carrierId={c.id}/>} suffix={c.maintenance[service]?<span className="[font-family:var(--vp-type-body-xs-family)] [font-size:var(--vp-type-body-xs-size)] [line-height:var(--vp-type-body-xs-line-height)] [font-weight:var(--vp-type-body-xs-weight)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] rounded-[var(--vp-radius-label)] bg-secondary px-[var(--vp-space-inline-md)]">Bảo trì</span>:<span aria-hidden className={c.id===carrierId?"text-foreground-success":"text-foreground-tertiary"}>{c.id===carrierId?"●":"○"}</span>} onPress={c.maintenance[service]?undefined:()=>pick(c)}/>)}</div>
 </VasSheet>
 if(p.sheet==="contacts")overlay=<VasSheet title="Danh bạ đã lưu" onClose={close}>{phones.length?phones.map(x=><ItemListItem prefixType="avatar" key={x.id} label={x.nickname??x.phone} sublabel={x.nickname?x.phone:undefined} prefix={<CarrierLogo carrierId={x.carrierId}/>} onPress={()=>{close();choosePhone(x.phone)}}/>):<EmptyState emptyKind="phones-empty" title="Chưa có số điện thoại đã lưu" description="Nhập số điện thoại để tiếp tục."/>}</VasSheet>
 if(maintenanceDialog)overlay=<MaintenanceDialog carrierName={carrier?.name??""} onClose={()=>setMaintenanceDialog(false)} onBuyCard={()=>r.push("/vas/card",{carrier:carrierId,amount:selectedAmount})}/>
 const error=service!=="card"&&!isValidPhone(phone)?phone.length!==10?VAS_COPY.phoneLength:"Số điện thoại không hợp lệ":undefined
 /* Nhà mạng: every carrier on the screen, no dropdown (PO v.thanhmt12 03/12 — VS-card-release-31-1 "list ra danh sách tất cả nhà mạng,
    ko cần hide trong drop down list"). Mua mã thẻ (no phone field): 3 columns of DLS AmountOption, logo 40 + name.
    Nạp tiền / Mua data (Huy 08/12 "phần chọn nhà mạng swipe ngang", "selection box hiện tại không ổn … nhà mạng rồi mệnh giá đang
    trùng"): one row of DLS Chip (outline, carrier name; the chip's 16px leading slot is too small for the wordmark logos) that swipes sideways with the white fade at the right edge, selected = inverted
    chip — a different control from the denomination boxes below. Typing a number still detects the carrier and selects its chip;
    tapping a chip picks by hand. In maintenance = disabled. */
 /* The current carrier — chosen, detected or the one in maintenance the message names — is scrolled into view in the row. */
 const carrierRow=useRef<HTMLElement>(null)
 useEffect(()=>{const row=carrierRow.current,chip=row?.querySelector<HTMLElement>(`[data-carrier="${carrierId}"]`);if(row&&chip)row.scrollTo({left:Math.max(0,row.scrollLeft+chip.getBoundingClientRect().left-row.getBoundingClientRect().left-(row.clientWidth-chip.offsetWidth)/2),behavior:"smooth"})},[carrierId])
 const pickCarrier=(c:Carrier)=>{if(c.maintenance[service])return;if(timer.current){clearTimeout(timer.current);timer.current=null};setCarrierId(c.id);setStatus("ok");setPackId(null);setKeyboard(false)}
 const carrierGrid=service==="card"?<section aria-labelledby="vas-carrier-title" className="flex flex-col gap-[var(--vp-space-stack-md)]">
   <h2 id="vas-carrier-title" className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)]">Nhà mạng</h2>
   <div className="grid grid-cols-3 gap-[var(--vp-space-item-gap-compact)]">
    {SELLABLE_CARRIERS.map(c=>{const off=!!c.maintenance[service]
     return <AmountOption key={c.id} aria-label={off?`${c.name}, đang bảo trì`:c.name} disabled={off} selected={c.id===carrierId&&!off}
      label={<CarrierLogo carrierId={c.id} size={40}/>} caption={off?"Bảo trì":c.name} onClick={()=>pickCarrier(c)}/>})}
   </div>
  </section>
  :<section ref={carrierRow} aria-label="Nhà mạng" className="vp-scroll-fade -mx-[var(--vp-space-screen-inset)] flex gap-[var(--vp-space-inline-md)] overflow-x-auto px-[var(--vp-space-screen-inset)]">
   {SELLABLE_CARRIERS.map(c=>{const off=!!c.maintenance[service],on=c.id===carrierId&&!off
    return <Chip key={c.id} data-carrier={c.id} variant="outline" presentation="surface" selected={on} aria-pressed={on} disabled={off} aria-label={off?`${c.name}, đang bảo trì`:c.name}
     onClick={()=>pickCarrier(c)}>{off?`${c.name} · Bảo trì`:c.name /* the DLS Chip has no disabled look: the word says it */}</Chip>})}
  </section>
 /* Typing (as Liên kết ngân hàng, _link-screens): the keypad takes the footer's place — amount + CTA are not pushed up above it;
    "Xong" sits right above the keypad (Figma 40020704:67576). DLS KeypadIOS has no accessory row, so it is composed here. */
 const typing=keyboard&&service!=="card"
 return <VasScreen id={service} onBack={onBack} largeTitle={<ServiceHeading service={service}/>} overlay={overlay} footer={typing?undefined:footer}
 keyboard={typing?<div data-vas-keyboard><div className="flex justify-end px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-sm)]"><TextButton size="20" onClick={()=>setKeyboard(false)}>Xong</TextButton></div><KeypadIOS onPress={digit=>change(phone+digit)} onDel={()=>change(phone.slice(0,-1))}/></div>:undefined}>
 <div className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-section-gap)]">
 {service!=="card"&&carrierGrid}
 {/* Carrier first, phone second (comment 5e21c74d, PRD VAS Home "Chọn nhà mạng phù hợp → Nhập số điện thoại"). */}
 {service!=="card"&&<div>
   <TextField label="Số điện thoại" aria-label="Số điện thoại" inputMode="numeric" value={phone} error={phone?error:undefined} onChange={e=>change(e.target.value)} onFocus={()=>setKeyboard(true)}
   /* Filled: the DS TextField's own solid clear (ClearIcon) while focused — no outline X drawn here (user 2026-11-26). */
   autoFocus={keyboard} onClear={()=>change("")}
   /* Empty: contacts icon (Hugeicons ContactBook, same as Chuyển tiền) — every VAS phone field (user 2026-11-26 "cái này là icon"). */
   trailingIcon={phone?undefined:<IconButton icon={ContactBookIcon} size="24" label="Danh bạ" onClick={()=>r.set({sheet:"contacts"})}/>}/></div>}
 {service==="card"&&carrierGrid}
 </div>
 {service!=="card"&&phones.length>0&&<div ref={chips} className="vas-phone-chips vp-scroll-fade -mx-[var(--vp-space-screen-inset)] flex gap-[var(--vp-space-inline-md)] overflow-x-auto px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]">
   {phones.map(x=><Button key={x.id} size="32" variant="secondary" className="shrink-0" aria-pressed={x.phone===phone} onClick={()=>choosePhone(x.phone)}>{x.nickname??x.phone}</Button>)}
 </div>}
 <div className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-section-gap)]">
 {status==="loading"?<div role="status" aria-label="Đang tải nhà mạng" className="grid grid-cols-3 gap-[var(--vp-space-item-gap-compact)]">{Array.from({length:9},(_,i)=><Skeleton key={i} variant="rect" height={58}/>)}</div>
 :status==="maintenance"?<FeedbackState imageSrc="/vas/illustrations/carrier-maintenance.svg" title={`Nhà mạng ${carrier?.name??""} đang bảo trì dịch vụ`} description="Bạn hãy quay lại sau nhé!"/>
 :status==="unknown"?<EmptyState emptyKind="load-error" title="Chưa xác định được nhà mạng" description="Bạn hãy chọn nhà mạng từ danh sách nhé!" actionLabel="Chọn nhà mạng" actionProps={{onClick:()=>r.set({sheet:"carrier-pick"})}}/>
 :status==="unsupported"?<EmptyState emptyKind="load-error" title="Nhà mạng chưa hỗ trợ" description="Vui lòng sử dụng số điện thoại thuộc nhà mạng khác."/>
 :status==="error"?<EmptyState emptyKind="load-error" title="Đã có lỗi xảy ra" description="Vui lòng thử lại." actionLabel="Thử lại" actionProps={{onClick:()=>{if(isValidPhone(phone))detect(phone);else setStatus("ok")}}}/>
 :status==="empty"?<EmptyState emptyKind="packages-empty" title={VAS_COPY.noDenomination} description={VAS_COPY.noDenominationHint}/>
 :service==="data"?<div className="flex flex-col gap-[var(--vp-space-section-gap)]">{[...new Set(packages.map(x=>x.group))].map(group=><section key={group}><h2 className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)] pb-[var(--vp-space-stack-md)]">{group}</h2><div className="grid grid-cols-3 gap-[var(--vp-space-item-gap-compact)]">{packages.filter(x=>x.group===group).map(x=><AmountOption key={x.id} label={x.volume} caption={salePrice(x.price)<x.price?<>{money(salePrice(x.price))}<s className="block" aria-label={`Giá gốc ${money(x.price)}`}>{money(x.price)}</s></>:money(x.price)} /* giá phân phối + giá gốc gạch ngang như Nạp tiền / Mã thẻ (PO 2d503e84, Huy 03/12) */ selected={x.id===pack?.id} onClick={()=>{setPackId(x.id);setKeyboard(false)}}/>)}</div></section>)}</div>
 :<><div className="grid grid-cols-3 gap-[var(--vp-space-item-gap-compact)]">{denominations.map(value=><AmountOption key={value} label={money(salePrice(value))} caption={salePrice(value)<value?<s aria-label={`Mệnh giá ${money(value)}`}>{money(value)}</s>:undefined} /* giá bán + mệnh giá gạch ngang (comment v.thanhmt12 VS-home-no-saved) */ selected={value===selectedAmount} onClick={()=>{setAmount(value);setKeyboard(false)}}/>)}</div>
 {service==="card"&&!singleCard&&<QuantityStepper value={quantity} onChange={setQuantity}/>}</>}
 </div>
 </VasScreen>
}
/** `?release=` value of the Mua mã thẻ build for release 31/1: no quantity (1 card). */
const CARD_RELEASE_NO_QUANTITY=RELEASE_31_1
/** Tối đa số mã thẻ một lần mua — giả định prototype, PRD chưa nêu (chờ PO). */
const CARD_QUANTITY_MAX=10
/* "Số lượng" row of Mua mã thẻ, composed from DLS IconButton (circle; + = tone inverse, the main action) + typo tokens; no stepper exists in the DLS yet. */
function QuantityStepper({value,onChange}:{value:number;onChange:(next:number)=>void}){
 return <div className="flex items-center justify-between pt-[var(--vp-space-section-gap)]">
  <h2 id="vas-card-quantity" className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)]">Số lượng</h2>
  <div role="group" aria-labelledby="vas-card-quantity" className="flex items-center gap-[var(--vp-space-inline-xs)]">
   <IconButton icon={MinusSignIcon} shape="circle" tone="default" iconSize={20} label="Giảm số lượng" disabled={value<=1} onClick={()=>onChange(Math.max(1,value-1))}/>
   <span className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)] min-w-[32px] text-center tabular-nums" aria-live="polite">{value}</span>
   <IconButton icon={Add01Icon} shape="circle" tone="inverse" iconSize={20} label="Tăng số lượng" disabled={value>=CARD_QUANTITY_MAX} onClick={()=>onChange(Math.min(CARD_QUANTITY_MAX,value+1))}/>
  </div>
 </div>
}
