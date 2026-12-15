/* Light tap haptic for the web prototype.
   Android/Chrome: navigator.vibrate.
   iOS 18+ Safari: no vibrate API, but a real tap on a native <input type="checkbox" switch> plays the system haptic.
   So each target button gets an invisible switch laid over it: the finger really taps the switch (haptic),
   and the click still bubbles to the button, so its onClick runs as before. */
/* App iOS (Capacitor) mở trang web từ xa nên trang không có @capacitor/core: gọi thẳng cầu nối gốc mà Capacitor gắn vào trang. */
type RawBridge = { isNativePlatform?: () => boolean; nativePromise?: (plugin: string, method: string, options?: object) => Promise<unknown>; nativeCallback?: (plugin: string, method: string, options: object, cb: (data: Record<string, unknown>) => void) => string };
export type NativeBridge = { call: (plugin: string, method: string, options?: object) => Promise<unknown>; listen: (plugin: string, event: string, cb: (data: Record<string, unknown>) => void) => void };
export function nativeBridge(): NativeBridge | null {
  if (typeof window === "undefined") return null;
  for (const w of [window, window.parent, window.top]) {
    try {
      const cap = (w as unknown as { Capacitor?: RawBridge }).Capacitor;
      const native = !!cap && (cap.isNativePlatform?.() ?? !!(w as unknown as { webkit?: { messageHandlers?: { bridge?: unknown } } }).webkit?.messageHandlers?.bridge);
      if (cap && native && cap.nativePromise) {
        return {
          call: (plugin, method, options = {}) => cap.nativePromise!(plugin, method, options),
          listen: (plugin, event, cb) => { cap.nativeCallback?.(plugin, "addListener", { eventName: event }, cb); },
        };
      }
    } catch { /* cross-origin */ }
  }
  return null;
}
export function haptic(ms = 8) {
  const native = nativeBridge();
  if (native) { void native.call("Haptics", "impact", { style: "LIGHT" }).catch(() => {}); return; }
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(ms);
}

const SWITCH_CLASS = "vk-haptic-switch";

function arm(button: Element) {
  if (button.querySelector(`:scope > .${SWITCH_CLASS}`)) return;
  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("switch", "");
  input.className = SWITCH_CLASS;
  input.tabIndex = -1;
  input.setAttribute("aria-hidden", "true");
  input.style.cssText = "position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0.001;appearance:auto;cursor:pointer;z-index:5";
  (button as HTMLElement).style.position ||= "relative";
  button.appendChild(input);
}

/* Arm every matching button (and ones rendered later); vibrate on Android. Touch devices only. */
export function installTapHaptics(selector = "button") {
  if (typeof window === "undefined" || !window.matchMedia("(pointer: coarse)").matches) return () => {};
  /* App iOS: haptic thật qua bridge, không cần công tắc ẩn */
  if (nativeBridge()) {
    const onTap = (event: Event) => { if ((event.target as Element | null)?.closest?.(selector)) haptic(); };
    document.addEventListener("click", onTap, true);
    return () => document.removeEventListener("click", onTap, true);
  }
  /* Only watch the bar's own container (not the whole page) so timers/animations elsewhere cost nothing */
  const scan = () => document.querySelectorAll(selector).forEach(arm);
  scan();
  const host = document.querySelector(selector)?.parentElement?.parentElement ?? document.body;
  let queued = false;
  const observer = new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; scan(); }); });
  observer.observe(host, { childList: true, subtree: true });
  const onClick = (event: Event) => { if ((event.target as Element | null)?.closest?.(selector)) haptic(); };
  document.addEventListener("click", onClick, true);
  return () => { observer.disconnect(); document.removeEventListener("click", onClick, true); document.querySelectorAll(`.${SWITCH_CLASS}`).forEach(el => el.remove()); };
}
