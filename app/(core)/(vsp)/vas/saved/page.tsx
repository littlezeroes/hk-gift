"use client"
import { useEffect, useState } from "react"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Add01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Invoice01Icon, SmartPhone01Icon } from "@hugeicons/core-free-icons"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { VasScreen } from "../_components/vas-screen"
import { BillCard, PhoneCard, useCheckBill } from "../_components/saved-cards"
import { NicknameSheet, NICKNAME_DRAFT } from "../_components/nickname-sheet"
import { DeletePhoneDialog, NoDueDialog, RateLimitDialog } from "../_components/confirm-dialogs"
import { showVasToast } from "../_components/vas-toast"
import { useSavedBills, useSavedPhones, vasStore } from "../_lib/store"
import { useVasParams, useVasRouter } from "../_lib/nav"
import { SAVED_PHONES, VAS_COPY, getProvider } from "../_lib/data"
export default function Saved() {
 const p=useVasParams(),r=useVasRouter(),bills=useSavedBills(),phones=useSavedPhones(),check=useCheckBill()
 const s=p.state??"bill-tab"; const phoneTab=s.startsWith("phone")||s==="empty-phone"; const [selected,setSelected]=useState<string|null>(null)
 const phone=phones.find(x=>x.id===selected)??phones[0]
 const close=()=>r.set({state:phoneTab?"phone-tab":"bill-tab"})
 /* Catalog URLs of the bill tab keep showing Home (as before). Reached by tapping (live=1, e.g. Home "Quản lý hóa đơn", PO 23/11) the bill tab is the bill management page. */
 const manage=p.live
 useEffect(()=>{if(!phoneTab&&!manage&&!bill)r.replace("/vas/home",{state:s==="bill-tab"?"unchecked":s,tab:"saved"})},[s,phoneTab,manage,r])
 const nickname=s.startsWith("phone-nickname")
 /* Bill tab: the pen on a card opens "Tên gợi nhớ" for that bill (?bill=<id>&state=bill-nickname; catalog: first bill). */
 const bill=s==="bill-nickname"?bills.find(x=>x.id===p.get("bill"))??bills[0]:undefined
 let overlay=check.overlay

 if(s==="rate-limit") overlay=<RateLimitDialog onClose={close}/>
 if(s==="no-due") overlay=<NoDueDialog providerName={getProvider(bills.find(b=>b.checkResult==="no-due")?.providerId)?.name} onClose={close}/>
 if(nickname&&phone) overlay=<NicknameSheet key={s+phone.id} variant="phone" initialValue={phone.nickname} draftValue={s.endsWith("overlimit")?NICKNAME_DRAFT.overLimit:s.endsWith("filled")?NICKNAME_DRAFT.phoneFilled:s.endsWith("empty")?"":undefined} onClose={close} onDelete={()=>r.set({state:"phone-delete"})} onSave={value=>{vasStore.renamePhone(phone.id,value);close();showVasToast({type:"success",title:"Đã cập nhật tên gợi nhớ"})}}/>
 if(bill) overlay=<NicknameSheet key={s+bill.id} initialValue={bill.nickname} onClose={()=>r.set({state:"bill-tab",bill:null})} onSave={value=>{vasStore.renameBill(bill.id,value);r.set({state:"bill-tab",bill:null});showVasToast({type:"success",title:"Đã cập nhật tên gợi nhớ"})}}/>
 /* PRD Lưu SĐT: the dialog and the toast name the number. */
 if(s==="phone-delete") overlay=<DeletePhoneDialog phone={phone?.phone} onClose={()=>r.set({state:"phone-nickname-edit"})} onConfirm={()=>{if(phone)vasStore.deletePhone(phone.id);close();showVasToast({type:"success",title:`Đã xóa số ${phone?.phone??""}`})}}/>
 const toast=s==="deleted"?"Đã xóa hóa đơn":s==="phone-deleted"?`Đã xóa số ${SAVED_PHONES[0].phone}`:s==="phone-renamed-toast"?"Đã cập nhật tên gợi nhớ":null
 /* Failures keep the list as it was (PRD): error toast only. */
 const errorToast=s==="phone-delete-fail"?VAS_COPY.deleteError:s==="check-error"?VAS_COPY.checkError:null
 if(!phoneTab&&!manage&&!bill)return null
 return <VasScreen id="saved" title="Đã lưu" overlay={overlay} toast={errorToast?{type:"error",title:errorToast}:toast?{type:"success",title:toast}:null} trailing={!phoneTab&&bills.length>0?<IconButton icon={Add01Icon} label="Thêm hóa đơn mới" onClick={()=>r.push("/vas/bill/provider",{type:"electric"})}/>:undefined}
 tabs={{items:[{label:`Hóa đơn (${bills.length})`,value:"bill"},{label:`Số điện thoại (${phones.length})`,value:"phone"}],active:phoneTab?"phone":"bill",onChange:v=>r.set({state:v==="phone"?"phone-tab":"bill-tab"})}}>
  <div className="flex flex-col gap-[var(--vp-space-stack-lg)] py-[var(--vp-space-section-gap)]">{phoneTab ? phones.length ? phones.map(phone=><PhoneCard key={phone.id} phone={phone} onOpen={()=>{setSelected(phone.id);r.set({state:"phone-nickname-edit"})}}/>) : <EmptyState emptyKind="phones-empty" title="Không có số điện thoại" actionLabel="Thêm số điện thoại" actionProps={{onClick:()=>r.push("/vas/topup")}}/> : bills.length ? bills.map(bill=><BillCard key={bill.id} bill={bill} busy={check.busy===bill.id} onCheck={check.check} onRename={id=>r.set({state:"bill-nickname",bill:id})}/>) : <EmptyState emptyKind="bills-empty" title="Không có hóa đơn" actionLabel="Thêm hóa đơn mới" actionProps={{onClick:()=>r.push("/vas/bill/provider",{type:"electric"})}}/>}</div>
 </VasScreen>
}
