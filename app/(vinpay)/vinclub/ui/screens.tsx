"use client"

/*
 * Các dạng layout khác nhau — mỗi màn một kiểu bố cục, không phải màn nào cũng danh sách hàng.
 * Mã và tên màn theo IA v1.1 (app/vinclub/ia/model.ts). Dữ liệu từ ./data (demo).
 */

import * as React from "react"
import {
  ArrowDownLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, Clock, Coins, Crown,
  MapPin, Percent, QrCode, Search, Ticket, Trophy,
} from "lucide-react"
import { events, ledger, member, offers, vnd, vp } from "./data"
import { iaTitle } from "./registry"

const IMG = "/vinclub/dls"

function Nav({ title, trailing }: { title?: string; trailing?: React.ReactNode }) {
  return <div className="vc-nav">
    <span className="vc-nav-b"><ChevronLeft size={19} /></span>
    <span className="vc-nav-t">{title}</span>
    {trailing ?? <span style={{ width: 36 }} />}
  </div>
}

function Ind() { return <div className="vc-ind"><span /></div> }

/* ══ V01 · Danh mục ưu đãi — thẻ ảnh, không phải hàng ══════════════ */
export function Catalogue() {
  const [chip, setChip] = React.useState(0)
  const filters = ["Tất cả", "Đủ điều kiện", "Sắp hết hạn", "Ẩm thực", "Nghỉ dưỡng"]
  const hero = offers[0]
  return <div className="vc vc-plain">
    <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
    <h1 className="vc-h1">{iaTitle("V01")}</h1>
    <div className="vc-chips">
      {filters.map((f, i) => <button key={f} data-on={String(i === chip)} onClick={() => setChip(i)}>{f}</button>)}
    </div>
    <div className="vc-scroll">
      <div style={{ padding: "0 var(--vp-space-card-padding)" }}>
        <div className="vc-promo">
          <div className="vc-promo-img">
            <img src={`${IMG}/flash-voucher.png`} alt="" />
            <span className="vc-promo-tag">Member Day · còn 01:59</span>
          </div>
          <div className="vc-promo-b">
            <span className="vc-meta">{hero.brand} · trị giá {vnd(hero.worth)} ₫</span>
            <h3>{hero.title}</h3>
            <div className="vc-promo-foot">
              <span className="vc-price">{vp(hero.price)}</span>
              <span className="vc-badge" data-t="ok">Còn {hero.left} lượt</span>
            </div>
          </div>
        </div>
      </div>
      <h2 className="vc-section">Theo thương hiệu</h2>
      <div className="vc-grid">
        {[["vinpearl", "Vinpearl", "Nghỉ dưỡng"], ["vinfast", "VinFast", "Di chuyển"], ["vinmec", "Vinmec", "Sức khoẻ"], ["vincom", "Vincom", "Mua sắm"]]
          .map(([id, name, cat]) => <div key={id} className="vc-tile">
            <div className="vc-tile-img"><img src={`${IMG}/brand-${id}.png`} alt="" style={{ objectFit: "contain", padding: "var(--vp-space-card-padding-compact)" }} /></div>
            <div className="vc-tile-b"><b>{name}</b><span className="vc-meta">{cat}</span></div>
          </div>)}
      </div>
      <h2 className="vc-section">Sắp hết hạn<a>Xem tất cả</a></h2>
      <div className="vc-stack" style={{ paddingBottom: "var(--vp-space-section-heading-inset)" }}>
        {offers.slice(1).map(o => <div key={o.id} className="vc-promo">
          <div className="vc-promo-b" style={{ paddingTop: "var(--vp-space-card-padding)" }}>
            <span className="vc-meta">{o.brand} · hết hạn {o.expires}</span>
            <h3>{o.title}</h3>
            <div className="vc-promo-foot">
              <span className="vc-price">{vp(o.price)}</span>
              {o.left === 0
                ? <span className="vc-badge" data-t="warn">Hết lượt</span>
                : <span className="vc-badge">Còn {o.left} lượt</span>}
            </div>
          </div>
        </div>)}
      </div>
    </div>
    <Ind />
  </div>
}

/* ══ V02 · Chi tiết & điều kiện — ảnh tràn mép + thanh đáy ghim ════ */
export function OfferDetail() {
  const o = offers[0]
  return <div className="vc vc-plain">
    <div className="vc-hero-img">
      <img src={`${IMG}/banner.png`} alt="" />
      <span className="vc-float"><ChevronLeft size={19} /></span>
    </div>
    <div className="vc-scroll">
      <div className="vc-sheet-up">
        <div style={{ padding: "0 var(--vp-space-card-padding) var(--vp-space-stack-xs)" }}>
          <span className="vc-meta">{o.brand} · hết hạn {o.expires}</span>
          <h2 style={{ fontSize: 24, lineHeight: "30px", fontWeight: 700, letterSpacing: "-.6px", marginTop: "var(--vp-space-detail-stack)" }}>{o.title}</h2>
          <div style={{ display: "flex", alignItems: "baseline", gap: "var(--vp-space-item-gap-compact)", marginTop: "var(--vp-space-stack-md)" }}>
            <span style={{ fontSize: 28, fontWeight: 700, color: "var(--brand)", letterSpacing: "-.8px" }}>{vp(o.price)}</span>
            <span className="vc-meta" style={{ textDecoration: "line-through" }}>{vnd(o.worth)} ₫</span>
          </div>
        </div>
        <h2 className="vc-section">Điều kiện áp dụng</h2>
        <div className="vc-stack">
          <div className="vc-card">
            <div className="vc-kv"><span>Đối tượng</span><span>Hội viên hạng {o.tier}</span></div>
            <div className="vc-kv"><span>Số lượt còn lại</span><span>{o.left} lượt</span></div>
            <div className="vc-kv"><span>Nơi dùng</span><span>Toàn hệ thống {o.brand}</span></div>
            <div className="vc-kv"><span>Hoàn, huỷ</span><span>Không hoàn sau khi đổi</span></div>
          </div>
        </div>
        <h2 className="vc-section">Cách dùng</h2>
        <div className="vc-stack" style={{ paddingBottom: "var(--vp-space-section-gap)" }}>
          <div className="vc-card">
            {[["Đổi để sở hữu voucher", "Trừ VPoint ngay khi xác nhận"],
              ["Xuất trình mã tại quầy", "Mã nằm trong Voucher của tôi"],
              ["Đối tác xác nhận", "Voucher chỉ tính là đã dùng sau bước này"]]
              .map(([t, s], i) => <div key={t} className="vc-row" style={{ minHeight: 64 }}>
                <span className="vc-row-ico" style={{ fontWeight: 700 }}>{i + 1}</span>
                <span className="vc-row-main"><span className="vc-row-t">{t}</span><span className="vc-meta">{s}</span></span>
              </div>)}
          </div>
        </div>
      </div>
    </div>
    <div className="vc-bottom">
      <div style={{ flex: 1 }}>
        <div className="vc-meta">Số dư của bạn</div>
        <div style={{ fontSize: 17, fontWeight: 700 }}>{vp(member.points)}</div>
      </div>
      <span className="vc-btn vc-btn-1" style={{ flex: "0 0 180px" }}>Đổi voucher</span>
    </div>
    <Ind />
  </div>
}

/* ══ V03 · Xác nhận nhận / đổi — giữa màn ═════════════════════════ */
export function Confirm() {
  const o = offers[0]
  return <div className="vc vc-plain">
    <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
    <Nav title={iaTitle("V03")} />
    <div className="vc-center" style={{ flex: "0 0 auto", padding: "var(--vp-space-card-padding-spacious) var(--vp-space-section-heading-inset) var(--vp-space-section-gap)" }}>
      <span className="vc-mark"><Ticket size={36} /></span>
      <p className="vc-sub">Đổi voucher {o.brand}</p>
      <p className="vc-amount">{vnd(o.price)}<span style={{ fontSize: 19, fontWeight: 600 }}> VPoint</span></p>
    </div>
    <div className="vc-stack">
      <div className="vc-card">
        <div className="vc-kv"><span>Số dư hiện tại</span><span>{vp(member.points)}</span></div>
        <div className="vc-kv"><span>Trừ khi đổi</span><span style={{ color: "var(--brand)" }}>− {vp(o.price)}</span></div>
        <div className="vc-kv"><span>Còn lại sau khi đổi</span><span>{vp(member.points - o.price)}</span></div>
      </div>
      <div className="vc-card">
        <div className="vc-kv"><span>Hạn dùng voucher</span><span>{o.expires}</span></div>
        <div className="vc-kv"><span>Hoàn, huỷ</span><span>Không hoàn</span></div>
      </div>
    </div>
    <p className="vc-meta" style={{ padding: "var(--vp-space-card-padding) var(--vp-space-card-padding) 0" }}>
      Điều kiện và số lượt được kiểm lại khi bấm xác nhận. Bấm lại không tạo giao dịch mới.
    </p>
    <div style={{ flex: 1 }} />
    <div className="vc-bottom"><span className="vc-btn vc-btn-1">Xác nhận đổi</span></div>
    <Ind />
  </div>
}

/* ══ V04 · Kết quả nhận / đổi — màn trạng thái ════════════════════ */
export function Result() {
  const o = offers[0]
  return <div className="vc vc-plain">
    <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
    <Nav trailing={<span className="vc-nav-b"><ChevronRight size={19} /></span>} />
    <div className="vc-center">
      <span className="vc-mark" data-t="ok"><Check size={40} strokeWidth={2.6} /></span>
      <p className="vc-big">Đã cấp voucher</p>
      <p className="vc-sub" style={{ marginTop: "var(--vp-space-stack-xs)" }}>
        Voucher nằm trong ví chung. Lần sử dụng do đối tác xác nhận, không tự trừ khi mở mã.
      </p>
      <div className="vc-card" style={{ width: "100%", marginTop: "var(--vp-space-stack-xl)", textAlign: "left" }}>
        <div className="vc-kv"><span>Voucher</span><span>{o.brand}</span></div>
        <div className="vc-kv"><span>Đã trừ</span><span>{vp(o.price)}</span></div>
        <div className="vc-kv"><span>Số dư còn lại</span><span>{vp(member.points - o.price)}</span></div>
        <div className="vc-kv"><span>Mã giao dịch</span><span>#2</span></div>
      </div>
    </div>
    <div className="vc-bottom" style={{ flexDirection: "column", gap: "var(--vp-space-stack-sm)" }}>
      <span className="vc-btn vc-btn-1">Mở voucher của tôi</span>
      <span className="vc-btn vc-btn-2">Tiếp tục khám phá</span>
    </div>
    <Ind />
  </div>
}

/* ══ S03 · VPoint & lịch sử — biểu đồ ═════════════════════════════ */
export function Points() {
  const [seg, setSeg] = React.useState(1)
  const bars = [34, 58, 26, 72, 44, 96, 52]
  const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]
  return <div className="vc vc-plain">
    <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
    <Nav title={iaTitle("S03")} />
    <div className="vc-scroll">
      <div style={{ padding: "var(--vp-space-detail-stack) var(--vp-space-card-padding) 0" }}>
        <p className="vc-sub">Khả dụng</p>
        <p className="vc-amount" style={{ marginTop: "var(--vp-space-detail-gap)" }}>{vnd(member.points)}<span style={{ fontSize: 19, fontWeight: 600 }}> VPoint</span></p>
        <p className="vc-meta" style={{ marginTop: "var(--vp-space-stack-xs)" }}>Đang giữ 300 · chờ ghi có 200</p>
      </div>
      <div style={{ display: "flex", paddingTop: "var(--vp-space-card-padding)" }}>
        <div className="vc-seg">
          {["Tuần", "Tháng", "Năm"].map((s, i) =>
            <button key={s} data-on={String(i === seg)} onClick={() => setSeg(i)}>{s}</button>)}
        </div>
      </div>
      <div className="vc-chart">{bars.map((h, i) => <span key={i} className="vc-bar" data-on={String(i === 5)} style={{ height: `${h}%` }} />)}</div>
      <div className="vc-chart-x">{days.map(d => <span key={d}>{d}</span>)}</div>
      <h2 className="vc-section">Gần đây<a>Bộ lọc</a></h2>
      <div className="vc-stack" style={{ paddingBottom: "var(--vp-space-section-heading-inset)" }}>
        <div className="vc-card">
          {ledger.map(t => <div key={t.id} className="vc-row">
            <span className="vc-row-ico">{t.delta > 0 ? <ArrowDownLeft size={19} /> : <ArrowUpRight size={19} />}</span>
            <span className="vc-row-main">
              <span className="vc-row-t">{t.title}</span>
              <span className="vc-meta">{t.at} · {t.ref}</span>
            </span>
            <span className="vc-row-r">
              <span className="vc-row-v" style={{ color: t.delta > 0 ? "var(--ok)" : "var(--fg)" }}>
                {t.delta > 0 ? "+" : "−"}{vnd(Math.abs(t.delta))}
              </span>
              {t.state !== "Thành công" && <span className="vc-badge" data-t={t.state === "Đã ghi có" ? "ok" : "warn"}>{t.state}</span>}
            </span>
          </div>)}
        </div>
      </div>
    </div>
    <Ind />
  </div>
}

/* ══ M03 · Hạng hiện tại — thẻ hạng + lưới quyền lợi ══════════════ */
export function Tier() {
  const pct = Math.round((member.tierPoints - member.tierFloor) / (member.tierCeiling - member.tierFloor) * 100)
  return <div className="vc vc-plain">
    <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
    <Nav title={iaTitle("M03")} />
    <div className="vc-scroll">
      <div className="vc-tier">
        <div className="vc-tier-top">
          <div><small>Hạng hội viên</small><b style={{ display: "block", marginTop: "var(--vp-space-detail-gap)" }}>{member.tier}</b></div>
          <Crown size={30} />
        </div>
        <div>
          <div className="vc-track" style={{ width: "100%", margin: 0 }}><i style={{ width: `${pct}%` }} /></div>
          <small style={{ display: "block", marginTop: "var(--vp-space-stack-sm)" }}>
            Còn {vp(member.tierCeiling - member.tierPoints)} để lên {member.nextTier}
          </small>
        </div>
        <div style={{ display: "flex", gap: "var(--vp-space-item-gap-compact)", borderTop: "1px solid var(--vp-color-component-vinclub-gallery-edge)", paddingTop: "var(--vp-space-surface-inline-inset)" }}>
          <div style={{ flex: 1 }}><small>Kỳ xét đến</small><div style={{ fontSize: 15, fontWeight: 600 }}>{member.periodEnds}</div></div>
          <div style={{ flex: 1 }}><small>Điểm xét hạng</small><div style={{ fontSize: 15, fontWeight: 600 }}>{vnd(member.tierPoints)}</div></div>
        </div>
      </div>
      <h2 className="vc-section">Quyền lợi đang hưởng</h2>
      <div className="vc-benefit">
        {[[<Percent key="a" size={21} />, "Giảm tới 50%", "Ưu đãi riêng hạng GOLD"],
          [<Ticket key="b" size={21} />, "Suất vé ưu tiên", "Mua trước 24 giờ"],
          [<Coins key="c" size={21} />, "Tích điểm x1.5", "Trên mọi giao dịch"],
          [<Clock key="d" size={21} />, "Hỗ trợ ưu tiên", "Phản hồi trong 4 giờ"]]
          .map(([ic, t, s]) => <div key={String(t)}>
            <span style={{ color: "var(--brand)" }}>{ic}</span>
            <b>{t}</b><span className="vc-meta">{s}</span>
          </div>)}
      </div>
      <h2 className="vc-section">Tư cách và hồ sơ</h2>
      <div className="vc-stack" style={{ paddingBottom: "var(--vp-space-section-heading-inset)" }}>
        <div className="vc-card">
          {[["Xác minh nhân viên", "Chưa liên kết nguồn nhân sự", "Cần làm"],
            ["Điều kiện xét hạng", "Chỉ số và ngưỡng của kỳ này", ""],
            ["Lịch sử hạng", "Thay đổi, hiệu lực và lý do", ""]]
            .map(([t, s, badge]) => <div key={t} className="vc-row" style={{ minHeight: 64 }}>
              <span className="vc-row-main"><span className="vc-row-t">{t}</span><span className="vc-meta">{s}</span></span>
              {badge ? <span className="vc-badge" data-t="warn">{badge}</span> : <ChevronRight size={18} color="var(--vp-color-component-vinclub-gallery-muted-icon)" />}
            </div>)}
        </div>
      </div>
    </div>
    <Ind />
  </div>
}

/* ══ S09 · Mã của tôi — mã lớn, chuyển loại ═══════════════════════ */
export function MyCode() {
  const [tab, setTab] = React.useState(0)
  return <div className="vc vc-plain">
    <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
    <Nav title={iaTitle("S09")} trailing={<span className="vc-nav-b"><Search size={18} /></span>} />
    <div className="vc-chips" style={{ paddingBottom: "var(--vp-space-card-padding)" }}>
      {["Thẻ hội viên", "Voucher", "Vé sự kiện"].map((t, i) =>
        <button key={t} data-on={String(i === tab)} onClick={() => setTab(i)}>{t}</button>)}
    </div>
    <div className="vc-qr">
      <div className="vc-qr-card">
        <img src={`${IMG}/member-qr.png`} alt="Mã hội viên" />
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 17, fontWeight: 700 }}>{member.name}</div>
          <div className="vc-meta" style={{ marginTop: "var(--vp-space-detail-gap)" }}>Hạng {member.tier} · hiệu lực đến {member.periodEnds}</div>
        </div>
        <img src={`${IMG}/member-barcode.png`} alt="" style={{ width: "100%", height: 46, objectFit: "contain" }} />
      </div>
      <div className="vc-dots"><i data-on="true" /><i /><i /></div>
    </div>
    <div style={{ flex: 1 }} />
    <p className="vc-meta" style={{ padding: "0 var(--vp-space-section-heading-inset) var(--vp-space-surface-inline-inset)", textAlign: "center" }}>
      Xuất trình mã này tại quầy. Mã hội viên không thay cho mã voucher hoặc vé sự kiện.
    </p>
    <div className="vc-bottom"><span className="vc-btn vc-btn-2"><QrCode size={19} />Quét mã khác</span></div>
    <Ind />
  </div>
}

/* ══ E01 · Danh sách sự kiện — poster cuộn ngang ══════════════════ */
export function EventList() {
  return <div className="vc vc-plain">
    <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
    <h1 className="vc-h1">{iaTitle("E01")}</h1>
    <div className="vc-chips">
      {["Sắp diễn ra", "Đang mở bán", "Miễn phí", "Hồ Chí Minh"].map((f, i) =>
        <button key={f} data-on={String(i === 0)}>{f}</button>)}
    </div>
    <div className="vc-scroll">
      <h2 className="vc-section" style={{ paddingTop: 0 }}>Nổi bật<a>Tất cả</a></h2>
      <div className="vc-rail">
        {events.map(e => <div key={e.id} className="vc-poster">
          <div className="vc-poster-img"><img src={`${IMG}/${e.id === "8wonder" ? "event-poster.png" : "news-feature.png"}`} alt="" /></div>
          <div className="vc-poster-b">
            <b>{e.title}</b>
            <span className="vc-meta">{e.at}</span>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "var(--vp-space-stack-xs)" }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: "var(--brand)" }}>
                {e.from ? `${vnd(e.from)}–${vnd(e.to)}` : "Miễn phí"}
              </span>
              <span className="vc-badge" data-t="ok">{e.status}</span>
            </div>
          </div>
        </div>)}
      </div>
      <h2 className="vc-section">Tháng 6, 2026</h2>
      <div className="vc-stack" style={{ paddingBottom: "var(--vp-space-section-heading-inset)" }}>
        <div className="vc-card">
          {[["28", "8Wonder Winter Festival", "14:00 · Hồ Chí Minh"],
            ["30", "Đêm nhạc Vinpearl Summer", "19:30 · Nha Trang"]]
            .map(([d, t, s]) => <div key={t} className="vc-row">
              <span className="vc-row-ico" style={{ flexDirection: "column", gap: 0, color: "var(--brand)" }}>
                <b style={{ fontSize: 17, lineHeight: "19px", fontWeight: 700 }}>{d}</b>
                <span style={{ fontSize: 10 }}>TH6</span>
              </span>
              <span className="vc-row-main"><span className="vc-row-t">{t}</span><span className="vc-meta">{s}</span></span>
              <ChevronRight size={18} color="var(--vp-color-component-vinclub-gallery-muted-icon)" />
            </div>)}
        </div>
      </div>
    </div>
    <Ind />
  </div>
}

/* ══ V05 · Ví voucher — trạng thái trống ══════════════════════════ */
export function WalletEmpty() {
  return <div className="vc vc-plain">
    <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
    <h1 className="vc-h1">{iaTitle("V05")}</h1>
    <div className="vc-chips">
      {["Khả dụng", "Đã dùng", "Hết hạn", "Đã hoàn"].map((f, i) =>
        <button key={f} data-on={String(i === 0)}>{f}</button>)}
    </div>
    <div className="vc-empty">
      <span><Ticket size={32} /></span>
      <p className="vc-big">Chưa có voucher nào</p>
      <p className="vc-sub">Voucher bạn đổi hoặc nhận từ thử thách sẽ nằm ở đây.</p>
    </div>
    <div className="vc-bottom" style={{ flexDirection: "column", gap: "var(--vp-space-stack-sm)" }}>
      <span className="vc-btn vc-btn-1">Khám phá ưu đãi</span>
      <span className="vc-btn vc-btn-2"><Trophy size={19} />Xem thử thách</span>
    </div>
    <Ind />
  </div>
}

export const LAYOUTS = [
  { id: "S01", name: iaTitle("S01"), kind: "mảng đầu màn + thẻ" },
  { id: "V01", name: iaTitle("V01"), kind: "thẻ ảnh + lưới", el: <Catalogue /> },
  { id: "V02", name: iaTitle("V02"), kind: "ảnh tràn mép + đáy ghim", el: <OfferDetail /> },
  { id: "V03", name: iaTitle("V03"), kind: "giữa màn + bảng kê", el: <Confirm /> },
  { id: "V04", name: iaTitle("V04"), kind: "màn trạng thái", el: <Result /> },
  { id: "S03", name: iaTitle("S03"), kind: "biểu đồ", el: <Points /> },
  { id: "M03", name: iaTitle("M03"), kind: "thẻ hạng + lưới quyền lợi", el: <Tier /> },
  { id: "S09", name: iaTitle("S09"), kind: "mã lớn", el: <MyCode /> },
  { id: "E01", name: iaTitle("E01"), kind: "poster cuộn ngang", el: <EventList /> },
  { id: "V05", name: iaTitle("V05"), kind: "trạng thái trống", el: <WalletEmpty /> },
]
