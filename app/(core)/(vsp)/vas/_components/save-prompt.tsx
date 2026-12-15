"use client"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { useVasRouter } from "../_lib/nav"
export function SavePrompt({ phone=false, done=false, onSave }: {phone?:boolean;done?:boolean;onSave:()=>void}) {
 const r=useVasRouter()
 return <div className="rounded-[var(--vp-radius-card-compact)] border border-border bg-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)]" /* same card as the receipt rows (history.module.css .detailCard) */>
 {done?<div className="flex flex-col gap-[var(--vp-space-stack-sm)]"><p className="[font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)] text-foreground-success">{phone?"Số điện thoại":"Hóa đơn"} của bạn đã được lưu</p><TextButton className="self-start text-foreground-success" onClick={()=>r.push(phone?"/vas/saved":"/vas/home",phone?{state:"phone-tab"}:{tab:"saved"})}>Xem {phone?"số điện thoại":"hoá đơn"} đã lưu</TextButton></div>:<div className="flex items-center gap-[var(--vp-space-inline-lg)]"><ImageFrame src="/vas/illustrations/bill-save.png" alt="" className="h-[40px] w-[40px] shrink-0 rounded-none bg-transparent" /><p className="[font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)] flex-1">{phone?"Lưu số điện thoại để thanh toán lần sau":"Lưu thông tin hoá đơn để thanh toán lần sau"}</p><Button size="32" motion="none" variant="primary" onClick={onSave}>Lưu</Button></div>}
 </div>
}
