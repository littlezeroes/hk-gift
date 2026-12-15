"use client";
import { useState } from "react";
const CARDS = [{ n: 1, t: "A single chance to enter the Raffle and compete for prizes" }, { n: 2, t: "Double your chances to win a prize with two Raffle Entries" }, { n: 3, t: "Triple your chances with three Raffle Entries" }];
const CHIPS = [[60, 150, -30], [330, 110, 25], [290, 240, -20], [30, 300, 40], [350, 330, -35], [120, 420, 30], [330, 440, -15]];
export function RaffleDrum() {
  const [pick, setPick] = useState<number | null>(1);
  const [stage, setStage] = useState<"" | "spin" | "ball" | "gold" | "ticket" | "claim" | "done">("");
  const [num, setNum] = useState("0000");
  const play = () => { if (pick === null || stage) return; setStage("spin"); setTimeout(() => setStage("ball"), 2200); setTimeout(() => setStage("gold"), 3600); setTimeout(() => { setStage("ticket"); let k = 0; const t = setInterval(() => { setNum(String(1000 + Math.floor(Math.random() * 9000))); if (++k > 12) { clearInterval(t); setNum("0847"); } }, 60); }, 4300); };
  const claim = () => { setStage("claim"); setTimeout(() => setStage("done"), 900); };
  const blurred = stage === "ball" || stage === "gold" || stage === "ticket" || stage === "claim";
  return <div className="rf" data-stage={blurred || undefined}>
    <div className="nc-island" />
    <div className="rf-blur">
      {CHIPS.map(([x, y, r], i) => <span key={i} className="rf-chip" style={{ left: x, top: y, transform: `rotate(${r}deg)` }} />)}
      <div className="rf-drum" data-spin={stage === "spin" || undefined} />
      <h2 className="rf-title">Raffle Rumble</h2>
      <p className="rf-sub">Buy tickets to enter the raffle<br />for awesome prizes.</p>
      <div className="rf-tags"><span>15+</span><span>$1+</span><i>✦</i><b>Favorite Games</b><i>✦</i><span>unlimited</span></div>
      <div className="rf-cards">{CARDS.map(c => <button type="button" key={c.n} className="rf-card" aria-pressed={pick === c.n} data-won={stage === "done" && pick === c.n || undefined} onClick={() => !stage && setPick(c.n)}><span className="rf-check">✓</span><div className="rf-card-art" data-n={c.n}>{Array.from({ length: c.n }, (_, i) => <i key={i} className="rf-ball" />)}</div>{c.t}</button>)}</div>
    </div>
    <span className="rf-close">✕</span>
    <div className="rf-fx">
      {stage === "ball" && <div className="rf-big" />}
      {stage === "gold" && <div className="rf-gold" />}
      {(stage === "ticket" || stage === "claim") && <>
        <div className="rf-ticket" data-claimed={stage === "claim" || undefined}><b>#{num}</b></div>
        {stage === "ticket" && Array.from({ length: 30 }, (_, i) => <span key={i} className="rf-conf" style={{ "--c": ["var(--vp-color-component-promo-raffle-confetti-gold)", "var(--vp-color-background-contextual-white)", "var(--vp-color-component-promo-raffle-confetti-violet)", "var(--vp-color-component-promo-raffle-confetti-brass)", "var(--vp-color-component-promo-raffle-confetti-lilac)"][i % 5], "--r": `${i * 37}deg`, "--dx": `${Math.cos(i * 1.3) * 170}px`, "--dy": `${60 + Math.abs(Math.sin(i * 1.7)) * 260}px`, animationDelay: `${(i % 7) * 60}ms` } as React.CSSProperties} />)}
      </>}
    </div>
    <button type="button" className="rf-play" data-claim={stage === "ticket" || undefined} disabled={pick === null || stage === "spin" || stage === "ball" || stage === "gold" || stage === "claim"} onClick={() => stage === "ticket" ? claim() : play()}>{stage === "ticket" ? "Claim ticket" : "Play"}</button>
    <div className="nc-home" style={{ color: "var(--vp-color-foreground-white)" }} />
  </div>;
}
