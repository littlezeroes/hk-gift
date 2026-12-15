"use client"
import { useEffect, useSyncExternalStore } from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
export type EarnBalances = { earnBalance: number; walletBalance: number }
const initial:EarnBalances={earnBalance:12_500_000,walletBalance:2_328_000}
let current=initial
const listeners=new Set<()=>void>()
export function setEarnBalances(value:EarnBalances){current=value;listeners.forEach(fn=>fn())}
export function getEarnBalances(){return current}
const subscribe=(fn:()=>void)=>{listeners.add(fn);return()=>{listeners.delete(fn)}}
export function useEarnBalances(){
  const query=useSearchParams()
  const balances=useSyncExternalStore(subscribe,getEarnBalances,()=>initial)
  useEffect(()=>{
    const earn=query.get("earnBalance"),wallet=query.get("walletBalance")
    if(earn!==null&&wallet!==null&&/^\d{1,12}$/.test(earn)&&/^\d{1,12}$/.test(wallet)){
      const next={earnBalance:Number(earn),walletBalance:Number(wallet)}
      if(next.earnBalance!==current.earnBalance||next.walletBalance!==current.walletBalance)setEarnBalances(next)
    }
  },[query])
  return balances
}
