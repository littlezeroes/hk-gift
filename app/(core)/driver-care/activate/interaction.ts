"use client"
import * as React from "react"

const initialDraft = {
  consents: [false, false, false], identityAccepted: false, identityVerified: false, vinclubUpgradeConsent: false,
  bankConsents: {} as Record<string, boolean>, account: "", cardNumber: "", cardName: "", cardDate: "",
  job: "Nhân viên văn phòng", address: "Nguyễn Văn A",
}
type Draft = typeof initialDraft
export function useActivationDraft(brand: string) {
  const key = `vsp-onboarding-preview:${brand}`
  const [draft, setDraft] = React.useState<Draft>(initialDraft)
  const [loaded, setLoaded] = React.useState(false)
  React.useEffect(() => {
    try { const saved = sessionStorage.getItem(key); if (saved) setDraft({ ...initialDraft, ...JSON.parse(saved) }) } catch {}
    setLoaded(true)
  }, [key])
  React.useEffect(() => { if (loaded) { try { sessionStorage.setItem(key, JSON.stringify(draft)) } catch {} } }, [draft, key, loaded])
  function field<K extends keyof Draft>(name: K): readonly [Draft[K], React.Dispatch<React.SetStateAction<Draft[K]>>] {
    return [draft[name], next => setDraft(previous => ({ ...previous, [name]: typeof next === "function" ? (next as (value: Draft[K]) => Draft[K])(previous[name]) : next }))]
  }
  return { field, loaded }
}
export function normalizeCardDate(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}
export function normalizeCardName(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "D").replace(/[^a-zA-Z ]/g, "").toUpperCase().slice(0, 60)
}
