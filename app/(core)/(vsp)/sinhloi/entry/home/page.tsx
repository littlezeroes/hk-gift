"use client"

/* Figma 40045502:240748 (default, chưa kích hoạt) · 40045502:240749 (?state=active, đã có số dư).
 * VSE entry → /sinhloi/intro while VinPay Earn is not activated; `?earn=on` (đã kích hoạt) → thẻ Sinh lời trong Ví của tôi. */
import { earnHome } from "../../earn-home"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { EntryHome } from "../_home"

export default function EntryHomePage() {
  const q = useSearchParams()
  const earnHref = q.get("earn") === "on" ? earnHome() : "/sinhloi/intro"
  return <EntryHome active={q.get("state") === "active"} earnHref={earnHref} />
}
