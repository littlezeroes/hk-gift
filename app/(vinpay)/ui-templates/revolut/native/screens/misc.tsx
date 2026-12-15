"use client"

/*
 * 16 màn: empty 6 · overlay 5 · detail 3 · settings 2.
 * Dùng lại kit sẵn có; phần thêm mới nằm ở cuối rev.css.
 * Mark ngân hàng / avatar người dùng → hình trung tính tự vẽ.
 */

import * as React from "react"
import { InvestArt } from "../invest-art"
import { BottomTabs } from "./home"
import { Avatar as SharedAvatar } from "../kit"
const Avatar = (props: React.ComponentProps<typeof SharedAvatar>) => <SharedAvatar size={44} {...props} />
import { ChevronLeft, ArrowRight, Calendar, Check, ChevronRight, Copy, Clock, Download, Inbox, Landmark, Lightbulb, MessageSquare, Palette, Pencil, Plus, Search, Settings2, Share2, Sparkles, Trash2, TrendingUp, Upload, Wallet, X } from "lucide-react"
import { BackControl, Body, Card, DetailHead, Frame, Indicator, KV, Nav, Pill, Row, StatusBar } from "../kit"
import { GAsteriskCircle, GBank, GDoc, GEye, GInfoCircle, GLayers, GPerson, GSearch } from "../glyphs"

const I = { size: 22 } as const


/* icon khối rỗng — hình tự vẽ, không lấy illustration của app */
const IcoPuzzle = () => <svg width="42" height="42" viewBox="0 0 42 42" fill="var(--rev-fg)" aria-hidden>
  <path d="M15 4h8a3 3 0 0 1 3 3v2a3 3 0 1 0 0 6v2a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-2a3 3 0 1 1 0-6V7a3 3 0 0 1 3-3Z" opacity=".55" />
  <path d="M25 21h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Z" /></svg>
const IcoBag = () => <svg width="40" height="40" viewBox="0 0 40 40" fill="var(--rev-fg)" aria-hidden>
  <path d="M20 4c2 0 3 1.4 3 3.2 0 .9-.3 1.7-.8 2.3h.3c5.6 0 10.1 4.6 10.1 10.3v8.8c0 4-3.2 7.2-7.1 7.2H14.5c-3.9 0-7.1-3.2-7.1-7.2v-8.8C7.4 14.1 11.9 9.5 17.5 9.5h.3A3.4 3.4 0 0 1 17 7.2C17 5.4 18 4 20 4Z" /></svg>
const IcoWallet = () => <svg width="42" height="34" viewBox="0 0 42 34" fill="var(--rev-fg)" aria-hidden>
  <rect x="2" y="3" width="34" height="28" rx="8" /><circle cx="31" cy="17" r="4" fill="var(--rev-card)" /></svg>
const IcoCoins = () => <svg width="42" height="36" viewBox="0 0 42 36" fill="var(--rev-fg)" aria-hidden>
  <ellipse cx="17" cy="12" rx="12" ry="7" opacity=".6" /><ellipse cx="24" cy="23" rx="13" ry="7.5" /></svg>
const IcoBinoc = () => <svg width="46" height="32" viewBox="0 0 46 32" fill="var(--rev-fg)" aria-hidden>
  <circle cx="11" cy="21" r="10.5" /><circle cx="35" cy="21" r="10.5" /><rect x="7" y="0" width="8" height="13" rx="3" /><rect x="31" y="0" width="8" height="13" rx="3" /><rect x="19" y="15" width="8" height="5" rx="2.5" /></svg>

/* ══ EMPTY ═══════════════════════════════════════════════════════ */

export function EmptyNoTransactionCard() {
  return <Frame>
    <StatusBar /><Nav />
    <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
      <h1 style={{ fontSize: "var(--uit-type-size-30)", lineHeight: "var(--uit-type-leading-36)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_5)" }}>Mark a subscription</h1>
      <p className="rev-sub" style={{ marginTop: "var(--uit-space-grid-4)" }}>Search through your transactions and select a recurring payment</p>
    </div>
    <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
      <span style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)", height: 40, borderRadius: "var(--vp-radius-chip)", background: "var(--rev-card)",
        padding: "0 var(--uit-space-grid-16)", color: "var(--rev-fg-2)", fontSize: "var(--uit-type-size-15)" }}><Search size={17} />Search transactions</span>
    </div>
    <div className="rev-stack">
      <Card><div className="rev-empty"><IcoPuzzle /><h3>No Transaction found</h3></div></Card>
    </div>
    <div style={{ flex: 1 }} /><Indicator />
  </Frame>
}

export function EmptyChallengesToast() {
  return <Frame>
    <div className="rev-layer" style={{ position: "relative" }}>
      <StatusBar />
      <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} />
        <span className="rev-act-circle" style={{ width: 32, height: 32, background: "var(--rev-accent)" }}><Plus size={18} strokeWidth={2.6} /></span></div>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-20)" }}>Challenges</h1>
      <p className="rev-sub" style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)", fontSize: "var(--uit-type-size-16)" }}>Open · 0</p>
      <div className="rev-stack">
        <Card><div className="rev-empty">
          <IcoBag /><h3>Alex doesn&apos;t have any challenges right now</h3>
          <Pill variant="primary" sm style={{ marginTop: "var(--uit-space-grid-4)" }}>Create new challenge</Pill>
        </div></Card>
      </div>
      <div className="rev-toast"><Check size={17} strokeWidth={3} color="var(--rev-accent)" />Clean the oven deleted</div>
      <div style={{ flex: 1 }} /><Indicator />
    </div>
  </Frame>
}

export function EmptySpentPeriod() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} />
      <span className="rev-iconseg">
        <span data-on="true"><TrendingUp size={14} /></span><span><GLayers size={14} /></span><span><Clock size={14} /></span>
      </span></div>
    <div style={{ padding: "0 var(--uit-space-grid-16)" }}>
      <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-15)" }}>Spent</p>
      <p style={{ fontSize: "var(--uit-type-size-34)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_6)", lineHeight: "var(--uit-type-leading-40)" }}>$0</p>
      <p className="rev-meta">7 – 13 Apr</p>
    </div>
    <div className="rev-empty-full" style={{ paddingTop: "var(--uit-space-grid-64)" }}>
      <IcoBinoc />
      <h3 style={{ fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-500)", marginTop: "var(--uit-space-grid-20)" }}>Nothing spent during this time</h3>
      <p className="rev-sub">Make your first payment</p>
    </div>
    <div style={{ display: "flex", justifyContent: "center", gap: "var(--uit-space-grid-12)", paddingTop: "var(--uit-space-grid-32)" }}>
      <span className="rev-seg" style={{ padding: "var(--uit-space-grid-4)", background: "var(--rev-card)", borderRadius: "var(--vp-radius-chip)" }}>
        {["1W", "1M", "6M", "1Y"].map((p, i) => <button key={p} type="button" data-on={String(i === 0)}>{p}</button>)}
      </span>
      <span className="rev-act-circle" style={{ width: 38, height: 38 }}>···</span>
    </div>
    <div style={{ flex: 1 }} /><Indicator />
  </Frame>
}

export function EmptyPocketsCta() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} />
      <Pill sm><Plus size={15} />New</Pill></div>
    <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-24)" }}>Alex’s Pockets</h1>
    <div className="rev-stack">
      <Card><div className="rev-empty">
        <IcoWallet /><h3>No Pockets yet</h3>
        <p>Motivate Alex to put money aside for the things they want</p>
        <Pill variant="primary" sm style={{ marginTop: "var(--uit-space-grid-4)" }}>Create a new Pocket</Pill>
      </div></Card>
    </div>
    <div style={{ flex: 1 }} /><Indicator />
  </Frame>
}

export function EmptyProfileTabs() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} /><Avatar t="AS" size={40} /></div>
    <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
      <h1 style={{ fontSize: "var(--uit-type-size-30)", lineHeight: "var(--uit-type-leading-36)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_5)" }}>Alex Smith</h1>
      <span className="rev-redact" style={{ width: 186, height: 12, marginTop: "var(--uit-space-grid-8)" }} />
    </div>
    <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
      <span className="rev-seg" style={{ padding: "var(--uit-space-grid-4)", background: "var(--rev-card)", borderRadius: "var(--vp-radius-chip)", width: "100%" }}>
        <button type="button" style={{ flex: 1 }}>Details</button>
        <button type="button" data-on="true" style={{ flex: 1 }}>Transactions</button>
      </span>
    </div>
    <div className="rev-stack">
      <Card><div className="rev-empty"><IcoCoins /><h3>No transactions yet</h3></div></Card>
    </div>
    <div style={{ flex: 1 }} /><Indicator />
  </Frame>
}

export function InvestEmptyStart() {
  return <Frame>
    <span className="rev-grad" style={{ background: "linear-gradient(180deg,var(--rev-art-70) 0%,var(--rev-art-71) 36%,var(--rev-bg) 66%)" }} />
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-searchrow">
        <span className="round" style={{ background: "var(--rev-art-53)" }} />
        <span className="pill"><Search size={16} />Search</span>
        <span className="round"><GLayers size={17} /></span><span className="round"><GInfoCircle size={17} /></span>
      </div>
      {/* ảnh gốc là render 3D của app → vòng kim loại tự dựng */}
      <div className="rev-invest-art" aria-hidden style={{ display: "flex", justifyContent: "center", padding: "var(--uit-space-grid-32) 0 var(--uit-space-grid-36)" }}>
        <span style={{ width: 104, height: 104, borderRadius: "var(--vp-radius-chip)", border: "16px solid transparent",
          background: "linear-gradient(145deg,var(--rev-art-72),var(--rev-art-73) 45%,var(--rev-art-74) 78%,var(--rev-art-75)) border-box", WebkitMask:
          "linear-gradient(var(--vp-color-component-mask-opaque) 0 0) padding-box, linear-gradient(var(--vp-color-component-mask-opaque) 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }} />
        <InvestArt/>
      </div>
      <h1 className="rev-hero-caps">Tailor your<br />portfolio</h1>
      <div className="rev-invest-cta" style={{ padding: "var(--uit-space-grid-28) var(--uit-space-grid-16) 0" }}>
        <Pill variant="secondary" sweep style={{ width: "100%", background: "var(--rev-art-76)", color:"var(--rev-on-color)" }}>Start investing</Pill><svg className="rev-invest-cta-glow" width="361" height="52" viewBox="0 0 361 52" aria-hidden="true"><defs><filter id="rev-cta-halo" x="-20%" y="-100%" width="140%" height="300%"><feGaussianBlur stdDeviation="7"/></filter></defs><path d="M217 0H26a26 26 0 0 0 0 52h151" fill="none" stroke="var(--rev-cta-blue)" strokeWidth="12" filter="url(#rev-cta-halo)"/><path d="M217 0H26a26 26 0 0 0 0 52h151" fill="none" stroke="var(--rev-cta-outline)" strokeWidth="2"/></svg>
      </div>
      <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-20)" }}>
        <Card><Row icon={<TrendingUp {...I} strokeWidth={2} />} title="Stocks" sub="Start your investment journey with a Stocks account" chevron /></Card>
        <Card><Row icon={<GPerson {...I} />} title="Robo-Advisor" sub="Let us build and manage a portfolio for you" chevron /></Card>
      </div>
      <div style={{ flex: 1 }} /><div className="rev-native-invest-tabs"><BottomTabs active="Invest"/></div><Indicator />
    </div>
  </Frame>
}

/* ══ OVERLAY ═════════════════════════════════════════════════════ */

/** nền mờ phía sau sheet: dựng lại sơ lược màn gốc rồi phủ lớp tối */
function Behind({ children }: { children: React.ReactNode }) {
  return <><div inert aria-hidden="true" style={{ position: "absolute", inset: "var(--uit-space-0)", overflow: "hidden" }}>{children}</div><span className="rev-scrim" /></>
}

export function ConfirmSheetPayee() {
  const [dismissed,setDismissed]=React.useState(false)
  const titleId=React.useId()
  if(dismissed)return <ReviewTransferFull/>
  return <Frame raised>
    <Behind>
      <StatusBar /><Nav />
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-20)" }}>Review transfer</h1>
      <div className="rev-stack">
        <Card pad><p className="rev-row-title" style={{ fontSize: "var(--uit-type-size-16)" }}>Do you know and trust the payee?</p>
          <p className="rev-sub" style={{ marginTop: "var(--uit-space-grid-8)" }}>If you&apos;re unsure, don&apos;t pay them, as we may not be able to help you get your money back. Remember, fraudsters can impersonate others, and we will never ask you to make a payment.</p></Card>
        <Card><KV label="To" /><KV label="Revtag" /></Card>
        <Card><KV label="Reference" value={<span className="rev-link">+ Add</span>} /></Card>
        <Card><KV label="Recipient gets" value="$10.10" /></Card>
      </div>
    </Behind>
    <div className="rev-sheet" role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();setDismissed(true)}if(event.key==='Tab'){const controls=Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button'));const first=controls[0],last=controls[controls.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}}}}>
      <span className="rev-sheet-grab" />
      <h3 id={titleId}>Are the payee and transfer details correct?</h3>
      <p>Once confirmed, the payment can&apos;t be unsent</p>
      <Pill variant="primary" style={{ width: "100%", marginTop: "var(--uit-space-grid-4)" }}>Send</Pill>
      <Pill onClick={()=>setDismissed(true)} style={{ width: "100%", background: "var(--rev-key)" }}>No, go back</Pill>
    </div>
    <Indicator />
  </Frame>
}

export function SuccessSheetFunded() {
  return <Frame raised>
    <Behind>
      <StatusBar />
      <div className="rev-nav"><ChevronLeft size={22} /><span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Add money</span><span style={{ width: 22 }} /></div>
      <div style={{ paddingTop: "var(--uit-space-grid-152)" }}><p className="rev-enter">US$5</p>
        <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-4)" }}>$6.70</p>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: "var(--uit-space-grid-16)" }}><span className="rev-src">Main · $18</span></div></div>
    </Behind>
    <div className="rev-sheet" style={{ alignItems: "center", textAlign: "center" }}>
      <span className="rev-sheet-grab" />
      <Check size={30} strokeWidth={3} color="var(--rev-accent)" />
      <h3>You&apos;ve funded your USD investment account with <span className="rev-link">US$5</span></h3>
    </div>
    <Indicator />
  </Frame>
}

export function SuccessSheetMarkedPaid() {
  return <Frame raised>
    <Behind>
      <StatusBar />
      <div className="rev-nav"><ChevronLeft size={22} />
        <span style={{ flex: 1, textAlign: "center" }}><span style={{ display: "block", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Party</span>
          <span className="rev-meta" style={{ fontSize: "var(--uit-type-size-12)" }}>You&apos;re owed $3.38</span></span><Avatar t="P" size={32} bg="var(--rev-art-77)" /></div>
      <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-16) 0" }}>Today</p>
      <div style={{ padding: "0 var(--uit-space-grid-16)", display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-12)", alignItems: "flex-end" }}>
        <span style={{ background: "var(--rev-art-78)", borderRadius: "var(--uit-radius-18)", padding: "var(--uit-space-grid-12) var(--uit-space-grid-16)", maxWidth: 240 }}>
          <span style={{ fontSize: "var(--uit-type-size-26)", fontWeight: "var(--uit-type-weight-700)", display: "block" }}>$6.74</span></span>
        <span style={{ background: "var(--rev-art-78)", borderRadius: "var(--uit-radius-18)", padding: "var(--uit-space-grid-12) var(--uit-space-grid-16)", maxWidth: 200 }}>
          <span style={{ fontSize: "var(--uit-type-size-24)", fontWeight: "var(--uit-type-weight-700)", display: "block" }}>$3.36</span>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>To Tan</span></span>
      </div>
    </Behind>
    <div className="rev-sheet" style={{ alignItems: "center", textAlign: "center" }}>
      <span className="rev-sheet-grab" />
      <Check size={30} strokeWidth={3} color="var(--rev-accent)" />
      <h3>Marked as paid!</h3>
    </div>
    <Indicator />
  </Frame>
}

export function RecurringOrderEditSheet() {
  return <Frame raised>
    <Behind>
      <StatusBar />
      <div className="rev-nav"><ChevronLeft size={22} />
        <span style={{ flex: 1, textAlign: "center" }}><span style={{ display: "block", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Buy AAPL</span>
          <span className="rev-meta" style={{ fontSize: "var(--uit-type-size-12)" }}>US$246.38</span></span><span style={{ width: 22 }} /></div>
      <div style={{ paddingTop: "var(--uit-space-grid-112)" }}><p className="rev-enter" style={{ fontSize: "var(--uit-type-size-40)" }}>US$1.99</p>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: "var(--uit-space-grid-16)" }}><span className="rev-src">Investment account · US$3.01</span></div></div>
      <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-28)" }}>
        <Card><KV label="Repeat" value={<span className="rev-link">Monthly · starting 28 February</span>} />
          <KV label="Auto top-up" value={<span className="rev-link">Revolut · SGD</span>} /></Card>
      </div>
    </Behind>
    <div className="rev-sheet" data-list="true">
      <span className="rev-sheet-grab" style={{ marginBottom: "var(--uit-space-grid-12)" }} />
      <Row icon={<Pencil size={20} strokeWidth={2} />} title={<span className="rev-link">Edit</span>} />
      <Row icon={<Trash2 size={20} strokeWidth={2} />} title={<span className="rev-link">Delete</span>} />
    </div>
    <Indicator />
  </Frame>
}

export function OrderTypesSheet() {
  return <Frame raised>
    <Behind>
      <StatusBar />
      <div className="rev-nav"><ChevronLeft size={22} />
        <span style={{ flex: 1, textAlign: "center" }}><span style={{ display: "block", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Buy AAPL</span>
          <span className="rev-meta" style={{ fontSize: "var(--uit-type-size-12)" }}>US$246.39</span></span><span style={{ width: 22 }} /></div>
      <div style={{ paddingTop: "var(--uit-space-grid-132)" }}><p className="rev-enter" style={{ fontSize: "var(--uit-type-size-40)" }}>US$1.99</p></div>
    </Behind>
    <div className="rev-sheet" data-list="true">
      <span className="rev-sheet-grab" style={{ marginBottom: "var(--uit-space-grid-8)" }} />
      <h3 style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)", fontSize: "var(--uit-type-size-19)" }}>Order types</h3>
      <Row icon={<TrendingUp size={20} strokeWidth={2} />} title="Market order" sub="Buy AAPL at the current market price"
        value={<Check size={17} strokeWidth={3} color="var(--rev-fg)" />} />
      <Row icon={<Calendar size={20} strokeWidth={2} />} title="Recurring buy" sub="Make recurring AAPL purchases" />
      <Row icon={<ArrowRight size={20} strokeWidth={2} />} title="Limit order" sub="Buy AAPL if it falls to a lower price" />
      <Row icon={<ArrowRight size={20} strokeWidth={2} />} title="Stop order" sub="Buy AAPL if it rises to a higher price" />
    </div>
    <Indicator />
  </Frame>
}

/* ══ DETAIL ══════════════════════════════════════════════════════ */

export function DetailTransferInProgress() {
  return <Frame raised>
    <div style={{ height: 8, background: "var(--rev-art-67)", flexShrink: 0 }} />
    <StatusBar /><Nav close />
    <Body>
    <DetailHead amount="-$1" title={<span className="rev-link">Sam Lee</span>} meta="Moments ago" badge={<Avatar t="SL" size={48} bg="var(--rev-art-79)" />} />
    <div style={{ display: "flex", gap: "var(--uit-space-grid-12)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
      <Pill variant="primary" sm><ArrowRight size={15} strokeWidth={2.6} />Send again</Pill>
      <Pill sm><Calendar size={15} />Schedule</Pill>
    </div>
    <div className="rev-stack">
      <Card><div style={{ padding: "var(--uit-space-grid-12) var(--uit-space-grid-16)" }}><p className="rev-copy-l">Reference</p>
        <p style={{ fontSize: "var(--uit-type-size-16)", marginTop: "var(--uit-space-grid-4)" }}>Sent from Revolut</p></div></Card>
      <Card>
        <p className="rev-copy-l" style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-8)" }}>Transfer in progress · 1 / 3</p>
        <div className="rev-steps">
          <div className="rev-step" data-on="true"><span /><span className="rev-step-txt"><b>In review</b><span>est. Today, 4:09 PM</span></span></div>
          <div className="rev-step" data-on="false"><span /><span className="rev-step-txt"><b>Leaving for recipient&apos;s bank</b><span>est. Today</span></span></div>
          <div className="rev-step" data-on="false"><span /><span className="rev-step-txt"><b>On its way to recipient&apos;s bank</b><span>est. Today</span></span></div>
        </div>
      </Card>
      <Card><KV label="Statement" value={<span className="rev-link" style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}><Download size={15} />Download</span>} /></Card>
      <Card>
        <KV label="Bank name" value={<span style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>DBS BANK <Avatar t="" size={18} bg="var(--rev-art-59)" /></span>} />
        <KV label="Account number" value={<span className="rev-redact" style={{ width: 86, height: 12 }} />} />
        <KV label="BIC / SWIFT" value="DBSSSGSG" />
      </Card>
    </div>
    </Body><Indicator />
  </Frame>
}

function ReviewBody({ warn }: { warn?: boolean }) {
  return <div className="rev-stack">
    {warn && <Card pad>
      <div style={{ display: "flex", gap: "var(--uit-space-grid-12)" }}>
        <p className="rev-row-title" style={{ flex: 1, fontSize: "var(--uit-type-size-16)" }}>Do you know and trust the payee?</p>
        <span style={{ color: "var(--rev-art-80)" }}>⚠</span>
      </div>
      <p className="rev-sub" style={{ marginTop: "var(--uit-space-grid-8)" }}>If you&apos;re unsure, don&apos;t pay them, as we may not be able to help you get your money back. Remember, fraudsters can impersonate others, and we will never ask you to make a payment.</p>
    </Card>}
    <Card>
      <div style={{ padding: "var(--uit-space-grid-12) var(--uit-space-grid-16) var(--uit-space-grid-4)" }}><p className="rev-copy-l">To</p><p className="rev-copy-v">Sam Lee</p></div>
      <div style={{ padding: "var(--uit-space-grid-8) var(--uit-space-grid-16) var(--uit-space-grid-4)", display: "flex", alignItems: "flex-start" }}>
        <span style={{ flex: 1 }}><p className="rev-copy-l">Bank name</p><p style={{ fontSize: "var(--uit-type-size-16)", marginTop: "var(--uit-space-grid-4)" }}>DBS BANK</p></span>
        <Avatar t="" size={18} bg="var(--rev-art-59)" />
      </div>
      <div style={{ padding: "var(--uit-space-grid-8) var(--uit-space-grid-16) var(--uit-space-grid-4)" }}><p className="rev-copy-l">Account number</p><p style={{ fontSize: "var(--uit-type-size-16)", marginTop: "var(--uit-space-grid-4)" }}>0052101082</p></div>
      <div style={{ padding: "var(--uit-space-grid-8) var(--uit-space-grid-16) var(--uit-space-grid-16)" }}><p className="rev-copy-l">Estimated arrival</p><p style={{ fontSize: "var(--uit-type-size-16)", marginTop: "var(--uit-space-grid-4)" }}>Today</p></div>
    </Card>
    <Card><div style={{ padding: "var(--uit-space-grid-12) var(--uit-space-grid-16)", display: "flex", alignItems: "flex-start" }}>
      <span style={{ flex: 1 }}><p className="rev-copy-l">Reference</p><p style={{ fontSize: "var(--uit-type-size-16)", marginTop: "var(--uit-space-grid-4)" }}>Sent from Revolut</p></span>
      <span className="rev-link" style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}><Pencil size={15} />Edit</span>
    </div></Card>
    <Card>
      <KV label="Recipient gets" value="$1" />
      <KV label="Fees" value="No fees" />
      <KV label="Your total" value="$1" />
    </Card>
    <Card style={{ background: "var(--rev-art-81)" }}>
      <Row icon={<span style={{ fontSize: "var(--uit-type-size-10)", fontWeight: "var(--uit-type-weight-700)", color: "var(--rev-art-82)" }}>◆</span>} title="Get 100% off transfer fees" chevron />
    </Card>
  </div>
}

export function ReviewTransferFull() {
  return <Frame>
    <StatusBar /><Nav />
    <Body>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-20)" }}>Review transfer</h1>
      <ReviewBody warn />
    </Body>
    <div className="rev-bottom"><Pill variant="primary" style={{ width: "100%" }}>Send</Pill></div>
    <Indicator />
  </Frame>
}

export function ReviewTransferScrolled() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl />
      <span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Review transfer</span><span style={{ width: 22 }} /></div>
    <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
      <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)", opacity: .6 }}>Remember, fraudsters can impersonate others, and we will never ask you to make a payment.</p>
    </div>
    <ReviewBody />
    <div style={{ flex: 1 }} />
    <div className="rev-bottom"><Pill variant="primary" style={{ width: "100%" }}>Send</Pill></div>
    <Indicator />
  </Frame>
}

/* ══ SETTINGS ════════════════════════════════════════════════════ */

export function ProfileMenuSheet() {
  return <Frame raised>
    <StatusBar />
    <div className="rev-nav"><BackControl close />
      <span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Tan</span>
      <Pill sm style={{ height: 32, fontSize: "var(--uit-type-size-14)", background: "var(--rev-card)" }}>◆ Upgrade</Pill></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-12)" }}>
      <Card>
        <Row icon={<GInfoCircle {...I} />} title="Help" />
        <Row icon={<GPerson {...I} />} title="Account" />
        <Row icon={<GDoc {...I} />} title="Documents & statements" />
        <Row icon={<Lightbulb {...I} strokeWidth={2} />} title="Learn" />
        <Row icon={<Inbox {...I} strokeWidth={2} />} title="Inbox" />
      </Card>
      <Card>
        <Row icon={<GAsteriskCircle {...I} />} title="Security" />
        <Row icon={<MessageSquare {...I} strokeWidth={2} />} title="Notification settings" />
        <Row icon={<Palette {...I} strokeWidth={2} />} title="Appearance" />
        <Row icon={<Sparkles {...I} strokeWidth={2} />} title="New features" />
      </Card>
      <Card>
        <Row icon={<GInfoCircle {...I} />} title="About us" />
        <Row icon={<Settings2 {...I} strokeWidth={2} />} title="Log out" />
      </Card>
    </div>
    <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-24)", fontSize: "var(--uit-type-size-12)" }}>Version 10.71<br />Revolut Technologies Singapore Pte Ltd</p>
    <div style={{ flex: 1 }} /><Indicator />
  </Frame>
}

export function AccountDetailsCopyRows() {
  return <Frame raised>
    <div style={{ height: 8, background: "var(--rev-card)", flexShrink: 0 }} />
    <StatusBar /><Nav />
    <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
      <h1 style={{ fontSize: "var(--uit-type-size-30)", lineHeight: "var(--uit-type-leading-36)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_5)" }}>Account details</h1>
      <p className="rev-sub" style={{ marginTop: "var(--uit-space-grid-8)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
        <Avatar t="SG" size={18} bg="var(--rev-art-60)" />Singapore Dollar</p>
    </div>
    <div className="rev-stack">
      <Card>
        <p className="rev-row-title" style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-8)", fontSize: "var(--uit-type-size-16)" }}>For SGD transfers only</p>
        {[["Beneficiary", "Tan", true], ["Account number", "", false], ["Bank name", "DBS Bank Ltd", true]].map(([l, v, show]) =>
          <div className="rev-copy" key={l as string}>
            <span style={{ flex: 1 }}><span className="rev-copy-l">{l}</span>
              {show ? <span className="rev-copy-v" style={{ display: "block" }}>{v}</span>
                    : <span className="rev-redact" style={{ width: 128, height: 13, marginTop: "var(--uit-space-grid-8)" }} />}</span>
            <Copy size={17} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)", color: "var(--rev-accent)" }} />
          </div>)}
        <div style={{ padding: "var(--uit-space-grid-4) var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
          <Pill style={{ width: "100%", background: "var(--rev-track)" }}><Share2 size={16} />Share details</Pill>
        </div>
      </Card>
      <Card>
        <Row icon={<GBank {...I} />} title={<span style={{ fontSize: "var(--uit-type-size-15)" }}>Your money is held in licensed banks. <span className="rev-link">Learn more</span></span>} />
        <Row icon={<Clock {...I} strokeWidth={2} />} title={<span style={{ fontSize: "var(--uit-type-size-15)" }}>Transfers can take up to a few hours to appear on your Revolut account</span>} />
        <Row icon={<MessageSquare {...I} strokeWidth={2} />} title={<span style={{ fontSize: "var(--uit-type-size-15)" }}>Only FAST network transfers supported</span>} />
        <Row icon={<Landmark {...I} strokeWidth={2} />} title={<span style={{ fontSize: "var(--uit-type-size-15)" }}>In-app bank top-ups supported for 7 banks, more banks coming soon</span>} />
      </Card>
    </div>
    <div style={{ flex: 1 }} /><Indicator />
  </Frame>
}
