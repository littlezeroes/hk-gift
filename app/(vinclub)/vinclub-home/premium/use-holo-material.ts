"use client";
import { useEffect, type RefObject } from "react";
/** NativeCook Holo Cash Card light-following material; web adaptation. */
export function useHoloMaterial(host: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const scope = host.current;
    if (!scope) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let active: HTMLElement | null = null;
    let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0;
    let held = false, pressed = false, raf = 0, last = 0;
    let touchTimer = 0;
    const touched = new Set<HTMLElement>();
    const cardFor = (target: EventTarget | null) => target instanceof Element ? target.closest<HTMLElement>(".vl-balance-top .vl-tier-panel[data-metal]") : null;
    const write = () => {
      active?.style.setProperty("--nc-rx", `${x.toFixed(3)}deg`);
      active?.style.setProperty("--nc-ry", `${y.toFixed(3)}deg`);
    };
    const frame = (now: number) => {
      raf = 0;
      if (!active || !active.isConnected || media.matches || document.hidden) { reset(); return; }
      const dt = Math.min((now - (last || now - 16)) / 1000, 1 / 30);
      last = now;
      // Same physical model as NativeCook: spring/damping while tracking,
      // softer underdamped spring on release. Substeps keep low-FPS stable.
      const stiffness = held ? 320 : 170;
      const damping = 2 * Math.sqrt(stiffness) * (held ? .9 : .32);
      const steps = Math.max(1, Math.ceil(dt * 240));
      for (let i = 0; i < steps; i++) {
        const h = dt / steps;
        vx += (stiffness * (tx - x) - damping * vx) * h;
        vy += (stiffness * (ty - y) - damping * vy) * h;
        x += vx * h; y += vy * h;
      }
      write();
      if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) > .015) raf = requestAnimationFrame(frame);
      else { x = tx; y = ty; write(); last = 0; }
    };
    const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
    function reset() {
      cancelAnimationFrame(raf); raf = 0; last = 0;
      if (active) { active.style.removeProperty("--nc-rx"); active.style.removeProperty("--nc-ry"); active.removeAttribute("data-premium-engaged"); }
      active = null; x = y = vx = vy = tx = ty = 0; held = false;
    }
    const move = (event: PointerEvent) => {
      if (media.matches || pressed || event.pointerType === "touch" || !fine.matches) return;
      const card = cardFor(event.target);
      if (!card || card.closest(".vl-tier-flip[data-away]")) return;
      if (active !== card) { reset(); active = card; touched.add(card); }
      const box = card.closest(".vl-tier-flip")!.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
      const py = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
      // Lower tilt amplitude than the reference protects the existing card flip.
      tx = (py - .5) * -8; ty = (px - .5) * 10; held = true;
      card.style.setProperty("--nc-light-x", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--nc-light-y", `${(py * 100).toFixed(1)}%`);
      card.setAttribute("data-premium-engaged", "true"); start();
    };
    const out = (event: PointerEvent) => {
      if (!active || (event.relatedTarget instanceof Node && active.contains(event.relatedTarget))) return;
      held = false; tx = ty = 0; active.removeAttribute("data-premium-engaged"); start();
    };
    const down = (event: PointerEvent) => {
      // Reset BEFORE the existing click/drag handler samples its flight geometry.
      pressed = true; reset();
      const card = cardFor(event.target);
      if (card && !media.matches && event.pointerType === "touch") {
        touched.add(card); card.setAttribute("data-premium-engaged", "true");
        clearTimeout(touchTimer); touchTimer = window.setTimeout(() => card.removeAttribute("data-premium-engaged"), 220);
      }
    };
    const up = () => { pressed = false; };
    const change = () => { reset(); pressed = false; for (const card of touched) card.removeAttribute("data-premium-engaged"); };
    scope.addEventListener("pointermove", move, { passive: true });
    scope.addEventListener("pointerout", out, { passive: true });
    scope.addEventListener("pointerdown", down, { capture: true, passive: true });
    scope.addEventListener("click", reset, true);
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", change, { passive: true });
    window.addEventListener("blur", change);
    document.addEventListener("visibilitychange", change);
    media.addEventListener("change", change);
    return () => {
      reset(); clearTimeout(touchTimer);
      for (const card of touched) card.removeAttribute("data-premium-engaged");
      scope.removeEventListener("pointermove", move); scope.removeEventListener("pointerout", out);
      scope.removeEventListener("pointerdown", down, true);
      scope.removeEventListener("click", reset, true);
      window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", change);
      window.removeEventListener("blur", change); document.removeEventListener("visibilitychange", change);
      media.removeEventListener("change", change);
    };
  }, []);
}
