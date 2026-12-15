"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Download, Pause, Play, RotateCcw, Shuffle, Sparkles, Copy, ChevronDown, Heart } from "lucide-react";
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import s from "./pattern-lab.module.css";
import { modes, aiSource, videoReferences, isPaperMode, type Mode, type PaperMode } from "./studies";
import outline from "./outline.json";
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";

const PaperStudy = dynamic(() => import("./paper-study"), { ssr: false });

type Palette = "gold" | "wine" | "ocean" | "paper" | "jade" | "clay" | "lilac";
type Settings = { mode: Mode; palette: Palette; density: number; size: number; spread: number; speed: number; seed: number };
type Dot = { x: number; y: number; r: number; opacity: number; icon?: boolean; path?: string; transform?: [number, number, number, number, number, number]; square?: boolean; text?: string; mono?: boolean; card?: { tiltX: number; tiltY: number; shine: number; lines: number }; stroke?: boolean };
const initial: Settings = { mode: "foil", palette: "gold", density: 66, size: 52, spread: 44, speed: 32, seed: 17 };
const names = { gold: "Black · Gold", wine: "Burgundy · Linen", ocean: "Blue · Porcelain", paper: "Ivory · Burgundy", jade: "Jade · Pearl", clay: "Terracotta · Linen", lilac: "Lilac · Plum" };
const W = 1200, H = 900;
const LIKES_KEY = "vinclub-pattern-lab:liked-directions:v1";
function random(n: number) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function save(blob: Blob, filename: string) { const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }

/* ─── Brushed gold metal card (material matches V14 Ruby Flow membership card) ─── */
const probe = typeof document !== "undefined" ? document.createElement("canvas").getContext("2d", { willReadFrequently: true }) : null;
const rgbCache = new Map<string, [number, number, number]>();
function toRgb(input: string): [number, number, number] {
  const cached = rgbCache.get(input); if (cached) return cached;
  let out: [number, number, number] = [217, 176, 111];
  if (probe) { probe.fillStyle = "#000"; probe.fillStyle = input; probe.clearRect(0, 0, 1, 1); probe.fillRect(0, 0, 1, 1); const d = probe.getImageData(0, 0, 1, 1).data; out = [d[0], d[1], d[2]]; }
  rgbCache.set(input, out); return out;
}
function mix(a: string, b: string, t: number, alpha = 1) {
  const A = toRgb(a), B = toRgb(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
  return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
}
const tintCache = new Map<string, HTMLCanvasElement>();
function tinted(icon: HTMLImageElement, color: string, width: number) {
  const key = `${color}|${Math.round(width)}`;
  let c = tintCache.get(key);
  if (!c) {
    c = document.createElement("canvas"); c.width = Math.max(1, Math.round(width)); c.height = Math.max(1, Math.round(width * 44 / 42));
    const g = c.getContext("2d")!; g.drawImage(icon, 0, 0, c.width, c.height); g.globalCompositeOperation = "source-in"; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
    tintCache.set(key, c);
  }
  return c;
}

function paintFoil(ctx: CanvasRenderingContext2D, dot: Dot, styles: CSSStyleDeclaration, icon: HTMLImageElement | null) {
  if (!dot.card) return;
  const color = (token: string) => styles.getPropertyValue(token).trim();
  const base = color("--art-dot"), pale = color("--art-dot-light"), deep = color("--art-dot-shade"), black = color("--art-bg");
  const light = mix(base, pale, .55), dark = mix(base, black, .72), ink = mix(base, black, .82), gloss = mix(pale, "#ffffff", .5);
  const width = dot.r, height = width / 1.586;
  const { tiltX, tiltY, shine, lines } = dot.card;
  ctx.save(); ctx.translate(dot.x, dot.y);
  ctx.transform(1, tiltX * .07, tiltY * .08, 1, 0, 0);
  ctx.translate(-width / 2, -height / 2);

  // Drop shadow + base plate
  ctx.shadowColor = mix(black, "#000000", .5, .55); ctx.shadowBlur = 48; ctx.shadowOffsetY = 22;
  ctx.fillStyle = base; ctx.beginPath(); ctx.roundRect(0, 0, width, height, 28); ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.save(); ctx.clip();

  // 1. Material: linear sweep + two radial lobes (dark top-left, light bottom-right), lobes drift with tilt
  const sweep = ctx.createLinearGradient(0, 0, width, height * .9);
  sweep.addColorStop(0, base); sweep.addColorStop(.58, dark); sweep.addColorStop(1, base);
  ctx.fillStyle = sweep; ctx.fillRect(0, 0, width, height);
  const lobeDark = ctx.createRadialGradient(width * (.62 - tiltX * .12), height * (-.08 - tiltY * .1), 0, width * .62, height * -.08, width * .95);
  lobeDark.addColorStop(0, dark); lobeDark.addColorStop(.75, mix(base, black, .72, 0));
  ctx.fillStyle = lobeDark; ctx.fillRect(0, 0, width, height);
  const lobeLight = ctx.createRadialGradient(width * (.9 - tiltX * .15), height * (1.12 - tiltY * .12), 0, width * .9, height * 1.12, width * 1.05);
  lobeLight.addColorStop(0, light); lobeLight.addColorStop(.74, mix(base, pale, .55, 0));
  ctx.fillStyle = lobeLight; ctx.fillRect(0, 0, width, height);

  // 2. Brushed grain: fine horizontal hairlines, deterministic per row
  ctx.lineWidth = 1; ctx.lineCap = "butt";
  const rows = Math.round(height / 1.6);
  for (let i = 0; i < rows; i++) {
    const y = i * 1.6 + .5, r = random(i * 3.1 + 7);
    const a = .04 + r * .07;
    ctx.strokeStyle = r > .5 ? mix(pale, "#ffffff", .3, a) : mix(black, "#000000", .3, a * .9);
    const x0 = random(i * 1.7) * width * .35 - width * .1, x1 = width + width * .1 - random(i * 2.3) * width * .35;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  }

  // 3. Engraved guilloché arcs (density slider)
  ctx.lineWidth = .6;
  for (let i = 0; i < lines; i++) {
    const shift = i * width / lines;
    ctx.strokeStyle = mix(black, "#000000", .3, .07); ctx.beginPath(); ctx.moveTo(width * .48 + shift, -40); ctx.bezierCurveTo(width * .12 + shift, height * .45, width * .6 + shift, height * .55, width * .2 + shift, height + 30); ctx.stroke();
    ctx.strokeStyle = mix(pale, "#ffffff", .3, .06); ctx.beginPath(); ctx.moveTo(width * .48 + shift + 1, -40); ctx.bezierCurveTo(width * .12 + shift + 1, height * .45, width * .6 + shift + 1, height * .55, width * .2 + shift + 1, height + 30); ctx.stroke();
  }

  // 4. Anisotropic specular: narrow bright band following the pointer, with a soft dark counter-band
  const sx = shine * width * 1.4 - width * .2;
  const spec = ctx.createLinearGradient(sx - width * .32, 0, sx + width * .32, height * .55);
  spec.addColorStop(0, mix(gloss, "#ffffff", 0, 0)); spec.addColorStop(.42, mix(gloss, "#ffffff", 0, .22)); spec.addColorStop(.5, mix(gloss, "#ffffff", .4, .5)); spec.addColorStop(.58, mix(gloss, "#ffffff", 0, .22)); spec.addColorStop(1, mix(gloss, "#ffffff", 0, 0));
  ctx.globalCompositeOperation = "screen"; ctx.fillStyle = spec; ctx.fillRect(0, 0, width, height);
  const counter = ctx.createLinearGradient(sx + width * .18, 0, sx + width * .62, height * .5);
  counter.addColorStop(0, mix(black, "#000000", .3, 0)); counter.addColorStop(.5, mix(black, "#000000", .3, .22)); counter.addColorStop(1, mix(black, "#000000", .3, 0));
  ctx.globalCompositeOperation = "multiply"; ctx.fillStyle = counter; ctx.fillRect(0, 0, width, height);
  ctx.globalCompositeOperation = "source-over";

  // 5. Embossed bird: dark pressed shape with a light rim offset toward the light source
  if (icon) {
    const bw = width * .36, bx = width * .60, by = height * .14;
    ctx.globalAlpha = .7; ctx.drawImage(tinted(icon, gloss, bw), bx - 2 - tiltX * 2, by - 2 - tiltY * 2);
    ctx.globalAlpha = .75; ctx.drawImage(tinted(icon, ink, bw), bx + 2 + tiltX * 2, by + 2 + tiltY * 2);
    ctx.globalAlpha = 1; ctx.drawImage(tinted(icon, mix(base, black, .38), bw), bx, by);
    ctx.globalAlpha = 1;
    ctx.drawImage(tinted(icon, ink, 46), 43, 35);
  }

  // 6. Engraved type: dark ink with a hairline light edge below
  const engrave = (text: string, font: string, x: number, y: number, alpha = 1, edge = false) => {
    ctx.font = font; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
    if (edge) { ctx.globalAlpha = alpha * .45; ctx.fillStyle = mix(pale, "#ffffff", .3); ctx.fillText(text, x, y + 1.5); }
    ctx.globalAlpha = alpha; ctx.fillStyle = ink; ctx.fillText(text, x, y);
    ctx.globalAlpha = 1;
  };
  engrave("VINCLUB / MEMBERSHIP", '700 11px "Lab Mulish", sans-serif', 108, 65, .9);
  engrave("Kết nối giá trị.", '400 52px "Lab Philosopher", serif', 43, height * .64, 1, true);
  engrave("Trải nghiệm tinh hoa", '500 16px "Lab Mulish", sans-serif', 46, height * .74, .95);
  engrave("THE ART OF BELONGING", '700 10px "Lab Mulish", sans-serif', 46, height - 36, .85);

  // 7. Bevel: inner light rim + outer dark lip
  ctx.restore();
  ctx.lineWidth = 1.2; ctx.strokeStyle = mix(light, "#ffffff", .2, .55);
  ctx.beginPath(); ctx.roundRect(1, 1, width - 2, height - 2, 27); ctx.stroke();
  ctx.lineWidth = 1; ctx.strokeStyle = mix(black, "#000000", .4, .45);
  ctx.beginPath(); ctx.roundRect(.5, .5, width - 1, height - 1, 28); ctx.stroke();
  ctx.restore();
}

function paint(ctx: CanvasRenderingContext2D, dots: Dot[], styles: CSSStyleDeclaration, icon: HTMLImageElement | null) {
  const color = (token: string) => styles.getPropertyValue(token).trim();
  const background = ctx.createRadialGradient(780, 300, 0, 780, 300, 1000);
  background.addColorStop(0, color("--art-glow"));
  background.addColorStop(1, color("--art-bg"));
  ctx.globalAlpha = 1; ctx.fillStyle = background; ctx.fillRect(0, 0, W, H);
  const ink = ctx.createLinearGradient(180, 750, 1050, 120);
  ink.addColorStop(0, color("--art-dot-shade"));
  ink.addColorStop(.5, color("--art-dot"));
  ink.addColorStop(1, color("--art-dot-light"));
  ctx.fillStyle = ink; ctx.strokeStyle = ink;
  for (const dot of dots) {
    ctx.globalAlpha = dot.opacity;
    if (dot.card) {
      paintFoil(ctx, dot, styles, icon);
    } else if (dot.path) {
      ctx.save();
      if (dot.transform) ctx.transform(...dot.transform);
      ctx.lineWidth = dot.transform ? dot.r / dot.transform[0] : dot.r;
      ctx.stroke(new Path2D(dot.path)); ctx.restore();
    } else if (dot.text) {
      ctx.font = dot.mono ? `600 ${dot.r}px monospace` : `400 ${dot.r}px "Lab Philosopher", serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineWidth = 1.1;
      if (dot.stroke) ctx.strokeText(dot.text, dot.x, dot.y); else ctx.fillText(dot.text, dot.x, dot.y);
    } else if (dot.icon && icon) ctx.drawImage(icon, dot.x - dot.r / 2, dot.y - dot.r / 2, dot.r, dot.r * 44 / 42);
    else if (dot.square) ctx.fillRect(dot.x - dot.r, dot.y - dot.r, dot.r * 2, dot.r * 2);
    else { ctx.beginPath(); ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
}

export default function PatternLab() {
  const [settings, setSettings] = useState<Settings>(initial);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [hero, setHero] = useState(false);
  const [showResearch, setShowResearch] = useState(false);
  const [likedModes, setLikedModes] = useState<Mode[]>([]);
  const [onlyLiked, setOnlyLiked] = useState(false);
  const [shaderReady, setShaderReady] = useState(false);
  const shaderContainer = useRef<HTMLDivElement>(null);
  const visibleModes = modes;
  const isPaper = isPaperMode(settings.mode);
  const isRaster = isPaper || settings.mode === "foil";
  const markShaderReady = useCallback(() => setShaderReady(true), []);
  useEffect(() => { setShaderReady(false); }, [settings.mode]);
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const pointer = useRef({ x: -1000, y: -1000 });
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement | null>(null);
  const iconSource = useRef("");
  const samples = useRef<{ x: number; y: number; alpha: number }[]>([]);
  const clock = useRef(0);
  const ripple = useRef({ x: 600, y: 450, time: -20 });
  const dots = useRef<Dot[]>([]);
  const state = useRef({ settings, playing, hero });
  state.current = { settings, playing, hero };
  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => setSettings(old => ({ ...old, [key]: value }));

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(LIKES_KEY) || "[]");
      if (Array.isArray(saved)) {
        const kept = modes.filter(mode => saved.includes(mode.id)).map(mode => mode.id);
        setLikedModes(kept);
        if (kept.length) setSettings(current => ({ ...current, mode: kept[0] }));
      }
    } catch { /* A missing or unreadable saved list starts empty. */ }
  }, []);

  useEffect(() => {
    if (!visibleModes.some(mode => mode.id === settings.mode)) {
      setSettings(current => ({ ...current, mode: visibleModes[0]?.id ?? "foil" }));
    }
  }, [visibleModes, settings.mode]);

  function toggleLike(mode: Mode) {
    const liked = likedModes.includes(mode);
    const next = liked ? likedModes.filter(id => id !== mode) : [...likedModes, mode];
    setLikedModes(next);
    const name = modes.find(item => item.id === mode)!.name;
    setMessage(liked ? `Đã bỏ thích hướng ${name}.` : `Đã thêm ${name} vào danh sách để duyệt.`);
    try { localStorage.setItem(LIKES_KEY, JSON.stringify(next)); }
    catch { setMessage("Đã cập nhật danh sách trong phiên này. Trình duyệt chưa cho phép lưu lại."); }
  }

  function likeButton(mode: Mode, compact = false) {
    const liked = likedModes.includes(mode);
    const name = modes.find(item => item.id === mode)!.name;
    return <Button variant="secondary" size="32" className={`${s.likeButton} ${compact ? s.cardLike : ""}`} aria-label={`${liked ? "Bỏ thích" : "Thích"} hướng ${name}`} aria-pressed={liked} title={liked ? "Bỏ thích" : "Thích để duyệt sau"} onClick={() => toggleLike(mode)}><Heart size={compact ? 17 : 15} fill={liked ? "currentColor" : "none"} />{!compact && <span className={s.likeLabel}>{liked ? "Đã thích" : "Thích"}</span>}</Button>;
  }

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    (async () => {
      try {
        const response = await fetch("/vinclub/pattern-lab/icon.svg", { signal: controller.signal });
        if (!response.ok) throw new Error("Không tải được biểu tượng.");
        const svg = await response.text();
        iconSource.current = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
        const img = new Image(); img.src = iconSource.current;
        await img.decode();
        if (!active) return;
        image.current = img;
        await document.fonts.load('400 100px "Lab Philosopher"');
        if (!active) return;
        const off = document.createElement("canvas"); off.width = 200; off.height = 210;
        const ctx = off.getContext("2d"); if (!ctx) return;
        ctx.drawImage(img, 0, 0, 200, 210);
        const data = ctx.getImageData(0, 0, 200, 210).data;
        const points = [];
        for (let y = 0; y < 210; y += 2) for (let x = 0; x < 200; x += 2) {
          const alpha = data[(y * 200 + x) * 4 + 3] / 255;
          if (alpha > .2) points.push({ x: x / 200, y: y / 210, alpha });
        }
        samples.current = points; setReady(true);
      } catch (error) { if (active && !(error instanceof DOMException && error.name === "AbortError")) setMessage("Chưa tải được logo. Hãy tải lại trang."); }
    })();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) setPlaying(false);
    return () => { active = false; controller.abort(); };
  }, []);

  const generate = useCallback((p: Settings, time: number): Dot[] => {
    const result: Dot[] = [];
    const t = time * p.speed / 45;
    const intensity = p.spread / 100;
    if (p.mode === "foil") {
      const hasPointer = pointer.current.x >= 0;
      result.push({ x: 640, y: 450, r: 620 + p.size * 2, opacity: 1, card: {
        tiltX: (hasPointer ? (pointer.current.x - 600) / 600 : Math.sin(t * .25) * .25) * intensity,
        tiltY: (hasPointer ? (pointer.current.y - 450) / 450 : Math.cos(t * .3) * .15) * intensity,
        shine: hasPointer ? pointer.current.x / 1200 : .5 + Math.sin(t * .35) * .42, lines: 20 + p.density,
      } });
    } else if (p.mode === "ascii") {
      const step = Math.max(2, Math.round(5 - p.density / 35));
      const scale = 550 + p.size * 1.6;
      const glyphs = "VINCLUB+*:/01";
      samples.current.forEach((point, i) => {
        if (Math.round(point.x * 100) % step || Math.round(point.y * 105) % step) return;
        result.push({ x: 665 + (point.x - .5) * scale, y: 435 + (point.y - .5) * scale * 1.05, r: 9 + p.size / 10, opacity: .65 + random(i + p.seed) * .35, mono: true, text: glyphs[(Math.floor(t * (1 + intensity * 3)) + Math.floor(random(i) * glyphs.length)) % glyphs.length] });
      });
    } else if (p.mode === "bird") {
      const scale = 540 + p.size * 2;
      const step = Math.max(1, Math.round(5 - p.density / 23));
      samples.current.forEach((point, i) => {
        if (i % step) return;
        const rand = random(i + p.seed);
        const wave = Math.sin(point.y * 9 + t * 1.2 + point.x * 4);
        result.push({ x: 670 + (point.x - .5) * scale + wave * intensity * 9, y: 430 + (point.y - .5) * scale * 1.05 + Math.cos(t + point.x * 6) * intensity * 5, r: (1 + rand * 1.9) * (.45 + p.size / 100), opacity: (.45 + rand * .55) * point.alpha });
      });
      for (let i = 0; i < p.density * 3; i++) {
        const phase = random(i + p.seed * 3), angle = phase * Math.PI * 2;
        const r = 250 + random(i + 480) * 290;
        result.push({ x: 670 + Math.cos(angle + t * .025) * r, y: 430 + Math.sin(angle + t * .025) * r * .7, r: .8 + random(i + 81) * 1.4, opacity: .08 + random(i + 94) * .28 });
      }
    } else if (p.mode === "magnetic" || p.mode === "halftone") {
      const scale = 530 + p.size * 1.8;
      const step = Math.max(1, Math.round(6 - p.density / 21));
      samples.current.forEach((point, i) => {
        if (i % step) return;
        let x = 665 + (point.x - .5) * scale, y = 445 + (point.y - .5) * scale * 1.05;
        if (p.mode === "magnetic") {
          const dx = x - pointer.current.x, dy = y - pointer.current.y;
          const distance = Math.hypot(dx, dy);
          const force = Math.max(0, 1 - distance / (100 + intensity * 200)) ** 2 * 135;
          x += dx / Math.max(1, distance) * force + Math.sin(t + point.y * 8) * 3;
          y += dy / Math.max(1, distance) * force;
        }
        const scan = .45 + .55 * (1 + Math.sin(point.y * 8 - t * 1.5)) / 2;
        result.push({ x, y, r: p.mode === "halftone" ? (1.8 + p.size / 28) * scan : 1.2 + random(i + p.seed) * 1.8, opacity: p.mode === "halftone" ? .35 + scan * .6 : .5 + random(i) * .5, square: p.mode === "halftone" });
      });
    } else if (p.mode === "contour") {
      const count = 12 + Math.round(p.density / 3);
      for (let i = count; i >= 0; i--) {
        const scale = (115 + i * (9 + intensity * 9) + p.size * 1.5 + Math.sin(t * .5 + i * .13) * 9) / 40;
        result.push({ x: 0, y: 0, r: .55 + p.size / 180, opacity: .16 + (1 - i / count) * .65, path: outline.path, transform: [scale, 0, 0, -scale, 670 - scale * 20, 445 + scale * 21] });
      }
    } else if (p.mode === "ribbon") {
      const count = 20 + Math.round(p.density * .7);
      for (let i = 0; i < count; i++) {
        const v = i / count, shift = (v - .5) * (110 + p.size * 2);
        let path = "";
        for (let j = 0; j <= 100; j++) {
          const u = j / 100;
          const x = 120 + u * 1100;
          const y = 650 - u * 370 + Math.sin(u * 5.4 + t * .28 + v * .9) * (100 + intensity * 130) + shift * Math.sin(u * Math.PI + .3);
          path += `${j ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)} `;
        }
        result.push({ x: 0, y: 0, r: .55 + Math.sin(v * Math.PI) * .8, opacity: .16 + Math.sin(v * Math.PI) * .65, path });
      }
    } else if (p.mode === "orbit") {
      const count = 450 + p.density * 32, radius = 200 + p.size * 1.7;
      for (let i = 0; i < count; i++) {
        const y = 1 - 2 * i / count, angle = i * Math.PI * (3 - Math.sqrt(5)) + t * .13;
        const ring = Math.sqrt(1 - y * y);
        const x = Math.cos(angle) * ring, z = Math.sin(angle) * ring;
        const tiltedY = y * .94 - z * .34, depth = y * .34 + z * .94;
        const perspective = 1 + depth * .12 * intensity;
        result.push({ x: 660 + x * radius * perspective, y: 440 + tiltedY * radius * perspective, r: (.65 + (depth + 1) * .8) * (.6 + p.size / 100), opacity: .08 + (depth + 1) * .43 });
      }
    } else if (p.mode === "guilloche") {
      const count = 10 + Math.round(p.density / 3), radius = 175 + p.size * 1.7;
      for (let i = 0; i < count; i++) {
        const v = i / count;
        let path = "";
        for (let j = 0; j <= 720; j++) {
          const theta = j / 720 * Math.PI * 2;
          const r = radius + Math.sin(theta * (8 + Math.round(intensity * 8)) + v * Math.PI * 2 + t * .2) * (25 + intensity * 70);
          const x = 665 + Math.cos(theta) * r, y = 445 + Math.sin(theta) * r;
          path += `${j ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)} `;
        }
        result.push({ x: 0, y: 0, r: .55 + p.size / 200, opacity: .2 + Math.sin(v * Math.PI) * .36, path: path + "Z" });
      }
    } else if (p.mode === "kinetic") {
      const rows = 4 + Math.round(p.density / 20), fontSize = 85 + p.size * .9;
      for (let i = 0; i < rows; i++) {
        result.push({ x: 600 + Math.sin(t * .55 + i * .6) * (10 + intensity * 95), y: 175 + i * (570 / (rows - 1)), r: fontSize, opacity: .2 + i / rows * .7, text: i % 2 ? "TINH HOA" : "KẾT NỐI", stroke: i % 2 === 0 });
      }
    } else if (p.mode === "flight") {
      const columns = 6 + Math.round(p.density / 12);
      const rows = Math.ceil(columns * .78);
      const gap = 1100 / columns;
      for (let row = 0; row < rows; row++) for (let col = 0; col < columns; col++) {
        const i = row * columns + col;
        const y = row * gap + 60;
        const x = col * gap + 50 + (row % 2) * gap * .5;
        result.push({ x: x + Math.sin(t + row * .4) * intensity * 24, y: y + Math.cos(t * .8 + col * .5) * intensity * 20, r: (14 + p.size * .32) * (.6 + random(i + p.seed) * .65), opacity: .13 + .78 * random(i + p.seed + 39), icon: true });
      }
    } else {
      const rows = 10 + Math.round(p.density / 4);
      const columns = 65 + Math.round(p.density / 2);
      for (let row = 0; row < rows; row++) for (let col = 0; col < columns; col++) {
        const u = col / columns, v = row / rows;
        const x = u * 1380 - 90;
        const y = 185 + v * 440 + Math.sin(u * 5.2 + t * .45 + v * 2.8) * (70 + intensity * 150);
        result.push({ x, y, r: (.8 + Math.sin(u * Math.PI) * 1.8) * (.35 + p.size / 70), opacity: (.12 + Math.sin(u * Math.PI) * .7) * (.5 + v * .5) });
      }
    }
    const age = clock.current - ripple.current.time;
    if (age < 2.8 && age >= 0) result.forEach(dot => {
      const dx = dot.x - ripple.current.x, dy = dot.y - ripple.current.y;
      const distance = Math.hypot(dx, dy);
      const push = Math.exp(-Math.pow((distance - age * 260) / 55, 2)) * 30 * (1 - age / 2.8);
      if (distance > 0) { dot.x += dx / distance * push; dot.y += dy / distance * push; }
    });
    return result;
  }, []);

  useEffect(() => {
    if (!ready) return;
    let frame = 0, previous = 0;
    const render = (now: number) => {
      const ctx = canvas.current?.getContext("2d");
      if (!ctx || !root.current) return;
      const current = state.current;
      if (isPaperMode(current.settings.mode)) { frame = requestAnimationFrame(render); return; }
      if (current.playing) clock.current += previous ? Math.min((now - previous) / 1000, .05) : 0;
      previous = now;
      dots.current = generate(current.settings, clock.current);
      paint(ctx, dots.current, getComputedStyle(root.current), image.current);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [generate, ready]);

  useEffect(() => {
    if (!ready || !root.current) return;
    const thumbnail = document.createElement("canvas"); thumbnail.width = 280; thumbnail.height = 210;
    const ctx = thumbnail.getContext("2d"); if (!ctx) return;
    ctx.scale(280 / W, 210 / H);
    const style = getComputedStyle(root.current);
    const next: Record<string, string> = {};
    for (const study of visibleModes.filter(study => !isPaperMode(study.id))) {
      paint(ctx, generate({ ...initial, mode: study.id }, 0), style, image.current);
      next[study.id] = thumbnail.toDataURL("image/webp", .8);
    }
    setPreviews(next);
  }, [ready, settings.palette, generate, visibleModes]);

  async function copyPrompt() {
    const study = modes.find(m => m.id === settings.mode)!;
    const prompt = `Use my attached VinClub brand guideline and original logo assets. Keep the official logo intact.\n\n${study.prompt}\n\nArt direction: ${names[settings.palette]}. Settings: density ${settings.density}%, size ${settings.size}%, amplitude ${settings.spread}%, speed ${settings.speed}%. Use Philosopher and Mulish. Build a responsive interactive HTML prototype with sliders, pause/play, random seed and PNG/SVG export. Respect prefers-reduced-motion. Propose three art-directed variations before polishing one.`;
    try { await navigator.clipboard.writeText(prompt); setMessage("Đã sao chép prompt. Đính kèm guideline và logo khi dùng với AI."); }
    catch { setMessage("Không truy cập được clipboard. Bạn có thể chọn và sao chép prompt trong phần nghiên cứu."); setShowResearch(true); }
  }

  function shuffle() {
    setSettings(p => ({ ...p, density: 30 + Math.round(Math.random() * 65), size: 20 + Math.round(Math.random() * 70), spread: 20 + Math.round(Math.random() * 80), seed: Math.floor(Math.random() * 10000) }));
    setMessage("Một khám phá mới. Thử tinh chỉnh thêm nhé.");
  }
  async function exportArt(format: "svg" | "png" | "json") {
    if (!root.current || !canvas.current || !ready) return;
    const filename = `vinclub-${settings.mode}-${settings.seed}`;
    if (isRaster && format !== "json") {
      const source = isPaper ? shaderContainer.current?.querySelector("canvas") : canvas.current;
      if (!source || (isPaper && !shaderReady)) { setMessage("Shader chưa sẵn sàng để xuất. Hãy chờ một chút."); return; }
      const snapshot = document.createElement("canvas"); snapshot.width = W; snapshot.height = H;
      snapshot.getContext("2d")!.drawImage(source, 0, 0, W, H);
      if (format === "png") {
        const blob = await new Promise<Blob | null>(resolve => snapshot.toBlob(resolve, "image/png"));
        if (blob) save(blob, filename + ".png");
        else { setMessage("Chưa xuất được ảnh shader. Hãy thử lại."); return; }
      } else {
        save(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><image width="${W}" height="${H}" href="${snapshot.toDataURL("image/png")}"/></svg>`], { type: "image/svg+xml" }), filename + ".svg");
      }
      setMessage(format === "svg" ? "Đã xuất SVG chứa ảnh hiệu ứng." : "Đã xuất PNG của hiệu ứng.");
      return;
    }
    if (format === "json") save(new Blob([JSON.stringify({ version: 1, ...settings }, null, 2)], { type: "application/json" }), filename + ".json");
    else if (format === "png") {
      const blob = await new Promise<Blob | null>(resolve => canvas.current!.toBlob(resolve, "image/png"));
      if (!blob) { setMessage("Chưa xuất được PNG. Hãy thử lại."); return; }
      save(blob, filename + ".png");
    } else {
      const style = getComputedStyle(root.current);
      const color = (token: string) => style.getPropertyValue(token).trim();
      let fontDefinition = "";
      if (settings.mode === "kinetic") {
        const response = await fetch("/vinclub/pattern-lab/Philosopher.ttf");
        if (!response.ok) { setMessage("Chưa tải được font để xuất SVG. Hãy thử lại."); return; }
        const bytes = new Uint8Array(await response.arrayBuffer());
        let binary = "";
        for (const byte of bytes) binary += String.fromCharCode(byte);
        fontDefinition = `<style>@font-face{font-family:'Lab Philosopher';src:url(data:font/ttf;base64,${btoa(binary)}) format('truetype');font-weight:400}</style>`;
      }
      const localGradients = dots.current.flatMap((d, index) => {
        if (!d.transform) return [];
        const [a, , , vertical, x, y] = d.transform;
        return [`<linearGradient id="ink-${index}" href="#ink" gradientUnits="userSpaceOnUse" x1="${(180-x)/a}" y1="${(750-y)/vertical}" x2="${(1050-x)/a}" y2="${(120-y)/vertical}"/>`];
      }).join("");
      const iconDefinition = dots.current.some(d => d.icon) ? `<image id="bird" width="42" height="44" href="${iconSource.current}"/>` : "";
      const defs = `<defs>${fontDefinition}${iconDefinition}<radialGradient id="background" gradientUnits="userSpaceOnUse" cx="780" cy="300" r="1000"><stop stop-color="${color("--art-glow")}"/><stop offset="1" stop-color="${color("--art-bg")}"/></radialGradient><linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="180" y1="750" x2="1050" y2="120"><stop stop-color="${color("--art-dot-shade")}"/><stop offset=".5" stop-color="${color("--art-dot")}"/><stop offset="1" stop-color="${color("--art-dot-light")}"/></linearGradient>${localGradients}</defs>`;
      const body = dots.current.map((d, index) => {
        if (d.path) return `<path d="${d.path}" fill="none" stroke="url(#${d.transform ? `ink-${index}` : "ink"})" stroke-width="${d.r}" opacity="${d.opacity}"${d.transform ? ` transform="matrix(${d.transform.join(" ")})" vector-effect="non-scaling-stroke"` : ""}/>`;
        if (d.text) return `<text x="${d.x}" y="${d.y}" text-anchor="middle" dominant-baseline="central" font-family="${d.mono ? "monospace" : "Lab Philosopher, serif"}" font-weight="${d.mono ? 600 : 400}" font-size="${d.r}" opacity="${d.opacity}"${d.stroke ? ' fill="none" stroke="url(#ink)" stroke-width="1.1"' : ""}>${d.text}</text>`;
        if (d.icon) return `<use href="#bird" transform="translate(${d.x-d.r/2} ${d.y-d.r/2}) scale(${d.r/42})" opacity="${d.opacity}"/>`;
        if (d.square) return `<rect x="${d.x-d.r}" y="${d.y-d.r}" width="${d.r*2}" height="${d.r*2}" opacity="${d.opacity}"/>`;
        return `<circle cx="${d.x.toFixed(2)}" cy="${d.y.toFixed(2)}" r="${d.r.toFixed(2)}" opacity="${d.opacity.toFixed(3)}"/>`;
      }).join("");
      save(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}<rect width="100%" height="100%" fill="url(#background)"/><g fill="url(#ink)">${body}</g></svg>`], { type: "image/svg+xml" }), filename + ".svg");
    }
    setMessage(`Đã xuất ${format.toUpperCase()}.`);
  }
  const currentMode = modes.find(m => m.id === settings.mode)!;
  return <div className={s.lab} data-palette={settings.palette} ref={root}>
    <header className={s.header}>
      <a href="/vinclub/brand-lab" aria-label="VinClub Brand Lab" className={s.brand}><img src="/vinclub/pattern-lab/logo.svg" width="94" height="60" alt="VinClub" /></a>
      <div className={s.title}><span>CREATIVE TOOLS / 001</span><strong>Pattern Lab</strong></div>
      <a className={s.reference} href="https://www.youtube.com/watch?v=IStiszvY5h8&t=482s" target="_blank" rel="noreferrer">Inspired by James McDonald <ArrowUpRight size={14} /></a>
    </header>
    <main className={s.workspace}>
      <aside className={s.sidebar} aria-label="Điều chỉnh pattern">
        <div className={s.intro}><span className={s.eyebrow}><Sparkles size={13} /> KHÁM PHÁ TỪ BIỂU TƯỢNG</span><h1>Một cánh chim.<br />{" "}Ngàn khả năng.</h1><p>Chơi cùng hình dáng, nhịp điệu và chuyển động của VinClub.</p></div>
        <section className={s.section}><h2>01 <span>{visibleModes.length} hướng đang duyệt</span></h2><div className={s.presets}>{visibleModes.map(m => <Button variant="secondary" size="40" className={`${s.preset} ${m.id === settings.mode ? s.selected : ""}`} key={m.id} aria-pressed={m.id === settings.mode} onClick={() => update("mode", m.id)}><span className={s.miniature}>{previews[m.id] ? <img src={previews[m.id]} alt="" width="48" height="36" /> : <Sparkles size={18} />}</span><span className={s.presetText}><strong><em>{m.fresh ? "MỚI" : m.number}</em>{m.name}</strong><small>{m.subtitle}</small></span>{m.id === settings.mode && <Check size={14} />}</Button>)}</div></section>
        <section className={s.section}><h2>02 <span>Tìm nhịp riêng</span></h2>{([
          ["density", "Mật độ", 15, 100], ["size", "Kích thước", 10, 100], ["spread", "Biên độ", 0, 100], ["speed", "Tốc độ", 0, 100],
        ] as const).map(([key, label, min, max]) => <label className={s.slider} key={key}><span>{label}<output>{settings[key]}<small>%</small></output></span><input type="range" aria-label={label} min={min} max={max} value={settings[key]} onChange={e => update(key, Number(e.target.value))} /></label>)}</section>
        <section className={s.section}><h2>03 <span>Phối màu</span></h2><div className={s.palettes}>{(["gold", "wine", "jade", "ocean", "paper", "clay", "lilac"] as const).map(p => <Button key={p} variant="secondary" size="32" aria-label={names[p]} title={names[p]} aria-pressed={settings.palette === p} className={`${s.swatch} ${settings.palette === p ? s.activeSwatch : ""}`} onClick={() => update("palette", p)}><span data-swatch={p}>{settings.palette === p && <Check size={14} />}</span></Button>)}<span className={s.paletteName}>{names[settings.palette]}</span></div></section>
        <div className={s.sidebarBottom}><Button variant="primary" size="40" onClick={shuffle} leftIcon={<Shuffle size={16} />}>Thử một bất ngờ</Button><Button variant="secondary" size="32" onClick={() => { setSettings(initial); clock.current = 0; setHero(false); setMessage("Đã về thiết lập ban đầu."); }} aria-label="Khôi phục thiết lập" title="Khôi phục thiết lập"><RotateCcw size={16} /></Button></div>
      </aside>
      <section className={s.stage} aria-label="Bản xem trước">
        <div className={s.stageToolbar}><span><i /> LIVE CANVAS <small>1200 × 900</small></span><div>{likeButton(settings.mode)}<Button variant="secondary" size="32" aria-pressed={hero} onClick={() => setHero(!hero)}>{hero ? "Ẩn nội dung" : "Thử làm hero"}</Button><Button variant="secondary" size="32" aria-label={playing ? "Tạm dừng" : "Phát chuyển động"} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={14} /> : <Play size={14} />}</Button></div></div>
        <div className={s.artwork} onPointerMove={e => { const b = e.currentTarget.getBoundingClientRect(); pointer.current = { x: (e.clientX - b.left) / b.width * W, y: (e.clientY - b.top) / b.height * H }; }} onPointerLeave={() => { pointer.current = { x: -1000, y: -1000 }; }} onPointerUp={e => { if (e.pointerType === "touch") pointer.current = { x: -1000, y: -1000 }; }} onPointerDown={e => { const bounds = e.currentTarget.getBoundingClientRect(); ripple.current = { x: (e.clientX - bounds.left) / bounds.width * W, y: (e.clientY - bounds.top) / bounds.height * H, time: clock.current }; }}>
          <canvas ref={canvas} className={isPaper ? s.hiddenCanvas : undefined} width={W} height={H} aria-label={`Pattern ${currentMode.name}, ${names[settings.palette]}. Chạm để tạo gợn sóng.`} />
          {isPaper && <div className={s.paperLayer} ref={shaderContainer}><PaperStudy key={settings.mode} mode={settings.mode as PaperMode} palette={settings.palette} density={settings.density} size={settings.size} spread={settings.spread} speed={settings.speed} playing={playing} seed={settings.seed} onReady={markShaderReady} /></div>}
          <div className={s.artBrand}><img src="/vinclub/pattern-lab/logo.svg" width="94" height="60" alt="VinClub" /><span>THE ART OF BELONGING</span></div>
          <span className={s.artNumber}>{currentMode.number} / EXPLORATION</span>
          {hero && <div className={s.heroCopy}><span>KẾT NỐI GIÁ TRỊ</span><h2>Trải nghiệm<br />tinh hoa.</h2><p>Mỗi kết nối, mở ra một đặc quyền.</p></div>}
          {!ready && <span className={s.loading}>Đang lấy nét cánh chim…</span>}
          <div className={s.artCaption}><span>{currentMode.name}<small>VINCLUB GENERATIVE STUDIES</small></span><span>{isPaper ? "Paper Shader / WebGL" : settings.mode === "foil" ? "Di chuyển tay để bắt sáng" : settings.mode === "magnetic" ? "Di chuyển tay để khám phá" : ["contour", "ribbon", "guilloche"].includes(settings.mode) ? "Tinh chỉnh để khám phá" : "Chạm để tạo gợn sóng"} <span aria-hidden="true">↗</span></span></div>
        </div>
        <div className={s.stageBottom}><p><span className={s.dot} /> {playing ? "Đang chuyển động" : "Đã tạm dừng"}<span className={s.seed}>SEED {String(settings.seed).padStart(4, "0")}</span></p><div><Button variant="secondary" size="32" disabled={!ready || (isPaper && !shaderReady)} onClick={() => exportArt("json")}>Lưu thiết lập</Button><Button variant="secondary" size="32" disabled={!ready || (isPaper && !shaderReady)} onClick={() => exportArt("svg")} title={isRaster ? "SVG chứa ảnh hiệu ứng, không phải vector" : "Xuất vector SVG"} leftIcon={<Download size={14} />}>SVG</Button><Button variant="secondary" size="32" disabled={!ready || (isPaper && !shaderReady)} onClick={() => exportArt("png")} leftIcon={<Download size={14} />}>PNG</Button></div></div>
        <p className={s.status} role="status">{message || "Chọn một hướng, tinh chỉnh và lưu lại khám phá của bạn."}</p>
        <div className={s.studyNote}><div><span className={s.eyebrow}>GỢI Ý ỨNG DỤNG</span><p>{currentMode.use}{isRaster && " · SVG chứa ảnh"}</p></div><Button variant="secondary" size="32" aria-expanded={showResearch} onClick={() => setShowResearch(!showResearch)} leftIcon={<ChevronDown size={14} />}>{showResearch ? "Thu gọn" : "Kỹ thuật & prompt AI"}</Button></div>
        {showResearch && <div className={s.research}><h3>{currentMode.name} / Cách tạo hình</h3><p>{currentMode.technique}</p><a href={currentMode.source} target="_blank" rel="noreferrer">Nguồn cảm hứng: {currentMode.sourceTitle} <ArrowUpRight size={13} /></a><div className={s.promptHeader}><span>PROMPT ĐỂ PHÁT TRIỂN TIẾP VỚI AI</span><Button variant="secondary" size="32" onClick={copyPrompt} leftIcon={<Copy size={13} />}>Copy prompt</Button></div><p className={s.prompt}>{currentMode.prompt}</p></div>}
      </section>
    </main>
    <section className={s.gallery} aria-label="Thư viện hướng thiết kế">
      <div className={s.galleryHeading}>
        <div><span className={s.eyebrow}>ĐÃ GIỮ / THỬ NGHIỆM MỚI</span><h2>Tìm một ngôn ngữ riêng.</h2></div>
        <p>Đầy đủ các hướng cũ và bốn thử nghiệm mới.<br />Chọn “Đã thích” để xem riêng các hướng đã chọn.</p>
      </div>
      <div className={s.galleryFilters} role="group" aria-label="Lọc hướng để duyệt">
        <Button variant="secondary" size="32" aria-pressed={!onlyLiked} onClick={() => setOnlyLiked(false)}>Đang duyệt <span>{visibleModes.length}</span></Button>
        <Button variant="secondary" size="32" aria-pressed={onlyLiked} onClick={() => setOnlyLiked(true)} leftIcon={<Heart size={14} fill={onlyLiked ? "currentColor" : "none"} />}>Đã thích <span>{likedModes.length}</span></Button>
      </div>
      <div className={s.galleryGrid}>
        {visibleModes.filter(mode => !onlyLiked || likedModes.includes(mode.id)).map(m => <article className={s.studyTile} key={m.id}>
          <Button variant="secondary" size="32" aria-label={`Khám phá hướng ${m.name}`} aria-pressed={m.id === settings.mode} className={s.studyCard} onClick={() => { update("mode", m.id); root.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" }); }}>
            <span className={s.cardContent}>{previews[m.id] ? <img src={previews[m.id]} alt={`Xem hướng ${m.name}`} width="280" height="210" /> : <span className={s.paperThumbnail}><Sparkles size={28} /><strong>{m.name}</strong><small>PAPER SHADER / WEBGL</small></span>}<span><small>{m.number}</small><strong>{m.name}</strong><ArrowUpRight size={14} /></span><em>{m.subtitle}</em></span>
          </Button>
          {m.fresh && <span className={s.newBadge}>MỚI</span>}
          {likeButton(m.id, true)}
        </article>)}
      </div>
      {onlyLiked && likedModes.length === 0 && <div className={s.emptyLikes}><Heart size={24} /><h3>Chưa có hướng nào được thích.</h3><p>Nhấn tim trên một hướng để thêm vào danh sách duyệt.</p><Button variant="secondary" size="32" onClick={() => setOnlyLiked(false)}>Xem tất cả hướng</Button></div>}
    </section>
    <section className={s.aiGuide}><span className={s.eyebrow}>CÁCH KHÁM PHÁ VỚI AI</span><h2>Đưa đúng nguyên liệu.<br />Rồi mở rộng khả năng.</h2><div><p><strong>01 / Bắt đầu bằng brand thật</strong>Đính kèm logo vector, font và guideline. Nêu rõ bảng màu và cảm giác cần đạt.</p><p><strong>02 / Xin nhiều cách tạo hình</strong>Yêu cầu những hướng khác nhau về cấu trúc, chất liệu và chuyển động; chọn hai hướng tốt để phối lại.</p><p><strong>03 / Biến ý tưởng thành công cụ</strong>Yêu cầu slider, seed, pause/play và export. Tinh chỉnh bằng mắt rồi mới đưa vào UI.</p></div><a href={aiSource.url} target="_blank" rel="noreferrer">Tham khảo: {aiSource.title} <ArrowUpRight size={13} /></a></section>
    <section className={s.sources} aria-label="Nguồn nghiên cứu YouTube"><div className={s.galleryHeading}><div><span className={s.eyebrow}>RESEARCH / YOUTUBE</span><h2>Những kỹ thuật đáng thử.</h2></div><p>Các nguồn đã đọc transcript để chọn kỹ thuật.<br />Mỗi nghiên cứu trên canvas là cách ứng dụng riêng cho VinClub.</p></div><div className={s.sourceGrid}>{videoReferences.map(video => <a key={video.id} href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer"><div className={s.videoThumbnail}><img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} width="480" height="360" loading="lazy" alt="" /><span><Play size={14} /> {video.time}</span></div><small>{video.author}</small><h3>{video.title} <ArrowUpRight size={13} /></h3><p>{video.takeaway}</p></a>)}</div></section>
    <footer className={s.footer}><span>VINCLUB · BRAND EXPLORATION</span><p>Logo từ Brand Guideline 18.07.2024 · Pattern là thử nghiệm sáng tạo</p><a href="/vinclub/brand-lab">Brand Lab <ArrowUpRight size={13} /></a><HomeIndicatorBar className="mx-auto" /></footer>
  </div>;
}
