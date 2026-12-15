"use client";
import {v15Runtime} from "./runtime";
import { useEffect, useRef, useState } from "react";
import { createPrismRenderer } from "./search-prism-renderer";
import { createPrismMotion } from "./prism-sphere-generating/use-prism-motion";
import { prismLayout } from "./prism-sphere-generating/prism-theme";

/** Original Prism Sphere shader and motion, with a champagne rendering adapter. */
export function SearchPrism({ running }: { running: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const runningRef = useRef(running);
  useEffect(() => { runningRef.current = running; }, [running]);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    let renderer: ReturnType<typeof createPrismRenderer>;
    try { renderer = createPrismRenderer(node); } catch { setFallback(true); return; }
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = createPrismMotion(false, media.matches);
    let raf = 0, epoch = -1, disposed = false;
    const draw = (stamp: number) => {
      if (disposed) return;
      if (epoch < 0) epoch = stamp;
      const width = node.clientWidth, height = node.clientHeight;
      const layout = { ...prismLayout(width, height), cx: width / 2, cy: height / 2, radius: height * v15Runtime.searchUI.prism.radiusFraction, k: height / v15Runtime.searchUI.prism.referenceHeight };
      renderer.draw(width, height, layout, motion.frame(media.matches ? v15Runtime.searchUI.prism.reducedTime : (stamp - epoch) / 1000 * v15Runtime.searchUI.prism.speed + v15Runtime.searchUI.prism.reducedTime));
      if (runningRef.current && !media.matches) raf = requestAnimationFrame(draw);
    };
    const update = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    media.addEventListener("change", update);
    const observer = new ResizeObserver(update); observer.observe(node); update();
    return () => { disposed = true; cancelAnimationFrame(raf); observer.disconnect(); media.removeEventListener("change", update); renderer.dispose(); };
  }, []);
  return <div className={`ss-prism${fallback ? " ss-prism--fallback" : ""}`} aria-hidden="true"><canvas ref={canvas} /></div>;
}
