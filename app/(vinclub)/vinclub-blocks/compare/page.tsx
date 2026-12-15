"use client";
/* Side-by-side: reference video (left) and the clone (right). The clone remounts every time the video restarts, so both play in sync. */
import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import React, { useEffect, useRef, useState } from "react";
import "../clone.css";
import "./compare.css";
import { WalletUnpack } from "../clone/wallet-unpack";
import { NeonCardFlight } from "../clone/neon-card-flight";
import { ValueWordWheel } from "../clone/value-word-wheel";
import { GlassPiggy } from "../clone/glass-piggy";
import { RaffleDrum } from "../clone/raffle-drum";
import { WalkingBuddy } from "../clone/walking-buddy";
import { PrismFolder } from "../clone/prism-folder";
const ROWS = [["wallet-unpack-welcome", "Wallet Unpack Welcome", WalletUnpack], ["neon-card-flight", "Neon Card Flight", NeonCardFlight], ["glass-piggy-savings", "Glass Piggy Savings", GlassPiggy], ["value-word-wheel", "Value Word Wheel", ValueWordWheel], ["raffle-drum-spin", "Raffle Drum Spin", RaffleDrum], ["walking-steps-buddy", "Walking Steps Buddy", WalkingBuddy], ["prism-beam-folder", "Prism Beam Folder", PrismFolder]] as const;
function Row({ slug, name, C }: { slug: string; name: string; C: () => React.ReactNode }) {
  const video = useRef<HTMLVideoElement>(null); const [k, setK] = useState(0); const [t, setT] = useState(0);
  useEffect(() => { const v = video.current!; let last = 0; const interactive = ["glass-piggy-savings", "raffle-drum-spin", "prism-beam-folder", "value-word-wheel"].includes(slug); const tick = () => { if (v.currentTime < last - .5 && !interactive) setK(x => x + 1); last = v.currentTime; setT(v.currentTime); }; v.addEventListener("timeupdate", tick); return () => v.removeEventListener("timeupdate", tick); }, [slug]);
  const restart = () => { const v = video.current!; v.currentTime = 0; v.play(); setK(x => x + 1); };
  return <section className="cmp-row"><h2>{name}<span className="cmp-t">{t.toFixed(1)}s</span><button type="button" onClick={restart}>Phát lại cả hai</button></h2>
    <div className="cmp-pair"><DeviceFrameSurface profile="showcase-frame" className="cmp-ref"><video ref={video} src={`/nativecook-clone/ref/${slug}.mp4`} autoPlay loop muted playsInline /></DeviceFrameSurface><DeviceFrameSurface profile="showcase-frame" className="nc-phone"><C key={k} /></DeviceFrameSurface></div></section>;
}
export default function Compare() {
  return <main className="cmp" lang="vi"><header><p className="nc-kicker">GỐC (VIDEO) · TRÁI — CLONE (CODE) · PHẢI · CÙNG NHỊP</p><h1>So sánh từng block</h1></header>{ROWS.map(([slug, name, C]) => <Row key={slug} slug={slug} name={name} C={C as () => React.ReactNode} />)}</main>;
}
