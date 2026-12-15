"use client";
import { ImageArtwork } from "@vsp/design-system/components/composite/image-frame/artwork-shape";
import { useRef, useState } from "react";
/* 7 · VinCare · lưu ưu đãi. Hold the folder: a prism beam opens into a cone of bands; vouchers float down the light into the folder, which bobs as each lands while a badge counts. */
const ITEMS = ["winmart", "vinmec", "vinpearl", "xanhsm", "vinwonders", "vinbus", "winmart", "vinpearl", "vinmec"];
export function PrismFolder() {
  const [on, setOn] = useState(false);
  const [falling, setFalling] = useState<{ id: number; art: string; sx: number; rot: number }[]>([]);
  const [count, setCount] = useState(0); const [bob, setBob] = useState(0);
  const timer = useRef<number | null>(null); const next = useRef(0);
  const start = () => { if (on) return; setOn(true); const spawn = () => { if (next.current >= ITEMS.length) { stop(); return; } const i = next.current++; setFalling(f => [...f, { id: Date.now() + i, art: ITEMS[i], sx: (i % 3 - 1) * 70, rot: (i % 2 ? 1 : -1) * (20 + i * 7) }]); setTimeout(() => { setCount(c => c + 1); setBob(b => b + 1); }, 1900); timer.current = window.setTimeout(spawn, 520); }; spawn(); };
  const stop = () => { setOn(false); if (timer.current) { clearTimeout(timer.current); timer.current = null; } };
  return <div className="pf" data-on={on || undefined}>
    <div className="nb-status"><span>9:41</span><span>●●● ᯤ ▮</span></div>
    <div className="pf-head"><small>VINCARE · BỘ SƯU TẬP</small><h2>Lưu ưu đãi của bạn</h2><p>Giữ thư mục để rót ưu đãi vào.</p></div>
    <div className="pf-beam" /><div className="pf-core" />
    {falling.map(f => <img key={f.id} className="pf-item" src={`/vinclub-duo/voucher/${f.art}@2x.png`} alt="" style={{ "--sx": `${f.sx}px`, "--rot": `${f.rot}deg` } as React.CSSProperties} />)}
    <ImageArtwork as="div" kind="folder" className="pf-folder" data-bob={bob || undefined} key={bob} onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} role="button" aria-label="Giữ để lưu ưu đãi"><i /><span className="pf-badge" data-show={count > 0 || undefined}>{count}</span></ImageArtwork>
    <div className="pf-label"><strong>Ưu đãi cuối tuần</strong>{count ? <small data-saved>+{count} đã lưu</small> : <small>{ITEMS.length} ưu đãi sẵn sàng</small>}</div>
    <p className="pf-hint">Giữ thư mục để rót</p>
  </div>;
}
