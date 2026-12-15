"use client"

/*
 * Nhóm "payment" — 11 màn. Khung chung: nav → số tiền nhập → pill nguồn tiền
 * → ô ghi chú / thẻ đổi tiền → nút chính → bàn phím.
 * Avatar người nhận và mark ngân hàng trong ảnh gốc là ảnh thật / logo
 * → thay bằng mark trung tính, giữ đúng cỡ và vị trí.
 */

import * as React from "react"
import { editMoney } from "../money-input"
import { Avatar as SharedAvatar } from "../kit"
const Avatar = (props: React.ComponentProps<typeof SharedAvatar>) => <SharedAvatar size={34} {...props} />
import { ArrowUpDown, Calendar, ChevronDown, ChevronRight, Globe, Heart, Info, Landmark, Link2, Plus, Search, Users, X, Zap } from "lucide-react"
import { BackControl, Card, Frame, Indicator, Pill, Row, StatusBar } from "../kit"
import { GPerson, GSearch } from "../glyphs"
import { CalcPad, NumPad, QuickAmounts, Qwerty } from "./keys"

/* ── mảnh dùng chung ──────────────────────────────────────────── */


function PeerNav({ name, sub }: { name: string; sub?: string }) {
  return <div className="rev-nav">
    <BackControl />
    <span style={{ flex: 1, textAlign: "center" }}>
      <span style={{ display: "block", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>{name}</span>
      {sub && <span className="rev-meta" style={{ display: "block", fontSize: "var(--uit-type-size-12)" }}>{sub}</span>}
    </span>
    <Avatar t="AS" />
  </div>
}

function Enter({ amount, caret = true }: { amount: string; caret?: boolean }) {
  return <p className="rev-enter">{amount}{caret && <i className="rev-caret" />}</p>
}

function Source({ label }: { label: string }) {
  return <div style={{ display: "flex", justifyContent: "center", paddingTop: "var(--uit-space-grid-16)" }}>
    <span className="rev-src"><Avatar t="SG" size={20} bg="var(--rev-art-60)" />{label}<ChevronDown size={15} /></span>
  </div>
}

function NoteBox({ value }: { value?: string }) {
  return <div className="rev-note" style={{ marginTop: "var(--uit-space-grid-24)", flexDirection: "column", alignItems: "stretch", justifyContent: "center", gap: "var(--uit-space-grid-0)", paddingTop: "var(--uit-space-grid-8)", paddingBottom: "var(--uit-space-grid-8)" }}>
    <span style={{ fontSize: "var(--uit-type-size-12)", color: "var(--rev-fg-2)" }}>Add note</span>
    {value && <span style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)", color: "var(--rev-fg)", fontSize: "var(--uit-type-size-16)" }}>
      {value}<i className="rev-caret" style={{ height: 18 }} />
      <span style={{ marginLeft: "auto", display: "flex", gap: "var(--uit-space-grid-12)", color: "var(--rev-fg-3)" }}><X size={17} /><Plus size={17} /></span>
    </span>}
  </div>
}

/* ── 1 · Request money có ghi chú ────────────────────────────── */
export function RequestMoneyNote() {
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <PeerNav name="Alex Smith" />
      <div style={{ paddingTop: "var(--uit-space-grid-28)" }}>
        <Enter amount="$10" caret={false} />
        <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-4)" }}>No fees</p>
        <Source label="SGD" />
      </div>
      <NoteBox value="Dinner" />
      {/* ảnh đính kèm trong bản gốc là sticker → khối gradient trung tính */}
      <div style={{ padding: "var(--uit-space-grid-12) var(--uit-space-grid-16) 0", position: "relative", width: 150 }}>
        <span style={{ display: "block", width: 138, height: 76, borderRadius: "var(--uit-radius-10)", background: "linear-gradient(135deg,var(--rev-art-61),var(--rev-art-62))" }} />
        <span style={{ position: "absolute", right: "var(--uit-space-6)", top: "var(--uit-space-6)", width: 20, height: 20, borderRadius: "var(--vp-radius-chip)", background: "var(--rev-bg)",
          display: "flex", alignItems: "center", justifyContent: "center" }}><X size={13} strokeWidth={2.6} /></span>
      </div>
      <div style={{ padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) 0" }}><Pill variant="primary" style={{ width: "100%" }}>Request</Pill></div>
      <div style={{ flex: 1 }} />
      <Qwerty />
      <Indicator />
    </div>
  </Frame>
}

/* ── 2 · Nhập số, nút chính chưa bật ─────────────────────────── */
export function SendAmountKeypadEmpty() {
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <PeerNav name="Alex Smith" />
      <div style={{ paddingTop: "var(--uit-space-grid-28)" }}>
        <Enter amount="$0" />
        <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-4)" }}>No fees</p>
        <Source label="Main · $13.25" />
      </div>
      <NoteBox />
      <div style={{ display: "flex", gap: "var(--uit-space-grid-12)", padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) 0", alignItems: "center" }}>
        <span className="rev-act-circle" style={{ width: 46, height: 46 }}><Calendar size={19} /></span>
        <Pill style={{ flex: 1, background: "var(--rev-key)", color: "var(--rev-fg-2)" }}>Continue</Pill>
      </div>
      <div style={{ flex: 1 }} />
      <QuickAmounts values={["$ 10", "$ 20", "$ 50", "$ 100"]} />
      <NumPad />
      <Indicator />
    </div>
  </Frame>
}

/* ── 3 · Nhập số, nút chính đã bật ──────────────────────────── */
export function SendAmountKeypadFilled() {
  const [amount,setAmount]=React.useState("1")
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav">
        <BackControl />
        <span style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <span style={{ width: 120, height: 13, borderRadius: "var(--vp-radius-surface-corner-small)", background: "var(--rev-card)" }} />
        </span>
        <Avatar t="R" bg="var(--rev-art-63)" ink="var(--rev-on-color)" />
      </div>
      <div className="rev-send-hero" style={{ paddingTop: "var(--uit-space-grid-28)" }}>
        <Enter amount={`$${amount}`} />
        <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-4)" }}>No fees</p>
        <Source label="Main · $11.45" />
      </div>
      <NoteBox />
      <div style={{ flex: 1 }} />
      <div className="rev-send-action" style={{ padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) 0" }}><Pill variant="primary" style={{ width: "100%" }}>Continue</Pill></div>
      <CalcPad onKey={key=>setAmount(value=>editMoney(value,key))}/>
      <Indicator />
    </div>
  </Frame>
}

/* ── 4 · Chọn người nhận, có cột A–Z ────────────────────────── */
export function WhoToPayIndex() {
  const [category,setCategory]=React.useState("Friends · 13")
  const [query,setQuery]=React.useState("")
  return <Frame>
    <div className="rev-layer" style={{ position: "relative" }}>
      <StatusBar />
      <div className="rev-nav">
        <BackControl /><span style={{ flex: 1 }} />
        <span className="rev-act-circle" style={{ width: 32, height: 32, background: "var(--rev-accent)" }}><Plus size={18} strokeWidth={2.6} /></span>
      </div>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-16)" }}>Who to pay</h1>
      <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
        <span className="pill" style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)", height: 40, borderRadius: "var(--vp-radius-input)",
          background: "var(--rev-card)", padding: "0 var(--uit-space-grid-12)", color: "var(--rev-fg-2)", fontSize: "var(--uit-type-size-15)" }}>
          <Search size={17}/><input className="rev-native-search" aria-label="Search recipients" placeholder="Name, @Revtag, phone, email" value={query} onChange={event=>setQuery(event.target.value)}/></span>
      </div>
      <div className="rev-seg" style={{ paddingBottom: "var(--uit-space-grid-20)", gap: "var(--uit-space-grid-8)" }}>
        {["Friends · 13","Accounts","Cards · 1"].map(value=><button key={value} type="button" data-on={String(category===value)} aria-pressed={category===value} onClick={()=>setCategory(value)}>{value}</button>)}
      </div>
      <h2 style={{ fontSize: "var(--uit-type-size-19)", fontWeight: "var(--uit-type-weight-700)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>Suggested</h2>
      <div className="rev-stack">
        <Card pad>
          <div style={{ display: "flex", gap: "var(--uit-space-grid-24)" }}>
            {[["", "var(--rev-art-64)"], ["Tan", "var(--rev-art-65)"]].filter(([name])=>!query||name.toLowerCase().includes(query.toLowerCase())).map(([n, c], i) =>
              <span key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
                <Avatar t={n ? "TN" : "·"} size={52} bg={c} />
                <span className="rev-act-label" style={{ fontSize: "var(--uit-type-size-12)" }}>{n || <span style={{ display: "block", width: 42, height: 9, borderRadius: "var(--uit-radius-3)", background: "var(--rev-track)" }} />}</span>
              </span>)}
          </div>
        </Card>
        <Card>
          <div className="rev-row" style={{ minHeight: 64 }}>
            <span className="rev-sub" style={{ flex: 1, fontSize: "var(--uit-type-size-14)" }}>Some people are not shown as Revolut users until you pay them</span>
            <X size={16} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} />
          </div>
        </Card>
      </div>
      {["A", "E"].filter(letter=>!query||letter.toLowerCase().includes(query.toLowerCase())).map(letter => <React.Fragment key={letter}>
        <h3 style={{ fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)", padding: "var(--uit-space-grid-20) var(--uit-space-grid-16) var(--uit-space-grid-8)" }}>{letter}</h3>
        <div className="rev-stack"><Card>
          <div className="rev-row" style={{ minHeight: 64 }}>
            <Avatar t={letter === "A" ? "A-" : "EL"} size={44} bg={letter === "A" ? "var(--rev-art-11)" : "var(--rev-art-66)"} ink="var(--uit-color-revolut-avatar-ink)" />
            <span style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
              <span style={{ width: 128, height: 11, borderRadius: "var(--uit-radius-3)", background: "var(--rev-track)" }} />
              <span style={{ width: 92, height: 9, borderRadius: "var(--uit-radius-3)", background: "var(--rev-track)", opacity: .6 }} />
            </span>
          </div>
        </Card></div>
      </React.Fragment>)}
      <div className="rev-az">{"ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("").map(c => <span key={c}>{c}</span>)}</div>
      <div style={{ flex: 1 }} />
      <Indicator />
    </div>
  </Frame>
}

/* ── 5 · Sheet "New payment" ────────────────────────────────── */
export function NewPaymentSheet() {
  return <Frame raised>
    <div style={{ height: 8, background: "var(--rev-art-67)", flexShrink: 0 }} />
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav"><BackControl close />
        <span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>New payment</span>
        <span style={{ width: 23 }} /></div>
      <div style={{ padding: "var(--uit-space-grid-8) var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)", height: 40, borderRadius: "var(--vp-radius-input)", background: "var(--rev-card)",
          padding: "0 var(--uit-space-grid-12)", color: "var(--rev-fg-2)", fontSize: "var(--uit-type-size-15)" }}>
          <Search size={17} />Name, @Revtag, phone, email
          <span style={{ marginLeft: "auto" }}><GSearch size={18} /></span></span>
      </div>
      <h2 style={{ fontSize: "var(--uit-type-size-19)", fontWeight: "var(--uit-type-weight-700)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>Add new</h2>
      <div className="rev-stack">
        <Card>
          <Row icon={<GPerson size={21} />} title="Revolut friend" />
          <Row icon={<Landmark size={21} strokeWidth={2} />} title="Bank recipient" />
          <Row icon={<span style={{ fontSize: "var(--uit-type-size-17)" }}>▭</span>} title="Card recipient" />
          <Row icon={<Users size={21} strokeWidth={2} />} title="Group" />
          <div className="rev-row" style={{ justifyContent: "center" }}><span className="rev-row-title">See more</span></div>
        </Card>
        <Card>
          <Row icon={<Globe size={21} strokeWidth={2} />} title="Send international" sub="Find the best way to transfer abroad" />
          <Row icon={<Link2 size={21} strokeWidth={2} />} title="Create a payment link" sub="Transfer without account details" />
          <Row icon={<Heart size={21} strokeWidth={2} />} title="Donate to charity" sub="Support causes you care about" />
        </Card>
      </div>
      <h2 style={{ fontSize: "var(--uit-type-size-19)", fontWeight: "var(--uit-type-weight-700)", padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) 0" }}>Revolut friends</h2>
      <div style={{ flex: 1 }} />
      <Indicator />
    </div>
  </Frame>
}

/* ── 6 · Quét mã để trả ─────────────────────────────────────── */
export function ScanQrPay() {
  const [mode,setMode]=React.useState("Pay")
  const [flash,setFlash]=React.useState(false)
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav"><BackControl close /><span style={{ flex: 1 }} /><button className="rev-icon-action" type="button" aria-label="Flashlight" aria-pressed={flash} onClick={()=>setFlash(!flash)}><Zap size={21} strokeWidth={2}/></button></div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "var(--uit-space-grid-28)", paddingBottom: "var(--uit-space-grid-92)" }}>
        <span className="rev-scan" />
        <Pill sm style={{ background: "var(--rev-card)" }}>Scan code to pay</Pill>
      </div>
      <div style={{ display: "flex", justifyContent: "center", paddingBottom: "var(--uit-space-grid-16)" }}>
        <span className="rev-seg" style={{ padding: "var(--uit-space-grid-0)", background: "var(--rev-card)", borderRadius: "var(--vp-radius-chip)" }}>
          {["Pay","Receive"].map(value=><button key={value} type="button" data-on={String(mode===value)} aria-pressed={mode===value} onClick={()=>setMode(value)}>{value}</button>)}
        </span>
      </div>
      <Indicator />
    </div>
  </Frame>
}

/* ── 7–10 · Move money (4 trạng thái) ───────────────────────── */

function FxPair({ from, to, err, light }: {
  from: { flag: string; code: string; bal: string; amt: string; note?: string }
  to: { flag: string; code: string; bal: string; amt: string }
  err?: boolean; light?: boolean
}) {
  return <div className="rev-fx">
    <div className="rev-fx-card" data-err={String(Boolean(err))}>
      <Avatar t={from.flag} size={26} bg="var(--rev-art-60)" />
      <span style={{ display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
        <span style={{ fontSize: "var(--uit-type-size-16)", fontWeight: "var(--uit-type-weight-500)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>{from.code}<ChevronDown size={14} /></span>
        <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)", color: err ? "var(--rev-red)" : undefined }}>{from.bal}</span>
      </span>
      <span style={{ marginLeft: "auto", textAlign: "right" }}>
        <span className="rev-fx-amt" style={{ display: "block", color: err ? "var(--rev-red)" : undefined }}>{from.amt}</span>
        {from.note && <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)", color: "var(--rev-red)" }}>{from.note}</span>}
      </span>
    </div>
    <span className="rev-fx-swap"><ArrowUpDown size={15} strokeWidth={2.4} color={light ? "var(--rev-fg)" : "var(--rev-fg)"} /></span>
    <div className="rev-fx-card">
      <Avatar t={to.flag} size={26} bg="var(--rev-art-68)" />
      <span style={{ display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
        <span style={{ fontSize: "var(--uit-type-size-16)", fontWeight: "var(--uit-type-weight-500)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>{to.code}<ChevronDown size={14} /></span>
        <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{to.bal}</span>
      </span>
      <span className="rev-fx-amt">{to.amt}</span>
    </div>
  </div>
}

export function MoveMoneyFxDark() {
  const [amount,setAmount]=React.useState("2")
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} /></div>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-4)" }}>Move money</h1>
      <p className="rev-sub rev-link" style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)", fontSize: "var(--uit-type-size-14)" }}>↗ $1 = US$0.74694</p>
      <FxPair from={{ flag: "SG", code: "SGD", bal: "Balance: $20", amt: `-$${amount}` }}
              to={{ flag: "US", code: "USD", bal: "Balance: US$0", amt: `+US$${(Number(amount)*0.74694).toFixed(2)}` }} />
      <div style={{ flex: 1 }} />
      <div className="rev-fx-action" style={{ padding: "var(--uit-space-grid-28) var(--uit-space-grid-16) 0" }}><Pill variant="primary" style={{ width: "100%" }}>Review order</Pill></div>
      <CalcPad onKey={key=>setAmount(value=>editMoney(value,key))}/>
      <Indicator />
    </div>
  </Frame>
}

export function MoveMoneyFxLight() {
  return <Frame>
    <div className="rev-layer" data-rev="light">
      <StatusBar />
      <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} /></div>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-20)" }}>Move money</h1>
      <FxPair light from={{ flag: "US", code: "USD", bal: "Balance: US$0", amt: "-US$0" }}
              to={{ flag: "SG", code: "SGD", bal: "Balance: $13.25", amt: "+$0" }} />
      <div style={{ display: "flex", gap: "var(--uit-space-grid-12)", padding: "var(--uit-space-grid-28) var(--uit-space-grid-16) 0", alignItems: "center" }}>
        <span className="rev-act-circle" style={{ width: 46, height: 46, background: "var(--rev-art-69)" }}><Calendar size={19} color="var(--rev-fg)" /></span>
        <Pill style={{ flex: 1, background: "var(--rev-fg-2)", color: "var(--rev-fg)" }}>Review order</Pill>
      </div>
      <div style={{ flex: 1 }} />
      <QuickAmounts values={["US$10", "US$20", "US$50", "US$100"]} />
      <NumPad />
      <Indicator />
    </div>
  </Frame>
}

export function MoveMoneyExceedsBalance() {
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} /></div>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-4)" }}>Move money</h1>
      <p className="rev-sub rev-link" style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)", fontSize: "var(--uit-type-size-14)" }}>↗ $1 = US$0.74694</p>
      <FxPair err from={{ flag: "SG", code: "SGD", bal: "Balance: $20", amt: "-$200", note: "exceeds balance" }}
              to={{ flag: "US", code: "USD", bal: "Balance: US$0", amt: "+US$149.38" }} />
      <div style={{ padding: "var(--uit-space-grid-28) var(--uit-space-grid-16) 0" }}><Pill style={{ width: "100%", background: "var(--rev-key)", color: "var(--rev-fg-2)" }}>Review order</Pill></div>
      <div style={{ flex: 1 }} />
      <CalcPad />
      <Indicator />
    </div>
  </Frame>
}

export function MoveMoneyScheduled() {
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} /></div>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-20)" }}>Move money</h1>
      <FxPair from={{ flag: "SG", code: "SGD", bal: "Balance: $18", amt: "-$0" }}
              to={{ flag: "US", code: "USD", bal: "Balance: US$1.49", amt: "+US$0" }} />
      <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-16)" }}>
        <Card><div className="rev-row">
          <span className="rev-row-title" style={{ flex: 1 }}>Schedule</span>
          <span className="rev-link" style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)", fontSize: "var(--uit-type-size-16)" }}><Calendar size={16} />21 February</span>
        </div></Card>
      </div>
      <div style={{ padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) 0" }}><Pill style={{ width: "100%", background: "var(--rev-key)", color: "var(--rev-fg-2)" }}>Review order</Pill></div>
      <div style={{ flex: 1 }} />
      <QuickAmounts values={["$10", "$20", "$50", "$100"]} />
      <NumPad />
      <Indicator />
    </div>
  </Frame>
}

/* ── 11 · Add money ─────────────────────────────────────────── */
export function AddMoneyKeypad() {
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav"><BackControl />
        <span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Add money</span>
        <span style={{ width: 22 }} /></div>
      <div style={{ paddingTop: "var(--uit-space-grid-72)" }}>
        <Enter amount="US$5" />
        <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-4)", display: "flex", alignItems: "center", justifyContent: "center", gap: "var(--uit-space-grid-4)" }}>
          <Info size={13} />$6.70</p>
        <Source label="Main · $18" />
      </div>
      <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-28) var(--uit-space-grid-24) 0", fontSize: "var(--uit-type-size-12)", lineHeight: "var(--uit-type-leading-16)" }}>
        All trading transactions are executed in USD. You may incur FX charges when funding your trading account. <span className="rev-link">Learn more</span>
      </p>
      <div style={{ padding: "var(--uit-space-grid-20) var(--uit-space-grid-16) 0" }}><Pill variant="primary" style={{ width: "100%" }}>Add money</Pill></div>
      <div style={{ flex: 1 }} />
      <CalcPad />
      <Indicator />
    </div>
  </Frame>
}
