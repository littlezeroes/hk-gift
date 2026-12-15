"use client"
import {useEffect,useRef,useState,type ReactNode} from 'react'
import {getSvgPath} from 'figma-squircle'
import { ClubButton as Button } from '@vsp/design-system/components/base/button/button'
import {DialogErrorIcon} from './dialog-error-icon'
import s from './security-dialog.module.css'
/** Canonical Dialog type=Icon / Error. Radius 28, smoothing .6; source dialog.spec.json. */
export function Dialog({title,children,primaryLabel,secondaryLabel,onPrimary,onSecondary,onClose}:{title:string;children:ReactNode;primaryLabel:string;secondaryLabel?:string;onPrimary:()=>void;onSecondary?:()=>void;onClose:()=>void}){
 const ref=useRef<HTMLElement>(null),[shape,setShape]=useState('')
 useEffect(()=>{const card=ref.current;if(!card)return;const update=()=>{const r=card.getBoundingClientRect();setShape(getSvgPath({width:r.width,height:r.height,cornerRadius:parseFloat(getComputedStyle(card).borderRadius),cornerSmoothing:.6}))};const observer=new ResizeObserver(update);observer.observe(card);update();const previous=document.activeElement as HTMLElement|null;const buttons=()=>Array.from(card.querySelectorAll('button'));buttons()[0]?.focus();const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape')onClose();if(event.key==='Tab'){const bs=buttons(),first=bs[0],last=bs.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}}};document.addEventListener('keydown',onKey);return()=>{observer.disconnect();document.removeEventListener('keydown',onKey);if(previous?.isConnected)previous.focus()}},[])
 return <div className={s.backdrop}><section ref={ref} className={s.card} data-smooth-inherit="true" style={shape?{clipPath:`path("${shape}")`}:undefined} role="dialog" aria-modal="true" aria-labelledby="pin-dialog-title"><div className={s.content}><span className={s.icon}><DialogErrorIcon/></span><div className={s.copy}><h1 id="pin-dialog-title">{title}</h1><p>{children}</p></div></div><div className={s.actions}><Button size="48" onClick={onPrimary}>{primaryLabel}</Button>{secondaryLabel&&<Button size="48" variant="secondary" onClick={onSecondary||onClose}>{secondaryLabel}</Button>}</div></section></div>
}
