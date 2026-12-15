"use client";
import { useRef, useState } from "react";
const CHIPS = [1, 5, 20];
export function GlassPiggy() {
  const GOAL = 2000;
  const [total, setTotal] = useState(1236); const [shown, setShown] = useState(1236);
  const [drag, setDrag] = useState<{ x: number; y: number; v: number; from: { x: number; y: number }; ret?: boolean } | null>(null);
  const [fx, setFx] = useState<{ id: number; v: number; sparks: { dx: number; dy: number }[] } | null>(null);
  const [sink, setSink] = useState<{ id: number; x: number; y: number; v: number } | null>(null);
  const [hit, setHit] = useState(0); const [wiggle, setWiggle] = useState(0); const [toast, setToast] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const pos = (e: React.PointerEvent) => { const r = root.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const countTo = (target: number) => { const start = shown, t0 = performance.now(); const tick = (t: number) => { const k = Math.min(1, (t - t0) / 700); setShown(Math.round(start + (target - start) * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
  const SLOT = { x: 177, y: 348 };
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
    <div className="nc-island" />
    <div className="pg-top"><small>LISBON TRIP · SAVED SO FAR</small><p className="pg-total">${shown.toLocaleString("en-US")}</p><div className="pg-bar"><i style={{ width: `${Math.min(100, total / GOAL * 100)}%` }} /></div><p className="pg-goal">Goal $2,000 · by June 14</p></div>
    <div className="pg-pig" data-hit={hit || undefined} data-wiggle={wiggle || undefined} key={`${hit}-${wiggle}`} onClick={() => setWiggle(w => w + 1)} role="img" aria-label="Glass piggy bank" />
    {fx && <><span key={fx.id} className="pg-float">+${fx.v}</span>{fx.sparks.map((s, i) => <span key={`${fx.id}-${i}`} className="pg-spark" style={{ "--dx": `${s.dx}px`, "--dy": `${s.dy}px` } as React.CSSProperties} />)}</>}
    <div className="pg-chips">{CHIPS.map(v => <button type="button" key={v} className="pg-chip" onPointerDown={e => { e.preventDefault(); try { root.current!.setPointerCapture(e.pointerId); } catch {} const p = pos(e); const r = root.current!.getBoundingClientRect(); const c = (e.currentTarget as HTMLElement).querySelector(".pg-coin")!.getBoundingClientRect(); setDrag({ x: p.x, y: p.y, v, from: { x: c.left - r.left + c.width / 2, y: c.top - r.top + c.height / 2 } }); }} data-lifted={drag?.v === v || undefined}><span className="pg-coin" />+ ${v}</button>)}</div>
    {sink && <span key={sink.id} className="pg-sink" style={{ "--fx": `${sink.x}px`, "--fy": `${sink.y}px`, "--tx": `${SLOT.x}px`, "--ty": `${SLOT.y}px` } as React.CSSProperties} />}
    {drag && <span className="pg-drag" data-return={drag.ret || undefined} style={{ left: drag.x, top: drag.y }} />}
    {toast === null ? <p className="pg-hint">Drag a coin into the piggy</p> : <div className="pg-toast" key={toast + total}><i>✓</i><span>${toast} saved to Lisbon trip<small>Just now · from Everyday account</small></span></div>}
    <div className="nc-home" style={{ color: "var(--vp-color-foreground-white)" }} />
  </div>;
}
