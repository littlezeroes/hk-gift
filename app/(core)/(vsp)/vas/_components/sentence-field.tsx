"use client"
import { TextField, type TextFieldProps } from "@vsp/design-system/components/composite/text-field/text-field"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { getService, type ServiceId } from "../_lib/data"
import { HistoryKeyboard } from "../../core-wallet/flows/_history-keyboard"
import "./vas.css"
export function ServiceTitle({ service, onClick }: {service:ServiceId;onClick:()=>void}) {
 const item=getService(service)
 return <span className="[font-family:var(--vp-type-title-xl-family)] text-[length:var(--vp-type-title-xl-size)] leading-[var(--vp-type-title-xl-line-height)] font-[number:var(--vp-type-title-xl-weight)] tracking-[var(--vp-type-title-xl-letter-spacing)]">{item.verb} <TextButton className="vas-service-link" onClick={onClick}>{service === "electric" ? "điện" : item.object}</TextButton></span>
}
export function SentenceField(props:TextFieldProps){return <TextField {...props} wrapperClassName={`vas-sentence-field ${props.wrapperClassName??""}`}/>}
export function VasKeyboard({ onKey, onSubmit }: {onKey:(key:string)=>void;onSubmit:()=>void}){
 return <div className="relative h-[var(--vp-layout-text-keyboard)] shrink-0" onMouseDown={e=>e.preventDefault()}><HistoryKeyboard onKey={onKey} onSubmit={onSubmit} onAccessory={()=>undefined}/></div>
}
