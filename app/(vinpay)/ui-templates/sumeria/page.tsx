import type { CSSProperties, ReactNode } from "react"
import type { Metadata } from "next"
import {
  ArrowRight,
  ChevronsUpDown,
  Euro,
  Home,
  Mail,
  Mic,
  Plus,
  Search,
  User,
} from "lucide-react"
import "./sumeria.css"

export const metadata: Metadata = {
  title: "Sumeria · Home clone",
  description: "Faithful single-screen clone of the Sumeria iOS home from a Mobbin screenshot.",
}

/* Measured in Stealuxe project 29d2f7a482004d35 (source 881×2000, logical 390pt, scale 2.259).
   Colors from exact pixel samples; px→pt rounded to 0.5. Unknowns: font family, shadows,
   exact blur radii, sparkle purple. The snakeskin wallet artwork is an extracted image
   asset (includes baked glass pills); the two pills are rebuilt as DOM on top of it. */

const INK = "var(--vp-color-component-reference-sumeria-account-ink)"
const SUB = "var(--vp-color-component-reference-sumeria-account-secondary-ink)"
const HAIRLINE = "var(--vp-color-component-reference-sumeria-account-edge)"

const s = (style: CSSProperties) => style

function TabItem({ icon, label, active, badge }: { icon: ReactNode; label: string; active?: boolean; badge?: boolean }) {
  return (
    <div
      style={s({
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--vp-space-detail-gap)",
        padding: "var(--vp-space-detail-stack) var(--vp-space-surface-block-inset)",
        borderRadius: "var(--vp-radius-card-panel)",
        background: active ? "var(--vp-color-component-reference-sumeria-active-tab-surface)" : "transparent",
      })}
    >
      <span style={s({ position: "relative", display: "flex" })}>
        {icon}
        {badge && (
          <span
            style={s({
              position: "absolute",
              top: -3,
              right: -5,
              width: 9,
              height: 9,
              borderRadius: "var(--vp-radius-control-dense)",
              background: "var(--vp-color-component-reference-sumeria-notification-dot)",
            })}
          />
        )}
      </span>
      <span style={s({ fontSize: 11.5, fontWeight: 600, letterSpacing: -0.1 })}>{label}</span>
    </div>
  )
}

function Row({ label, value, underline }: { label: string; value: string; underline?: boolean }) {
  return (
    <div style={s({ display: "flex", alignItems: "baseline", gap: "var(--vp-space-item-content-gap)", fontSize: 17, letterSpacing: -0.2 })}>
      <span style={s({ color: SUB, width: 68, flexShrink: 0, whiteSpace: "nowrap", overflow: "hidden" })}>{label}</span>
      <span style={s({ fontWeight: 600, textDecoration: underline ? "underline" : "none", textUnderlineOffset: 3.5, textDecorationThickness: 1.5 })}>
        {value}
      </span>
    </div>
  )
}

export default function SumeriaHomeClone() {
  return (
    <main className="sumeria-screen" data-wallet-screen>
      {/* Status bar — iOS glyphs approximated */}
      <div style={s({ height: 54, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 var(--vp-space-section-heading-inset) var(--vp-space-detail-gap) var(--vp-space-section-break)" })}>
        <span style={s({ fontSize: 16.5, fontWeight: 700, letterSpacing: 0.1 })}>
          09:41 <span style={s({ fontSize: 12, fontWeight: 400 })}>➤</span>
        </span>
        <svg width="78" height="14" viewBox="0 0 78 14" aria-hidden>
          <g fill={INK}>
            <rect x="0" y="8" width="3" height="5" rx="1" /><rect x="5" y="6" width="3" height="7" rx="1" />
            <rect x="10" y="3.5" width="3" height="9.5" rx="1" /><rect x="15" y="1" width="3" height="12" rx="1" />
            <path d="M33 5.2a9.4 9.4 0 0 1 12 0l-1.7 2a6.8 6.8 0 0 0-8.6 0zM36 8.6a5 5 0 0 1 6 0L39 12z" />
            <rect x="53" y="1.5" width="21" height="11" rx="3.2" fill="none" stroke={INK} strokeWidth="1.2" opacity=".5" />
            <rect x="55" y="3.5" width="17" height="7" rx="1.6" />
            <rect x="75.2" y="5" width="2.2" height="4" rx="1" opacity=".5" />
          </g>
        </svg>
      </div>

      {/* Search row */}
      <div style={s({ display: "flex", alignItems: "center", gap: "var(--vp-space-inline-lg)", padding: "var(--vp-space-surface-block-inset) var(--vp-space-section-group-gap) 0 var(--vp-space-section-group-gap)" })}>
        <Search size={21} color="var(--vp-color-component-reference-sumeria-account-muted-icon)" strokeWidth={2.4} aria-hidden />
        <span style={s({ flex: 1, fontSize: 17, letterSpacing: -0.2, color: "var(--vp-color-component-reference-sumeria-search-placeholder)" })}>Available cashback</span>
        <Mic size={20} color="var(--vp-color-component-reference-sumeria-account-muted-icon)" strokeWidth={2.2} aria-hidden />
      </div>
      <div style={s({ height: 1, background: HAIRLINE, margin: "var(--vp-space-item-content-gap) var(--vp-space-section-group-gap) 0" })} />

      {/* Wallet hero — artwork asset + rebuilt glass pills */}
      <div style={s({ position: "absolute", left: 7.5, top: 110.5, width: 370, height: 282.5 })}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ui-templates/sumeria/wallet-hero.png"
          alt="Ví da Sumeria với thẻ Standard"
          width={836}
          height={638}
          style={s({ position: "absolute", inset: 0, width: "100%", height: "100%" })}
        />
        {/* Main balance pill */}
        <button
          type="button"
          style={s({
            position: "absolute",
            left: 45.5,
            top: 190.5,
            width: 211,
            height: 90,
            borderRadius: "var(--vp-radius-card-panel)",
            background: "var(--vp-color-component-reference-sumeria-account-glass-fill)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            color: "var(--vp-color-foreground-white)",
            textAlign: "left",
            padding: "var(--vp-space-surface-inline-inset) var(--vp-space-card-padding-spacious) 0",
          })}
        >
          <span style={s({ display: "block", fontSize: 16, fontWeight: 600, letterSpacing: -0.2 })}>Main</span>
          <span style={s({ display: "flex", alignItems: "center", gap: "var(--vp-space-inline-lg)", marginTop: "var(--vp-space-detail-gap)" })}>
            <span style={s({ fontSize: 21, fontWeight: 700, letterSpacing: -0.3 })}>
              32<span style={s({ fontSize: 14, fontWeight: 600 })}>,01 €</span>
            </span>
            <span
              style={s({
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 22,
                height: 22,
                borderRadius: "var(--vp-radius-card-panel)",
                background: "rgb(from var(--vp-color-background-contextual-white) r g b / 0.26)",
              })}
            >
              <Plus size={14} color="var(--vp-color-foreground-white)" strokeWidth={2.6} aria-hidden />
            </span>
          </span>
        </button>
        {/* Account switcher pill */}
        <button
          type="button"
          aria-label="Đổi tài khoản"
          style={s({
            position: "absolute",
            left: 259.5,
            top: 190.5,
            width: 72,
            height: 90,
            borderRadius: "var(--vp-radius-card-panel)",
            background: "var(--vp-color-component-reference-sumeria-account-glass-fill)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          })}
        >
          <ChevronsUpDown size={22} color="var(--vp-color-foreground-white)" strokeWidth={2.4} aria-hidden />
        </button>
      </div>

      {/* Message card */}
      <section
        aria-label="Your new Standard Card"
        style={s({
          position: "absolute",
          left: 32,
          top: 432,
          width: 326,
          height: 137,
          borderRadius: "var(--vp-radius-card-panel)",
          background: "var(--vp-color-background-contextual-white)",
          padding: "var(--vp-space-card-padding-spacious) var(--vp-space-screen-inset) 0",
        })}
      >
        <div style={s({ display: "flex", alignItems: "center", gap: "var(--vp-space-item-gap-compact)" })}>
          <span
            style={s({
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 22.5,
              height: 22.5,
              borderRadius: "var(--vp-radius-control-round)",
              background: INK,
            })}
          >
            <Mail size={12} color="var(--vp-color-component-reference-sumeria-account-footer-icon)" strokeWidth={2.6} aria-hidden />
          </span>
          <span style={s({ flex: 1, fontSize: 16.5, fontWeight: 700, letterSpacing: -0.2, whiteSpace: "nowrap" })}>Your new Standard Card</span>
          <span style={s({ fontSize: 14.5, color: SUB })}>25/08</span>
        </div>
        <div style={s({ height: 1, background: HAIRLINE, margin: "var(--vp-space-stack-md) 0 0" })} />
        <div style={s({ display: "flex", alignItems: "center", gap: "var(--vp-space-item-gap)", paddingTop: "var(--vp-space-card-padding-compact)" })}>
          <p style={s({ flex: 1, fontSize: 16, lineHeight: "23px", letterSpacing: -0.2, whiteSpace: "nowrap" })}>
            I&apos;m glad you chose the Standard<br />Card. Your new benefits apply i…
          </p>
          <ArrowRight size={24} strokeWidth={2.3} aria-hidden />
        </div>
      </section>

      {/* Transfer card, fading under the tab bar */}
      <section
        aria-label="Internal transfer"
        style={s({
          position: "absolute",
          left: 40,
          top: 596,
          width: 310,
          height: 228,
          borderRadius: "var(--vp-radius-card-feature)",
          background: "var(--vp-color-component-reference-sumeria-transaction-surface)",
          padding: "var(--vp-space-section-group-gap) var(--vp-space-section-gap) 0",
          maskImage: "linear-gradient(to bottom, var(--vp-color-component-mask-opaque) 78%, transparent 99%)",
          WebkitMaskImage: "linear-gradient(to bottom, var(--vp-color-component-mask-opaque) 78%, transparent 99%)",
        })}
      >
        <div style={s({ display: "flex", alignItems: "baseline", justifyContent: "space-between" })}>
          <span style={s({ fontSize: 17, fontWeight: 700, letterSpacing: -0.2 })}>Internal transfer</span>
          <span style={s({ fontSize: 17, fontWeight: 700, letterSpacing: -0.2 })}>10,00 €</span>
        </div>
        <div style={s({ borderTop: "1.5px dashed var(--vp-color-component-reference-sumeria-transaction-divider)", margin: "var(--vp-space-stack-xl) 0 var(--vp-space-section-gap)" })} />
        <div style={s({ display: "grid", gap: "var(--vp-space-inline-lg)" })}>
          <Row label="Account" value="Mom birthday" />
          <Row label="Catego." value="Finance" underline />
        </div>
        <div style={s({ display: "flex", justifyContent: "space-between", paddingTop: "var(--vp-space-card-padding-spacious)", opacity: 0.55, fontSize: 15 })}>
          <span>
            Tick off <span aria-hidden>✓</span>
          </span>
          <span>…</span>
        </div>
      </section>

      {/* Tab bar */}
      <nav
        aria-label="Sumeria"
        style={s({
          position: "absolute",
          left: 24,
          bottom: 19,
          width: 277,
          height: 68,
          borderRadius: "var(--vp-radius-chip-large)",
          background: "var(--vp-color-component-reference-sumeria-account-sheet-surface)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 10px 28px var(--vp-color-component-reference-sumeria-account-sheet-shadow)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 var(--vp-space-inline-xs)",
        })}
      >
        <TabItem active icon={<Home size={21} strokeWidth={2.2} aria-hidden />} label="Home" />
        <TabItem icon={<Euro size={21} strokeWidth={2.2} aria-hidden />} label="Accounts" />
        <TabItem
          icon={
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 7h13M13 3l4 4-4 4" />
              <path d="M20 17H7M11 13l-4 4 4 4" />
            </svg>
          }
          label="Payments"
        />
        <TabItem badge icon={<User size={21} strokeWidth={2.2} aria-hidden />} label="Me" />
      </nav>
      <button
        type="button"
        aria-label="Tìm kiếm AI"
        style={s({
          position: "absolute",
          left: 310,
          bottom: 24.5,
          width: 57,
          height: 57,
          borderRadius: "var(--vp-radius-control-round)",
          background: "var(--vp-color-component-reference-sumeria-floating-action)",
          boxShadow: "0 10px 28px var(--vp-color-component-reference-sumeria-account-sheet-shadow)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        })}
      >
        <span style={s({ position: "relative", display: "flex" })}>
          <Search size={23} color={INK} strokeWidth={2.4} aria-hidden />
          {/* Sparkle tint approximated — exact purple unknown from source */}
          <svg width="13" height="13" viewBox="0 0 12 12" style={s({ position: "absolute", top: -4, right: -4 })} aria-hidden>
            <path d="M6 0l1.4 3.4L11 5 7.4 6.4 6 10 4.6 6.4 1 5l3.6-1.6z" fill="var(--vp-color-component-reference-sumeria-account-accent)" />
          </svg>
        </span>
      </button>
    </main>
  )
}
