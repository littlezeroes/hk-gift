"use client";
/* Chi tiết sự kiện · redesign 2026-11-12 theo docs/dls/muasam-ui-rules.md (cùng hệ Hub sáng).
   Hero ảnh bo 14 + nhãn trạng thái trên ảnh · tiêu đề lớn · 1 khối thông tin --secondary · rail thẻ khu vực · 1 CTA đáy.
   Không bịa giá/số vé/địa điểm: chỉ dữ liệu trong SHOWS; 8Wonder mượn sơ đồ chỗ minh họa của HOT_EVENT.
   11 state demo (?shop=show:<id>:<state>) lấy logic từ bản MVP của Codex, giao diện dựng lại. */
import { useEffect, useRef, useState, type RefObject } from "react";
import { Check, CheckCircle2, Clock3, GLYPH, Info } from "./icons";
import { Badge } from "@vinclub/components/ui/badge";
import { Button } from "@vinclub/components/ui/button";
import { IconButton } from "@core/components/ui/icon-button";
import { FeedbackState , EmptyState } from "@vinclub/components/ui/feedback-state";
import { Header } from "@vinclub/components/ui/header";
import { ImageFrame } from "@vinclub/components/ui/image-frame";
import { InformMessage } from "@vinclub/components/ui/inform-message";
import { ToastBar } from "@vinclub/components/ui/toast-bar";
import { BackButton, formatMoney, InfoRows, Screen, Section, StateArt, type InfoItem } from "./ui";
import { HERO_SHOW_ID, isDateRef, showPrice, showStatus, statusLabel, type Show } from "./shows";
import { bestSeats, HOT_EVENT, takenSeats, zoneStatus } from "./venue";
import "./detail.css";

const TIERS = ["VVIP", "VIP", "PREMIUM", "GA", "CAT"] as const;

/* Lượt giữ chỗ mẫu, giống tickets.tsx: VIP A, tối đa vé/tài khoản, ghế còn trống tất định. */
const HELD_ZONE = HOT_EVENT.zones.find(zone => zone.id === "VIP A")!;
const HELD_QUANTITY = HOT_EVENT.maxPerAccount;
const HELD_SEATS = bestSeats(HELD_ZONE, HELD_QUANTITY, takenSeats(HELD_ZONE));

export const DETAIL_DEMOS = ["soldout", "paused", "no-schedule", "sale-time-pending", "cancelled", "resume-hold", "tier-locked", "zones-error", "error", "remind-error", "calendar-denied"] as const;
export type DetailDemo = typeof DETAIL_DEMOS[number];

/** Rail khu vực: thanh chỉ báo cuộn (track 36 · thumb theo tỉ lệ khung nhìn) để rail đọc ra là vuốt được, như rail App Store/Tiện ích. */
function RailIndicator({ railRef }: { railRef: RefObject<HTMLDivElement | null> }) {
  const [pos, setPos] = useState({ start: 0, size: 1 });
  useEffect(() => {
    const rail = railRef.current; if (!rail) return;
    const update = () => {
      const size = Math.min(1, rail.clientWidth / Math.max(1, rail.scrollWidth));
      const max = Math.max(1, rail.scrollWidth - rail.clientWidth);
      setPos({ start: (rail.scrollLeft / max) * (1 - size), size });
    };
    update();
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { rail.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [railRef]);
  if (pos.size >= 1) return null;
  return <span className="xd-rail-track" aria-hidden="true"><i style={{ left: `${pos.start * 100}%`, width: `${pos.size * 100}%` }} /></span>;
}

export function ShowDetail({ demo, notice, show, onBack, onChooseZone, onRemind, reminded, saved, onToggleSave, onAddCalendar, calendarAdded, headingRef }: {
  /** State demo từ Draft deep link; bỏ trống = hành vi thật. */
  demo?: DetailDemo;
  /** Draft deep link ?shop=show:<id>:reminded|saved — hiện toast phản hồi như vừa chạm. */
  notice?: "reminded" | "saved";
  show: Show;
  onBack: () => void;
  onChooseZone: () => void;
  onRemind: () => void;
  reminded: boolean;
  saved: boolean;
  onToggleSave: () => void;
  onAddCalendar: () => void;
  calendarAdded: boolean;
  headingRef?: RefObject<HTMLHeadingElement | null>;
}) {
  const [recovered, setRecovered] = useState(false);
  const [toast, setToast] = useState<{ type: "error" | "success"; body: string } | null>(null);
  const [holdUntil, setHoldUntil] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [savingReminder, setSavingReminder] = useState(false);
  const [inCart, setInCart] = useState(false);
  const reminderTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => () => { if (reminderTimer.current) clearTimeout(reminderTimer.current); }, []);
  const active = recovered ? undefined : demo;
  const holdKey = `vinclub:detail:hold:${show.id}`;

  /* Lượt giữ chỗ đang mở: đồng hồ chạy tiếp qua reload (sessionStorage của tab), EP_ESEL.US03 AC09. */
  useEffect(() => {
    if (demo !== "resume-hold") return;
    const time = Date.now();
    let until = time + HOT_EVENT.holdMinutes * 60000;
    try {
      const stored = Number(sessionStorage.getItem(holdKey));
      if (stored > time) until = stored; else sessionStorage.setItem(holdKey, String(until));
    } catch { /* Đồng hồ vẫn chạy khi không có storage. */ }
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- đồng hồ chỉ đọc được sau mount */
    setHoldUntil(until); setNow(time);
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [demo, holdKey]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // copy: chưa có trong PRD — EP_ERMD.US01 AC02 ("App báo lỗi"; nút trở về trạng thái cũ).
  const remindError = () => {
    if (reminderTimer.current) return;
    setSavingReminder(true);
    reminderTimer.current = setTimeout(() => { setSavingReminder(false); setToast({ type: "error", body: "Chưa bật được nhắc." }); reminderTimer.current = null; }, 300);
  };
  // copy: chưa có trong PRD — EP_ERMD.US01 Corner Cases ("Khách từ chối quyền lịch → App báo chưa thêm được").
  const calendarError = () => setToast({ type: "error", body: "Chưa thêm được vào lịch." });
  /* Phản hồi thành công bằng kit ToastBar (rà chéo 2026-11-12 §10). copy: "Đã bật nhắc" theo EP_ERMD.US01 AC01; "Đã lưu sự kiện" chưa có trong PRD. */
  const remindedToast = () => setToast({ type: "success", body: "Đã bật nhắc. Sẽ nhắc khi mở bán." });
  const savedToast = (on: boolean) => setToast({ type: "success", body: on ? "Đã lưu sự kiện." : "Đã bỏ lưu sự kiện." });
  useEffect(() => {
    if (!notice) return;
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const delay = Math.max(0, (nav?.domContentLoadedEventEnd ?? 0) + 2600 - performance.now());
    const timer = window.setTimeout(() => (notice === "reminded" ? remindedToast() : savedToast(true)), delay);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chạy một lần theo notice
  }, [notice]);
  /* Demo lỗi: tự chạm hộ một lần sau khi tải (không ghi nhắc, không tải tệp lịch). */
  useEffect(() => {
    if (demo !== "remind-error" && demo !== "calendar-denied") return;
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const delay = Math.max(0, (nav?.domContentLoadedEventEnd ?? 0) + 2600 - performance.now());
    const timer = window.setTimeout(demo === "remind-error" ? remindError : calendarError, delay);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chạy một lần theo demo
  }, [demo]);

  const left = holdUntil === null ? HOT_EVENT.holdMinutes * 60 : Math.max(0, Math.ceil((holdUntil - now) / 1000));
  const holdLabel = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  const status = showStatus(show);
  const isHero = show.id === HERO_SHOW_ID;
  const hasFixture = !!show.fixtureId;
  /* Địa điểm: tên nơi diễn ra là giá trị, thành phố là dòng phụ (không bẻ 3 dòng). */
  const place = show.venue ? `${show.venue}${show.city ? ` · ${show.city}` : ""}` : show.city ?? "Chưa cập nhật";
  const venueRow: InfoItem = show.venue ? { label: "Địa điểm", value: show.venue, sub: show.city } : { label: "Địa điểm", value: place };
  /* Nhãn trạng thái (EP_EDIS.US01 AC07 / US02 AC02). sale-time-pending: không hiện thời điểm đã qua. */
  const stateLabel = active === "paused" ? "Tạm dừng bán" : active === "no-schedule" ? "Chưa có lịch mở bán" : active === "cancelled" ? "Đã hủy" : active === "sale-time-pending" ? "Sắp mở bán" : statusLabel(show);
  /* "HOT · presale hội viên" (PO) chỉ hiện khi còn mua được; Đã hủy / Hết vé / Tạm dừng bán thay bằng nhãn trạng thái (gate thông tin, mục "cần user quyết" #4). */
  const locked = active === "cancelled" || active === "soldout" || active === "paused";
  const remindAction = active === "remind-error" ? remindError : () => { onRemind(); remindedToast(); };
  const isReminded = active === "remind-error" ? savingReminder : reminded;

  const heart = <IconButton icon={GLYPH.heart} label={`${saved ? "Bỏ lưu" : "Lưu"} ${show.title}`} tone="default" aria-pressed={saved} className={saved ? "[&_svg_path]:fill-current" : undefined} onClick={() => { onToggleSave(); savedToast(!saved); }} />;
  const header = (withSave: boolean) => <Header variant="default" title="" className="xd-header" showStatusBar={false} leading={<BackButton onBack={onBack} />} trailing={withSave ? heart : undefined} />;
  // copy: chưa có trong PRD — EP_ERMD.US01 AC02 và Corner Cases (câu lỗi toast).
  const toastBar = toast ? <div className="xd-toast"><ToastBar type={toast.type} role={toast.type === "error" ? "alert" : "status"} icon={toast.type === "error" ? <Info size={24} /> : <CheckCircle2 size={24} />} body={toast.body} onClose={() => setToast(null)} /></div> : null;

  /* Lỗi cả màn (EP_EDIS.US02 AC07): chỉ back + FeedbackState, nền sáng tới đáy; không tim vì chưa có sự kiện để lưu. */
  if (active === "error") return <Screen title={show.title} onBack={onBack} inline header={header(false)}>
    <div className="xd xd-error">
      {/* copy: chưa có trong PRD — EP_EDIS.US02 AC07 (tiêu đề lỗi; "Thử lại" nguyên văn) */}
      <EmptyState emptyKind="load-error" title="Chưa tải được sự kiện" actionLabel="Thử lại" actionProps={{ onClick: () => setRecovered(true) }} />
    </div>
  </Screen>;

  /* Giỏ hàng từ "Tiếp tục thanh toán" (EP_ESEL.US03 AC09 → EP_EPAY.US01 AC01): sự kiện, lịch, địa điểm, dòng vé, quyền lợi, đồng hồ. */
  if (inCart && active === "resume-hold" && left > 0) return <Screen title="Giỏ hàng" onBack={() => setInCart(false)} inline
    right={<Badge variant="default" className="xd-hold"><Clock3 size={14} />{holdLabel}</Badge>}>
    <div className="xd xd-cart">
      <InfoRows className="xd-info" aria-label="Sự kiện"
        head={<div className="xd-cart-event"><ImageFrame src={show.image} alt="" className="xd-cart-art" /><strong>{show.title}</strong></div>}
        items={[{ label: "Diễn ra", value: show.happens.label }, venueRow]} />
      <InfoRows className="xd-info" aria-label="Vé đang giữ"
        items={[
          { label: `${HELD_QUANTITY} × ${HELD_ZONE.id}`, value: formatMoney(HELD_ZONE.price * HELD_QUANTITY), sub: `Ghế ${HELD_SEATS.join(", ")}` },
          !!HELD_ZONE.perks && { label: "Quyền lợi kèm theo", value: HELD_ZONE.perks },
        ]} />
    </div>
  </Screen>;

  /* ── 1 CTA đáy theo trạng thái (EP_EDIS.US02 AC02/AC04, EP_EQUE.US02 AC06, EP_ESEL.US03 AC09) ── */
  const remindButton = <Button variant="primary" size="48" className="w-full" disabled={isReminded} onClick={remindAction}>{isReminded ? <><Check size={18} />Đã bật nhắc</> : "Nhắc tôi khi mở bán"}</Button>;
  const cta = active === "cancelled" || active === "no-schedule" ? null
    : active === "soldout" ? <Button variant="primary" size="48" className="w-full" disabled>Hết vé</Button>
    : active === "paused" ? <Button variant="primary" size="48" className="w-full" disabled>Chọn khu vực</Button>
    : active === "resume-hold" && left > 0 ? <Button variant="primary" size="48" className="w-full" onClick={() => setInCart(true)}>Tiếp tục thanh toán · {holdLabel}</Button>
    : active === "tier-locked" || active === "sale-time-pending" ? remindButton
    : hasFixture && (status === "on-sale" || isHero) ? <Button variant="primary" size="48" className="w-full" onClick={onChooseZone}>Chọn khu vực</Button>
    : show.id === "gda" ? <Button variant="primary" size="48" className="w-full" onClick={onChooseZone}>Vào phòng chờ</Button>
    : status === "upcoming" ? remindButton
    : null;
  const footer = cta || toastBar ? <>{toastBar}{cta}</> : undefined;

  /* "Thêm vào lịch" (EP_ERMD.US01 AC06): hành động của dòng Diễn ra, không chiếm chỗ CTA đáy. */
  const calendar = isDateRef(show.happens) && status !== "past" && active !== "cancelled"
    ? <Button variant="secondary" size="32" className="xd-row-action" onClick={active === "calendar-denied" ? calendarError : onAddCalendar}>{calendarAdded && active !== "calendar-denied" ? <><Check size={16} />Đã tải lịch</> : "Thêm vào lịch"}</Button>
    : undefined;
  // copy: chưa có trong PRD — EP_EQUE.US02 AC01, EP_EDIS.US01 AC07 (câu thời điểm mở bán [TBU - Design]).
  const saleValue = active === "sale-time-pending" ? "Thời điểm mở bán sẽ được cập nhật." : active === "no-schedule" ? "Chưa có lịch mở bán" : active === "paused" || active === "cancelled" ? stateLabel : show.demoOnSale ? "Đang mở bán · bản demo" : show.saleOpen.label;
  /* Khối thông tin = dòng nhãn trái · giá trị phải (biên lai Core Wallet, vòng 3 §2), không icon mỗi dòng.
     Đợt mở bán thành dòng riêng: GDA có đợt → bỏ dòng "Mở bán" lặp lại Đợt 1 (nhãn trên ảnh vẫn giữ show.saleOpen.label). */
  const waveRows: InfoItem[] = active === "tier-locked"
    /* copy: chưa có trong PRD — EP_EQUE.US02 AC01/AC06: tên "Đợt 1" và nhãn "Đang mở" ([TBU]) là copy prototype; thời điểm dùng nguyên show.saleOpen.label của PO.
       "Platinum" là giá trị prototype của tham số "Hạng tối thiểu của đợt" (PRD chưa chốt giá trị). */
    ? [{ label: "Đợt 1", value: show.saleOpen.label, sub: <b className="xd-wave-open">Đang mở</b> }, { label: "Hạng tối thiểu của đợt", value: "Platinum" }]
    : (show.waves ?? []).map(w => { const [name, ...when] = w.label.split(" · "); return { label: `Mở bán ${name.toLowerCase()}`, value: when.join(" · ") || w.label, sub: "Sắp mở" }; });
  const facts: InfoItem[] = [
    { label: "Diễn ra", value: show.happens.label, sub: calendar },
    ...(show.waves?.length ? [] : [{ label: "Mở bán", value: saleValue }]),
    ...waveRows,
    venueRow,
    ...(show.scale ? [{ label: "Quy mô", value: show.scale }] : []),
  ];

  return <Screen title={show.title} onBack={onBack} inline header={header(true)} footer={footer}>
    <div className="xd">
      <div className="xd-hero">
        <ImageFrame src={show.image} alt="" className="xd-hero-image rounded-none" />
        <span className="xd-hero-badges" data-align-exempt="Nhãn trạng thái là bề mặt lồng trên ảnh hero (nhãn cách mép ảnh 12, chữ 8 trong nhãn)">
          <Badge variant={active === "cancelled" ? "danger" : "default"}>{stateLabel}</Badge>
          {isHero && !locked ? <Badge variant="danger">HOT · presale hội viên</Badge> : show.detailsPending ? <Badge variant="default">Chưa cập nhật</Badge> : null}
        </span>
      </div>

      {/* Điểm nhìn chính: tiêu đề 28/34 + giá ngay dưới (AC 02 giá thấp nhất / "Giá chưa cập nhật"). */}
      <div className="xd-headline">
        <h1 className="xd-title" ref={headingRef} tabIndex={-1}>{show.title}</h1>
        {active !== "cancelled" && <p className={`xd-price${isHero ? "" : " is-pending"}`}>{showPrice(show)}</p>}
      </div>

      <InfoRows className="xd-info" aria-label="Thông tin sự kiện" items={facts} />

      {/* Khối khu vực (EP_EDIS.US02 AC03); Đã hủy → ẩn cả khối vì mọi vé hết hiệu lực (PRD-MKP-00 §4.2). */}
      {hasFixture && active !== "cancelled" && <Section title="Khu vực còn vé">
        {active === "zones-error"
          /* copy: chưa có trong PRD — EP_EDIS.US02 AC07 (lỗi một khối, phần còn lại giữ nguyên) */
          ? <div className="xd-zones-error" role="alert"><Info size={20} /><span>Chưa tải được khu vực</span><Button variant="secondary" size="32" className="xd-row-action" onClick={() => setRecovered(true)}>Thử lại</Button></div>
          : <>
            <div className="xd-rail" ref={railRef} aria-label="Giá theo hạng vé">{TIERS.map(t => {
              const zs = HOT_EVENT.zones.filter(z => z.tier === t); const remaining = zs.reduce((a, z) => a + z.remaining, 0);
              const st = active === "soldout" || remaining === 0 ? "sold" : zs.some(z => zoneStatus(z) === "ok") ? "ok" : "low"; const min = Math.min(...zs.map(z => z.price));
              return <div key={t} className={`xd-zone xd-zone-${st}`} data-tier={t}>
                <span className="xd-zone-head"><b>{t}</b><em>{st === "sold" ? "Hết vé" : st === "low" ? "Sắp hết" : "Còn vé"}</em></span>
                <strong>{formatMoney(min)}</strong>
              </div>;
            })}</div>
            <RailIndicator railRef={railRef} />
            <p className="xd-caption">Sơ đồ chỗ và giá minh họa · hội viên vào làn ưu tiên theo hạng · tối đa {HOT_EVENT.maxPerAccount} vé/tài khoản.</p>
          </>}
      </Section>}

      <Section title="Về sự kiện">
        <div className="xd-about">
          {show.description && <p className="xd-description">{show.description}</p>}
          {show.detailsPending && <InformMessage hierarchy="secondary" icon={<Info size={24} />} body="Số vé, giá và chi tiết sẽ cập nhật khi ban tổ chức công bố." />}
          {status === "not-sold" && <InformMessage hierarchy="secondary" icon={<Info size={24} />} body="Sự kiện không bán vé qua VinClub." />}
        </div>
      </Section>
    </div>
  </Screen>;
}
