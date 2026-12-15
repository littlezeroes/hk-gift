"use client"
import css from "./shot.module.css"

/* Huy 15/12 "cái này mày bỏ cái hình vào gen hình khác bỏ vào": Home Xanh SM là ảnh màn app GSM (Huy gửi), Codex sửa thẻ VinPay thành Chưa kích hoạt + nút Kích hoạt ngay.
   Đây là màn của app host, không phải UI ví; chỉ có một vùng bấm trên nút Kích hoạt ngay → mở luồng kích hoạt ví brand GSM, xong về Tiện ích GSM. */
/* Huy 15/12 "xong thì phải vào home ví", "tiện ích mất cái status bar và bottom bar": về Tiện ích trong khung Home GSM (có status bar + island bar), ví đã kích hoạt — không mở trang ví chạy riêng. */
const DONE = "/vinclub-home/visual-10?visual=V15&layout=2&tier=V%C3%A0ng&bar=labels&walletDesign=noir&entryTab=utilities&brand=gsm&wallet=active"
const ACTIVATE = `/driver-care/activate?embedded=1&wallet=1&hostCanvas=sumeria&brand=gsm&theme=light&channel=vinclub&walletLevel=none&goal=activate&entry=${encodeURIComponent("/gsm-journey/home")}&returnTo=${encodeURIComponent(DONE)}`

export function GsmHomeShot() {
  return <main className={css.screen}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className={css.shot} src="/gsm-journey/gsm-home-inactive.webp" alt="Home Xanh SM, ví VinPay chưa kích hoạt" />
    <a className={css.activate} href={ACTIVATE} aria-label="Kích hoạt ngay" />
  </main>
}
