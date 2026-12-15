"use client"
import VspHome from "../../(vinpay)/ui-templates/sumeria/vsp/client"
import "../../(vinpay)/ui-templates/sumeria/vsp/vsp.css"
import "../../(vinpay)/ui-templates/sumeria/vsp/visuals.css"
import "../../(vinpay)/ui-templates/sumeria/vsp/revolut.css"
import "../../(vinpay)/ui-templates/sumeria/vsp/occasions.css"
import "../../(vinpay)/ui-templates/sumeria/vsp/workspace.css"
import "../../(vinpay)/ui-templates/sumeria/vsp/midnight-wallet.css"
import { HomeQrMark } from "@vsp/design-system/react-dom/home-qr-mark"
import { HomeBottomBar } from "@vsp-dls/home-bottom-bar"
import "@vinclub-app/vsp-tokens.css"
import { useSyncExternalStore, type CSSProperties } from "react"
import { FluidSurface } from "@vinclub-app/vinclub-home/visual-10/fluid-surface"
import { GsmIslandBar } from "../../(vinpay)/ui-templates/sumeria/vsp/gsm-island-bar"
import { HomeIcon, HomeSolidIcon, DashboardSquareIcon, DashboardSquareSolidIcon, ShoppingBagIcon, ShoppingBagSolidIcon, VoucherIcon, VoucherSolidIcon, QrCodeIcon } from "@vinclub-app/vinclub-home/december/source-icons"
/** <html data-brand> (flow-preview setBrand from the Engine brand switch). */
const subscribeBrand=(onChange:()=>void)=>{const o=new MutationObserver(onChange);o.observe(document.documentElement,{attributes:true,attributeFilter:["data-brand"]});return()=>o.disconnect()}
/* user 2026-11-26 "sai bottom bar · mất status bar" · "sai cái bar, dư cái mờ mờ": VinClub bar = đúng bar của gold-home (4 ô, QR nền đen-vàng). the Tiện ích tab runs as a host tab (?hostTab=1), so the host draws the status
   bar and the bottom bar. Here the host is this frame: the page's own status bar is shown; brand GreenSM = GSM island bar
   (Home · QR · Profile, same as VinClub Home on brand Green SM), otherwise the VinClub bar. */
/* The page's own 9:41 status bar (vsp.css hides it at ≤500px because a real phone has a system one) — shown again here, as in preview-embed. */
const STATUS_CSS=".vh-page .vh-status{visibility:visible!important;height:var(--vsp-v15-dimension-54px)!important;padding:0 var(--vsp-v15-space-22px) var(--vsp-v15-space-4px)!important;overflow:visible!important}.vh-page .vh-history [data-slot=\"header-status-bar\"]{visibility:visible!important}"
export default function UtilityHome({ hostBar = false }: { hostBar?: boolean }) {
 const gsm=useSyncExternalStore(subscribeBrand,()=>document.documentElement.dataset.brand==="gsm",()=>false)
 return <div className="flow-utility-home" style={{position:"relative",width:393,height:852,overflow:"hidden"}}><style>{STATUS_CSS}</style><VspHome />{hostBar && (gsm ? <GsmIslandBar /> : <HomeBottomBar look="labels" value="Tiện ích" onChange={()=>{}} items={[
  {value:"Trang chủ",label:"Trang chủ",icon:<HomeIcon/>,activeIcon:<HomeSolidIcon/>},
  {value:"Tiện ích",label:"Tiện ích",icon:<DashboardSquareIcon/>,activeIcon:<DashboardSquareSolidIcon/>},
  {value:"Mua sắm",label:"Mua sắm",icon:<ShoppingBagIcon/>,activeIcon:<ShoppingBagSolidIcon/>},
  {value:"VinCare",label:"VinCare",icon:<VoucherIcon/>,activeIcon:<VoucherSolidIcon/>},
 ]} mainItem={{icon:<HomeQrMark labels={["VinPay","VPoint"]}/>,background:<FluidSurface tone="blackgold"/>,style:{"--qr-key-black":"var(--color-grey-1000)","--qr-black-gold":"var(--vinclub-primary-gold)"} as CSSProperties,accessibilityLabel:"Quét QR"}}/>)}</div>
}
