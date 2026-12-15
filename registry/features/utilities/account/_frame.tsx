"use client"
/* Khung chung cho các màn con của Cài đặt (Thông tin tài khoản, Yêu cầu hỗ trợ): cùng Header DLS, nền xám và thẻ trắng như
   màn Cài đặt (account/_screen.tsx), để các màn mới đọc là cùng một template VinClub (request Teams 30/11: "chỉ thay đổi theo
   UI template của Vinclub", không thêm luồng nghiệp vụ). */
import * as React from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { useWalletPreviewTheme } from "@core-app/(vsp)/core-wallet/_preview-theme"
import { usePhoneOverlayFocus } from "@core-app/(vsp)/core-wallet/flows/_overlay-focus"
import { Footer } from "@core-app/(vsp)/core-wallet/flows/_ui"
import css from "./account.module.css"

const KEEP = ["brand", "theme", "embedded", "hostCanvas", "previewHostBar"]

/** Mở một route khác của ví, giữ các tham số xem thử (brand, theme, embedded…) như màn Cài đặt. */
export function useAccountNav() {
  const router = useRouter()
  const query = useSearchParams()
  return React.useCallback((path: string) => {
    const url = new URL(path, window.location.origin)
    for (const key of KEEP) { const value = query.get(key); if (value && !url.searchParams.has(key)) url.searchParams.set(key, value) }
    router.push(url.pathname + url.search)
  }, [router, query])
}

/** Template VinClub cho các màn ví mở từ Cài đặt trên Tiện ích (Trâm 03/12, Teams UXUI "Trang user profile và Yêu cầu hỗ trợ"):
 *  VinClub (mọi brand trừ GSM) = nền trắng, nhóm dòng trên thẻ xám, tiêu đề nhóm, ảnh đại diện căn giữa — như Hồ sơ VinClub;
 *  GSM giữ bản ví (nền xám, thẻ trắng). Chỉ đổi giao diện, nội dung và luồng giữ như bản GSM. */
export function useVinclubTemplate() {
  const query = useSearchParams()
  const subscribe = React.useCallback((notify: () => void) => { const observer = new MutationObserver(notify); observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-brand"] }); return () => observer.disconnect() }, [])
  const brand = React.useSyncExternalStore(subscribe, () => document.documentElement.dataset.brand, () => undefined)
  return !(brand === "gsm" || query.get("brand") === "gsm")
}

export function AccountFrame({ title, onBack, trailing, footer, overlay, children, scenarioId }: {
  title: string; onBack: () => void; trailing?: React.ReactNode; footer?: React.ReactNode; overlay?: React.ReactNode; children: React.ReactNode; scenarioId: string
}) {
  useWalletPreviewTheme()
  const query = useSearchParams()
  const embeddedHost = query.get("embedded") === "1" && query.get("hostCanvas") === "sumeria"
  const frame = React.useRef<HTMLDivElement>(null)
  usePhoneOverlayFocus(frame, Boolean(overlay))
  const vinclub = useVinclubTemplate()
  return <main ref={frame} className={css.screen} data-template={vinclub ? "vinclub" : undefined} data-preview-host-bar={query.get("previewHostBar") === "1" || undefined} data-account-screen data-scenario={scenarioId}>
    <div className="contents" inert={overlay ? true : undefined} aria-hidden={overlay ? true : undefined}>
      <Header className={css.header} data-embedded-host={embeddedHost && query.get("previewHostBar") !== "1" || undefined} hostTypography background={false} title={title}
        leading={<IconButton icon="back" label="Quay lại" onClick={onBack} />} trailing={trailing} />
      <div className={css.scroll}>{children}</div>
      {footer ?? <Footer />}
    </div>
    {overlay}
  </main>
}

/** Thông báo ngắn ở đáy màn (cùng kiểu toast của Đổi ưu đãi). */
export function useToast() {
  const [message, setMessage] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const show = React.useCallback((text: string) => { if (timer.current) clearTimeout(timer.current); setMessage(text); timer.current = setTimeout(() => setMessage(""), 2600) }, [])
  const node = <div className="fixed bottom-[96px] left-1/2 -translate-x-1/2 z-[100] max-w-[calc(100%-2*var(--vp-space-card-padding))]" role="status" aria-live="polite">{message && <p className="rounded-[var(--vp-radius-card-compact)] bg-[var(--vp-color-background-inverse-strong)] text-[var(--vp-color-foreground-inverse)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] vp-type-body-s shadow-soft">{message}</p>}</div>
  return [show, node] as const
}
