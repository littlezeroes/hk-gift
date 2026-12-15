"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { FlutedGlass, GemSmoke, LiquidMetal, Water } from "@paper-design/shaders-react";
import type { PaperShaderElement } from "@paper-design/shaders";
import type { PaperMode } from "./studies";
import s from "./pattern-lab.module.css";

type Props = { mode: PaperMode; palette: string; density: number; size: number; spread: number; speed: number; playing: boolean; seed: number; onReady: () => void };
const contextAttributes: WebGLContextAttributes = { preserveDrawingBuffer: true, alpha: false, antialias: false };

export default function PaperStudy(props: Props) {
  const container = useRef<HTMLDivElement>(null);
  const element = useRef<PaperShaderElement | null>(null);
  const [colors, setColors] = useState<{ back: string; tint: string; light: string; shade: string } | null>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [texture, setTexture] = useState<string | null>(null);
  const [phase, setPhase] = useState(0);
  const filter = props.mode === "glass" || props.mode === "water";

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    setSupported(Boolean(gl));
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }, []);

  useEffect(() => {
    if (!container.current) return;
    const styles = getComputedStyle(container.current);
    const color = (name: string) => styles.getPropertyValue(name).trim();
    setColors({ back: color("--art-bg"), tint: color("--art-dot"), light: color("--art-dot-light"), shade: color("--art-dot-shade") });
  }, [props.palette]);

  useEffect(() => {
    if (!filter || !colors) return;
    let active = true;
    (async () => {
      const icon = new Image(); icon.src = "/vinclub/pattern-lab/icon.svg";
      await icon.decode();
      await document.fonts.load('400 36px "Lab Philosopher"');
      if (!active) return;
      const canvas = document.createElement("canvas"); canvas.width = 1200; canvas.height = 900;
      const ctx = canvas.getContext("2d"); if (!ctx) return;
      ctx.fillStyle = colors.back; ctx.fillRect(0, 0, 1200, 900);
      const halo = ctx.createRadialGradient(650, 390, 20, 650, 390, 440);
      halo.addColorStop(0, colors.shade); halo.addColorStop(1, colors.back);
      ctx.globalAlpha = .2; ctx.fillStyle = halo; ctx.fillRect(0, 0, 1200, 900); ctx.globalAlpha = 1;
      ctx.drawImage(icon, 445, 140, 390, 390 * 44 / 42);
      ctx.fillStyle = colors.tint; ctx.textAlign = "center"; ctx.font = '400 37px "Lab Philosopher", serif';
      ctx.fillText("Trải nghiệm tinh hoa.", 640, 660);
      setTexture(canvas.toDataURL("image/png"));
    })().catch(() => { if (active) setSupported(false); });
    return () => { active = false; };
  }, [filter, colors]);

  useEffect(() => {
    if (props.mode !== "glass" || !props.playing || props.speed === 0) return;
    let frame = 0, previous = 0;
    const tick = (now: number) => {
      if (previous && now - previous >= 32) { const elapsed = Math.min((now - previous) / 1000, .1); setPhase(value => value + elapsed * props.speed / 50); previous = now; }
      if (!previous) previous = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [props.mode, props.playing, props.speed]);

  useEffect(() => {
    if (!supported || !colors) return;
    let frame = 0, active = true;
    const waitForMount = () => {
      if (!active) return;
      if (element.current?.paperShaderMount) { props.onReady(); return; }
      frame = requestAnimationFrame(waitForMount);
    };
    frame = requestAnimationFrame(waitForMount);
    return () => { active = false; cancelAnimationFrame(frame); };
  }, [supported, Boolean(colors), props.onReady]);

  const common = {
    ref: element,
    image: "/vinclub/pattern-lab/icon.svg",
    width: "100%", height: "100%",
    minPixelRatio: 1, maxPixelCount: 1200 * 900,
    webGlContextAttributes: contextAttributes,
    speed: props.playing ? props.speed / 80 : 0,
    frame: props.seed * 117,
    scale: .48 + props.size / 240,
    fit: "contain" as const,
    offsetX: .055,
  };
  const imageFilter = { ...common, image: texture ?? "", offsetX: 0, scale: .75 + props.size / 250 };
  let artwork = null;
  if (colors && supported) {
    if (props.mode === "metal") artwork = <LiquidMetal {...common} suspendWhenProcessingImage colorBack={colors.back} colorTint={colors.tint} repetition={1 + props.density / 20} distortion={props.spread / 250} contour={.3} softness={.35} shiftRed={0} shiftBlue={0} angle={65} />;
    if (props.mode === "smoke") artwork = <GemSmoke {...common} suspendWhenProcessingImage colorBack={colors.back} colors={[colors.shade, colors.tint, colors.light]} colorInner={colors.light} innerDistortion={props.spread / 160} outerDistortion={props.spread / 260} innerGlow={.25} outerGlow={.12} size={.2 + props.density / 150} angle={30} />;
    if (props.mode === "glass" && texture) artwork = <FlutedGlass {...imageFilter} colorBack={colors.back} colorShadow={colors.back} colorHighlight={colors.light} size={.08 + props.density / 125} distortionShape="lens" distortion={props.spread / 220} shadows={.2} highlights={.04} edges={.08} blur={.04} shift={Math.sin(phase * .3) * .14} />;
    if (props.mode === "water" && texture) artwork = <Water {...imageFilter} colorBack={colors.back} colorHighlight={colors.tint} highlights={.035} caustic={props.spread / 350} waves={props.spread / 400} layering={.35} edges={.45} size={.2 + props.density / 60} />;
  }
  return <div className={s.paperRenderer} ref={container} data-paper-study={props.mode}>
    {supported === false ? <div className={s.shaderLoading}>Không thể tải hiệu ứng. Hãy kiểm tra WebGL 2 và tải lại trang.</div> : <Suspense fallback={<div className={s.shaderLoading}>Đang chuẩn bị chất liệu…</div>}>{artwork || <div className={s.shaderLoading}>Đang chuẩn bị chất liệu…</div>}</Suspense>}
  </div>;
}
