"use client";
/* eslint-disable @next/next/no-img-element -- local brand/icon artwork with explicit CSS sizing */
/* Membership open state (V15 Home → tap the member card). The card rail above is the rank selector.
   Under it, one card per PnL for the rank being viewed (user, 2026-11-10):
   · privileges in the production "Privileges" style — brand header + "Xem chính sách →", a rank box with icon lines;
   · that brand's rank milestone in the production "Tiến trình xét hạng" style — milestone, bar with knob,
     "Đã tích luỹ … · Xem thêm" band (Xem thêm expands the v1 "Xét hạng tại …" breakdown in place).
   "Giữ hạng" on the member's rank, "Lên hạng" above it, perks only below it. Numbers are SAMPLE (membership-data.ts). */
import { useId, useState, type CSSProperties } from "react";
import { ArrowRight, Check, ChevronRight, Lock } from "lucide-react";
import { BRAND, LADDER, MEMBER_PERKS, PERK_ICON, REVIEW_DATE, YEAR, cardsFor, formulaFor, isPaid, isTier, vnd, type Paid, type PnlCard, type Tier } from "./membership-data";
import "./membership-open.css";

type Status = "current" | "locked" | "below";

export function MembershipOpen({ current, viewed }: { current: string; viewed: string }) {
  const me: Tier = isTier(current) ? current : "Vàng";
  const at = LADDER.indexOf(me);
  const viewedAt = isTier(viewed) ? LADDER.indexOf(viewed) : at;
  const status: Status = viewedAt === at ? "current" : viewedAt > at ? "locked" : "below";
  const goal = status === "current" ? `giữ hạng ${viewed}` : `lên hạng ${viewed}`;

  if (!isPaid(viewed)) return <div className="mo">
    <h2 className="mo-title">Đặc quyền hạng {viewed}</h2>
    <p className="mo-hint">Ưu đãi giảm giá và tích VPoint áp dụng từ hạng Vàng</p>
    <ul className="mo-lines mo-lines-page" data-disabled={me !== viewed || undefined}>{MEMBER_PERKS.map(line => <li key={line.text}><span className="mo-icon"><img src={PERK_ICON[line.kind]} alt="" /></span><span>{line.text}</span></li>)}</ul>
    <Links />
  </div>;

  const cards = cardsFor(viewed);
  const tracked = status !== "below";
  const done = tracked && cards.some(card => card.met);
  return <div className="mo">
    <h2 className="mo-title">Đặc quyền hạng {viewed}</h2>
    <div className="mo-panel">
      {!tracked ? <p className="mo-lead">Bạn đang có mức ưu đãi cao hơn ở hạng {me}.</p>
        : done ? <p className="mo-done"><span className="mo-done-mark" aria-hidden><Check size={16} strokeWidth={3} /></span><span><strong>Đã hoàn thành</strong>Bạn đã đạt mốc để {goal} năm {YEAR}.</span></p>
        : <p className="mo-lead">Đạt ít nhất <b>1 mốc</b> dưới đây trước {REVIEW_DATE} để {goal}.</p>}
      <ul className="mo-cards">{cards.map(card => <PnlCardView key={`${viewed}-${card.brand}`} card={card} tier={viewed} status={status} />)}</ul>
    </div>
    <Links />
  </div>;
}

function PnlCardView({ card, tier, status }: { card: PnlCard; tier: Paid; status: Status }) {
  const brand = BRAND[card.brand];
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const tracked = status !== "below";
  const hasGoal = card.goals.length > 0;
  const children = card.goals.some(goal => goal.metric === "children");
  const nights = card.goals.some(goal => goal.metric === "nights");
  const more = tracked && hasGoal && card.brand !== "total";
  const formula = formulaFor(card.spent);
  return <li className="mo-card">
    <div className="mo-card-head">
      <img className="mo-brand-logo" src={brand.logo} alt="" />
      <strong className="mo-brand">{brand.name}</strong>
      {card.brand !== "total" && <a className="mo-policy" href="https://vinclub.vn/" target="_blank" rel="noopener noreferrer" aria-label={`Xem chính sách ${brand.name} trên vinclub.vn`}>Xem chính sách<ArrowRight size={16} aria-hidden /></a>}
    </div>

    {/* Only the member's own rank is live; other ranks read as disabled but their perk text stays AAA-readable. */}
    {card.perks && <div className="mo-rank" data-disabled={status !== "current" || undefined}>
      <div className="mo-rank-head">
        <span className="mo-rank-name">{status === "locked" && <Lock size={14} aria-label="Chưa mở khóa" />}Hạng {tier}</span>
      </div>
      <ul className="mo-lines">{card.perks.map(line => <li key={line.text}><span className="mo-icon"><img src={PERK_ICON[line.kind]} alt="" /></span><span>{line.text}</span></li>)}</ul>
    </div>}

    {tracked && <div className="mo-goal">
      {hasGoal ? card.goals.map((goal, index) => <div key={goal.metric}>
          {index > 0 && <p className="mo-or"><span>hoặc</span></p>}
          <p className="mo-goal-label">{goal.label}{goal.met && <span className="mo-pill mo-pill-dark">Đã đạt</span>}</p>
          <div className="mo-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={goal.pct} aria-label={`${brand.name}: ${goal.pct}% mốc ${tier}`}>
            <i style={{ "--p": goal.pct / 100 } as CSSProperties} />
          </div>
        </div>)
        : <p className="mo-goal-none">Không có mốc riêng ở hạng {tier}. Chi tiêu vẫn được tính vào tổng VinClub.</p>}
    </div>}

    {tracked && <div className="mo-band">
      <span>{children ? `Số con đang học: ${card.children ?? 0}` : <>{nights && <>Đêm phòng: {card.nights ?? 0}<br /></>}Đã tích luỹ: {vnd(card.spent)}</>}</span>
      {more && <button type="button" className="mo-more" aria-expanded={open} aria-controls={detailId} onClick={() => setOpen(value => !value)}>{open ? "Thu gọn" : "Xem thêm"}</button>}
    </div>}
    {more && open && <div id={detailId} className="mo-detail">
      {children
        ? <p>Tính theo số con đang theo học tại Vinschool trong năm học hiện tại.</p>
        : <><p>{formula.rule}</p><ul>{formula.rows.map(row => <li key={row}>{row}</li>)}</ul><p><b>Ghi chú:</b> {formula.note}</p></>}
    </div>}
  </li>;
}

/* v1 RankPolicy / RankHistory — not wired in this pass. */
function Links() {
  return <nav className="mo-links" aria-label="Thông tin xét hạng">
    <button type="button" className="mo-link"><span>Nguyên tắc xét hạng</span><ChevronRight size={20} aria-hidden /></button>
    <button type="button" className="mo-link"><span>Lịch sử xét hạng</span><ChevronRight size={20} aria-hidden /></button>
  </nav>;
}
