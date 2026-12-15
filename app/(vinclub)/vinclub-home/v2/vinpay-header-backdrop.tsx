"use client";
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import { homeBackgroundImage } from "@vinpay/lib/home-backgrounds";

/* Nền shader theo hạng (?tierBg=1..5): mỗi option là 1 cách phối 3 màu của thẻ hạng — ground (đậm), metal (mặt thẻ), shine (ánh sáng). */
export const TIER_COLORS: Record<string, [string, string, string]> = {
  "Thành viên": ["#6e5a54", "#dcc6bc", "#f8ede7"], "Bạc": ["#585c62", "#c3c7cc", "#f1f2f4"], "Vàng": ["#6f5221", "#c9a560", "#f5e7c4"],
  "Bạch Kim": ["#46546c", "#c3ccd9", "#eef2f8"], "Kim Cương": ["#141416", "#4a4b50", "#c9ccd3"], "Nhân viên": ["#55402c", "#ad9170", "#eadcc6"],
};
/* Ánh màu xung quanh theo hạng (kiểu holo trên thẻ) để nền kim loại không bị đơn điệu */
export const TIER_ACCENTS: Record<string, [string, string, string]> = {
  "Thành viên": ["#f6c7b4", "#f3d6c4", "#fbe7da"], "Bạc": ["#d9dde2", "#c9d3dd", "#eef1f4"], "Vàng": ["#ffcf6e", "#f6a97a", "#fff0bf"],
  "Bạch Kim": ["#b6c6ff", "#dcc8ff", "#bdeeff"], "Kim Cương": ["#3d5cff", "#9a3cff", "#1fb4c8"], "Nhân viên": ["#e9b38a", "#cfa3d9", "#f3d8a6"],
};
const mixHex = (a: string, b: string, t: number) => "#" + [1, 3, 5].map(at => Math.round(parseInt(a.slice(at, at + 2), 16) * (1 - t) + parseInt(b.slice(at, at + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const luma = (hex: string) => [1, 3, 5].reduce((sum, at, i) => sum + parseInt(hex.slice(at, at + 2), 16) / 255 * [.2126, .7152, .0722][i], 0);
export function tierShader(option: number, tier: string, dark = false) {
  const [ground, metal, shine] = TIER_COLORS[tier] ?? TIER_COLORS["Vàng"];
  const white = "#ffffff";
  const [a1, a2, a3] = TIER_ACCENTS[tier] ?? TIER_ACCENTS["Vàng"];
  const deep = mixHex(ground, "#000000", .25), mid = mixHex(ground, metal, .5);
  /* Đúng 4 màu, tương phản rõ: mesh lấy trung bình theo khoảng cách tới các điểm màu, nhiều màu gần nhau → ra một mảng phẳng */
  const sets: Record<number, string[]> = {
    1: [white, shine, metal, mixHex(a1, white, .4)],              /* Nhạt */
    2: [shine, metal, ground, a1],                                 /* Mặt thẻ: sáng – mặt thẻ – đậm + 1 ánh màu */
    3: [ground, deep, metal, mixHex(a2, ground, .5)],              /* Đậm */
    4: [deep, shine, ground, a1],                                  /* Ánh sáng: tương phản mạnh nhất */
    5: [white, metal, white, mixHex(a1, white, .3)],               /* Pha trắng */
  };
  const base = sets[option] ?? sets[2];
  /* Tối/Premium: chìm về đen nhưng giữ 1–2 mảng sáng để còn khối */
  const colors = dark ? base.map((c, k) => mixHex(c, "#0b0b0b", k % 3 === 1 ? .35 : .7)) : base;
  return { colors, tone: colors.reduce((sum, c) => sum + luma(c), 0) / colors.length < .5 ? "dark" : "light" };
}

/* Same MeshGradient, palette mixing and motion as VinPay's glow backdrop. */
export function VinPayHeaderBackdrop() {
  const host = useRef<HTMLDivElement>(null);
  const [shaderHeight, setShaderHeight] = useState<number>();
  const [palette, setPalette] = useState<string[] | null>(null);
  const [still, setStill] = useState(false);
  const [image, setImage] = useState("");
  const [backgroundId, setBackgroundId] = useState("");
  /* Sáng: nền sinh theo hạng = trắng phẳng, không shader */
  const [plain, setPlain] = useState(false);
  const [tierBg, setTierBg] = useState<{ colors: string[]; tone: string } | null>(null);
  const bgRef = useRef("");
  const resync = useRef<() => void>(() => {});
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    /* VinClub Home: premium yellow Landmark 81 + VinFast backdrop by default; ?bg= (empty) keeps the gold mesh. */
    const bg = query.get("homeBg") ?? (host.current?.closest(".vk-phone")?.getAttribute("data-tab") === "home" ? "vingroup-red-gold" : "");
    setBackgroundId(bg); bgRef.current = bg;
    setImage(homeBackgroundImage(bg, query.get("bgImage") ?? ""));
    /* Bộ chọn nền trên trang review đổi nền ngay, không cần tải lại */
    const onPick = (event: Event) => { const id = String((event as CustomEvent).detail ?? ""); bgRef.current = id; setBackgroundId(id); setImage(homeBackgroundImage(id)); resync.current(); };
    window.addEventListener("vinclub:home-bg", onPick);
    const node = host.current;
    if (!node) return () => window.removeEventListener("vinclub:home-bg", onPick);
    const sync = () => {
      const style = getComputedStyle(node);
      /* Chỉ 2 theme: Sáng = trắng phẳng; Premium = nền đen, ánh gold */
      const generated = bgRef.current === "shader-dark" || bgRef.current === "tier";
      const dark = node.closest('[data-mode="dark"]') !== null;
      const page = node.closest<HTMLElement>(".vk-page");

      const member = page?.dataset.tier === "Thành viên";

      const tab = node.closest<HTMLElement>(".vk-phone")?.dataset.tab;
      const colors = tab === "events" ? ["#040916", "#0a1d36", "#081020", "#234a7d"]
        : tab === "offers" ? ["#100b04", "#5c3f17", "#241707", "#d9b06f"]
        : member ? ["#390c19", "#9e0025", "#5c1429", "#b32c4d"]
        : page?.dataset.tier === "Kim Cương" ? ["#11121c", "#6d4ab0", "#2e70ad", "#388b8b", "#a99c51", "#b87553", "#a54c81"]
        : ["#171006", "#62451d", "#2b1d0c", "#d9b06f"];
      setTierBg({ colors, tone: "dark" });
      setPlain(false);
      if (generated && !dark) return;
      const hex = generated ? "#caa973" : style.getPropertyValue("--home-header-gold").trim();
      if (!/^#[0-9a-f]{6}$/i.test(hex)) return;
      const base = generated ? [11, 11, 11] : dark ? [11, 11, 11] : [255, 255, 255];
      const mix = (amount: number) => "#" + [1, 3, 5].map((at, i) => Math.round(parseInt(hex.slice(at, at + 2), 16) * (1 - amount) + base[i] * amount).toString(16).padStart(2, "0")).join("");
      const back = mix(generated ? .985 : dark ? .94 : .9), soft = mix(generated ? .9 : dark ? .82 : .58), lift = mix(generated ? .62 : dark ? .64 : .22);
      setPalette([back, soft, lift, soft]);
    };
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    /* Điện thoại/app: shader vẽ 1 khung rồi đứng yên (không render 60fps liên tục → mượt, đỡ nóng máy) */
    const motion = () => setStill(media.matches);
    resync.current = sync;
    sync(); motion(); media.addEventListener("change", motion);
    const observer = new MutationObserver(sync);
    const pageNode = node.closest(".vk-page");
    if (pageNode) observer.observe(pageNode, { attributes: true, attributeFilter: ["data-mode", "data-palette", "data-tier", "data-tier-bg"] });
    return () => { observer.disconnect(); media.removeEventListener("change", motion); window.removeEventListener("vinclub:home-bg", onPick); };
  }, []);
  useEffect(() => {
    const node = host.current;
    const container = node?.parentElement;
    if (!node || !container || (image && !tierBg)) return;
    const measure = () => {
      const sheet = container.querySelector<HTMLElement>(".vl-tab-surface, .vr-sheet, .vo-sheet");
      if (!sheet) return;
      // Include the status-bar offset and fade underneath the paper surface.
      setShaderHeight(Math.max(350, sheet.getBoundingClientRect().top - container.getBoundingClientRect().top + 54 + 64));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    const sheet = container.querySelector(".vl-tab-surface, .vr-sheet, .vo-sheet");
    if (sheet) observer.observe(sheet);
    return () => observer.disconnect();
  }, [image, tierBg]);
  return <div ref={host} className="vk-vinpay-header-backdrop" style={(tierBg || !image) && shaderHeight ? { height: shaderHeight, maskImage: "linear-gradient(var(--color-grey-1000) calc(100% - 64px), transparent)" } : undefined} data-background={tierBg ? "tier-shader" : plain ? "plain" : backgroundId || undefined} data-tone={tierBg?.tone} aria-hidden="true">{tierBg ? <div className="vk-tier-shader-canvas" style={{ "--tier-ground": tierBg.colors[0] } as React.CSSProperties}><MeshGradient frame={12000} key={tierBg.colors.join()} colors={tierBg.colors} speed={still ? 0 : .25} distortion={.7} swirl={.25} style={{ width: "100%", height: "100%" }} /></div> : backgroundId === "vingroup-red-gold" ? <><span className="vk-home-gold-ribbon" /><span className="vk-home-gold-ribbon vk-home-gold-ribbon-back" /></> : plain ? null : image ? <img src={image} alt="" className="vk-shared-home-background" /> : palette && <MeshGradient key={palette.join()} colors={palette} speed={still ? 0 : .3} distortion={.8} swirl={.3} style={{ width: "100%", height: "100%" }} />}</div>;
}
