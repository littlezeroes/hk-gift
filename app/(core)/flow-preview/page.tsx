"use client"
import FlowPreviewRuntime from "./runtime"
import { utilityRoutes } from "./routes"
import { PaymentRoute } from "./payment-route"

function Route({ url }: { url: URL }) {
  if (url.pathname === "/core-wallet/flows" || url.pathname === "/core-wallet/transfer") return <PaymentRoute url={url} />
  const match = Object.keys(utilityRoutes).find(path => path === url.pathname) ?? Object.keys(utilityRoutes).find(path => new RegExp("^" + path.replace(/\[[^\]]+\]/g, "[^/]+") + "$").test(url.pathname))
  if (!match) throw Error("Missing utility preview adapter: " + url.pathname)
  const Component = utilityRoutes[match]
  return <Component initialFlow={url.searchParams.get("flow") ?? undefined} initialVoucher={url.searchParams.get("voucher") ?? undefined} hostBar={url.searchParams.get("previewHostBar") === "1"} />
}
export default function FlowPreview() { return <FlowPreviewRuntime renderRoute={Route} /> }
