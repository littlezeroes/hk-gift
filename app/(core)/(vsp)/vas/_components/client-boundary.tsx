"use client"
import { useEffect,useState,type ReactNode } from "react"
/** The host corner provider mutates SSR DOM before nested route hydration.
 * Mount VAS after hydration so shared DLS corner treatment never changes pre-hydration markup. */
export function VasClientBoundary({children}:{children:ReactNode}) {
 const [ready,setReady]=useState(false)
 useEffect(()=>setReady(true),[])
 return ready?children:null
}
