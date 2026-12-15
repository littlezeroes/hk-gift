"use client";

/* Tour Đảo Ngọc: chạy nguyên bản Web điện thoại của sabanao-daongoc (public/sa-ban/daongoc, sinh bởi sync-daongoc.py).
 * App chỉ lo status bar, nút thoát (trong tour, có modal xác nhận), đặt lịch (form của app) và lưu tiến độ từng khu. */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Header } from "@vsp/design-system/components/composite/header/header";
import type { ZoneProgress } from "./progress";

/** Trạng thái căn trên sa bàn (Huy 07/12, O2O bước 5 Ghép căn): trong = còn trống, giu = đang giữ, ban = đã bán. */
export type LotStatus = "trong" | "giu" | "ban";

export interface TourTarget {
  projectId: string;
  zoneId: string;
  /** "villa": khu demo, vào thẳng căn biệt thự mẫu. */
  start?: "villa";
  /** Tiếp tục chỗ đang xem dở. */
  resume?: ZoneProgress;
  /** false: không ghi tiến độ (mở "Xem sa bàn 3D" từ bản đồ). */
  track?: boolean;
  /** Tour Đảo Ngọc minh hoạ khi phân khu chưa có tour riêng. */
  sample?: boolean;
  /** Chọn căn ngay trên sa bàn: mở chặng Dạo phố, mỗi căn hiện trạng thái và nút "Chọn căn này". */
  buy?: Record<string, LotStatus>;
  /** Mở sẵn thẻ của căn này khi chọn căn (Design Engine). */
  focus?: string;
  /** Gợi ý AI trên thẻ từng căn khi chọn căn (mã căn → câu gợi ý), và gợi ý chung ở chú thích chặng. */
  ai?: Record<string, string>;
  hint?: string;
  /** Giá từng căn hiện ngay trên thẻ căn (mã căn → giá), Tờ trình mục 1: biết giá không phải hỏi sale. */
  price?: Record<string, string>;
  /** Vào xem đúng căn đã chọn: mở căn biệt thự, nhãn theo mã căn này. */
  unit?: string;
}

export function TourFrame({ target, onExit, onBook, onProgress, onPick, onInfo, go }: {
  onInfo?: () => void;
  target: TourTarget;
  onExit: () => void;
  onBook: () => void;
  onProgress?: (p: ZoneProgress) => void;
  onPick?: (lotId: string) => void;
  /** Đi tới một chặng của tour (id chặng: ho-boi, san-the-thao, cong-chao…); đổi giá trị là tour chuyển chặng. */
  go?: { id: string; n: number; room?: boolean };
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => { if (go) frame.current?.contentWindow?.postMessage(go.room ? { sbroom: go.id } : { sbgo: go.id }, location.origin); }, [go]);
  const bar = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string>();
  const { start, resume, buy, focus, ai, hint, unit, price } = target;
  const aiKey = ai ? JSON.stringify(ai) : "", priceKey = price ? JSON.stringify(price) : "";
  const buyKey = buy ? JSON.stringify(buy) : "";

  /* Lề trên của tour = chiều cao status bar của khung app (0 khi chạy trên điện thoại thật). */
  useLayoutEffect(() => {
    const q = new URLSearchParams();
    if (start) q.set("start", start);
    if (resume?.step != null) q.set("step", String(resume.step));
    if (resume?.room) q.set("room", resume.room);
    if (resume?.seen.length) q.set("seen", resume.seen.join(","));
    if (buyKey) { q.set("buy", "1"); q.set("tt", buyKey); if (focus) q.set("pop", focus); if (aiKey) q.set("ai", aiKey); if (priceKey) q.set("gia", priceKey); if (hint) q.set("cap", hint); }
    if (unit) q.set("can", unit);
    const sat = Math.round(bar.current?.getBoundingClientRect().height ?? 0);
    if (sat) q.set("sat", String(sat));
    setSrc(`/sa-ban/daongoc/index.html${q.size ? `?${q}` : ""}`);
  }, [start, resume, buyKey, focus, aiKey, priceKey, hint, unit]);

  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== location.origin) return;
      const m = e.data?.sb;
      if (m === "exit") onExit();
      if (m === "book") onBook();
      if (m === "info" && onInfo) onInfo();
      if (m === "pick" && onPick && typeof e.data?.ma === "string") onPick(e.data.ma);
      if (m === "progress" && onProgress) {
        const { seen, total, step, room } = e.data;
        if (Array.isArray(seen) && total > 0) onProgress({ seen, total, step, room, at: Date.now() });
      }
    };
    addEventListener("message", on);
    return () => removeEventListener("message", on);
  }, [onExit, onBook, onProgress, onPick, onInfo]);

  return (
    <div className="sb-tour-frame">
      {src && <iframe ref={frame} src={src} title="Tham quan sa bàn 3D" allow="fullscreen" onLoad={event => {
        const targetDoc = event.currentTarget.contentDocument;
        if (!targetDoc || !bar.current) return;
        const source = getComputedStyle(bar.current);
        for (const name of ["--vp-color-button-primary-background", "--vp-color-button-primary-foreground", "--vp-radius-button-primary", "--vp-type-button-s-family", "--vp-type-button-s-size", "--vp-type-button-s-weight", "--vp-type-button-s-line-height"]) {
          const value = source.getPropertyValue(name).trim();
          if (value) targetDoc.documentElement.style.setProperty(name, value);
        }
        const hostFont = source.fontFamily;
        if (hostFont) {
          targetDoc.documentElement.style.setProperty("--dn-font", hostFont);
          targetDoc.documentElement.style.setProperty("--vp-type-button-s-family", hostFont);
        }
      }} />}
      <div ref={bar} className="sb-tour-bar"><Header hostTypography showNavigationBar={false} textTheme="white" /></div>
    </div>
  );
}
