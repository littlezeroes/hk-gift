"use client";
import { useEffect, useRef, useState } from "react";
/* 3 · Onboarding ví tiện ích. An endless wheel of single words; the focus row is sharp with its coloured icon, neighbours fade and blur. Advances every 1.6s, draggable, tap a faint word to focus it. */
const WORDS = [["Chi tiêu", "var(--vp-color-component-vinclub-word-wheel-spend)"], ["Tích điểm", "var(--vp-color-component-vinclub-word-wheel-points)"], ["Tiết kiệm", "var(--vp-color-component-vinclub-word-wheel-savings)"], ["Thanh toán", "var(--vp-color-component-vinclub-word-wheel-payment)"], ["Sinh lời", "var(--vp-color-component-vinclub-word-wheel-earn)"]];
export function WordWheel() {
  const [idx, setIdx] = useState(0);
  const drag = useRef<{ y: number; idx: number } | null>(null);
  useEffect(() => { const t = setInterval(() => { if (!drag.current) setIdx(i => i + 1); }, 1600); return () => clearInterval(t); }, []);
  const rows = [-2, -1, 0, 1, 2].map(d => ({ d, w: WORDS[((idx + d) % WORDS.length + WORDS.length) % WORDS.length] }));
  return <div className="ww">
    <div className="nb-status"><span>9:41</span><span>●●● ᯤ ▮</span></div>
    <div className="ww-wheel" onPointerDown={e => { drag.current = { y: e.clientY, idx }; }} onPointerMove={e => { if (!drag.current) return; const dy = e.clientY - drag.current.y; const step = Math.round(-dy / 60); setIdx(drag.current.idx + step); }} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
      <div className="ww-list" style={{ transform: "translateY(0)" }}>
        {rows.map(r => <div key={r.d} className="ww-row" data-d={r.d} onClick={() => r.d !== 0 && setIdx(i => i + r.d)}><i style={{ background: r.w[1], opacity: r.d === 0 ? 1 : .5 }} />{r.w[0]}</div>)}
      </div>
    </div>
    <div className="ww-glow" />
    <div className="ww-copy"><div className="ww-tile">V</div><h2>Tiền của bạn,<br />gọn một nơi.</h2><p>Tiêu, tích điểm, tiết kiệm, sinh lời<br />với một tài khoản cho mọi thứ.</p></div>
    <div className="ww-btns"><button type="button" className="nb-pill nb-pill-primary">Bắt đầu</button><button type="button" className="nb-pill nb-pill-secondary">Tôi đã có tài khoản</button></div>
  </div>;
}
