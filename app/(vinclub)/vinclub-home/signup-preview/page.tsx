"use client";
import {useState} from "react";
import {Button} from "@vsp-dls/button";
import {v15Runtime} from "@vsp-dls/runtime";
const ENTRY="/vinclub-home/visual-10?visual=V15&layout=2&onboarding=1&tier=Th%C3%A0nh%20vi%C3%AAn";
/** Signup owns its entry and reset. It never changes another task's URL or storage. */
export default function SignupPreview(){
 const [version,setVersion]=useState(0);
 return <main className="flex min-h-dvh flex-col items-center justify-center gap-[var(--vsp-v15-space-16px)] bg-secondary py-[var(--vsp-v15-space-24px)]">
  <div className="flex items-center gap-[var(--vsp-v15-space-16px)]"><span className="text-foreground">Signup · Onboarding</span><Button variant="secondary" onClick={()=>setVersion(value=>value+1)}>Reset Signup</Button></div>
  <iframe key={version} title="VinClub · Task Signup" src={ENTRY} width={v15Runtime.preview.width} height={v15Runtime.preview.height} className="shrink-0 border-0 bg-background" allow="clipboard-write"/>
 </main>;
}
