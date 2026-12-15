"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { Moon, Sun } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";

export type DLSMode = "light" | "dark"
const storageKey = "vsp-template-mode"
const Context = createContext<{mode:DLSMode;setMode:(mode:DLSMode)=>void}>({mode:"light",setMode:()=>{}})

export function DLSTemplateProvider({children}:{children:ReactNode}) {
  const [mode,updateMode]=useState<DLSMode>("light")
  useEffect(()=>{
    const html=document.documentElement
    const previousDark=html.classList.contains("dark")
    const previousBrand=html.dataset.brand
    let initial:DLSMode="light"
    try {const value=new URLSearchParams(window.location.search).get("mode")??localStorage.getItem(storageKey);if(value==="dark")initial="dark"}catch{/* Continue when storage is unavailable. */}
    const frame=requestAnimationFrame(()=>updateMode(initial))
    /* user 2026-11-25 "màn sáng cần cho GreenSM theme": ?brand=gsm giữ token GreenSM thay vì ép VinPay */
    let asked="vsp";try{if(new URLSearchParams(window.location.search).get("brand")==="gsm")asked="gsm"}catch{/* default VinPay */}
    const keepVSP = () => { html.dataset.brand=asked }
    window.addEventListener("vsp-brand-change",keepVSP)
    html.dataset.brand=asked
    return()=>{window.removeEventListener("vsp-brand-change",keepVSP);cancelAnimationFrame(frame);html.classList.toggle("dark",previousDark);if(previousBrand)html.dataset.brand=previousBrand;else delete html.dataset.brand}
  },[])
  useEffect(()=>{document.documentElement.classList.toggle("dark",mode==="dark")},[mode])
  function setMode(next:DLSMode){
    updateMode(next)
    try{localStorage.setItem(storageKey,next)}catch{/* Keep theme controls usable without storage. */}
    const url=new URL(window.location.href);url.searchParams.set("mode",next);window.history.replaceState(null,"",url)
  }
  return <Context.Provider value={{mode,setMode}}><div data-dls-theme={mode} data-brand="vsp" className={`vsp-template-theme${mode==="dark"?" dark":""}`}>{children}</div></Context.Provider>
}
export const useDLSTheme=()=>useContext(Context)
export function DLSThemeControl(){const{mode,setMode}=useDLSTheme();return <Button variant="secondary" size="32" onClick={()=>setMode(mode==="light"?"dark":"light")} aria-label="Chế độ tối" aria-pressed={mode==="dark"} leftIcon={mode==="light"?<Moon size={15}/>:<Sun size={15}/>}>{mode==="light"?"Dark mode":"Light mode"}</Button>}
