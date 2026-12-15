"use client";
/** React DOM ports of the canonical VSP controls. Source hashes live in source-manifest.json. */
import {useEffect,useRef,useState,type ButtonHTMLAttributes,type PointerEvent} from 'react';
import './tokens.css';
import s from './controls.module.css';

export function Button({variant='primary',className='',children,...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'primary'|'secondary'}){
 return <button type="button" {...props} data-vsp-button={variant} className={`${s.button} ${className}`}><span className={s.buttonBackground} aria-hidden="true"/><span className={s.buttonLabel}>{children}</span></button>;
}
export function BackButton({onClick}:{onClick:()=>void}){
 return <nav className={s.nav} data-vsp-header="large-title"><button type="button" className={s.back} aria-label="Quay lại" onClick={onClick}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M17 4L9 12L17 20" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="16"/></svg></button></nav>;
}
export function PhoneField({value,onChange,error}:{value:string;onChange:(value:string)=>void;error:boolean}){
 const input=useRef<HTMLInputElement>(null);
 const [focused,setFocused]=useState(true);
 useEffect(()=>{input.current?.focus({preventScroll:true})},[]);
 const normalize=(raw:string)=>{let digits=raw.replace(/\D/g,'');if(digits.startsWith('84')&&digits.length>9)digits=digits.slice(2);if(digits.startsWith('0'))digits=digits.slice(1);onChange(digits.slice(0,9))};
 return <div data-vsp-text-field>
  <label className={s.field} data-error={error||undefined} data-focused={focused||undefined}>
   <span className={s.country}>+84</span><span className={s.fieldText}><span className={s.fieldLabel}>Số điện thoại</span><input ref={input} type="tel" inputMode="none" autoComplete="tel-national" value={value} onChange={e=>normalize(e.target.value)} placeholder="912 345 678" aria-label="Số điện thoại, sau mã vùng +84" aria-describedby="v15ob-phone-help" aria-invalid={error||undefined} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}/></span>
  </label>
  <p id="v15ob-phone-help" className={s.help} data-error={error||undefined} role={error?'alert':undefined}>{error?'Số điện thoại chưa đúng. Kiểm tra lại giúp bạn nhé.':null}</p>
 </div>;
}
export function PinInput({value,onChange,verifying,error=false}:{value:string;onChange:(value:string)=>void;verifying:boolean;error?:boolean}){
 const input=useRef<HTMLInputElement>(null);
 const [focused,setFocused]=useState(true);
 useEffect(()=>{input.current?.focus({preventScroll:true})},[]);
 return <div className={s.pin} data-vsp-pin-input data-error={error||undefined} aria-busy={verifying}>
  <div className={s.pinRow} aria-hidden="true">{Array.from({length:6},(_,i)=><span key={i} className={s.pinCell} data-active={!verifying&&focused&&i===value.length||undefined}>{value[i]??''}</span>)}</div>
  <input ref={input} className={s.pinInput} inputMode="none" autoComplete="one-time-code" aria-label="Mã xác thực 6 số" aria-invalid={error||undefined} value={value} readOnly={verifying} onChange={e=>onChange(e.target.value.replace(/\D/g,'').slice(0,6))} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}/>
 </div>;
}
export function Keypad({suggestion,onDigit,onBackspace,onSuggestion}:{suggestion?:{label:string;value:string};onDigit:(d:string)=>void;onBackspace:()=>void;onSuggestion:()=>void}){
 const keep=(event:PointerEvent)=>event.preventDefault();
 return <div className={s.keyboard} data-vsp-keyboard>
  <div className={s.suggestion}>{suggestion&&<button type="button" onPointerDown={keep} onClick={onSuggestion}><small>{suggestion.label}</small><span>{suggestion.value}</span></button>}</div>
  <div className={s.keys}>{['1','2','3','4','5','6','7','8','9'].map(digit=><button key={digit} type="button" onPointerDown={keep} onClick={()=>onDigit(digit)} aria-label={digit}>{digit}</button>)}<span/><button type="button" onPointerDown={keep} onClick={()=>onDigit('0')} aria-label="0">0</button><button type="button" onPointerDown={keep} onClick={onBackspace} aria-label="Xoá"><svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M15 9h15a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H15L5 18Z" strokeLinejoin="round"/><path d="m18 14 8 8m0-8-8 8"/></svg></button></div>
  <div className={s.homeIndicator} aria-hidden="true"><span/></div>
 </div>;
}
