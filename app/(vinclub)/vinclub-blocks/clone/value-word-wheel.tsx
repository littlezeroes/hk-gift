"use client";
import React, { useEffect, useRef, useState } from "react";
const WORDS: [string, React.ReactNode][] = [
  ["Spend", <svg key="s" width="22" height="22" viewBox="0 0 22 22"><rect x="2" y="5" width="18" height="12" rx="3" fill="#9b8bff" /><rect x="2" y="8" width="18" height="3" fill="#7d69ff" /></svg>],
  ["Earn", <svg key="e" width="22" height="22" viewBox="0 0 22 22"><rect x="3" y="12" width="4" height="7" rx="1" fill="#ffb08a" /><rect x="9" y="8" width="4" height="11" rx="1" fill="#ff9a66" /><rect x="15" y="3" width="4" height="16" rx="1" fill="#ff8247" /></svg>],
  ["Save", <svg key="sa" width="22" height="22" viewBox="0 0 22 22"><path d="M11 2c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="#7fd3ff" /></svg>],
  ["Pay", <svg key="p" width="22" height="22" viewBox="0 0 22 22"><path d="M12 1 4 13h6l-1 8 9-13h-6z" fill="#ff5a5f" /></svg>],
  ["Invest", <svg key="i" width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="9" fill="none" stroke="#5aa0ff" strokeWidth="2" /><path d="M2 11h18M11 2c3 3 3 15 0 18M11 2c-3 3-3 15 0 18" fill="none" stroke="#5aa0ff" strokeWidth="1.5" /></svg>],
];
export function ValueWordWheel() {
  const [idx, setIdx] = useState(0);
  const drag = useRef<{ y: number; idx: number } | null>(null);
  useEffect(() => { const t = setInterval(() => { if (!drag.current) setIdx(i => i + 1); }, 1500); return () => clearInterval(t); }, []);
  const rows = [-2, -1, 0, 1, 2].map(d => ({ d, w: WORDS[((idx + d) % 5 + 5) % 5] }));
  return <div className="ww">
    <div className="nc-island" /><div className="nc-status"><span>09:49</span><i>•••• ᯤ ▮</i></div>
    <div className="ww-wheel" onPointerDown={e => { drag.current = { y: e.clientY, idx }; }} onPointerMove={e => { if (!drag.current) return; setIdx(drag.current.idx + Math.round(-(e.clientY - drag.current.y) / 70)); }} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
      {rows.map(r => <div key={r.w[0]} className="ww-row" data-d={r.d} style={{ top: 135 + r.d * 70 }} onClick={() => r.d !== 0 && setIdx(i => i + r.d)}><span className="ww-ic">{r.w[1]}</span>{r.w[0]}</div>)}
    </div>
    <div className="ww-glow" />
    <div className="ww-copy"><div className="ww-tile"><svg width="18" height="18" viewBox="0 0 18 18"><circle cx="5" cy="4" r="2.2" fill="#111" /><circle cx="13" cy="4" r="2.2" fill="#111" /><circle cx="5" cy="14" r="2.2" fill="#111" /><circle cx="13" cy="14" r="2.2" fill="#111" /><rect x="3.5" y="4" width="3" height="10" fill="#111" /></svg></div><h2>Your money,<br />upgraded</h2><p>Save, earn and invest<br />with one account for everything.</p></div>
    <div className="ww-btns"><button type="button" className="ww-btn ww-btn-light">Get started</button><button type="button" className="ww-btn ww-btn-blue">I already have an account</button></div>
    <div className="nc-home" style={{ color: "var(--vp-color-foreground-white)" }} />
  </div>;
}
