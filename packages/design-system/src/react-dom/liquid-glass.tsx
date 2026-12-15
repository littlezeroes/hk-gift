"use client";
/* Liquid glass dùng chung: khúc xạ chỉ ở dải sát mép (giữa giữ nguyên để chữ/icon không méo) + viền sáng mảnh.
   Map khúc xạ và viền sáng sinh bằng canvas từ SDF của hình chữ nhật bo góc, cache theo (W, H, radius, DPR, band, rimOpacity).
   `backdrop-filter: url(#…)` chỉ chạy trên Chromium → nơi khác (Safari/Firefox) và khi bật prefers-reduced-transparency
   thì `active=false`, component tự dùng nền mờ đục dự phòng. Cùng pattern với wallet-lens-* (wallet-liquid-optics). */
import { useEffect, useId, useMemo, useState, type ReactElement, type RefObject } from "react";

export type LiquidGlassOptions = {
  /** Độ bẻ cong tối đa (px) của feDisplacementMap. */
  scale?: number;
  /** Bề rộng dải khúc xạ sát mép (px); bị giới hạn ≤ H/2. */
  band?: number;
  /** Độ mờ frost trước khi khúc xạ (stdDeviation). */
  blur?: number;
  saturate?: number;
  /** Độ sáng tối đa của viền (0–1). */
  rimOpacity?: number;
};
type Geometry = { width: number; height: number; radius: number; dpr: number };
type Maps = { map: string; rim: string };

const RIM_WIDTH = 3;
const cache = new Map<string, Maps>();

/** Khoảng cách có dấu tới mép hình chữ nhật bo góc (âm = bên trong), toạ độ CSS px. */
function roundedRectSdf(x: number, y: number, width: number, height: number, radius: number) {
  const qx = Math.abs(x - width / 2) - (width / 2 - radius);
  const qy = Math.abs(y - height / 2) - (height / 2 - radius);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius;
}

/** Displacement map (R/G = hướng bẻ, 128 = giữ nguyên) + rim highlight, cả hai đúng kích thước phần tử. */
export function liquidGlassMaps({ width, height, radius, dpr }: Geometry, band: number, rimOpacity: number): Maps {
  const key = [width, height, radius, dpr, band, rimOpacity].join(":");
  const hit = cache.get(key);
  if (hit) return hit;
  const pw = Math.max(1, Math.round(width * dpr)), ph = Math.max(1, Math.round(height * dpr));
  const mapCanvas = document.createElement("canvas"), rimCanvas = document.createElement("canvas");
  mapCanvas.width = rimCanvas.width = pw;
  mapCanvas.height = rimCanvas.height = ph;
  const mapCtx = mapCanvas.getContext("2d"), rimCtx = rimCanvas.getContext("2d");
  if (!mapCtx || !rimCtx) return { map: "", rim: "" };
  const map = mapCtx.createImageData(pw, ph), rim = rimCtx.createImageData(pw, ph);
  const r = Math.min(radius, height / 2, width / 2), b = Math.max(1, Math.min(band, height / 2)), e = 0.5;
  const light = Math.SQRT1_2;
  for (let py = 0; py < ph; py++) {
    for (let px = 0; px < pw; px++) {
      const x = (px + 0.5) / dpr, y = (py + 0.5) / dpr, i = (py * pw + px) * 4;
      const d = roundedRectSdf(x, y, width, height, r);
      let dx = 0, dy = 0, alpha = 0;
      if (d <= 0 && d > -b) {
        /* Pháp tuyến = gradient SDF (hướng ra ngoài) → đảo lại để hướng vào trong. */
        let gx = roundedRectSdf(x + e, y, width, height, r) - roundedRectSdf(x - e, y, width, height, r);
        let gy = roundedRectSdf(x, y + e, width, height, r) - roundedRectSdf(x, y - e, width, height, r);
        const len = Math.hypot(gx, gy) || 1;
        gx /= len; gy /= len;
        const t = 1 + d / b, m = t * t * t;
        dx = -gx * m; dy = -gy * m;
        if (d > -RIM_WIDTH) {
          /* Sáng nhất ở mép trên-trái (pháp tuyến (-1,-1)), ~50% ở mép dưới-phải. */
          const facing = (-gx - gy) * light;
          alpha = (1 + d / RIM_WIDTH) * (0.75 + 0.25 * facing) * rimOpacity;
        }
      }
      map.data[i] = 128 + dx * 127;
      map.data[i + 1] = 128 + dy * 127;
      map.data[i + 2] = 128;
      map.data[i + 3] = 255;
      rim.data[i] = rim.data[i + 1] = rim.data[i + 2] = 255;
      rim.data[i + 3] = Math.max(0, Math.min(1, alpha)) * 255;
    }
  }
  mapCtx.putImageData(map, 0, 0);
  rimCtx.putImageData(rim, 0, 0);
  const out = { map: mapCanvas.toDataURL(), rim: rimCanvas.toDataURL() };
  cache.set(key, out);
  return out;
}

/** Chỉ Chromium hỗ trợ SVG filter trong backdrop-filter. */
function supportsSvgBackdrop() {
  if (typeof window === "undefined" || typeof CSS === "undefined") return false;
  const ua = navigator.userAgent;
  return /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua) && CSS.supports("backdrop-filter", "url(#a)");
}

/** Gắn liquid glass cho phần tử: trả id filter, cờ active và <filter> để đặt trong một <svg><defs>. */
export function useLiquidGlass<T extends HTMLElement>(ref: RefObject<T | null>, options: LiquidGlassOptions = {}) {
  const { scale = 70, band = 22, blur = 2, saturate = 1.5, rimOpacity = 0.9 } = options;
  const id = `liquid${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !supportsSvgBackdrop()) return;
    const reduced = window.matchMedia("(prefers-reduced-transparency: reduce)");
    const measure = () => {
      if (reduced.matches) { setGeometry(null); return; }
      const width = Math.round(node.offsetWidth), height = Math.round(node.offsetHeight);
      if (!width || !height) return;
      const radius = Math.min(parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0, height / 2);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      setGeometry(g => g && g.width === width && g.height === height && g.radius === radius && g.dpr === dpr ? g : { width, height, radius, dpr });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    reduced.addEventListener("change", measure);
    measure();
    return () => { observer.disconnect(); reduced.removeEventListener("change", measure); };
  }, [ref]);
  const maps = useMemo(() => (geometry ? liquidGlassMaps(geometry, band, rimOpacity) : null), [geometry, band, rimOpacity]);
  const active = !!(geometry && maps?.map);
  const filter: ReactElement | null = active && geometry && maps ? (
    <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation={blur} edgeMode="duplicate" result="frost" />
      <feImage href={maps.map} x="0" y="0" width={geometry.width} height={geometry.height} preserveAspectRatio="none" result="map" />
      <feDisplacementMap in="frost" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result="lens" />
      <feColorMatrix in="lens" type="saturate" values={String(saturate)} result="vivid" />
      <feComponentTransfer in="vivid" result="glass">
        <feFuncR type="linear" slope="1.04" />
        <feFuncG type="linear" slope="1.04" />
        <feFuncB type="linear" slope="1.04" />
      </feComponentTransfer>
      <feImage href={maps.rim} x="0" y="0" width={geometry.width} height={geometry.height} preserveAspectRatio="none" result="rim" />
      <feBlend in="rim" in2="glass" mode="screen" />
    </filter>
  ) : null;
  return { id, active, filter };
}
