"use client";
/* user 06/12 "ok làm thử vào clone giống cái chart 3D đó": bản thử đoạn 1 (Quản lý tiền & sinh lời) theo video tham chiếu
   /Users/huykieu/Downloads/ea79c1b9422c3057ff387f638854d1822f57d500.mp4 (Managed investing): MỘT vòng tiền đổi hình liên tục —
   vòng nhỏ nở ra phẳng → tách 3 phần (VinPay · VinPay Earn · VPoint) → nghiêng 3D thành khối dày → khối Earn xoay ra trước và nhô lên
   kèm lợi suất → ép phẳng lại → cung sinh lời chạy "0% → 5,75%". Vẽ bằng canvas 2D (chiếu phối cảnh tay, sắp mặt theo độ sâu).
   Mở bằng ?motion=ring (cùng chỗ ?motion=float). Đoạn Tiện ích và iPhone UI làm sau khi Huy duyệt cảm giác đoạn này. */
import { useEffect, useRef } from "react";
import { Button } from "@vsp/design-system/components/base/button/button";
import { EARN_BENEFITS } from "./earn-benefits";
import "./activate-welcome.css";
import "./activate-ring.css";

const RATE = EARN_BENEFITS[EARN_BENEFITS.length - 1].rate; // "5,75"
const RATE_NUM = Number(RATE.replace(",", "."));
/* Tỉ lệ vòng chỉ để minh hoạ ba loại tiền (không phải số dư thật). */
const SEGMENTS = [
  { id: "main", label: "VinPay", share: .4, color: "--cwr-main" },
  { id: "earn", label: "VinPay Earn", share: .45, color: "--cwr-earn" },
  { id: "vpoint", label: "VPoint", share: .15, color: "--cwr-vpoint" },
] as const;
const TOTAL = 14_828_000;
const LOOP = 9.6;
const TITLES = ["Quản lý tiền trong một ví", "Tiền tự sinh lời mỗi ngày"] as const;

type Key = [t: number, v: number];
const ease = (p: number) => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
function track(keys: Key[], t: number) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i], [t1, v1] = keys[i + 1];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0 || 1));
  }
  return keys[keys.length - 1][1];
}
/* Timeline (giây). */
const T = {
  sweep: [[0, 0], [1.0, 1], [8.7, 1], [9.3, 0]] as Key[],
  scale: [[0, .35], [1.0, 1], [1.5, 1], [2.4, 1.22], [4.7, 1.22], [5.5, 1], [8.6, 1], [9.4, .35]] as Key[],
  tilt: [[0, 0], [1.5, 0], [2.4, 68], [4.7, 68], [5.5, 0]] as Key[],
  cy: [[0, 0], [1.5, 0], [2.4, .1], [4.7, .1], [5.5, 0]] as Key[],
  h: [[0, 3], [1.5, 3], [2.4, 22], [4.7, 22], [5.5, 3]] as Key[],
  rot: [[0, -90], [2.4, -90], [3.0, -135], [4.7, -135], [5.5, -90]] as Key[], /* -135°: tâm phần Earn (225°) ra chính diện (90°) */
  lift: [[0, 0], [3.0, 0], [3.5, 1], [4.4, 1], [4.9, 0]] as Key[],
  labels: [[0, 0], [1.0, 0], [1.3, 1], [1.8, 1], [2.1, 0], [5.6, 0], [5.9, 0]] as Key[],
  center: [[0, 0], [.5, 0], [1.0, 1], [1.7, 1], [2.0, 0], [8.4, 0]] as Key[],
  rateTag: [[0, 0], [3.3, 0], [3.6, 1], [4.4, 1], [4.7, 0]] as Key[],
  arc: [[0, 0], [5.6, 0], [7.6, 1], [8.5, 1], [8.8, 0]] as Key[],
  dim: [[0, 0], [5.4, 0], [5.8, 1], [8.4, 1], [8.8, 0]] as Key[],
  pill: [[0, 0], [5.6, 0], [5.9, 1], [8.4, 1], [8.7, 0]] as Key[],
};

export function ActivateRing({ onStart, inHost = false, paused = false }: { onStart: () => void; inHost?: boolean; paused?: boolean }) {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = root.current, cv = canvas.current; if (!el || !cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const css = getComputedStyle(el);
    /* Token màu → rgb thật (canvas cần số để tự pha sáng/tối từng mặt khối). */
    const probe = document.createElement("i"); el.appendChild(probe);
    const rgb = (v: string): [number, number, number] => { probe.style.color = `var(${v})`; const m = getComputedStyle(probe).color.match(/[\d.]+/g) ?? ["128", "128", "128"]; return [Number(m[0]), Number(m[1]), Number(m[2])] };
    const colors = Object.fromEntries(SEGMENTS.map(s => [s.id, rgb(s.color)])) as Record<string, [number, number, number]>;
    const ink = rgb("--cwr-ink"), muted = rgb("--cwr-muted"), track0 = rgb("--cwr-track"), font = css.fontFamily;
    probe.remove();
    type RGB = [number, number, number];
    const str = (c: RGB, a = 1) => `rgba(${c.map(x => Math.round(Math.min(255, Math.max(0, x)))).join(",")},${a})`;
    const tone = (c: RGB, k: number) => str((k >= 1 ? c.map(x => x + (255 - x) * (k - 1)) : c.map(x => x * k)) as RGB);
    const fade = (c: RGB, a: number) => str(c, a);
    const mix = (a: RGB, b: RGB, k: number) => a.map((x, i) => x * k + b[i] * (1 - k)) as RGB;
    let W = 0, H = 0, dpr = 1;
    const size = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr) };
    size(); const ro = new ResizeObserver(() => { size(); if (still) requestAnimationFrame(draw) }); ro.observe(cv);
    const fixed = Number(new URLSearchParams(location.search).get("cwT") ?? NaN);
    const still = !Number.isNaN(fixed) || matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0, start = performance.now(), visible = true, pausedAt = 0, chapter = -1;
    const title = el.querySelector<HTMLElement>(".cwr-title-live");
    const draw = (now: number) => {
      const t = still ? (Number.isNaN(fixed) ? 3.8 : fixed) : ((now - start) / 1000) % LOOP;
      const v = Object.fromEntries(Object.entries(T).map(([k, keys]) => [k, track(keys, t)])) as Record<keyof typeof T, number>;
      const ch = t < 2.6 || t > 8.9 ? 0 : 1;
      if (ch !== chapter) { chapter = ch; el.dataset.chapter = String(ch); if (title) title.textContent = TITLES[ch] }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const R = Math.min(W * .34, H * .27) * v.scale, r2 = R, r1 = R * .74, cx = W / 2, cy = H * (.5 + v.cy);
      const th = v.tilt * Math.PI / 180, D = R * 4.2;
      const P = (r: number, a: number, y: number): [number, number, number] => {
        const x = r * Math.cos(a), z = r * Math.sin(a);
        const sy = z * Math.cos(th) - y * Math.sin(th), dz = z * Math.sin(th) + y * Math.cos(th);
        const f = D / (D - dz);
        return [cx + x * f, cy + sy * f, dz];
      };
      /* Mặt (tứ giác) cần vẽ, sắp xa → gần. */
      type Quad = { pts: [number, number, number][]; fill: string; z: number; glow: boolean };
      const quads: Quad[] = [];
      const gap = 2.2 * Math.PI / 180, step = 3 * Math.PI / 180;
      const sweepEnd = v.sweep * Math.PI * 2;
      let acc = 0;
      for (const s of SEGMENTS) {
        const span = s.share * Math.PI * 2, a0 = acc + gap / 2, a1 = acc + span - gap / 2; acc += span;
        if (a0 >= sweepEnd) continue;
        const end = Math.min(a1, sweepEnd), base = colors[s.id];
        const isEarn = s.id === "earn", lift = isEarn ? v.lift * R * .16 : 0, h = (isEarn ? v.h * (1 + .5 * v.lift) : v.h) * (R / 120);
        const dim = v.dim;
        const c = dim ? mix(track0, base, dim * .85) : base;
        for (let a = a0; a < end - 1e-4; a += step) {
          const b = Math.min(end, a + step), rot = v.rot * Math.PI / 180, A = a + rot, B = b + rot;
          const t1 = P(r1, A, lift + h), t2 = P(r2, A, lift + h), t3 = P(r2, B, lift + h), t4 = P(r1, B, lift + h);
          const light = .9 + .25 * Math.cos(A - 2.2);
          quads.push({ pts: [t1, t2, t3, t4], fill: tone(c, light * 1.08), z: (t1[2] + t3[2]) / 2 + h * .01, glow: true });
          if (th > .02) {
            const mid = (A + B) / 2;
            if (Math.sin(mid) * Math.sin(th) > 0) { const o = [P(r2, A, lift), P(r2, B, lift), P(r2, B, lift + h), P(r2, A, lift + h)]; quads.push({ pts: o, fill: tone(c, .55 + .2 * Math.cos(mid - 1.6)), z: (o[0][2] + o[2][2]) / 2 - .5, glow: false }) }
            else { const i = [P(r1, A, lift), P(r1, B, lift), P(r1, B, lift + h), P(r1, A, lift + h)]; quads.push({ pts: i, fill: tone(c, .4), z: (i[0][2] + i[2][2]) / 2 - .5, glow: false }) }
          }
        }
      }
      quads.sort((p, q) => p.z - q.z);
      const path = (q: Quad) => { ctx.beginPath(); ctx.moveTo(q.pts[0][0], q.pts[0][1]); for (let i = 1; i < 4; i++) ctx.lineTo(q.pts[i][0], q.pts[i][1]); ctx.closePath() };
      /* Quầng sáng: vẽ mặt trên lần nữa, nhoè, cộng sáng (như vòng tím phát sáng trong video). */
      ctx.save(); ctx.filter = `blur(${Math.round(R * .12)}px)`; ctx.globalAlpha = .55; ctx.globalCompositeOperation = "lighter";
      for (const q of quads) if (q.glow) { path(q); ctx.fillStyle = q.fill; ctx.fill() }
      ctx.restore();
      for (const q of quads) { path(q); ctx.fillStyle = q.fill; ctx.fill(); ctx.strokeStyle = q.fill; ctx.lineWidth = .6; ctx.stroke() }

      /* Cung sinh lời (chế độ phẳng): vệt xanh chạy theo vòng từ đỉnh. */
      if (v.arc > 0) {
        const a0 = -Math.PI / 2, a1 = a0 + v.arc * Math.PI * 1.25;
        ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = (r2 - r1) * .5; ctx.strokeStyle = str(colors.earn);
        ctx.shadowColor = str(colors.earn); ctx.shadowBlur = R * .2;
        ctx.beginPath(); ctx.arc(cx, cy, (r1 + r2) / 2, a0, a1); ctx.stroke(); ctx.restore();
      }
      /* Chữ trên canvas. */
      const text = (s: string, x: number, y: number, px: number, color: RGB, weight = 600, align: CanvasTextAlign = "center") => { ctx.font = `${weight} ${px}px ${font}`; ctx.fillStyle = str(color); ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillText(s, x, y) };
      if (v.center > 0) {
        ctx.globalAlpha = v.center;
        const n = Math.round(TOTAL * Math.min(1, Math.max(0, (t - .4) / 1.0)) / 1000) * 1000;
        text("Tổng số dư", cx, cy - R * .16, R * .1, muted, 500);
        text(`${n.toLocaleString("vi-VN")}đ`, cx, cy + R * .04, R * .17, ink, 600);
        ctx.globalAlpha = 1;
      }
      if (v.labels > 0) {
        ctx.globalAlpha = v.labels; let a = 0;
        for (const s of SEGMENTS) { const m = a + s.share * Math.PI, A = m + v.rot * Math.PI / 180; a += s.share * Math.PI * 2; const [x, y] = P(r2 * 1.2, A, 0); text(`${Math.round(s.share * 100)}%`, x, y, R * .1, muted, 500) }
        ctx.globalAlpha = 1;
      }
      if (v.rateTag > 0) {
        ctx.globalAlpha = v.rateTag; const top = cy - R * .62;
        text("VinPay Earn", cx, top - R * .12, R * .09, muted, 500);
        const r = (RATE_NUM * Math.min(1, (t - 3.3) / .9)).toFixed(2).replace(".", ",");
        text(`${r}%/năm`, cx, top + R * .04, R * .17, colors.earn, 600);
        ctx.globalAlpha = 1;
      }
      if (v.pill > 0) {
        ctx.globalAlpha = v.pill; const py = cy - r2 - R * .2, label = `0% → ${(RATE_NUM * v.arc).toFixed(2).replace(".", ",")}%`;
        ctx.font = `600 ${R * .085}px ${font}`; const w = ctx.measureText(label).width + R * .16, hh = R * .15;
        ctx.fillStyle = fade(colors.earn, .22); ctx.beginPath(); ctx.roundRect(cx - w / 2, py - hh / 2, w, hh, hh / 2); ctx.fill();
        text(label, cx, py, R * .085, colors.earn, 600);
        ctx.globalAlpha = 1;
      }
      if (!still && visible) raf = requestAnimationFrame(draw);
    };
    const setVisible = (on: boolean) => { if (on === visible || still) return; visible = on; if (on) { start += performance.now() - pausedAt; raf = requestAnimationFrame(draw) } else { pausedAt = performance.now(); cancelAnimationFrame(raf) } };
    let inView = true;
    const sync = () => setVisible(inView && !document.hidden && !el.hasAttribute("data-paused"));
    const mo = new MutationObserver(sync); mo.observe(el, { attributes: true, attributeFilter: ["data-paused"] });
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync() }); io.observe(el);
    document.addEventListener("visibilitychange", sync);
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", sync) };
  }, []);
  return (
    <main ref={root} className="cw cwr" data-host={inHost ? "" : undefined} data-paused={paused ? "" : undefined} data-chapter="0" aria-labelledby="cwr-title">
      <div className="cw-frame">
        <canvas ref={canvas} className="cwr-canvas" aria-hidden />
        <div className="cw-foot" data-theme="dark">
          <h1 id="cwr-title" className="cw-title" aria-label="Kích hoạt ví, mở mọi tiện ích"><span className="cwr-title-live" aria-hidden>{TITLES[0]}</span></h1>
          <span className="cw-cta-wrap"><Button className="cw-cta" variant="primary" size="48" onClick={onStart}>Kích hoạt ngay</Button></span>
        </div>
      </div>
    </main>
  );
}
