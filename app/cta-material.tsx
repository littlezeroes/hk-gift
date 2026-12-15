"use client";

import { useLayoutEffect } from "react";
import { isCtaMaterial } from "./cta-options";

/** Opt-in art direction preview, inherited by same-origin product frames. */
export function CtaMaterial() {
  useLayoutEffect(() => {
    let host: Window = window;
    try { if (window.top?.document) host = window.top; } catch { /* Standalone embed. */ }
    const update = () => {
      const local = new URLSearchParams(window.location.search).get("ctaMaterial");
      const inherited = new URLSearchParams(host.location.search).get("ctaMaterial");
      const material = local ?? inherited;
      if (material && isCtaMaterial(material)) document.documentElement.dataset.ctaMaterial = material;
      else document.documentElement.removeAttribute("data-cta-material");
    };
    update();
    host.addEventListener("cta-material-change", update);
    window.addEventListener("popstate", update);
    return () => {
      host.removeEventListener("cta-material-change", update);
      window.removeEventListener("popstate", update);
    };
  }, []);
  return null;
}
