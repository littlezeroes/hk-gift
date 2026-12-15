"use client";
import { useEffect, useState } from "react";
const MARKS = [[1000, 10, 63], [3000, 30, 150], [6000, 60, 238], [10000, 100, 325]] as const;
const S = "/nativecook-clone/";
export function WalkingBuddy() {
  const [steps, setSteps] = useState(0); const [coins, setCoins] = useState<number[]>([]);
  useEffect(() => { const t0 = performance.now(); let raf = 0; const tick = (t: number) => { const k = Math.min(1, (t - t0) / 7000); setSteps(Math.round(3146 * (1 - (1 - k) ** 2))); if (k < 1) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf); }, []);
  useEffect(() => { MARKS.forEach(([m]) => { if (steps >= m && !coins.includes(m)) setCoins(c => [...c, m]); }); }, [steps]); // eslint-disable-line react-hooks/exhaustive-deps
  const sunset = steps >= 3100;
  const left = Math.min(342, 24 + 342 * Math.min(1, steps / 10000)) - 24;
  return <div className="tw" data-sunset={sunset || undefined}>
    <div className="tw-sky" />
    <div className="nc-island" />
    <div className="tw-nav"><span>‹</span><span>Neighborhood walk</span><span>⬆ ⚙</span></div>
    <div className="tw-steps"><small>Steps today</small><b><i>👟</i>{steps.toLocaleString("en-US")}</b></div>
    <div className="tw-strip">
      <span className="tw-cloud" style={{ left: 250, top: 62, width: 70, height: 36, borderRadius: "var(--vp-radius-card-feature)", animationDuration: "50s" }} /><span className="tw-cloud" style={{ left: 214, top: 84, width: 60, height: 28, borderRadius: "var(--vp-radius-card-medium)", animationDuration: "60s" }} /><span className="tw-cloud" style={{ left: 8, top: 104, width: 92, height: 36, borderRadius: "var(--vp-radius-card-feature)", animationDuration: "55s" }} /><span className="tw-cloud" style={{ left: 120, top: 142, width: 56, height: 24, borderRadius: "var(--vp-radius-card-compact)", animationDuration: "65s" }} />
      <div className="tw-sun" />
      <div className="tw-hills" style={{ top: 230 }} />
      <div className="tw-ground" style={{ top: 270 }} />
      <div className="tw-layer" style={{ animationDuration: "9s" }}>
        <span className="tw-sprite" style={{ left: 0, top: 184, width: 86, height: 90, backgroundImage: `url(${S}tw-bench.png)` }} /><span className="tw-sprite" style={{ left: 250, top: 222, width: 70, height: 50, backgroundImage: `url(${S}tw-bush.png)` }} /><span className="tw-sprite" style={{ left: 314, top: 200, width: 52, height: 74, backgroundImage: `url(${S}tw-tree.png)` }} /><span className="tw-sprite" style={{ left: 334, top: 136, width: 44, height: 140, backgroundImage: `url(${S}tw-sign.png)` }} />
        <span className="tw-sprite" style={{ left: 390, top: 184, width: 86, height: 90, backgroundImage: `url(${S}tw-bench.png)` }} /><span className="tw-sprite" style={{ left: 560, top: 212, width: 118, height: 64, backgroundImage: `url(${S}tw-planter.png)` }} /><span className="tw-sprite" style={{ left: 700, top: 200, width: 52, height: 74, backgroundImage: `url(${S}tw-tree.png)` }} /><span className="tw-sprite" style={{ left: 724, top: 136, width: 44, height: 140, backgroundImage: `url(${S}tw-sign.png)` }} />
        {[60, 150, 250, 330, 450, 540, 640, 720].map(x => <span key={x} className="tw-grass" style={{ left: x, bottom: 50 }}>🌱</span>)}
      </div>
      <div className="tw-bao" style={{ top: 137 }} />
      {coins.map(m => <span key={m} className="tw-coin">+{MARKS.find(x => x[0] === m)![1]} coins</span>)}
    </div>
    <div className="tw-bar"><div className="tw-track"><i style={{ width: `${Math.min(100, steps / 10000 * 100)}%` }} />{MARKS.map(([m, , x]) => <span key={m} className="tw-dot" data-on={steps >= m || undefined} style={{ left: x - 24 }} />)}<span className="tw-runner" style={{ left }} /></div>
      <div className="tw-marks">{MARKS.map(([m, c, x]) => <div key={m} className="tw-mark" data-done={steps >= m || undefined} style={{ left: x - 24 }}>{m / 1000}k steps<br /><span>+{c}</span></div>)}</div></div>
    <div className="tw-card">
      <div><em>📅</em><span><strong>Check in every day</strong><small>1 coin a day</small></span><button type="button" className="tw-claim">Claim</button></div>
      <div><em>🎁</em><span><strong>Open the lucky box</strong><small>Up to 200 coins a day</small></span></div>
      <div><em>✈️</em><span><strong>Walk with a friend</strong><small>Up to 1,000 coins each</small></span></div>
    </div>
    <div className="nc-home" style={{ color: "var(--vp-color-component-promo-walking-device-indicator)" }} />
  </div>;
}
