"use client";
import { useState } from "react";
/* 5 · Quay số. Pick a ticket card (its balls fly into the wire drum), press Quay: the drum spins blurred, one ball is drawn forward, bursts into a golden ticket with confetti and a rolling entry number; Quay becomes Nhận vé. */
const CARDS = [{ n: 1, t: "Một cơ hội tham gia quay số" }, { n: 2, t: "Nhân đôi cơ hội với hai lượt" }, { n: 3, t: "Ba lượt cho người may mắn" }];
export function RaffleDrum() {
  const [pick, setPick] = useState<number | null>(null);
  const [phase, setPhase] = useState<"idle" | "spin" | "ball" | "ticket" | "claimed">("idle");
  const [num, setNum] = useState("0000");
  const play = () => {
    if (pick === null || phase !== "idle") return;
    setPhase("spin");
    setTimeout(() => setPhase("ball"), 2300);
    setTimeout(() => { setPhase("ticket"); let k = 0; const t = setInterval(() => { setNum(String(Math.floor(Math.random() * 9000) + 1000)); if (++k > 14) { clearInterval(t); setNum("0847"); } }, 60); }, 3600);
  };
  const balls = pick ? CARDS[pick - 1].n : 0;
  return <div className="rf">
    <div className="nb-status"><span>9:41</span><span>●●● ᯤ ▮</span></div>
    <span className="rf-close">✕</span>
    <div className="rf-stage" data-on={phase === "ball" || phase === "ticket" || undefined}>
      {phase === "ball" && <div className="rf-big" />}
      {(phase === "ticket" || phase === "claimed") && <>
        <div className="rf-ticket" style={phase === "claimed" ? { animation: "none", transform: "translateY(260px) scale(.4) rotateY(180deg)", opacity: 0, transition: "transform .8s cubic-bezier(.3,0,.2,1), opacity .6s" } : undefined}><div><small>SỐ DỰ THƯỞNG</small><b>#{num}</b><small style={{ marginTop: "var(--vp-space-detail-stack)", opacity: .7 }}>VINCLUB · KỲ QUAY 11/2026</small></div><div className="rf-stub">×{balls}</div></div>
        {phase === "ticket" && Array.from({ length: 28 }, (_, i) => <span key={i} className="rf-conf" style={{ "--c": ["var(--vp-color-component-promo-raffle-confetti-gold)", "var(--vp-color-background-contextual-white)", "var(--vp-color-component-promo-raffle-confetti-violet)", "var(--vp-color-component-promo-raffle-confetti-brass)"][i % 4], "--r": `${i * 37}deg`, "--dx": `${Math.cos(i) * 160}px`, "--dy": `${80 + Math.abs(Math.sin(i * 1.7)) * 240}px`, animationDelay: `${(i % 7) * 60}ms` } as React.CSSProperties} />)}
      </>}
    </div>
    <div className="rf-drum" data-spin={phase === "spin" || undefined}>
      <div className="rf-sphere">{[0, 30, 60, 90, 120, 150].map(r => <i key={r} style={{ "--ry": `${r}deg` } as React.CSSProperties} />)}
        {Array.from({ length: balls }, (_, i) => <span key={i} className="rf-ball" style={{ left: 60 + i * 26, top: 110 - (i % 2) * 14, transform: phase === "spin" ? `translate(${(i - 1) * 20}px,-40px)` : undefined, opacity: phase === "ball" || phase === "ticket" || phase === "claimed" ? (i === 0 ? 0 : 1) : 1 }} />)}
      </div>
    </div>
    <div className="rf-base" />
    <div className="rf-title"><h2>Quay số VinClub</h2><p>Dùng vé để tham gia quay số<br />nhận quà từ hệ sinh thái.</p></div>
    <div className="rf-cards">{CARDS.map(c => <button type="button" key={c.n} className="rf-card" aria-pressed={pick === c.n} data-won={phase === "claimed" && pick === c.n || undefined} onClick={() => phase === "idle" && setPick(c.n)}><span className="rf-check">✓</span><div className="rf-card-balls">{Array.from({ length: c.n }, (_, i) => <i key={i} />)}</div>{c.t}</button>)}</div>
    <button type="button" className="rf-play" data-claim={phase === "ticket" || undefined} disabled={pick === null || phase === "spin" || phase === "ball"} onClick={() => phase === "ticket" ? setPhase("claimed") : play()}>{phase === "ticket" ? "Nhận vé" : phase === "claimed" ? "Đã nhận · #0847" : "Quay"}</button>
  </div>;
}
