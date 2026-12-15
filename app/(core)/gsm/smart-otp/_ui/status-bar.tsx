/* GSM kit · StatusBar — thanh trạng thái iOS, hai cỡ như Figma.
   import { GsmStatusBar } from "../_ui/status-bar"
   <GsmStatusBar size="54" />  DS StatusBar (Header status-only của màn kết quả: a-entry, a-success*, a-failed, a-sotp-home)
   <GsmStatusBar size="44" />  DS HeaderStatusChrome ("iPhone X (or newer)" 44px trong [VSP] Header có nút back),
                               artwork xuất từ Figma ở public/gsm/smart-otp/status-44 (tên file theo DS).
   Props: size?: "54" | "44" (mặc định "54"), white?: boolean (chỉ size 54). */
import { StatusBar, HeaderStatusChrome } from "@vsp/design-system/components/composite/header/header"

export function GsmStatusBar({ size = "54", white = false }: { size?: "54" | "44"; white?: boolean }) {
  if (size === "44") return <HeaderStatusChrome assetBase="/gsm/smart-otp/status-44" />
  /* surface="club": bỏ data-status-bar để app (app/mobile-viewport.css) không ẩn thanh khi khung 390px được mở trần (harness);
     màn GSM luôn là khung điện thoại giả 390x844 nên status bar là một phần của thiết kế. */
  return <StatusBar white={white} surface="club" />
}
