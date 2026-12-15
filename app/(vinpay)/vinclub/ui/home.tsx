"use client"

/*
 * S01 Trang chủ — IA v1.1, state "Có dữ liệu".
 * Bố cục bám màn Revolut home-blue-accounts (48b789cf): search row → hero giữa
 * → pill → tiến trình → thẻ hàng → "Xem tất cả" trong thẻ → tab bar.
 * Bỏ vành nút tròn của bản gốc: 4 lối tắt đó trùng đúng các tab đã có.
 * Khác bản gốc ở hai chỗ có chủ ý: nền sơn mài đặc thay gradient, và nền kem thay nền đen.
 */

import { Bell, Coins, Crown, Gift, QrCode, Search, ShieldCheck, Ticket, Trophy, UserRound } from "lucide-react"
import { member, offers, events, todos, vnd, vp } from "./data"

const TABS: [string, string, React.ReactNode][] = [
  ["S01", "Trang chủ", <Coins key="a" size={20} />],
  ["V01", "Ưu đãi", <Ticket key="b" size={20} />],
  ["S07", "Quét QR", <QrCode key="c" size={20} />],
  ["G01", "Thử thách", <Trophy key="d" size={20} />],
  ["M03", "Hội viên", <Crown key="e" size={20} />],
]

const TODO_ICON: Record<string, React.ReactNode> = {
  mission: <Trophy size={21} />, reward: <Gift size={21} />, verify: <ShieldCheck size={21} />,
}

function Row({ icon, title, sub, value, note, badge }: {
  icon: React.ReactNode; title: string; sub?: string
  value?: string; note?: string; badge?: { t: string; tone?: "ok" | "warn" }
}) {
  return <div className="vc-row">
    <span className="vc-row-ico">{icon}</span>
    <span className="vc-row-main">
      <span className="vc-row-t">{title}</span>
      {sub && <span className="vc-meta">{sub}</span>}
    </span>
    <span className="vc-row-r">
      {value && <span className="vc-row-v">{value}</span>}
      {badge && <span className="vc-badge" data-t={badge.tone}>{badge.t}</span>}
      {note && <span className="vc-meta">{note}</span>}
    </span>
  </div>
}

export function Home() {
  const pct = Math.round((member.tierPoints - member.tierFloor) / (member.tierCeiling - member.tierFloor) * 100)
  const toNext = member.tierCeiling - member.tierPoints

  return <div className="vc">
    <div className="vc-top">
      <div className="vc-status"><span>9:41</span><span style={{ letterSpacing: 2, fontSize: 13 }}>▮▮▮</span></div>
      <div className="vc-searchrow">
        <span className="vc-avatar"><UserRound size={19} /></span>
        <span className="vc-search"><Search size={17} />Tìm ưu đãi, sự kiện</span>
        <span className="vc-round"><Bell size={17} /></span>
      </div>
      <div className="vc-hero">
        <p className="vc-hero-label">{member.name} · hạng {member.tier}</p>
        <p className="vc-hero-amt">{vnd(member.points)}<small>VPoint</small></p>
        <span className="vc-hero-pill"><Crown size={17} />Quyền lợi hạng {member.tier}</span>
        <div className="vc-track"><i style={{ width: `${pct}%` }} /></div>
        <p className="vc-track-note">Còn {vp(toNext)} để lên {member.nextTier} · kỳ xét đến {member.periodEnds}</p>
      </div>
    </div>

    <div className="vc-scroll">
      <h2 className="vc-section" style={{ paddingTop: "var(--vp-space-card-padding-spacious)" }}>Việc cần làm<a>Thử thách</a></h2>
      <div className="vc-stack">
        <div className="vc-card">
          {todos.map(t => <Row key={t.id} icon={TODO_ICON[t.id]} title={t.title} sub={t.sub}
            badge={{ t: t.meta, tone: t.meta === "Cần làm" ? "warn" : undefined }} />)}
        </div>
      </div>

      <h2 className="vc-section">Ưu đãi dành cho bạn<a>Xem tất cả</a></h2>
      <div className="vc-stack">
        <div className="vc-card">
          {offers.slice(0, 2).map(o => <Row key={o.id} icon={<Ticket size={21} />} title={o.title}
            sub={`${o.brand} · trị giá ${vnd(o.worth)} ₫`} value={vp(o.price)} note={`Còn ${o.left} lượt`} />)}
          <div className="vc-seeall">Xem tất cả ưu đãi</div>
        </div>
      </div>

      <h2 className="vc-section">Sự kiện<a>Tất cả</a></h2>
      <div className="vc-stack" style={{ paddingBottom: "var(--vp-space-section-heading-inset)" }}>
        <div className="vc-card">
          {events.map(e => <Row key={e.id} icon={<Trophy size={21} />} title={e.title}
            sub={`${e.at} · ${e.place}`}
            value={e.from ? `${vnd(e.from)}–${vnd(e.to)}` : "Miễn phí"}
            badge={{ t: e.status, tone: "ok" }} />)}
        </div>
      </div>
    </div>

    <div className="vc-tabs">
      {TABS.map(([id, label, icon]) => <div key={id} data-on={String(id === "S01")}>{icon}<span>{label}</span></div>)}
    </div>
    <div className="vc-ind"><span /></div>
  </div>
}
