"use client";
import { useEffect, useState } from "react";
/* 6 · Game Tết. The mascot walks endlessly on a Tết village street drawn in five parallax layers; today's steps roll up; milestone bar and missions below. */
const MARKS = [[1000, 10], [3000, 30], [6000, 60], [10000, 100]];
export function TetWalk() {
  const [steps, setSteps] = useState(0);
  const [coins, setCoins] = useState<number[]>([]);
  const [imgOk, setImgOk] = useState(true);
  useEffect(() => { const t0 = performance.now(); let raf = 0; const tick = (t: number) => { const k = Math.min(1, (t - t0) / 7000); const s = Math.round(3146 * (1 - (1 - k) ** 2)); setSteps(s); if (k < 1) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf); }, []);
  useEffect(() => { MARKS.forEach(([m]) => { if (steps >= m && !coins.includes(m)) setCoins(c => [...c, m]); }); }, [steps]); // eslint-disable-line react-hooks/exhaustive-deps
  return <div className="tw">
    <div className="nb-status"><span>9:41</span><span>●●● ᯤ ▮</span></div>
    <div className="tw-nav"><span>‹</span><span>Dạo phố ngày Tết</span><span>⋯</span></div>
    <div className="tw-steps"><small>Bước chân hôm nay</small><b><span>👟</span>{steps.toLocaleString("vi-VN")}</b></div>
    <div className="tw-scene">
      <div className="tw-sun" />
      <div className="tw-layer tw-clouds" /><div className="tw-layer tw-hills" /><div className="tw-layer tw-trees" /><div className="tw-layer tw-path" /><div className="tw-sign" /><div className="tw-layer tw-grass" />
      {imgOk ? <img className="tw-buddy" src="/vinclub-game/mascot-driving-vf3-v1.png" alt="" onError={() => setImgOk(false)} /> : <div className="tw-buddy-fallback" />}
      {coins.map(m => <span key={m} className="tw-coin">+{MARKS.find(x => x[0] === m)![1]} xu</span>)}
    </div>
    <div className="tw-bar"><div className="tw-track"><i style={{ width: `${Math.min(100, steps / 10000 * 100)}%` }} /></div><div className="tw-marks">{MARKS.map(([m, c]) => <div key={m} data-done={steps >= m || undefined}><small>{m / 1000}k bước</small><span>🪙 +{c}</span></div>)}</div></div>
    <div className="tw-card">
      <div><span style={{ fontSize: 22 }}>📅</span><span><strong>Điểm danh mỗi ngày</strong><small>1 xu mỗi ngày</small></span><button type="button" className="tw-claim">Nhận</button></div>
      <div><span style={{ fontSize: 22 }}>🧧</span><span><strong>Mở lì xì may mắn</strong><small>Đến 200 xu mỗi ngày</small></span></div>
      <div><span style={{ fontSize: 22 }}>🏮</span><span><strong>Đi chợ Tết cùng bạn</strong><small>Đến 1.000 xu mỗi người</small></span></div>
    </div>
  </div>;
}
