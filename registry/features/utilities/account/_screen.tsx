"use client"

import { ArrowDown01Icon, ArrowUp01Icon, UserIcon, Tick02Icon, CustomerSupportIcon, UserAccountIcon } from "@hugeicons/core-free-icons"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import * as React from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { HomeTabBar } from "@core-app/(vsp)/driver-home/_home-tab-bar"
import { useWalletPreviewTheme } from "@core-app/(vsp)/core-wallet/_preview-theme"
import { usePhoneOverlayFocus } from "@core-app/(vsp)/core-wallet/flows/_overlay-focus"
import css from "./account.module.css"

type Panel = "order" | "security" | "help" | null
const A = "/core-wallet/account/"
const iconFiles = {
  bank: ["963f7.svg",21.5003,21.5], order: ["f7152.svg",19.5,19.5], security: ["2d43a.svg",19.5,21.5],
  help: ["c401b.svg",21.5,21.5], email: ["1a995.svg",21.5,20.5], phone: ["7963a.svg",19.5,19.5],
} as const
function AccountIcon({ name }: { name: keyof typeof iconFiles }) {
  const [file,width,height] = iconFiles[name]
  return <span aria-hidden className={css.icon} style={{width,height,maskImage:`url(${A}${file})`}} />
}

export function AccountScreen() {
  useWalletPreviewTheme()
  const router = useRouter()
  const query = useSearchParams()
  const embeddedHost = query.get("embedded") === "1" && query.get("hostCanvas") === "sumeria"
  /* user 2026-11-27: GreenSM có thẻ profile trên đầu Cài đặt; VinClub giống hệt nhưng không có thẻ profile. */
  const subscribeBrand = React.useCallback((notify: () => void) => { const observer = new MutationObserver(notify); observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-brand"] }); return () => observer.disconnect() }, [])
  const currentBrand = React.useSyncExternalStore(subscribeBrand, () => document.documentElement.dataset.brand, () => undefined)
  const gsm = currentBrand === "gsm" || query.get("brand") === "gsm"
  /* user 27/11 "cái này là 1 tab profile, ko phải header": GreenSM mở từ tab Profile → không có nút back. */
  const asTab = query.get("tab") === "profile"
  const [panel, setPanel] = React.useState<Panel>(null)
  const [sources, setSources] = React.useState(["Số dư VinPay", "Techcombank •• 6789", "VietinBank •• 0122"])
  const frame = React.useRef<HTMLDivElement>(null)
  usePhoneOverlayFocus(frame, panel !== null)
  const open = (path: string) => {
    const url = new URL(path, window.location.origin)
    for (const key of ["brand", "theme", "embedded", "hostCanvas"]) { const value=query.get(key); if(value)url.searchParams.set(key,value) }
    router.push(url.pathname+url.search)
  }
  const home = () => {
    if (embeddedHost && window.parent !== window) { window.parent.postMessage({ type: "vsp:home" }, document.referrer ? new URL(document.referrer).origin : window.location.origin); return }
    open("/driver-home?bar=0")
  }
  const move = (index: number, delta: number) => setSources(previous => {
    const next=[...previous]; const target=index+delta
    if(target<0||target>=next.length)return previous
    ;[next[index],next[target]]=[next[target],next[index]]
    return next
  })
  return <main ref={frame} className={css.screen} data-preview-host-bar={query.get("previewHostBar") === "1" || undefined} data-account-screen>
    <div className="contents" inert={panel ? true : undefined} aria-hidden={panel ? true : undefined}>
      {/* Component gốc (user 2026-11-17 comment "Không đúng component gốc"): the DLS Header with its own status bar, like every
          other screen — no hand-made 9:41 slot. Inside Tiện ích the host already draws 9:41, so only that row is hidden (space kept). */}
      <Header className={css.header} data-embedded-host={embeddedHost && query.get("previewHostBar") !== "1" || undefined} hostTypography background={false} title="Cài đặt" leading={asTab ? undefined : <IconButton icon="back" label="Quay lại" onClick={home} />} />
      <div className={css.scroll}>
        {gsm && <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]" aria-label="Thông tin tài khoản">
          <div className={`${css.card} ${css.profile} bg-background`}>
            <span className={css.avatar}><span className={css.avatarFace}><Icon icon={UserIcon} size={32} className="text-foreground-tertiary" aria-hidden /></span><span className={css.verified} aria-label="Đã xác thực"><Icon icon={Tick02Icon} size={12} className="text-foreground-success" aria-hidden /></span></span>
            <span className={css.profileCopy}><h1>Nguyễn Văn Mạnh</h1><p>0912***999</p></span>
          </div>
        </section>}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)] pb-[var(--vp-layout-clearance-glass-navigation)]" aria-label="Quản lý tài khoản">
          <div className={`${css.card} bg-background`}>
            {/* task 01/12: lối vào Thông tin tài khoản là một dòng ItemListItem (mọi brand; thẻ profile GreenSM giữ tĩnh như 27/11, không tự chế nút bấm). */}
            <ItemListItem className={css.row} label="Thông tin tài khoản" prefixType="icon" prefix={<Icon icon={UserAccountIcon} size={22} aria-hidden />} showChevron onPress={()=>open("/core-wallet/account/profile")}/>
            <ItemListItem className={css.row} label="Tài khoản / thẻ liên kết" prefixType="icon" prefix={<AccountIcon name="bank"/>} showChevron onPress={()=>open("/driver-care/link")}/>
            <ItemListItem className={css.row} label="Thứ tự thanh toán" prefixType="icon" prefix={<AccountIcon name="order"/>} showChevron onPress={()=>setPanel("order")}/>
            <ItemListItem className={css.row} label="Trung tâm bảo mật" prefixType="icon" prefix={<AccountIcon name="security"/>} showChevron onPress={()=>setPanel("security")}/>
          </div>
          {/* user 2026-11-27 "thêm 1 section liên hệ hỗ trợ" — nội dung theo ảnh user gửi */}
          {/* user 27/11 "liên hệ hỗ trợ là 1 card item, ko phải cái label" */}
          <div className={`${css.card} bg-background mt-[var(--vp-space-stack-md)]`} aria-label="Liên hệ & hỗ trợ">
            {/* user 27/11 "liên hệ hỗ trợ nằm trên vấn đề thường gặp"; task 01/12 (Figma Help Center): mở màn Liên hệ & hỗ trợ — yêu cầu hỗ trợ nằm trong màn đó. */}
            <ItemListItem className={css.row} label="Liên hệ & hỗ trợ" prefixType="icon" prefix={<Icon icon={CustomerSupportIcon} size={22} aria-hidden />} showChevron onPress={()=>open("/core-wallet/account/support")}/>
            <ItemListItem className={css.row} label="Vấn đề thường gặp" prefixType="icon" prefix={<AccountIcon name="help"/>} showChevron onPress={()=>setPanel("help")}/>
          </div>
        </section>
      </div>
      {!embeddedHost && <HomeTabBar active="account"/>}
    </div>
    <BottomSheet open={panel!==null} onClose={()=>setPanel(null)} title={panel==="order"?"Thứ tự thanh toán":panel==="security"?"Trung tâm bảo mật":"Vấn đề thường gặp"} closeIcon="x" onBack={()=>setPanel(null)}>
      {panel==="order"&&<div className="pt-[var(--vp-space-section-gap)]"><p className="[font-family:var(--vp-type-body-m-family)] text-[length:var(--vp-type-body-m-size)] leading-[var(--vp-type-body-m-line-height)] font-[number:var(--vp-type-body-m-weight)] tracking-[var(--vp-type-body-m-letter-spacing)] text-foreground-secondary pb-[var(--vp-space-stack-md)]">Ưu tiên sử dụng nguồn tiền theo thứ tự dưới đây.</p>{sources.map((source,index)=><ItemListItem key={source} label={source} suffix={<div className="flex gap-[var(--vp-space-inline-md)]"><IconButton shape="circle" iconSize={20} icon={ArrowUp01Icon} label={`Đưa ${source} lên`} disabled={index===0} onClick={()=>move(index,-1)} /><IconButton shape="circle" iconSize={20} icon={ArrowDown01Icon} label={`Đưa ${source} xuống`} disabled={index===sources.length-1} onClick={()=>move(index,1)} /></div>}/>)}</div>}
      {panel==="security"&&<div className="pt-[var(--vp-space-section-gap)]"><ItemListItem label="Smart OTP" sublabel="Xác thực giao dịch" showChevron onPress={()=>open("/driver-care/smart-otp")}/></div>}
      {panel==="help"&&<div className="pt-[var(--vp-space-section-gap)]"><ItemListItem label="Email" sublabel="hotro@VinPay.vn" prefixType="icon" prefix={<AccountIcon name="email"/>}/><ItemListItem label="Hotline" sublabel="1900232389" prefixType="icon" prefix={<AccountIcon name="phone"/>}/></div>}
    </BottomSheet>
  </main>
}
