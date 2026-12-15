"use client"
/* user 2026-11-26 "tiện ích ở animation thiếu status bar thiếu bottom bar": Tiện ích như ô chart (adapter flow-preview/utility-home có thanh VinClub),
   hiện lại status bar 9:41 (vsp.css ẩn ở khung ≤500px vì máy thật có status bar hệ thống). Dùng cho preview/success-handoff.html và card-rise.html. */
import { Suspense } from "react"
import UtilityHome from "../../flow-preview/utility-home"

export default function Page() {
 return <Suspense fallback={null}><style>{`.vh-page .vh-status{visibility:visible!important;height:var(--vsp-v15-dimension-54px)!important;padding:0 var(--vsp-v15-space-22px) var(--vsp-v15-space-4px)!important;overflow:visible!important}html,body{margin:0;overflow:hidden}`}</style><UtilityHome hostBar /></Suspense>
}
