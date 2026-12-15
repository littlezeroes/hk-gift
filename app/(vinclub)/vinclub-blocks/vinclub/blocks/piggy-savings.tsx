"use client";
import { useRef, useState } from "react";
/* 4 · Sinh lời · nạp tiền. Drag a coin from a chip and drop it on the glass pig: it squashes and wobbles, sparks jump, the amount floats and the total counts up. Drop elsewhere → the coin flies back. */
const CHIPS = [10000, 50000, 200000];
const fmt = (n: number) => n.toLocaleString("vi-VN") + " ₫";
export function PiggySavings() {
  const GOAL = 20000000;
  const [total, setTotal] = useState(12360000);
  const [shown, setShown] = useState(12360000);
  const [drag, setDrag] = useState<{ x: number; y: number; v: number; from: { x: number; y: number }; ret?: boolean } | null>(null);
  const [fx, setFx] = useState<{ id: number; v: number; sparks: { dx: number; dy: number }[] } | null>(null);
  const [sink, setSink] = useState<{ id: number; x: number; y: number; v: number } | null>(null);
  const [hit, setHit] = useState(0); const [wiggle, setWiggle] = useState(0); const [toast, setToast] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const pos = (e: React.PointerEvent) => { const r = root.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const countTo = (target: number) => { const start = shown, t0 = performance.now(); const tick = (t: number) => { const k = Math.min(1, (t - t0) / 700); setShown(Math.round(start + (target - start) * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
  const SLOT = { x: 195, y: 372 };
  const feed = (v: number, from: { x: number; y: number }) => {
    setSink({ id: Date.now(), x: from.x, y: from.y, v });
    setTimeout(() => { setSink(null); const next = total + v; setTotal(next); countTo(next); setHit(h => h + 1); setFx({ id: Date.now(), v, sparks: Array.from({ length: 10 }, (_, i) => ({ dx: Math.cos(i / 10 * Math.PI * 2) * 60, dy: Math.sin(i / 10 * Math.PI * 2) * 40 - 30 })) }); setToast(v); setTimeout(() => setToast(null), 2800); }, 620);
  };
  const drop = (e: React.PointerEvent) => {
    if (!drag) return; const p = pos(e);
    const moved = Math.hypot(p.x - drag.from.x, p.y - drag.from.y) > 12;
    const inPig = p.x > 60 && p.x < 345 && p.y > 300 && p.y < 600;
    if (inPig || !moved) { feed(drag.v, moved ? { x: p.x, y: p.y } : drag.from); setDrag(null); }
    else { setDrag({ ...drag, x: drag.from.x, y: drag.from.y, ret: true }); setTimeout(() => setDrag(null), 420); }
  };
  return <div className="pg" ref={root} onPointerMove={e => { if (drag && !drag.ret) { const p = pos(e); setDrag({ ...drag, x: p.x, y: p.y }); } }} onPointerUp={drop} onPointerCancel={drop}>
    <div className="nb-status"><span>9:41</span><span>●●● ᯤ ▮</span></div>
    <div className="pg-top"><small>KỲ NGHỈ PHÚ QUỐC · ĐÃ GOM</small><p className="pg-total">{fmt(shown)}</p><div className="pg-bar"><i style={{ width: `${Math.min(100, total / GOAL * 100)}%` }} /></div><p className="pg-goal">Mục tiêu 20.000.000đ · trước 14/6 · lãi đến 5,7%/năm</p></div>
    <div className="pg-glow" />
    <svg className="pg-pig" viewBox="0 0 260 200" data-hit={hit || undefined} data-wiggle={wiggle || undefined} key={`${hit}-${wiggle}`} onClick={() => setWiggle(w => w + 1)} aria-label="Heo đất kính">
      <defs><radialGradient id="pgb" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#bdf5d2" /><stop offset=".45" stopColor="#2fbf6e" /><stop offset="1" stopColor="#0b5a35" /></radialGradient><radialGradient id="pgs" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
      <ellipse cx="130" cy="112" rx="98" ry="70" fill="url(#pgb)" />
      <ellipse cx="128" cy="138" rx="70" ry="32" fill="#fff" opacity=".16" />
      <circle cx="186" cy="60" r="18" fill="url(#pgb)" /><circle cx="78" cy="56" r="16" fill="url(#pgb)" />
      <ellipse cx="212" cy="108" rx="22" ry="18" fill="#54d08b" /><circle cx="206" cy="106" r="3" fill="#0b3d24" /><circle cx="218" cy="106" r="3" fill="#0b3d24" />
      <circle cx="176" cy="96" r="5" fill="#0b3d24" />
      <rect x="64" y="160" width="20" height="28" rx="8" fill="#2fbf6e" opacity=".85" /><rect x="100" y="166" width="20" height="28" rx="8" fill="#2fbf6e" opacity=".85" /><rect x="150" y="166" width="20" height="28" rx="8" fill="#2fbf6e" opacity=".85" /><rect x="186" y="160" width="20" height="28" rx="8" fill="#2fbf6e" opacity=".85" />
      <rect x="112" y="40" width="40" height="8" rx="4" fill="#dfe6ea" /><rect x="116" y="42" width="32" height="3" rx="1.5" fill="#6b7a84" />
      <ellipse cx="95" cy="80" rx="40" ry="22" fill="url(#pgs)" />
    </svg>
    {fx && <><span key={fx.id} className="pg-float">+{fmt(fx.v)}</span>{fx.sparks.map((s, i) => <span key={`${fx.id}-${i}`} className="pg-spark" style={{ "--dx": `${s.dx}px`, "--dy": `${s.dy}px` } as React.CSSProperties} />)}</>}
    <div className="pg-chips">{CHIPS.map((v, i) => <button type="button" key={v} className="pg-chip" onPointerDown={e => { e.preventDefault(); try { root.current!.setPointerCapture(e.pointerId); } catch {} const p = pos(e); const r = root.current!.getBoundingClientRect(); const c = (e.currentTarget as HTMLElement).querySelector(".pg-coin")!.getBoundingClientRect(); setDrag({ x: p.x, y: p.y, v, from: { x: c.left - r.left + c.width / 2, y: c.top - r.top + c.height / 2 } }); }} data-lifted={drag?.v === v || undefined}><span className="pg-coin" />+ {v / 1000}K</button>)}</div>
    {sink && <span key={sink.id} className="pg-sink" style={{ "--fx": `${sink.x}px`, "--fy": `${sink.y}px`, "--tx": `${SLOT.x}px`, "--ty": `${SLOT.y}px` } as React.CSSProperties} />}
    {drag && <span className="pg-drag" data-return={drag.ret || undefined} style={{ left: drag.x, top: drag.y }} />}
    <p className="pg-hint">Kéo đồng xu thả vào heo</p>
    {toast !== null && <div className="pg-toast" key={toast + total}><i>✓</i><span>{fmt(toast)} đã vào Sinh lời<br /><small style={{ opacity: .6 }}>Vừa xong · từ tài khoản VinPay</small></span></div>}
  </div>;
}
