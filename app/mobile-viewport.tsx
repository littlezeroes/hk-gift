"use client";

import { useLayoutEffect } from "react";

/** The outer browser owns system chrome; a desktop phone preview still draws it. */
export function MobileViewport() {
  useLayoutEffect(() => {
    /* user 30/11 "sai UI ở prototype" (GSM: mất status bar, tiêu đề dưới Dynamic Island): Design Engine khác origin nên window.top
       không đọc được → trước đây lấy chính iframe 393px làm chuẩn = "mobile thật". Leo lên khung cha CÙNG origin cao nhất. */
    let host: Window = window;
    try { while (host.parent !== host) { void host.parent.document; host = host.parent; } } catch { /* tới khung khác origin thì dừng */ }
    const media = host.matchMedia("(max-width: 500px)");
    const update = () => {
      const root = document.documentElement;
      // Design Engine captures and review frames (data-framed) stand in for the device frame:
      // keep the simulated status bar there even at a 390px viewport (user 2026-11-23 "thiếu status bar ở toàn bộ").
      // Khung ngoài cùng là khung điện thoại giả (data-framed) thì iframe con (vd. tab Tiện ích trong host) cũng không phải mobile thật.
      let framed = false;
      try { for (let w: Window = window; ; w = w.parent) { if (w.document.documentElement.dataset.framed === "1") { framed = true; break } if (w === host) break } } catch { /* cross-origin */ }
      /* Khung cùng origin cao nhất vẫn nằm trong một iframe khác origin (Engine / review) = khung điện thoại giả, không phải máy thật. */
      if (host !== host.top) framed = true;
      const mobile = media.matches && !framed;
      root.toggleAttribute("data-mobile-viewport", mobile);
      root.toggleAttribute("data-mobile-embedded", mobile && host !== window);
      if (host !== window && mobile) {
        const probe = host.document.createElement("div");
        probe.style.cssText = "position:fixed;height:env(safe-area-inset-top,0px);visibility:hidden;pointer-events:none";
        host.document.body.appendChild(probe);
        const inset = probe.getBoundingClientRect().height;
        probe.remove();
        let offset = 0;
        let frame: Window = window;
        while (frame !== host && frame.frameElement) {
          offset += frame.frameElement.getBoundingClientRect().top;
          frame = frame.parent;
        }
        // Full-screen overlays reserve the host's notch once. Frames already
        // below it need no additional spacer (env() is zero inside iframes).
        root.style.setProperty("--app-safe-top", `${Math.max(0, inset - offset)}px`);
      } else root.style.removeProperty("--app-safe-top");
    };
    update();
    media.addEventListener("change", update);
    host.addEventListener("resize", update);
    return () => { media.removeEventListener("change", update); host.removeEventListener("resize", update); };
  }, []);
  return null;
}
