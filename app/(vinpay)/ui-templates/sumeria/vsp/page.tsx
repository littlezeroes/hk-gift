import type { Metadata } from "next"
import { Suspense } from "react"
import VspHome from "./client"
import { WalletSdkLoading } from "./sdk-loading"
import { sdkLoadingFor } from "./sdk-loading-gate"
import "./vsp.css"
import "./visuals.css"
import "./revolut.css"
import "./occasions.css"
import "./workspace.css"
import "./midnight-wallet.css"

export const metadata: Metadata = {
  title: "VinPay · Home theo Sumeria",
  description: "VSP adaptation of the measured Sumeria home, separate from the faithful clone.",
}

/* Huy 15/12: mở SDK ví từ Xanh SM → màn chờ VinPay vẽ ngay từ server (trước khi Tiện ích tải xong). */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams
  return <><WalletSdkLoading initialOn={sdkLoadingFor(q)} /><Suspense fallback={null}><VspHome /></Suspense></>
}
