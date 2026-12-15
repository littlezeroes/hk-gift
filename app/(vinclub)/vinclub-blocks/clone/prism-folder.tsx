"use client";
import { useRef, useState } from "react";
const ITEMS = ["peach", "cherry", "aubergine", "chili", "peach", "cherry", "chili", "aubergine", "peach"];
export function PrismFolder() {
  const [on, setOn] = useState(false); const [falling, setFalling] = useState<{ id: number; art: string; sx: number; rot: number }[]>([]);
  const [count, setCount] = useState(0); const [bob, setBob] = useState(0);
  const timer = useRef<number | null>(null); const next = useRef(0);
  const stop = () => { setOn(false); if (timer.current) { clearTimeout(timer.current); timer.current = null; } };
  const start = () => { if (on) return; setOn(true); const spawn = () => { if (next.current >= ITEMS.length) { stop(); return; } const i = next.current++; setFalling(f => [...f, { id: Date.now() + i, art: ITEMS[i], sx: (i % 3 - 1) * 80, rot: (i % 2 ? 1 : -1) * (20 + i * 9) }]); setTimeout(() => { setCount(c => c + 1); setBob(b => b + 1); }, 1900); timer.current = window.setTimeout(spawn, 520); }; spawn(); };
  return <div className="pf" data-on={on || undefined}>
    <div className="nc-island" />
    <div className="pf-beam" /><div className="pf-core" />
    <div className="pf-head"><small>LARDER · COLLECTIONS</small><h2>Save your picks</h2><p>Hold a folder to pour them in.</p></div>
    {falling.map(f => <span key={f.id} className="pf-item" style={{ backgroundImage: `url(/nativecook-clone/pf-${f.art}.png)`, "--sx": `${f.sx}px`, "--rot": `${f.rot}deg` } as React.CSSProperties} />)}
    <div className="pf-folder" data-bob={bob || undefined} key={bob} onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} role="button" aria-label="Hold to pour" />
    <span className="pf-badge" data-show={count > 0 || undefined}>{count}</span>
    <div className="pf-label"><strong>Weekend Snacks</strong>{count ? <small data-saved>+{count} saved</small> : <small>9 picks ready</small>}</div>
    <p className="pf-hint">Hold the folder to pour</p>
    <div className="nc-home" style={{ color: "var(--vp-color-foreground-white)" }} />
  </div>;
}
