"use client";
import {useLayoutEffect,useState} from "react";
import {WidgetStateControls} from "../visual-10/widget-state-controls";
import {HOME_REVIEW_DEFAULTS,HOME_REVIEW_KEY,readHomeReview} from "../visual-10/home-review-config";
import {Button} from "@vsp-dls/button";
import {v15Runtime} from "@vsp-dls/runtime";
const ENTRY="/vinclub-home/visual-10?visual=V15&layout=2&onboarding=0&entryTab=utilities";
/** Isolated task preview: reload the device to reset nested utility screens. */
export default function UtilitiesPreview(){
 const [config,setConfig]=useState(HOME_REVIEW_DEFAULTS);
 const [version,setVersion]=useState(0);
 const resetScroll=()=>window.scrollTo({top:0,left:0,behavior:"instant"});
 useLayoutEffect(()=>{
  setConfig(readHomeReview());
  const previous=history.scrollRestoration;
  history.scrollRestoration="manual";
  resetScroll();
  window.addEventListener("pageshow",resetScroll);
  return()=>{history.scrollRestoration=previous;window.removeEventListener("pageshow",resetScroll)};
 },[]);
 return <main className="flex min-h-dvh flex-col items-center justify-start gap-[var(--vsp-v15-space-16px)] bg-secondary py-[var(--vsp-v15-space-24px)]">
  <div className="flex items-center gap-[var(--vsp-v15-space-16px)]"><span className="text-foreground">Tiện ích</span><Button variant="secondary" onClick={()=>{resetScroll();setVersion(value=>value+1)}}>Reset về Tiện ích</Button></div>
  <WidgetStateControls config={config} onChange={next=>{setConfig(next);try{localStorage.setItem(HOME_REVIEW_KEY,JSON.stringify(next))}catch{}}}/>
  <iframe key={version} title="VinClub · Task Tiện ích" src={ENTRY+`&bills=${config.bills}&earn=${config.earn}`} width={v15Runtime.preview.width} height={v15Runtime.preview.height} className="shrink-0 border-0 bg-background" allow="clipboard-write" onLoad={resetScroll}/>
 </main>;
}
