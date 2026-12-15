import localFont from "next/font/local"

/** Self-host the Vietnamese/Latin variable font, preserving weight and optical sizing. */
export const googleSansFlex = localFont({
  src: "../../../public/fonts/google-sans-flex-variable-vi.woff2",
  variable: "--font-google-sans-flex",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
})
