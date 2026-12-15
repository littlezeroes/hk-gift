"use client"
import {forwardRef,useId,useState,type CSSProperties} from "react"
import s from "./pin-input.module.css"
/** DOM port: VSP pinShow 3606:3017. One input owns paste/autofill; cells are presentation. */
export const PinInput=forwardRef<HTMLDivElement,{length?:number;value:string;onChange:(v:string)=>void;secure?:boolean;error?:boolean;errorMessage?:string;reserveHelper?:boolean;className?:string;label?:string}>(function PinInput({length=6,value,onChange,secure=false,error=false,errorMessage,reserveHelper=true,className,label},ref){
 const [focused,setFocused]=useState(false),id=useId();const at=Math.min(value.length,length-1);
 return <div ref={ref} style={{"--pin-columns":length} as CSSProperties} className={[s.root,className].filter(Boolean).join(' ')} data-vsp-pin-input data-kind={secure?'pin':'otp'}>
  <div className={s.row}>
   {Array.from({length},(_,i)=><span key={i} className={s.cell} data-dls-part="pin-cell" data-smooth-inherit="true" data-error={error} data-focused={focused&&i===at} aria-hidden="true">{value[i]?(secure?<i className={s.dot} data-dls-part="pin-dot"/>:value[i]):focused&&i===at?<i className={s.caret} data-dls-part="pin-caret"/>:null}</span>)}
   <input className={s.input} type={secure?'password':'text'} inputMode="numeric" autoComplete={secure?'off':'one-time-code'} aria-label={label||(secure?'Mã PIN':'Mã OTP')} aria-invalid={error} aria-describedby={errorMessage?id:undefined} maxLength={length} value={value} onChange={e=>onChange(e.target.value.replace(/\D/g,'').slice(0,length))} onPaste={e=>{const digits=e.clipboardData.getData('text').replace(/\D/g,'').slice(0,length);if(digits){e.preventDefault();onChange(digits)}}} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}/>
  </div>
  {(reserveHelper||errorMessage)&&<p id={id} className={s.helper} data-error={error}>{errorMessage||'\u00a0'}</p>}
 </div>
});
