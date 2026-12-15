"use client"

/*
 * Bố cục đi khỏi khuôn hàng-trong-thẻ của Revolut.
 * Lý do: Revolut là app ngân hàng nên chất liệu của nó là giao dịch — hợp với hàng.
 * Chất liệu VinClub là voucher, hạng, vé, nhiệm vụ: vé thì nên có hình vé,
 * hạng thì nên thấy được khoảng cách tới hạng sau, sự kiện thì ảnh phải dẫn.
 * Mã và tên màn vẫn theo IA v1.1.
 */

import * as React from "react"
import {
  Bell, Calendar, Check, ChevronLeft, ChevronRight, Crown, Gift, Lock, MapPin,
  Search, Share2, Ticket, Trophy, UserRound,
} from "lucide-react"
import { events, member, offers, vnd, vp } from "./data"
import { iaTitle } from "./registry"

const IMG = "/vinclub/dls"
const Ind = () => <div className="vc-ind"><span /></div>
const Status = () => <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>

function Ring({ pct, label, sub }: { pct: number; label: string; sub: string }) {
  const r = 46, c = 2 * Math.PI * r
  return <div className="vc-ring">
    <svg width="104" height="104" viewBox="0 0 104 104">
      <circle cx="52" cy="52" r={r} fill="none" stroke="var(--vp-color-component-vinclub-gallery-art-stroke)" strokeWidth="8" />
      <circle cx="52" cy="52" r={r} fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round"
        strokeDasharray={`${c * pct / 100} ${c}`} />
    </svg>
    <span className="vc-ring-mid"><b>{label}</b><span style={{ whiteSpace: "pre-line" }}>{sub}</span></span>
  </div>
}

/* ══ S01 · Trang chủ — bento, ô to nhỏ khác nhau ══════════════════ */
export function HomeBento() {
  const pct = Math.round((member.tierPoints - member.tierFloor) / (member.tierCeiling - member.tierFloor) * 100)
  return <div className="vc vc-plain">
    <Status />
    <div className="vc-searchrow" style={{ color: "var(--fg)" }}>
      <span className="vc-avatar" style={{ background: "var(--sunk)" }}><UserRound size={19} /></span>
      <span className="vc-search" style={{ background: "var(--sunk)", color: "var(--fg3)" }}><Search size={17} />Tìm ưu đãi, sự kiện</span>
      <span className="vc-round" style={{ background: "var(--sunk)" }}><Bell size={17} /></span>
    </div>
    <div className="vc-scroll">
      <h1 className="vc-h1" style={{ paddingTop: "var(--vp-space-surface-inline-inset)" }}>Chào {member.name.split(" ").pop()},</h1>
      <div className="vc-bento">
        <div className="vc-b" data-t="brand">
          <span className="vc-b-lab">VPoint khả dụng</span>
          <span className="vc-b-num" style={{ marginTop: "var(--vp-space-detail-stack)" }}>{vnd(member.points)}</span>
          <span className="vc-b-foot">Đang giữ 300 · chờ 200</span>
        </div>
        <div className="vc-b" data-t="brand">
          <Ring pct={pct} label={member.tier} sub={`${pct}% tới\n${member.nextTier}`} />
          <span className="vc-b-foot" style={{ textAlign: "center" }}>Còn {vnd(member.tierCeiling - member.tierPoints)} điểm</span>
        </div>
        <div className="vc-b" data-w="2" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ height: 132, background: "var(--sunk)" }}>
            <img src={`${IMG}/banner.png`} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          <div style={{ padding: "var(--vp-space-surface-inline-inset)" }}>
            <span className="vc-meta">{offers[1].brand} · ưu đãi nổi bật</span>
            <div style={{ fontSize: 17, fontWeight: 700, marginTop: "var(--vp-space-stack-xs)", letterSpacing: "-.3px" }}>{offers[1].title}</div>
          </div>
        </div>
        <div className="vc-b">
          <Ticket size={22} style={{ color: "var(--brand)" }} />
          <span className="vc-b-num" style={{ fontSize: 30, lineHeight: "34px", marginTop: "var(--vp-space-item-gap-compact)" }}>2</span>
          <span className="vc-b-lab" style={{ color: "var(--fg2)" }}>voucher khả dụng</span>
        </div>
        <div className="vc-b">
          <Trophy size={22} style={{ color: "var(--brand)" }} />
          <span className="vc-b-num" style={{ fontSize: 30, lineHeight: "34px", marginTop: "var(--vp-space-item-gap-compact)" }}>2</span>
          <span className="vc-b-lab" style={{ color: "var(--fg2)" }}>nhiệm vụ đang mở</span>
        </div>
        <div className="vc-b" data-w="2" style={{ flexDirection: "row", alignItems: "center", gap: "var(--vp-space-item-content-gap)" }}>
          <span style={{ width: 52, height: 52, borderRadius: "var(--vp-radius-list-group)", background: "var(--sunk)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "var(--brand)", flexShrink: 0 }}>
            <b style={{ fontSize: 18, lineHeight: "20px" }}>28</b><span style={{ fontSize: 10 }}>TH6</span>
          </span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>{events[0].title}</div>
            <div className="vc-meta">{events[0].at}</div>
          </span>
          <ChevronRight size={18} color="var(--vp-color-component-vinclub-gallery-muted-icon)" />
        </div>
      </div>
      <div style={{ height: 28 }} />
    </div>
    <Ind />
  </div>
}

/* ══ V05 · Ví voucher — hình vé thật, chồng lệch ══════════════════ */
export function WalletTickets() {
  return <div className="vc vc-plain">
    <Status />
    <h1 className="vc-h1">{iaTitle("V05")}</h1>
    <div className="vc-chips">
      {["Khả dụng 2", "Đã dùng", "Hết hạn", "Đã hoàn/hủy"].map((f, i) => <button key={f} data-on={String(i === 0)}>{f}</button>)}
    </div>
    <div className="vc-scroll">
      <div className="vc-fan">
        {offers.slice(0, 2).map((o, i) => <div key={o.id} className="vc-ticket" style={{ zIndex: 10 - i }}>
          <div className="vc-ticket-top">
            <span className="vc-ticket-art">
              <img src={`${IMG}/${i ? "banner.png" : "flash-voucher.png"}`} alt="" />
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className="vc-meta">{o.brand}</span>
              <div style={{ fontSize: 16, lineHeight: "21px", fontWeight: 700, marginTop: "var(--vp-space-detail-gap)", letterSpacing: "-.3px" }}>{o.title}</div>
              <div style={{ marginTop: "var(--vp-space-stack-sm)", display: "flex", gap: "var(--vp-space-inline-sm)", alignItems: "center" }}>
                <span className="vc-badge" data-t="ok">Khả dụng</span>
                <span className="vc-meta">đến {o.expires}</span>
              </div>
            </span>
          </div>
          <div className="vc-ticket-cut"><span className="vc-ticket-dash" /></div>
          <div className="vc-ticket-bot">
            <span className="vc-ticket-code">{i ? "GVN-9X2B" : "PNJ-4K7M"}</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: "var(--brand)" }}>Xuất trình</span>
          </div>
        </div>)}
      </div>
      <h2 className="vc-section">Sắp hết hạn trong 30 ngày</h2>
      <div className="vc-fan" style={{ paddingBottom: "var(--vp-space-section-heading-inset)" }}>
        <div className="vc-ticket" style={{ opacity: .62 }}>
          <div className="vc-ticket-top">
            <span className="vc-ticket-art"><img src={`${IMG}/brand-vinpearl.png`} alt="" style={{ objectFit: "contain", padding: "var(--vp-space-inline-md)" }} /></span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className="vc-meta">Vinpearl</span>
              <div style={{ fontSize: 16, lineHeight: "21px", fontWeight: 700, marginTop: "var(--vp-space-detail-gap)" }}>Ưu đãi nghỉ dưỡng Vinpearl</div>
              <div style={{ marginTop: "var(--vp-space-stack-sm)" }}><span className="vc-badge" data-t="warn">Còn 6 ngày</span></div>
            </span>
          </div>
          <div className="vc-ticket-cut"><span className="vc-ticket-dash" /></div>
          <div className="vc-ticket-bot">
            <span className="vc-ticket-code">VPL-2M8K</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: "var(--brand)" }}>Xuất trình</span>
          </div>
        </div>
      </div>
    </div>
    <Ind />
  </div>
}

/* ══ V07 · Xuất trình voucher — vé lớn trọn màn ═══════════════════ */
export function TicketFull() {
  const o = offers[0]
  return <div className="vc vc-plain">
    <Status />
    <div className="vc-nav">
      <span className="vc-nav-b"><ChevronLeft size={19} /></span>
      <span className="vc-nav-t">{iaTitle("V07")}</span>
      <span className="vc-nav-b"><Share2 size={17} /></span>
    </div>
    <div className="vc-scroll">
      <div className="vc-bigticket">
        <div className="vc-bigticket-img"><img src={`${IMG}/flash-voucher.png`} alt="" /></div>
        <div className="vc-bigticket-b">
          <span className="vc-meta">{o.brand}</span>
          <h2 style={{ fontSize: 21, lineHeight: "27px", fontWeight: 700, letterSpacing: "-.5px", marginTop: "var(--vp-space-detail-gap)" }}>{o.title}</h2>
          <div style={{ display: "flex", gap: "var(--vp-space-stack-xl)", marginTop: "var(--vp-space-item-content-gap)" }}>
            <span><div className="vc-meta">Trị giá</div><div style={{ fontSize: 16, fontWeight: 700 }}>{vnd(o.worth)} ₫</div></span>
            <span><div className="vc-meta">Hạn dùng</div><div style={{ fontSize: 16, fontWeight: 700 }}>{o.expires}</div></span>
          </div>
        </div>
        <div className="vc-ticket-cut" style={{ marginTop: "var(--vp-space-stack-lg)" }}><span className="vc-ticket-dash" /></div>
        <div className="vc-bigticket-qr">
          <img src={`${IMG}/member-qr.png`} alt="Mã voucher" />
          <span className="vc-ticket-code" style={{ fontSize: 17 }}>PNJ-4K7M-2810</span>
          <span className="vc-meta">Đưa mã này cho nhân viên quầy</span>
        </div>
      </div>
      <p className="vc-meta" style={{ padding: "var(--vp-space-card-padding) var(--vp-space-section-heading-inset) var(--vp-space-section-gap)", textAlign: "center" }}>
        Voucher chỉ tính là đã dùng sau khi đối tác xác nhận. Mở mã không tự trừ.
      </p>
    </div>
    <div className="vc-bottom"><span className="vc-btn vc-btn-2">Làm mới mã</span></div>
    <Ind />
  </div>
}

/* ══ E02 · Chi tiết sự kiện — chữ nằm trên ảnh ════════════════════ */
export function EventEditorial() {
  const e = events[0]
  return <div className="vc vc-plain">
    <div className="vc-ed">
      <img src={`${IMG}/event-poster.png`} alt="" />
      <span className="vc-ed-veil" />
      <span className="vc-float" style={{ top: 54 }}><ChevronLeft size={19} /></span>
      <div className="vc-ed-b">
        <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", opacity: .86 }}>{e.status}</span>
        <h2 style={{ marginTop: "var(--vp-space-detail-stack)" }}>{e.title}</h2>
        <p style={{ fontSize: 15, opacity: .86, marginTop: "var(--vp-space-detail-stack)" }}>{e.line}</p>
      </div>
    </div>
    <div className="vc-scroll">
      <div className="vc-sheet-up" style={{ position: "relative" }}>
        <span className="vc-ed-date"><b>28</b><span>TH6</span></span>
        <div style={{ padding: "var(--vp-space-stack-xs) var(--vp-space-card-padding) 0", display: "flex", flexDirection: "column", gap: "var(--vp-space-stack-md)" }}>
          <div style={{ display: "flex", gap: "var(--vp-space-item-gap-compact)", alignItems: "center" }}>
            <Calendar size={19} style={{ color: "var(--brand)" }} /><span style={{ fontSize: 16 }}>{e.at}</span>
          </div>
          <div style={{ display: "flex", gap: "var(--vp-space-item-gap-compact)", alignItems: "center" }}>
            <MapPin size={19} style={{ color: "var(--brand)" }} /><span style={{ fontSize: 16 }}>{e.place}</span>
          </div>
        </div>
        <h2 className="vc-section">Hạng vé</h2>
        <div className="vc-fan" style={{ paddingBottom: "var(--vp-space-section-gap)" }}>
          {[["Standard", 500, "Còn vé"], ["VIP", 1000, "Sắp hết"]].map(([n, p, s], i) =>
            <div key={String(n)} className="vc-ticket" style={{ zIndex: 10 - i }}>
              <div className="vc-ticket-top" style={{ paddingBottom: "var(--vp-space-card-padding-compact)" }}>
                <span style={{ flex: 1 }}>
                  <div style={{ fontSize: 17, fontWeight: 700 }}>{String(n)}</div>
                  <div className="vc-meta" style={{ marginTop: "var(--vp-space-detail-gap)" }}>Khu vực {String(n) === "VIP" ? "sát sân khấu" : "thường"}</div>
                </span>
                <span style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: "var(--brand)" }}>{vnd(Number(p))}</div>
                  <div className="vc-meta">VPoint</div>
                </span>
              </div>
              <div className="vc-ticket-cut"><span className="vc-ticket-dash" /></div>
              <div className="vc-ticket-bot">
                <span className="vc-badge" data-t={String(s) === "Còn vé" ? "ok" : "warn"}>{String(s)}</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: "var(--brand)" }}>Chọn</span>
              </div>
            </div>)}
        </div>
      </div>
    </div>
    <div className="vc-bottom">
      <div style={{ flex: 1 }}><div className="vc-meta">Từ</div><div style={{ fontSize: 17, fontWeight: 700 }}>{vp(e.from)}</div></div>
      <span className="vc-btn vc-btn-1" style={{ flex: "0 0 170px" }}>Chọn vé</span>
    </div>
    <Ind />
  </div>
}

/* ══ G03 · Danh sách nhiệm vụ — đường tiến trình ══════════════════ */
export function MissionPath() {
  const steps = [
    { n: "✓", s: "done", t: "Đăng nhập 3 ngày liên tiếp", d: "Hoàn thành 02/10", prize: "50 VPoint" },
    { n: "2", s: "now", t: "Đổi voucher đầu tiên trong tháng", d: "Còn 6 ngày", prize: "200 VPoint" },
    { n: "3", s: "", t: "Tham dự một sự kiện VinClub", d: "Mở sau khi xong bước 2", prize: "500 VPoint" },
    { n: "4", s: "", t: "Giới thiệu một người bạn", d: "Mở sau khi xong bước 3", prize: "Voucher 100K" },
  ]
  return <div className="vc vc-plain">
    <Status />
    <div className="vc-nav">
      <span className="vc-nav-b"><ChevronLeft size={19} /></span>
      <span className="vc-nav-t">{iaTitle("G03")}</span>
      <span style={{ width: 36 }} />
    </div>
    <div className="vc-scroll">
      <div style={{ padding: "0 var(--vp-space-card-padding) var(--vp-space-card-padding-spacious)" }}>
        <div className="vc-b" data-t="brand" style={{ flexDirection: "row", alignItems: "center", gap: "var(--vp-space-item-gap)" }}>
          <Ring pct={25} label="1/4" sub="chặng" />
          <span style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Chặng tháng 10</div>
            <div className="vc-b-lab" style={{ marginTop: "var(--vp-space-stack-xs)" }}>Xong cả chặng nhận thêm 500 VPoint</div>
          </span>
        </div>
      </div>
      <div className="vc-path" style={{ paddingBottom: "var(--vp-space-section-heading-inset)" }}>
        {steps.map((st, i) => <div key={st.t} className="vc-step">
          <span className="vc-step-rail">
            <span className="vc-step-dot" data-on={st.s}>{st.s === "done" ? <Check size={17} strokeWidth={3} /> : st.n}</span>
            {i < steps.length - 1 && <span className="vc-step-line" data-on={String(st.s === "done")} />}
          </span>
          <span className="vc-step-b">
            <b>{st.t}</b>
            <span className="vc-meta">{st.d}</span>
            <span className="vc-step-prize">
              <Gift size={18} style={{ color: st.s ? "var(--brand)" : "var(--fg3)" }} />
              <span style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{st.prize}</span>
              {st.s === "done"
                ? <span className="vc-badge" data-t="ok">Đã nhận</span>
                : st.s === "now" ? <span className="vc-badge" data-t="warn">Đang làm</span>
                : <Lock size={15} color="var(--vp-color-component-vinclub-gallery-muted-icon)" />}
            </span>
          </span>
        </div>)}
      </div>
    </div>
    <Ind />
  </div>
}

/* ══ M06 · So sánh / lịch sử hạng — thẻ xếp lớp ═══════════════════ */
export function TierLayers() {
  return <div className="vc vc-plain">
    <Status />
    <div className="vc-nav">
      <span className="vc-nav-b"><ChevronLeft size={19} /></span>
      <span className="vc-nav-t">{iaTitle("M06")}</span>
      <span style={{ width: 36 }} />
    </div>
    <div className="vc-scroll">
      <div className="vc-layers" style={{ paddingTop: "var(--vp-space-stack-sm)" }}>
        <div className="vc-layer" data-i="2">
          <div className="vc-layer-row"><b style={{ fontSize: 15 }}>DIAMOND</b><span className="vc-layer-lock"><Lock size={13} />7.000 điểm</span></div>
        </div>
        <div className="vc-layer" data-i="1">
          <div className="vc-layer-row"><b style={{ fontSize: 15 }}>PLATINUM</b><span className="vc-layer-lock"><Lock size={13} />3.500 điểm</span></div>
        </div>
        <div className="vc-layer" data-i="0">
          <div className="vc-layer-row">
            <span><div style={{ fontSize: 13, opacity: .76 }}>Hạng của bạn</div><b style={{ fontSize: 28, letterSpacing: "-.6px" }}>GOLD</b></span>
            <Crown size={28} />
          </div>
          <div className="vc-track" style={{ width: "100%", margin: "var(--vp-space-stack-lg) 0 0" }}><i style={{ width: "32%" }} /></div>
          <div style={{ fontSize: 13, opacity: .78, marginTop: "var(--vp-space-stack-sm)" }}>
            {vnd(member.tierPoints)} / {vnd(member.tierCeiling)} điểm · còn {vnd(member.tierCeiling - member.tierPoints)} để lên PLATINUM
          </div>
        </div>
      </div>
      <h2 className="vc-section">Khác nhau ở đâu</h2>
      <div style={{ padding: "0 var(--vp-space-card-padding)" }}>
        <div className="vc-card">
          {[["Ưu đãi riêng", "GOLD 50%", "PLATINUM 70%"],
            ["Suất vé ưu tiên", "24 giờ", "72 giờ"],
            ["Tỷ lệ tích điểm", "x1.5", "x2"],
            ["Phản hồi hỗ trợ", "4 giờ", "1 giờ"]].map(([k, a, b], i) =>
            <div key={k} className="vc-row" style={{ minHeight: 58, gap: "var(--vp-space-inline-md)" }}>
              <span style={{ flex: 1, fontSize: 15, color: "var(--fg2)" }}>{k}</span>
              <span style={{ width: 86, textAlign: "right", fontSize: 15, fontWeight: 700 }}>{a}</span>
              <span style={{ width: 86, textAlign: "right", fontSize: 15, fontWeight: 700, color: "var(--brand)" }}>{b}</span>
            </div>)}
        </div>
      </div>
      <div style={{ height: 28 }} />
    </div>
    <Ind />
  </div>
}

export const CREATIVE = [
  { id: "S01", name: iaTitle("S01"), kind: "bento · ô to nhỏ + vòng tiến trình", el: <HomeBento /> },
  { id: "V05", name: iaTitle("V05"), kind: "hình vé thật, chồng lệch", el: <WalletTickets /> },
  { id: "V07", name: iaTitle("V07"), kind: "vé lớn trọn màn", el: <TicketFull /> },
  { id: "E02", name: iaTitle("E02"), kind: "chữ trên ảnh + vé chọn", el: <EventEditorial /> },
  { id: "G03", name: iaTitle("G03"), kind: "đường tiến trình", el: <MissionPath /> },
  { id: "M06", name: iaTitle("M06"), kind: "thẻ xếp lớp", el: <TierLayers /> },
]
