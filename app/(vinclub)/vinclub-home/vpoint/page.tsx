"use client";
/* Review page for Tiện ích › VPoint (2026-11-11). One fixed 393×852 phone (no responsive scaling): the real V15 Home runs inside it
   (Trang chủ → Tiện ích → thẻ VPoint), and the links on the left open each VPoint flow straight in the same phone. */
import {useEffect, useRef, useState} from "react";

const HOME = "/vinclub-home/visual-10?visual=V15&layout=2";
const FLOW = (flow: string, extra = "") => `/core-wallet/vpoint?flow=${flow}&embedded=1&hostCanvas=sumeria&canvas=host&fit=viewport&brand=vsp&theme=light${extra}`;
const LINKS: {group: string; items: {label: string; note?: string; src: string}[]}[] = [
  {group: "Đi từ Trang chủ", items: [{label: "Trang chủ V15", note: "Tiện ích → chạm thẻ VPoint", src: HOME}]},
  {group: "Mở thẳng luồng", items: [
    {label: "Nạp VPoint", note: "VietQR · Galaxy Pay · Thẻ", src: FLOW("topup")},
    {label: "Chuyển VPoint", src: FLOW("transfer")},
    {label: "Lịch sử VPoint", note: "Chạm một dòng để xem chi tiết", src: FLOW("history")},
    {label: "Điều khoản cập nhật", src: FLOW("terms")},
    {label: "Cách tích VPoint", src: FLOW("guide")},
    {label: "Chính sách VPoint", src: FLOW("policy")},
  ]},
  {group: "Kết quả không thành công", items: [
    {label: "Nạp VPoint · thất bại", src: FLOW("topup", "&outcome=failed")},
    {label: "Chuyển VPoint · thất bại", src: FLOW("transfer", "&outcome=failed")},
  ]},
];

export default function VPointReview() {
  const [src, setSrc] = useState(HOME);
  const frame = useRef<HTMLIFrameElement>(null);
  /* A flow opened straight in the phone closes with "vsp:home" (the message Tiện ích listens for): go back to Home. */
  useEffect(() => {
    const on = (event: MessageEvent) => { if (event.origin === location.origin && event.source === frame.current?.contentWindow && event.data?.type === "vsp:home") setSrc(HOME) };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, []);
  const flow = src !== HOME;
  return <main className="vpr">
    <style>{CSS}</style>
    <aside className="vpr-panel">
      <h1>VPoint · Tiện ích</h1>
      <p>Bản xem cố định 393 × 852. Dữ liệu mẫu, chưa nối hệ thống.</p>
      {LINKS.map(g => <section key={g.group}>
        <h2>{g.group}</h2>
        {g.items.map(item => <button key={item.label} type="button" aria-pressed={src === item.src} onClick={() => { setSrc(item.src); if (frame.current && src === item.src) frame.current.src = item.src }}>
          <b>{item.label}</b>{item.note && <small>{item.note}</small>}
        </button>)}
      </section>)}
    </aside>
    <div className="vpr-device" data-flow={flow || undefined}>
      <iframe ref={frame} key={src} src={src} title="VinClub · VPoint" width={393} height={852} />
    </div>
  </main>;
}

const CSS = `
html,body{margin:0;background:#0e0e10}
.vpr{min-width:760px;min-height:100vh;display:flex;align-items:center;justify-content:center;gap:48px;padding:32px;box-sizing:border-box;color:#f4f4f3;font-family:-apple-system,"SF Pro Text",system-ui,sans-serif}
.vpr-panel{width:260px;flex:none;display:flex;flex-direction:column;gap:20px}
.vpr-panel h1{margin:0;font-size:22px;line-height:28px;font-weight:600}
.vpr-panel>p{margin:-12px 0 0;font-size:13px;line-height:18px;color:#a3a3a1}
.vpr-panel section{display:flex;flex-direction:column;gap:6px}
.vpr-panel h2{margin:0 0 2px;font-size:12px;line-height:16px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#8a8a88}
.vpr-panel button{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:0;border-radius:12px;background:#1c1c1f;color:inherit;font:inherit;text-align:left;cursor:pointer}
.vpr-panel button:hover{background:#26262a}
.vpr-panel button[aria-pressed=true]{background:#f4f4f3;color:#141414}
.vpr-panel button b{font-size:14px;line-height:20px;font-weight:600}
.vpr-panel button small{font-size:12px;line-height:16px;opacity:.65}
.vpr-device{position:relative;flex:none;width:393px;height:852px;border-radius:52px;overflow:hidden;background:#000;box-shadow:0 0 0 11px #1c1c1e,0 0 0 12px #3a3a3c,0 40px 90px rgba(0,0,0,.55)}
/* A flow opened on its own paints its header over Tiện ích's backdrop: same gradient as .vh-mini-flow. */
.vpr-device[data-flow]{background:linear-gradient(#f3d370 0,#f3d370 180px,#f9f9f8 350px)}
.vpr-device iframe{display:block;width:393px;height:852px;border:0;background:transparent}
`;
