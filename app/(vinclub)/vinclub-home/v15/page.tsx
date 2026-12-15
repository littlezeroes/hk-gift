"use client";
import {v15Runtime} from "@vsp-dls/runtime";
import {useCallback,useEffect,useRef,useState} from "react";
import {Button} from "@vsp-dls/button";
import {HOME_REVIEW_DEFAULTS,HOME_REVIEW_KEY,readHomeReview} from "../visual-10/home-review-config";
import {MEMBERSHIP_TIERS,resolveMembershipTier,type MembershipTier} from "../visual-10/membership-tiers";
import {WidgetStateControls} from "../visual-10/widget-state-controls";
export default function V15PreviewPage(){
 const frame=useRef<HTMLIFrameElement>(null);
 const [scenario,setScenario]=useState("inactive");
 const [config,setConfig]=useState(HOME_REVIEW_DEFAULTS);
 const [configOpen,setConfigOpen]=useState(true);
 const [tier,setTier]=useState<MembershipTier>("Vàng");
 const sendScenario=useCallback(()=>{frame.current?.contentWindow?.postMessage({type:"vinclub:scenario",wallet:scenario==="inactive"?"inactive":"active",billDue:scenario==="bills",tier},location.origin);frame.current?.contentWindow?.postMessage({type:"vinclub:home-config",config},location.origin)},[scenario,tier,config]);
 useEffect(()=>{setConfig(readHomeReview());const q=new URLSearchParams(location.search);setTier(resolveMembershipTier(q.get("tier")));setScenario(q.get("wallet")==="active"?(q.get("bill")==="1"?"bills":"active"):"inactive")},[]);
 useEffect(()=>{sendScenario()},[sendScenario]);
 const chooseBar=(bar:typeof config.bar)=>{const next={...config,bar};setConfig(next);try{localStorage.setItem(HOME_REVIEW_KEY,JSON.stringify(next))}catch{}const url=new URL(location.href);url.searchParams.set('bar',bar);for(const key of ['memberDay','brands','events'])url.searchParams.delete(key);history.replaceState(null,'',url)};
 return <main className="flex min-h-dvh flex-col items-center justify-center gap-[var(--vsp-v15-space-16px)] bg-secondary py-[var(--vsp-v15-space-24px)]"><WidgetStateControls config={config} onChange={next=>{setConfig(next);try{localStorage.setItem(HOME_REVIEW_KEY,JSON.stringify(next))}catch{}}}/><iframe ref={frame} title="VinClub V15 · iPhone 393 × 852" src="/vinclub-home/visual-10?visual=V15&layout=2" onLoad={sendScenario} width={v15Runtime.preview.width} height={v15Runtime.preview.height} className="shrink-0 border-0 bg-background" allow="clipboard-write"/><div className="flex flex-wrap justify-center items-center gap-[var(--vsp-v15-space-16px)]"><label className="flex items-center gap-[var(--vsp-v15-space-12px)] text-foreground-secondary">Trạng thái<select aria-label="Chọn trạng thái Home" className="rounded-14 bg-background px-[var(--vsp-v15-space-12px)] py-[var(--vsp-v15-space-8px)] text-foreground" value={scenario} onChange={event=>setScenario(event.target.value)}><option value="inactive">Chưa mở ví</option><option value="active">Đã mở ví</option><option value="bills">Hóa đơn đến hạn</option></select></label><label className="flex items-center gap-[var(--vsp-v15-space-12px)] text-foreground-secondary">Hạng thẻ<select aria-label="Chọn hạng thẻ" className="rounded-14 bg-background px-[var(--vsp-v15-space-12px)] py-[var(--vsp-v15-space-8px)] text-foreground" value={tier} onChange={event=>setTier(resolveMembershipTier(event.target.value))}>{MEMBERSHIP_TIERS.map(name=><option key={name} value={name}>{name}</option>)}</select></label></div><Button variant="secondary" aria-expanded={configOpen} aria-controls="home-bar-options" onClick={()=>setConfigOpen(value=>!value)}>Cấu hình bottom bar</Button>{configOpen&&<div id="home-bar-options" role="group" aria-label="Kiểu bottom bar" className="flex flex-wrap justify-center gap-[8px]">{([['labels','Có nhãn'],['icons','Không nhãn']] as const).map(([bar,label])=><Button key={bar} variant={config.bar===bar?'primary':'secondary'} aria-pressed={config.bar===bar} onClick={()=>chooseBar(bar)}>{label}</Button>)}</div>}</main>;
}
