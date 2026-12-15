"use client";
/* Review page for the X flows built so far (2026-11-11): Membership, VPoint, Voucher (Đổi ưu đãi).
   Same frame as /vinclub-home/vpoint: one fixed 393×852 phone running the real V15 Home, and waypoints on the left that
   open each flow straight in that phone. Entry points as in the app:
   · Membership — Trang chủ › chạm thẻ hạng (?member=open, &memberView=<hạng> glides the card rail there).
   · VPoint — Tiện ích › chạm thẻ VPoint.
   · Voucher — Tiện ích › VPoint › ô "Đổi ưu đãi" (/core-wallet/voucher). */
import {useEffect, useRef, useState} from "react";
import {HomeStatusBar} from "@vsp-dls/home-header";

const HOME = "/vinclub-home/visual-10?visual=V15&layout=2";
const MEMBER = (rank?: string) => `${HOME}&member=open${rank ? `&memberView=${encodeURIComponent(rank)}` : ""}`;
const UTILITIES = `${HOME}&entryTab=utilities`;
/* hostStatus=1: like Tiện ích, the device draws the one V15 status bar (below) and the flow hides its own but keeps the slot. */
const CORE = "&embedded=1&hostCanvas=sumeria&canvas=host&fit=viewport&brand=vsp&theme=light&hostStatus=1";
const VPOINT = (flow: string, extra = "") => `/core-wallet/vpoint?flow=${flow}${CORE}${extra}`;
const VOUCHER = (extra = "") => `/core-wallet/voucher?${CORE.slice(1)}${extra}`;

type Item = {label: string; note?: string; src: string};
const GROUPS: {group: string; entry?: string; items: Item[]}[] = [
  {group: "Bắt đầu", items: [{label: "Trang chủ V15", note: "Chạm thẻ hạng · Tiện ích", src: HOME}]},
  {group: "1 · Membership", entry: "Trang chủ › chạm thẻ hạng", items: [
    {label: "Hạng Vàng · hạng hiện tại", note: "Đặc quyền đang có · mốc giữ hạng", src: MEMBER()},
    {label: "Bạch Kim · lên hạng", note: "Đặc quyền chưa mở · mốc lên hạng", src: MEMBER("Bạch Kim")},
    {label: "Kim Cương · lên hạng", note: "Vinpearl: đêm phòng hoặc chi tiêu", src: MEMBER("Kim Cương")},
    {label: "Thành viên", note: "Hạng dưới · chỉ quyền VPoint", src: MEMBER("Thành viên")},
  ]},
  {group: "2 · VPoint", entry: "Tiện ích › chạm thẻ VPoint", items: [
    {label: "Tiện ích", note: "Chạm thẻ VPoint để mở màn VPoint", src: UTILITIES},
    {label: "Nạp VPoint", note: "VietQR · Galaxy Pay · Thẻ", src: VPOINT("topup")},
    {label: "Chuyển VPoint", src: VPOINT("transfer")},
    {label: "Lịch sử VPoint", note: "Chạm một dòng để xem chi tiết", src: VPOINT("history")},
    {label: "Điều khoản cập nhật", src: VPOINT("terms")},
    {label: "Cách tích VPoint", src: VPOINT("guide")},
    {label: "Chính sách VPoint", src: VPOINT("policy")},
    {label: "Nạp VPoint · thất bại", src: VPOINT("topup", "&outcome=failed")},
    {label: "Chuyển VPoint · thất bại", src: VPOINT("transfer", "&outcome=failed")},
  ]},
  {group: "3 · Voucher", entry: "Tiện ích › VPoint › Đổi ưu đãi", items: [
    {label: "Đổi ưu đãi", note: "Thương hiệu · địa điểm · tìm kiếm", src: VOUCHER()},
    {label: "Đổi voucher", note: "Chi tiết → xác nhận → Smart OTP → kết quả", src: VOUCHER("&voucher=cw")},
    {label: "Không đủ VPoint", note: "Nạp thêm → chuyển sang Nạp VPoint", src: VOUCHER("&voucher=cvp")},
    {label: "Hết lượt đổi", src: VOUCHER("&voucher=cw100")},
    {label: "Voucher của tôi", note: "Còn hạn · đã dùng · đang xử lý · dùng tại quầy", src: VOUCHER("&flow=mine")},
    {label: "Đổi voucher · đang xử lý", src: VOUCHER("&voucher=cw&outcome=pending")},
    {label: "Đổi voucher · thất bại", src: VOUCHER("&voucher=cw&outcome=failed")},
  ]},
];
const VPOINT_FLOWS = ["topup", "transfer", "history", "terms", "guide", "policy"];

export default function FlowsReview() {
  const [src, setSrc] = useState(HOME);
  const frame = useRef<HTMLIFrameElement>(null);
  /* A flow opened straight in the phone closes with "vsp:home" → back to Home; Voucher's "Nạp thêm" asks for "vsp:vpoint". */
  useEffect(() => {
    const on = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === "vsp:home") setSrc(HOME);
      if (event.data?.type === "vsp:vpoint" && VPOINT_FLOWS.includes(event.data?.flow)) setSrc(VPOINT(event.data.flow));
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, []);
  const flow = src.startsWith("/core-wallet/");
  return <main className="fr">
    <style>{CSS}</style>
    <aside className="fr-panel">
      <header>
        <h1>VinClub · Luồng X</h1>
        <p>Membership, VPoint và Voucher. Bản xem cố định 393 × 852, dữ liệu mẫu, chưa nối hệ thống.</p>
      </header>
      {GROUPS.map(g => <section key={g.group} aria-labelledby={`fr-${g.group}`}>
        <h2 id={`fr-${g.group}`}>{g.group}</h2>
        {g.entry && <p className="fr-entry">{g.entry}</p>}
        {g.items.map(item => <button key={item.label} type="button" aria-pressed={src === item.src} onClick={() => { setSrc(item.src); if (frame.current && src === item.src) frame.current.src = item.src }}>
          <b>{item.label}</b>{item.note && <small>{item.note}</small>}
        </button>)}
      </section>)}
    </aside>
    <div className="fr-device" data-flow={flow || undefined}>
      <iframe ref={frame} key={src} src={src} title="VinClub · luồng X" width={393} height={852} />
      {flow && <HomeStatusBar className="fr-status" ariaHidden />}
    </div>
  </main>;
}

const CSS = `
html,body{margin:0;background:#0e0e10}
.fr{min-width:760px;min-height:100vh;display:flex;align-items:center;justify-content:center;gap:48px;padding:32px;box-sizing:border-box;color:#f4f4f3;font-family:-apple-system,"SF Pro Text",system-ui,sans-serif}
.fr-panel{width:280px;flex:none;max-height:852px;overflow-y:auto;display:flex;flex-direction:column;gap:20px;padding-right:6px;scrollbar-width:thin;scrollbar-color:#3a3a3c transparent}
.fr-panel h1{margin:0;font-size:22px;line-height:28px;font-weight:600}
.fr-panel header p{margin:6px 0 0;font-size:13px;line-height:18px;color:#a3a3a1}
.fr-panel section{display:flex;flex-direction:column;gap:6px}
.fr-panel h2{margin:0;font-size:12px;line-height:16px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#a3a3a1}
.fr-entry{margin:-2px 0 4px;font-size:12px;line-height:16px;color:#a3a3a1}
.fr-panel button{display:flex;flex-direction:column;gap:2px;min-height:44px;padding:10px 12px;border:0;border-radius:12px;background:#1c1c1f;color:inherit;font:inherit;text-align:left;cursor:pointer}
.fr-panel button:hover{background:#26262a}
.fr-panel button:focus-visible{outline:2px solid #f4f4f3;outline-offset:2px}
.fr-panel button[aria-pressed=true]{background:#f4f4f3;color:#141414}
.fr-panel button b{font-size:14px;line-height:20px;font-weight:600}
.fr-panel button small{font-size:12px;line-height:16px;opacity:.75}
.fr-device{position:relative;flex:none;width:393px;height:852px;border-radius:52px;overflow:hidden;background:#000;box-shadow:0 0 0 11px #1c1c1e,0 0 0 12px #3a3a3c,0 40px 90px rgba(0,0,0,.55)}
/* A flow opened on its own paints its header over Tiện ích's backdrop: same gradient as .vh-mini-flow. */
.fr-device[data-flow]{background:linear-gradient(#f3d370 0,#f3d370 180px,#f9f9f8 350px)}
.fr-device iframe{display:block;width:393px;height:852px;border:0;background:transparent}
/* The V15 status bar exactly as Home draws it over Tiện ích (.gold-tab-status, measured): 54px, 0 28px, 14/600, ink grey-950, dim grey-600. */
.fr-status{position:absolute;inset:0 0 auto;z-index:2;height:54px;display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;pointer-events:none;color:#121212;font:600 14px/28px "Google Sans Flex",Geist,"Geist Fallback",Arial,sans-serif}
.fr-status>span:last-child{display:flex;gap:7px;align-items:center}
.fr-status svg{width:17px;height:17px}
.fr-status svg:first-child{width:17px;height:15px}
.fr-status .gold-battery{position:relative;width:30px;height:16px;box-sizing:border-box;border:1px solid #525252;border-radius:5px;margin-left:3px}
.fr-status .gold-battery:before{content:"";position:absolute;inset:2px;background:#121212;border-radius:2px}
.fr-status .gold-battery:after{content:"";position:absolute;right:-4px;top:4px;width:2px;height:6px;background:#525252;border-radius:2px}
`;
