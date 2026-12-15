"use client";
/* /vinclub-blocks — faithful rebuilds of seven NativeCook blocks (same copy, colours, layout and motion as the reference videos).
   Sprites in public/nativecook-clone were cut from the reference videos; everything else is drawn in code. Adapted VinClub versions: /vinclub-blocks/vinclub */
import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import React, { useEffect, useRef, useState } from "react";
import "./clone.css";
import { WalletUnpack } from "./clone/wallet-unpack";
import { NeonCardFlight } from "./clone/neon-card-flight";
import { ValueWordWheel } from "./clone/value-word-wheel";
import { GlassPiggy } from "./clone/glass-piggy";
import { RaffleDrum } from "./clone/raffle-drum";
import { WalkingBuddy } from "./clone/walking-buddy";
import { PrismFolder } from "./clone/prism-folder";

const BLOCKS = [
  { n: 1, flow: "Onboarding mở ví", name: "Wallet Unpack Welcome", src: "https://nativecook.dev/blocks/wallet-unpack-welcome/", C: WalletUnpack },
  { n: 2, flow: "Kích hoạt VinPay thành công", name: "Neon Card Flight", src: "https://nativecook.dev/blocks/neon-card-flight/", C: NeonCardFlight },
  { n: 3, flow: "Onboarding ví tiện ích", name: "Value Word Wheel", src: "https://nativecook.dev/blocks/value-word-wheel/", C: ValueWordWheel },
  { n: 4, flow: "Sinh lời · nạp tiền", name: "Glass Piggy Savings", src: "https://nativecook.dev/blocks/glass-piggy-savings/", C: GlassPiggy },
  { n: 5, flow: "Quay số", name: "Raffle Drum Spin", src: "https://nativecook.dev/blocks/raffle-drum-spin/", C: RaffleDrum },
  { n: 6, flow: "Game Tết", name: "Walking Steps Buddy", src: "https://nativecook.dev/blocks/walking-steps-buddy/", C: WalkingBuddy },
  { n: 7, flow: "VinCare", name: "Prism Beam Folder", src: "https://nativecook.dev/blocks/prism-beam-folder/", C: PrismFolder },
];
const LOOP: Record<number, number> = { 1: 8000, 2: 8500, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
function Phone({ n, C, k }: { n: number; C: () => React.ReactNode; k: number }) {
  const [vis, setVis] = useState(false); const [loop, setLoop] = useState(0); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const o = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: .4 }); o.observe(ref.current!); return () => o.disconnect(); }, []);
  useEffect(() => { if (!vis || !LOOP[n]) return; const t = setInterval(() => setLoop(x => x + 1), LOOP[n]); return () => clearInterval(t); }, [vis, n]);
  return <DeviceFrameSurface profile="showcase-frame" ref={ref} className="nc-phone" data-block={n}>{vis && <C key={`${k}-${loop}`} />}</DeviceFrameSurface>;
}
export default function Blocks() {
  const [keys, setKeys] = useState<Record<number, number>>({});
  return <main className="nc-page" lang="vi">
    <header className="nc-head"><p className="nc-kicker">NATIVECOOK · 7 BLOCKS · CLONE 1:1</p><h1>Bảy block, dựng lại y nguyên.</h1><p>Cùng chữ, màu, bố cục và chuyển động với video gốc. Sprite 3D cắt từ frame video; phần còn lại là code. Bản chuyển thể VinClub: <a href="/vinclub-blocks/vinclub">/vinclub-blocks/vinclub</a>.</p></header>
    <div className="nc-grid">{BLOCKS.map(b => <article key={b.n} className="nc-item">
      <div className="nc-meta"><p className="nc-n">{String(b.n).padStart(2, "0")} · {b.flow}</p><h2>{b.name}</h2><a href={b.src} target="_blank" rel="noreferrer">nativecook.dev ↗</a><button type="button" className="nc-replay" onClick={() => setKeys(k => ({ ...k, [b.n]: (k[b.n] ?? 0) + 1 }))}>Chạy lại</button></div>
      <Phone n={b.n} C={b.C as () => React.ReactNode} k={keys[b.n] ?? 0} />
    </article>)}</div>
  </main>;
}
