/** All apps live in this one source, so every origin resolves to the same server. ONE definition (core/ and vinclub/ re-export it).
 *  In the browser the embedded screens (Tiện ích › Hóa đơn/VAS, Cài đặt, ví VPoint, Nạp/Chuyển) always load from the origin the
 *  app is served from — dev 3320, the review build 3321, a Design Engine proxy or Vercel. A fixed production URL made the local
 *  build embed the old Vercel deploy, which has no /vas/home → 404 in App review (user 2026-11-17). Server render has no window:
 *  NEXT_PUBLIC_APP_ORIGIN, else "" (relative src, same origin). */
const fromEnv = (process.env.NEXT_PUBLIC_APP_ORIGIN || "").replace(/\/$/, "")
const ORIGIN = typeof window !== "undefined" ? window.location.origin : fromEnv
export const VINPAY_APP_ORIGIN = ORIGIN
export const VINCLUB_APP_ORIGIN = ORIGIN
export const CORE_APP_ORIGIN = ORIGIN
