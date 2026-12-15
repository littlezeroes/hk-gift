"use client";
import {useState} from "react";
import {Button} from "@vsp/design-system/components/base/button/button";
import {TextField} from "@vsp/design-system/components/composite/text-field/text-field";
import {VasScreen} from "../_components/vas-screen";
import {CarrierLogo} from "../_components/carrier-logo";
import {detectCarrier,isValidPhone} from "../_lib/data";
import {useVasParams,useVasRouter} from "../_lib/nav";
import {vasStore} from "../_lib/store";
/** Restored legacy entry: saves a phone directly, without initiating a top-up/payment. */
export default function SavePhone(){
 const p=useVasParams(),r=useVasRouter(),[phone,setPhone]=useState(p.get("phone")??"");
 const carrier=detectCarrier(phone).carrier,valid=isValidPhone(phone);
 const save=()=>{if(!valid)return;vasStore.savePhone(phone,carrier?.id);r.push("/vas/saved",{state:"phone-tab"});};
 return <VasScreen id="save-phone" title="Lưu số điện thoại" footer={<Button className="w-full" disabled={!valid} onClick={save}>Lưu</Button>}>
  <div className="flex flex-col gap-[var(--vp-space-stack-lg)] py-[var(--vp-space-section-gap)]" data-review-status="proposal">
   <TextField label="Số điện thoại" aria-label="Số điện thoại" inputMode="numeric" value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,"").slice(0,10))}/>
   {carrier&&<TextField label="Nhà mạng" value={carrier.name} readOnly leadingIcon={<CarrierLogo carrierId={carrier.id} size={24}/>}/>}
  </div>
 </VasScreen>;
}
