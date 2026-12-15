/* iOS Safari rubber-bands the whole page when a drag reaches the top/bottom of a scroller (overscroll-behavior
   doesn't stop the viewport bounce). Cancel only those vertical drags. Cheap: the scroller is found once per
   touch (touchstart) and the decision is made once, on the first real move; later moves reuse it. */
export function lockPageBounce() {
  if (typeof window === "undefined" || !window.matchMedia("(pointer: coarse)").matches) return () => {};
  /* App iOS: WebView gốc đã tắt nảy — không gắn touchmove non-passive (làm cuộn phải chờ JS → giật) */
  for (const w of [window, window.parent]) { try { if ((w as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()) return () => {}; } catch { /* cross-origin */ } }
  let x = 0, y = 0, scroller: HTMLElement | null = null, decided = false, block = false;
  const findScroller = (start: HTMLElement | null) => {
    for (let el = start; el && el !== document.documentElement; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight + 1) {
        const oy = getComputedStyle(el).overflowY;
        if (oy === "auto" || oy === "scroll") return el;
      }
    }
    return null;
  };
  const onStart = (e: TouchEvent) => { x = e.touches[0].clientX; y = e.touches[0].clientY; scroller = findScroller(e.target as HTMLElement); decided = false; block = false; };
  const onMove = (e: TouchEvent) => {
    if (!decided) {
      const dx = e.touches[0].clientX - x, dy = e.touches[0].clientY - y;
      if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
      decided = true;
      if (Math.abs(dx) > Math.abs(dy) || e.touches.length > 1) block = false;
      else if (!scroller) block = true;
      else block = (dy > 0 && scroller.scrollTop <= 0) || (dy < 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1);
    }
    if (block && e.cancelable) e.preventDefault();
  };
  document.addEventListener("touchstart", onStart, { passive: true });
  document.addEventListener("touchmove", onMove, { passive: false });
  return () => { document.removeEventListener("touchstart", onStart); document.removeEventListener("touchmove", onMove); };
}
