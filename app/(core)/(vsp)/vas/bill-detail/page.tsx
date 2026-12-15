"use client"
import {promotionFor} from "../_lib/promotion"
import { useEffect, useRef, useState } from "react"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Add01Icon, Delete02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { money } from "@core/lib/money"
import { VasScreen } from "../_components/vas-screen"
import { InfoRows } from "../_components/info-rows"
import { ProviderLogo } from "../_components/provider-logo"
import { ServiceHeading } from "../_components/service-heading"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { NicknameEditButton, NicknameSheet, NICKNAME_DRAFT } from "../_components/nickname-sheet"
import { DeleteBillDialog } from "../_components/confirm-dialogs"
import { useCheckBill } from "../_components/saved-cards"
import { VasSheet } from "../_components/vas-sheet"
import { PaymentDock, VoucherSheet, feeInfoRows, usePayment } from "../_components/payment-sheet"
import { showVasToast } from "../_components/vas-toast"
import { BillHistory } from "../_components/bill-history"
import { useBillHistory, useSavedBills, vasStore } from "../_lib/store"
import { useVasParams, useVasRouter } from "../_lib/nav"
import { VAS_COPY, billDue, billSubtitle, billKey, defaultProvider, feeLines, getProvider, getService, lookupBill, serviceOfType } from "../_lib/data"
export default function BillDetail(){
 const p=useVasParams(),r=useVasRouter(),bills=useSavedBills();const s=p.state??"due";const print=p.flag("print")
 const type=serviceOfType(p.get("type")),provider=getProvider(p.get("provider"))??defaultProvider(type)
 const found=lookupBill(type,provider.id,p.get("code")??provider.sampleCode,[])
 const existing=p.get("id")?bills.find(b=>b.id===p.get("id")):bills.find(b=>b.code===p.get("code")&&b.providerId===provider.id)
 const b=existing??(p.get("id")?undefined:found.status!=="not-found"?found.bill:undefined)
 /* Inquiry outcomes from PRD VAS 3.0 corner cases (?state=): not-due CC17 · already-paid CC15 · zero CC18 print on the slip without a
    payment; no-data CC10 / timeout CC11 are failed inquiries (toast, bill stays unchecked, Kiểm tra retries). */
 const outcome=s==="not-due"||s==="already-paid"||s==="zero"?s:null,failed=s==="no-data"||s==="timeout"
 const saved=!!existing||s==="just-saved"; const due=!!b&&!outcome&&!failed&&b.check==="due"&&billDue(b)>0
 /* Address comes back with a successful inquiry (comment VS-detail-check-error-toast): none while unchecked / failed. */
 const inquired=!!b&&!failed&&(!!outcome||b.check!=="unchecked")
 const check=useCheckBill(()=>r.set({state:"due"}),()=>r.set({state:"no-due"})) /* every answer prints on the bill card */
 /* Print-out: the card feeds out of the slot when the page opens from a check (?print=1) and again whenever a check
    answers here. ?check=1 (unchecked bill tapped on Home) runs the check first; only the slot shows until it answers. */
 const autocheck=p.flag("check"),firstCheck=useRef(b?.check),[started,setStarted]=useState(false)
 useEffect(()=>{if(autocheck&&b&&b.check==="unchecked"&&!started){setStarted(true);check.check(b.id)}},[autocheck,b,started,check])
 const waiting=autocheck&&!!b&&b.check==="unchecked"&&(!started||check.busy===b.id)
 const printing=print||(!!b&&b.check!==firstCheck.current)
 /* Payment source picked on this page (?source= for catalog states): the CTA and the auth steps follow it. */
 const [source,setSource]=useState(p.get("source")??"wallet")
 const promotion=promotionFor(p,b?billDue(b):0)
 const payment=usePayment(b?{service:b.service,amount:billDue(b),discount:promotion.discount,promotionCode:promotion.code,providerId:b.providerId,customerCode:b.code,customerName:b.customerName,periods:b.periods.map(period=>period.label),saved,source,layout:p.get("id")?"flat":"grouped",fee:getService(b.service).kind==="bill"?"fixed":undefined /* review 30/11 v.thanhmt12 VS-home-saved (Chi tiết thanh toán): thêm dòng phí nhà cung cấp thu thêm = FEE_LABEL.provider "Phí tiện ích từ nhà cung cấp" · PROVIDER_FEE; ?fee= vẫn ghi đè */,back:`/vas/bill/input?type=${b.service}&provider=${b.providerId}`}:null) /* this page is the confirmation: total, voucher and source are on it */
 /* ?state=vouchers / breakdown open those sheets directly (Design Engine catalog states). */
 /* Lịch sử thanh toán (Teams 14/11): successful payments of this saved bill, from the shared VAS ledger. */
 /* "Xem tất cả" → the app's shared Lịch sử giao dịch (core-wallet F22), pre-filtered to Loại "Hóa đơn" (?types=bills), not a sheet
    (user Huy 01/12 "lịch sử thanh toán dẫn về history"; v.huykm "Dẫn về history chung"). A row opens its Chi tiết giao dịch. */
 const history=useBillHistory(saved?b:undefined),allHistory=()=>r.push("/core-wallet/flows",{flow:"F22",state:"F22-S03",types:"bills"}),openTx=(tx:{kind:string;status:string;id:string})=>r.push("/vas/tx-detail",{kind:tx.kind,status:tx.status,tx:tx.id,saved:1})
 const [vouchers,setVouchers]=useState(s==="vouchers"),[breakdown,setBreakdown]=useState(s==="breakdown")
 const close=()=>r.set({state:due?"due":"no-due"})
 const save=()=>{if(b){vasStore.saveBill(b);r.set({state:"just-saved"});showVasToast({type:"success",title:"Đã lưu hóa đơn"})}}
 let overlay=payment.overlay??check.overlay??(vouchers?<VoucherSheet available={promotion.available} applied={promotion.applied} onApply={()=>{r.set({promotion:"applied",state:"due"});setVouchers(false)}} onRemove={()=>{r.set({promotion:"available",state:"due"});setVouchers(false)}} onClose={()=>setVouchers(false)}/>:null)
 if(!overlay&&breakdown&&b) overlay=<VasSheet title="Chi tiết thanh toán" onClose={()=>setBreakdown(false)}><div className="pb-[var(--vp-space-stack-lg)]">
   {/* Tổng tiền: một dòng "Tổng tiền hóa đơn" thay cho từng kỳ — kỳ cước đã liệt kê trên tờ hóa đơn (comment v.thanhmt12 5e0b5e31
      "trùng thông tin danh sách hóa đơn và total amount summary → chỉ 1 dòng total bill amount"). */}
   <InfoRows rows={[{label:"Tổng tiền hóa đơn",value:money(billDue(b))},...feeInfoRows(getService(b.service).kind,billDue(b),payment.fee),...(promotion.applied?[{label:"Ưu đãi",value:"−"+money(promotion.discount)}]:[]),{label:"Tổng thanh toán",value:<span className="[font-family:var(--vp-type-title-m-family)] [font-size:var(--vp-type-title-m-size)] [line-height:var(--vp-type-title-m-line-height)] [font-weight:var(--vp-type-title-m-weight)] [letter-spacing:var(--vp-type-title-m-letter-spacing)]">{money(payment.total)}</span>}]}/>
  </div></VasSheet>
 /* nickname-clear: existing name wiped, Lưu removes it · nickname-fail: save failed, sheet stays with the error under the field (PRD). */
 if(s.startsWith("nickname-")&&s!=="nickname-saved"&&b) overlay=<NicknameSheet key={s} initialValue={b.nickname} saveError={s==="nickname-fail"?VAS_COPY.saveError:undefined} draftValue={s==="nickname-error"?NICKNAME_DRAFT.overLimit:s==="nickname-filled"||s==="nickname-fail"?NICKNAME_DRAFT.billFilled:s==="nickname-empty"||s==="nickname-clear"?"":undefined} onClose={close} allowEmpty={!saved} title={saved?undefined:"Lưu hóa đơn"} onSave={value=>{const first=!saved;if(first)vasStore.saveBill(b);if(value||!first)vasStore.renameBill(b.id,value);close();showVasToast({type:"success",title:first?"Đã lưu hóa đơn":"Đã cập nhật tên gợi nhớ"})}}/>
 if(s==="delete"&&b) overlay=<DeleteBillDialog onClose={close} onConfirm={()=>{vasStore.deleteBill(b.id);vasStore.flash({type:"success",title:"Đã xóa hóa đơn"});r.replace("/vas/home")}}/>
 /* One header for the whole bill page (user Huy 01/12 17:45 "header phải giữ nguyên"; v.huykm "header chi tiết hóa đơn" on
    VS-detail-unsaved-pay / pay-source-bank / pay-short / due-already-saved): nav title "Chi tiết hóa đơn" + back + Xóa (or Lưu),
    muted surface, in every state — before Kiểm tra, while checking, and once the bill prints as due. Only the slip and the dock
    change; no large "Thanh toán [Điện]" title swapping in. Khoản vay is the exception below (comment 9fade2a8). */
 /* Khoản vay = bước thanh toán cùng khung Nạp tiền điện thoại / Mua data (comment PO 9fade2a8 VS-loan-detail-due "UI này đang không
    đồng nhất với UI thanh toán khi nạp tiền điện thoại, mua data"): tiêu đề lớn "Thanh toán [Khoản vay]", nền trắng, không tờ hóa đơn;
    thứ tự khối như Nạp tiền: nhà cung cấp → tài khoản (mã hợp đồng, khách hàng) → số tiền → dock nguồn tiền + CTA.
    Điện / Nước / Internet / Trả sau giữ "Chi tiết hóa đơn" + tờ hóa đơn (user Huy 01/12 "header phải giữ nguyên"). */
 const loan=b?.service==="loan"
 const typo=(t:"title-s"|"body-s")=>`[font-family:var(--vp-type-${t}-family)] [font-size:var(--vp-type-${t}-size)] [line-height:var(--vp-type-${t}-line-height)] [font-weight:var(--vp-type-${t}-weight)] [letter-spacing:var(--vp-type-${t}-letter-spacing)]`
 /* Same status sentences as the slip note (no new copy). */
 const billNote=outcome==="not-due"?"Hóa đơn kỳ này chưa đến kỳ thanh toán. Bạn hãy kiểm tra lại sau nhé!":outcome==="already-paid"?"Hóa đơn kỳ này đã được thanh toán.":outcome==="zero"?"Số tiền cần thanh toán kỳ này là 0đ.":!inquired?"Bấm Kiểm tra để xem hóa đơn kỳ này.":"Hóa đơn này hiện chưa có khoản cần thanh toán."
 const loanBody=b&&loan?<div className="flex flex-col gap-[var(--vp-space-section-gap)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-section-gap)]">
  <section aria-label="Nhà cung cấp">
   <ItemListItem prefixType="avatar" prefix={<ProviderLogo providerId={b.providerId} size={40}/>} label={b.nickname??getProvider(b.providerId)?.name??""} sublabel={billSubtitle(b)}
    suffix={due?undefined:<Badge surface="payment">{outcome==="not-due"?"Chưa đến kỳ":outcome==="already-paid"?"Đã thanh toán":outcome==="zero"?"Không nợ cước":!inquired?"Chưa kiểm tra":b.check==="pending"?"Đang xử lý":"Không nợ cước"}</Badge>}/>
  </section>
  <section aria-label="Thông tin khoản vay" className="flex flex-col gap-[var(--vp-space-stack-xs)]">
   {saved&&<div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]"><span className={typo("body-s")}>Tên gợi nhớ</span>{b.nickname
    ?<span className="flex items-center gap-[var(--vp-space-inline-xs)]"><b className={typo("title-s")}>{b.nickname}</b><NicknameEditButton hasName onPress={()=>r.set({state:"nickname-edit"})}/></span>
    :<Button size="32" variant="secondary" motion="none" leftIcon={<HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={1.5} aria-hidden/>} onClick={()=>r.set({state:"nickname-edit"})}>Thêm</Button>}</div>}
   <InfoRows density="compact" rows={[{label:"Khách hàng",value:b.customerName},...(inquired?[{label:"Địa chỉ",value:b.address.replace(/\n/g,", ")}]:[])]}/>
  </section>
  {waiting?<p role="status" className={`${typo("body-s")} text-foreground-secondary`}>Đang kiểm tra hóa đơn…</p>
  :due?<section aria-label="Số tiền thanh toán" className="flex flex-col gap-[var(--vp-space-stack-xs)]">
   <InfoRows density="compact" rows={[...b.periods.map(period=>({label:period.label,value:money(period.amount)})),...feeLines(getService(b.service).kind,billDue(b),payment.fee).map(row=>({id:row.id,label:row.label,value:row.amount?money(row.amount):"Miễn phí"})),...(promotion.applied?[{label:"Ưu đãi",value:"−"+money(promotion.discount)}]:[])]}/>
  </section>
  :b.check==="pending"&&!outcome&&!failed?null:<p className={`${typo("body-s")} text-foreground-secondary`}>{billNote}</p>}
  {saved&&!waiting&&(!due||history.length>0)&&<BillHistory txs={history} onOpen={openTx} onAll={allHistory}/>}
 </div>:null
 return <VasScreen id="bill-detail" title={loan?undefined:"Chi tiết hóa đơn"} largeTitle={loan?<ServiceHeading service="loan"/>:undefined} surface={loan?"default":"muted"} overlay={overlay} toast={s==="no-data"?{type:"error",title:VAS_COPY.noBillData}:s==="timeout"?{type:"error",title:VAS_COPY.checkTimeout}:s==="nickname-saved"?{type:"success",title:"Đã cập nhật tên gợi nhớ"}:s==="delete-fail"?{type:"error",title:VAS_COPY.deleteError}:s==="check-error"?{type:"error",title:VAS_COPY.checkError}:null} trailing={!b?undefined:saved?<IconButton icon={Delete02Icon} label="Xóa hóa đơn" className="text-foreground-danger" onClick={()=>r.set({state:"delete"})}/>:<TextButton onClick={()=>r.set({state:"nickname-empty"})}>Lưu</TextButton> /* unsaved bill: "Lưu" in the corner asks for the nickname, then saves (NicknameSheet onSave) */}
 /* Docked sheet: voucher + payment source + [amount | Thanh toán]. Not due: only the check button. */
 footer={!b?undefined:due&&!waiting?<PaymentDock amount={payment.total} balance={payment.balance} short={Math.max(0,payment.total-payment.balance)} source={source} onSource={setSource} promotion={promotion.discount} onVoucher={()=>setVouchers(true)} onDetails={()=>setBreakdown(true)} disabled={payment.insufficient} onPay={()=>payment.start()}/>:<Button variant="primary" className="w-full" isLoading={check.busy===b.id} disabled={!outcome&&!failed&&(b.check==="pending"||b.locked)} onClick={()=>{if(outcome||failed)r.set({state:null});check.check(b.id)}}>{outcome||failed?"Kiểm tra lại":b.check==="pending"?"Đang xử lý":b.check==="no-due"?"Kiểm tra lại":"Kiểm tra"}</Button>}>
 {loanBody??(b?<div className="flex flex-col gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-xs)] pb-[var(--vp-space-stack-lg)]">
  {/* The bill is a printed receipt (60fps "Run Receipt"): a printer slot, and white paper narrower than the slot feeding down out of it.
      It feeds when the page opens from a check (?print=1) and again whenever a check answers here. App typeface, not monospace. */}
  <div key={b.check} className="vas-slip" data-print={printing||undefined} data-wait={waiting||undefined}>
   <i className="vas-slip-slot" aria-hidden="true"/>
   {waiting&&<p role="status" className="[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] pt-[var(--vp-space-stack-xl)] text-center text-foreground-secondary">Đang kiểm tra hóa đơn…</p>}
   <div className="vas-slip-feed"><article className="vas-slip-paper" aria-label={`Hóa đơn ${getProvider(b.providerId)?.name??""}, ${b.code}`}>
    {/* Compact: one head row (logo · name · code · state), address on one line, no separate state row, no barcode. */}
    {/* Saved bill with a nickname: the nickname leads, provider · code below (comment VS-detail-print-check). */}
    <header className="vas-slip-head"><ProviderLogo providerId={b.providerId} size={40}/><div><b>{b.nickname??getProvider(b.providerId)?.name??""}</b><span>{billSubtitle(b)}</span></div>
     {/* Due: the "Cần thanh toán" line below carries the state. */ due?null:<Badge className="vas-slip-state" surface="payment">{outcome==="not-due"?"Chưa đến kỳ":outcome==="already-paid"?"Đã thanh toán":outcome==="zero"?"Không nợ cước":!inquired?"Chưa kiểm tra":b.check==="pending"?"Đang xử lý":"Không nợ cước"}</Badge>}</header>
    <i className="vas-slip-rule"/>
    {/* Saved bill: "Tên gợi nhớ" row is the way in to add / edit the nickname (Teams 01/12, dev Lê Sỹ Hội "chưa thấy vị trí để
        chọn edit/add tên gợi nhớ"). Same pattern as the Chi tiết hóa đơn of VinClub bill-pay: name + pen, or "+ Thêm". */}
    {saved&&<div className="vas-slip-row vas-slip-name"><span>Tên gợi nhớ</span>{b.nickname
     ?<span><b>{b.nickname}</b><NicknameEditButton hasName onPress={()=>r.set({state:"nickname-edit"})}/></span>
     :<Button size="32" variant="secondary" motion="none" leftIcon={<HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={1.5} aria-hidden/>} onClick={()=>r.set({state:"nickname-edit"})}>Thêm</Button>}</div>}
    <div className="vas-slip-row"><span>Khách hàng</span><b>{b.customerName}</b></div>
    {/* Cước trả sau: the subscriber is identified by the phone number in the head; a mobile bill carries no service address. */}
    {inquired&&b.service!=="postpaid"&&<div className="vas-slip-row"><span>Địa chỉ</span><b>{b.address.replace(/\n/g,", ")}</b></div>}
    <i className="vas-slip-rule"/>
    {due?<>
     {b.periods.map(period=><div className="vas-slip-row" key={period.label}><span>{period.label}</span><b>{money(period.amount)}</b></div>)}
     {feeLines(getService(b.service).kind,billDue(b),payment.fee).map(row=><div className="vas-slip-row" key={row.id}><span>{row.label}</span><b>{row.amount?money(row.amount):"Miễn phí"}</b></div>) /* "Phí giao dịch" luôn hiện (PO VS-detail-due 03/12) */}
     {promotion.applied&&<div className="vas-slip-row"><span>Ưu đãi</span><b>−{money(promotion.discount)}</b></div>}
     <i className="vas-slip-rule"/>
     <div className="vas-slip-total"><span>Cần thanh toán</span><strong>{money(payment.total)}</strong></div>
    </>:b.check==="pending"&&!outcome&&!failed?null:<p className="vas-slip-note">{outcome==="not-due"?"Hóa đơn kỳ này chưa đến kỳ thanh toán. Bạn hãy kiểm tra lại sau nhé!":outcome==="already-paid"?"Hóa đơn kỳ này đã được thanh toán.":outcome==="zero"?"Số tiền cần thanh toán kỳ này là 0đ.":!inquired?"Bấm Kiểm tra để xem hóa đơn kỳ này.":"Hóa đơn này hiện chưa có khoản cần thanh toán."}</p>}
   </article></div>
  </div>
  {/* Due = the payment step: the section shows only when there are payments (no empty state above the payment dock). */}
  {saved&&!waiting&&(!due||history.length>0)&&<BillHistory txs={history} onOpen={openTx} onAll={allHistory}/>}
 </div>:<EmptyState emptyKind="search" title="Không tìm thấy hóa đơn" actionLabel="Xem hóa đơn đã lưu" actionProps={{onClick:()=>r.replace("/vas/home")}}/>)}
 </VasScreen>
}
