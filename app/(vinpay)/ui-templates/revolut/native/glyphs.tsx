/*
 * Glyph đặc 24×24 — Revolut dùng SF Symbols bản .fill, lucide chỉ có bản nét
 * nên vẽ tay cho khớp. fill="currentColor", màu lấy từ .rev-icon (accent).
 */

type P = { size?: number }
const svg = (d: React.ReactNode, size = 24, extra?: React.SVGProps<SVGSVGElement>) =>
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...extra}>{d}</svg>

export const GPerson = ({ size }: P) => svg(<><circle cx="12" cy="7" r="4.2" /><path d="M12 13c-4.1 0-7.4 2.4-7.4 5.3 0 1 .8 1.7 1.9 1.7h11c1.1 0 1.9-.7 1.9-1.7C19.4 15.4 16.1 13 12 13Z" /></>, size)

export const GBank = ({ size }: P) => svg(<><path d="M12 2.2 1.8 7.4v1.8h20.4V7.4L12 2.2Z" /><rect x="4" y="10.6" width="2.6" height="7.6" rx=".6" /><rect x="10.7" y="10.6" width="2.6" height="7.6" rx=".6" /><rect x="17.4" y="10.6" width="2.6" height="7.6" rx=".6" /><rect x="2.4" y="19.4" width="19.2" height="2.4" rx="1" /></>, size)

export const GAsteriskCircle = ({ size }: P) => svg(<><circle cx="12" cy="12" r="10" /><path d="M12 6.4a.95.95 0 0 1 .95.95v2.2l1.9-1.4a.95.95 0 1 1 1.12 1.54l-1.95 1.3 2.2.72a.95.95 0 0 1-.59 1.8l-2.2-.72 1.2 1.9a.95.95 0 1 1-1.6 1.02L12 15.1l-1.03 1.6a.95.95 0 1 1-1.6-1.02l1.2-1.9-2.2.72a.95.95 0 1 1-.59-1.8l2.2-.72-1.95-1.3A.95.95 0 1 1 9.15 8.1l1.9 1.4v-2.2a.95.95 0 0 1 .95-.95Z" fill="var(--rev-card)" /></>, size)

export const GPasskey = ({ size }: P) => svg(<><circle cx="9.4" cy="7" r="4.1" /><path d="M9.4 13c-4 0-7.2 2.3-7.2 5.2 0 1 .8 1.6 1.9 1.6h8.3v-2.6c0-1.5.5-2.9 1.4-4-1.3-.4-2.8-.6-4.4-.6Z" /><circle cx="18.2" cy="15.4" r="2.9" /><path d="M17.3 18v3.1l.9.9.9-.9V18h-1.8Z" /></>, size)

export const GEye = ({ size }: P) => svg(<><path d="M12 5.2c-5 0-9.2 3.4-11 6.8 1.8 3.4 6 6.8 11 6.8s9.2-3.4 11-6.8c-1.8-3.4-6-6.8-11-6.8Zm0 10.9a4.1 4.1 0 1 1 0-8.2 4.1 4.1 0 0 1 0 8.2Z" /><circle cx="12" cy="12" r="2.1" /></>, size)

export const GEyeSlash = ({ size }: P) => svg(<><path d="M12 5.2c-5 0-9.2 3.4-11 6.8a16 16 0 0 0 3.6 4.2l2-2a4.1 4.1 0 0 1 5.5-5.5l1.8-1.8A12 12 0 0 0 12 5.2Zm7.4 2.6-2 2a4.1 4.1 0 0 1-5.5 5.5l-1.9 1.9c.6.1 1.3.2 2 .2 5 0 9.2-3.4 11-6.8a16 16 0 0 0-3.6-4.2Z" /><rect x="2.4" y="20" width="26" height="2.1" rx="1.05" transform="rotate(-45 2.4 20)" /></>, size)

export const GDoc = ({ size }: P) => svg(<><path d="M6.4 2.2h7l5.2 5.2v14.4H6.4A1.6 1.6 0 0 1 4.8 20.2V3.8c0-.9.7-1.6 1.6-1.6Z" /><path d="M13.4 2.4v4.2c0 .6.5 1 1 1h4.1l-5.1-5.2Z" fill="var(--rev-card)" opacity=".55" /><rect x="7.8" y="11" width="8.4" height="1.5" rx=".75" fill="var(--rev-card)" /><rect x="7.8" y="14.4" width="8.4" height="1.5" rx=".75" fill="var(--rev-card)" /></>, size)

export const GInfoCircle = ({ size }: P) => svg(<><circle cx="12" cy="12" r="10" /><rect x="10.9" y="10.3" width="2.2" height="7.2" rx="1.1" fill="var(--rev-card)" /><circle cx="12" cy="7.3" r="1.3" fill="var(--rev-card)" /></>, size)

export const GHeartBroken = ({ size }: P) => svg(<path d="M12.6 4.7 10.9 8l2.8 2-2.3 4.1 1 5.9-.8.9c-.4 0-.8-.1-1.1-.4C7.6 18 2 14 2 9.2 2 6.3 4.2 4 7 4c1.6 0 3 .7 4 1.9l1.6-1.2Zm.4.6C14 4.5 15.4 4 17 4c2.8 0 5 2.3 5 5.2 0 4.6-5.2 8.5-8.2 11l-.9-5 2.4-4.3-2.9-2.1 1.6-3.5Z" />, size)

export const GSearch = ({ size }: P) => svg(<><path d="M10.6 2.6a8 8 0 1 0 4.7 14.5l4.3 4.3a1.3 1.3 0 0 0 1.9-1.8l-4.3-4.3A8 8 0 0 0 10.6 2.6Zm0 2.6a5.4 5.4 0 1 1 0 10.8 5.4 5.4 0 0 1 0-10.8Z" /></>, size)

export const GChat = ({ size }: P) => svg(<><path d="M9.6 3.4c-4 0-7.2 2.7-7.2 6.1 0 1.9 1 3.6 2.6 4.7l-.7 2.6c-.1.5.4.9.8.6l2.8-1.6c.6.1 1.2.2 1.8.2 4 0 7.2-2.7 7.2-6.1S13.6 3.4 9.6 3.4Z" /><path d="M16.3 9.1c0 4-3.6 7.1-8 7.3.9 2 3.3 3.5 6.2 3.5.6 0 1.2 0 1.7-.2l2.8 1.6c.5.3 1-.1.9-.6l-.7-2.6c1.6-1 2.6-2.7 2.6-4.6 0-2.1-1.3-4-3.3-5l-2.2.6Z" /></>, size)

export const GUsers = ({ size }: P) => svg(<><circle cx="8.6" cy="7.4" r="3.9" /><path d="M8.6 12.8c-3.8 0-6.8 2.2-6.8 4.9 0 .9.7 1.5 1.7 1.5h10.2c1 0 1.7-.6 1.7-1.5 0-2.7-3-4.9-6.8-4.9Z" /><circle cx="17.6" cy="8.6" r="3.1" /><path d="M17.6 13c-1 0-1.9.1-2.7.4 1.3 1.1 2.1 2.6 2.1 4.3v1.5h4c1 0 1.6-.5 1.6-1.4 0-2.6-2.3-4.8-5-4.8Z" /></>, size)

export const GPhoto = ({ size }: P) => svg(<><rect x="2.2" y="4.4" width="19.6" height="15.2" rx="3" /><circle cx="8.4" cy="9.6" r="1.9" fill="var(--rev-card)" /><path d="M3.6 18.3 9 12.9l3.4 3.4 3.3-3.3 4.7 4.7v.4c0 .3-.3.6-.6.6H4.2c-.3 0-.6-.3-.6-.6v-.4Z" fill="var(--rev-card)" /></>, size)

export const GPencil = ({ size }: P) => svg(<path d="M16.9 2.9 21 7l-2 2-4.1-4.1 2-2Zm-3.3 3.3 4.1 4.1-9.2 9.2-5 .9.9-5 9.2-9.2Z" />, size)

export const GUnlock = ({ size }: P) => svg(<><path d="M12 1.8a5.6 5.6 0 0 0-5.6 5.6v1.5h2.8V7.4a2.8 2.8 0 0 1 5.6 0v2.4h2.8V7.4A5.6 5.6 0 0 0 12 1.8Z" /><rect x="3.8" y="9.8" width="13" height="12.4" rx="3" /><circle cx="10.3" cy="15.3" r="1.7" fill="var(--rev-card)" /><rect x="9.4" y="15.3" width="1.8" height="3.4" rx=".9" fill="var(--rev-card)" /></>, size)

export const GRefresh = ({ size }: P) => svg(<path d="M12 3.4c2.5 0 4.7 1.2 6.1 3l1.5-1.5c.4-.4 1.1-.1 1.1.5v5.1c0 .4-.3.7-.7.7h-5c-.6 0-.9-.7-.5-1.1l1.7-1.7A5.9 5.9 0 0 0 6.2 11a1.4 1.4 0 1 1-2.8-.3A8.6 8.6 0 0 1 12 3.4Zm8.4 9.3c.8 0 1.4.7 1.3 1.5a8.6 8.6 0 0 1-14.7 4.8l-1.5 1.5c-.4.4-1.1.1-1.1-.5v-5.1c0-.4.3-.7.7-.7h5c.6 0 .9.7.5 1.1L8.9 17a5.9 5.9 0 0 0 10-4 1.4 1.4 0 0 1 1.5-1.3Z" />, size)

export const GGauge = ({ size }: P) => svg(<><circle cx="12" cy="12" r="10" /><path d="M16.1 7.1 11 11.1a1.5 1.5 0 1 0 1.9 2.3l4-4.4a.7.7 0 0 0-.9-1Z" fill="var(--rev-card)" /><circle cx="12" cy="18" r="1.1" fill="var(--rev-card)" /><circle cx="6" cy="12" r="1.1" fill="var(--rev-card)" /><circle cx="18" cy="12" r="1.1" fill="var(--rev-card)" /></>, size)

export const GDollarCircle = ({ size }: P) => svg(<><circle cx="12" cy="12" r="10" /><path d="M12.9 5.8v1.3c1.5.2 2.6 1 2.9 2.2.2.7-.3 1.3-1 1.3-.5 0-.9-.3-1.1-.8-.2-.5-.8-.8-1.7-.8-1 0-1.7.4-1.7 1 0 .6.4.9 1.9 1.2 2.4.5 3.6 1.3 3.6 3.1 0 1.6-1.2 2.7-2.9 3v1.3c0 .5-.4.9-.9.9s-.9-.4-.9-.9v-1.3c-1.6-.2-2.8-1.1-3.1-2.4-.2-.7.3-1.3 1-1.3.5 0 .9.3 1.1.8.2.6.9.9 1.9.9 1.1 0 1.8-.4 1.8-1.1 0-.6-.5-.9-2-1.2-2.3-.5-3.5-1.3-3.5-3.1 0-1.5 1.1-2.6 2.8-2.9V5.8c0-.5.4-.9.9-.9s.9.4.9.9Z" fill="var(--rev-card)" /></>, size)

export const GFaceId = ({ size }: P) => svg(<><path d="M3.4 2.4h4.2a1 1 0 1 1 0 2H4.4v3.2a1 1 0 1 1-2 0V3.4c0-.6.4-1 1-1Zm13 0h4.2c.6 0 1 .4 1 1v4.2a1 1 0 1 1-2 0V4.4h-3.2a1 1 0 1 1 0-2ZM3.4 15.4c.6 0 1 .4 1 1v3.2h3.2a1 1 0 1 1 0 2H3.4a1 1 0 0 1-1-1v-4.2c0-.6.4-1 1-1Zm17.2 0c.6 0 1 .4 1 1v4.2c0 .6-.4 1-1 1h-4.2a1 1 0 1 1 0-2h3.2v-3.2c0-.6.4-1 1-1Z" /><rect x="8.1" y="8" width="1.9" height="4.3" rx=".95" /><rect x="14" y="8" width="1.9" height="4.3" rx=".95" /><path d="M9 15.6a5 5 0 0 0 6 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" fill="none" /></>, size)

export const GNoSign = ({ size }: P) => svg(<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2.6c1.7 0 3.2.5 4.5 1.5L6.1 16.5A7.4 7.4 0 0 1 12 4.6Zm0 14.8c-1.7 0-3.2-.5-4.5-1.5L17.9 7.5A7.4 7.4 0 0 1 12 19.4Z" />, size)

export const GLayers = ({ size }: P) => svg(<><path d="M12 2.2 1.9 7.1 12 12l10.1-4.9L12 2.2Z" /><path d="m4.3 11-2.4 1.2L12 17.1l10.1-4.9-2.4-1.2L12 14.6 4.3 11Z" /><path d="m4.3 15.6-2.4 1.1L12 21.8l10.1-5.1-2.4-1.1L12 19.3l-7.7-3.7Z" /></>, size)

export const GTrash = ({ size }: P) => svg(<><path d="M9.2 2.4h5.6c.6 0 1 .4 1 1v1h4.4a1 1 0 1 1 0 2H3.8a1 1 0 1 1 0-2h4.4v-1c0-.6.4-1 1-1Z" /><path d="M5.4 8.4h13.2l-.9 11.6c-.1 1-.9 1.7-1.9 1.7H8.2c-1 0-1.8-.7-1.9-1.7L5.4 8.4Z" /></>, size)

export const GFlagSG = ({ size = 24 }: P) => <span style={{ fontSize: size - 2, lineHeight: "var(--uit-type-leading-1)" }}>🇸🇬</span>
