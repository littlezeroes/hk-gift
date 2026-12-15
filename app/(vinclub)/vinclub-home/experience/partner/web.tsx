"use client";
/* Phương án 1 · vỏ native, lõi web. Native: banner (hub), landing, sheet kết quả. Giữa là trang thương hiệu MÔ PHỎNG trong webview đã điền sẵn
 * (đăng nhập, công viên/khách sạn, ngày, mã hạng). Không có giao dịch thật; đơn chỉ ghi localStorage để review luồng. */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, CheckCircle2, ChevronLeft, Info, LoaderCircle } from "../icons";
import { Badge } from "@vinclub/components/ui/badge";
import { BottomSheet } from "@vinclub/components/ui/bottom-sheet";
import { Button } from "@vinclub/components/ui/button";
import { Chip } from "@vinclub/components/ui/chip";
import { Header } from "@vinclub/components/ui/header";
import { ImageFrame } from "@vinclub/components/ui/image-frame";
import { InformMessage } from "@vinclub/components/ui/inform-message";
import { Radio } from "@vinclub/components/ui/radio";
import { Skeleton } from "@vinclub/components/ui/skeleton";
import { TextField } from "@vinclub/components/ui/text-field";
import { Toggle } from "@vinclub/components/ui/toggle";
import { BackButton, InfoRows, Screen, Section } from "../ui";
import { pushNotice } from "../tickets";
import { ACCOUNT, BRANDS, HOTELS, MEMBER_TIER, PARKS, PROMOS, TICKETS, VPOINT_VALUE, fmtDate, fmtVnd, nights, railDiscount, roomSubtotal, siteUrl, tierDiscount, tierRule, ticketSubtotal, type Pax, type Promo, type RailId } from "./data";
import { newOrderId, upsertPartnerOrder, usePartnerOrders, type PartnerEntry } from "./store";
import "../flow.css";
import "./web.css";

type Page = "loading" | "listing" | "checkout" | "redirect" | "success" | "orders";
const PAX: Pax = { adult: 2, child: 1, senior: 0 };
const GUESTS = { adults: 2, children: 1 };
const SITE_POINTS = 1200;
const SITE_RAILS: { id: RailId; label: string }[] = [{ id: "vietqr", label: "VietQR −15%" }, { id: "card", label: "Thẻ · Mastercard −10%" }, { id: "ewallet", label: "Ví · MoMo, ZaloPay" }];
const pad = (n: number) => String(n).padStart(2, "0");
const ddmm = (iso: string) => { const d = new Date(iso); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const hhmm = (iso: string) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const isoIn = (days: number) => { const d = new Date(); d.setDate(d.getDate() + days); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const joinVi = (xs: string[]) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} và ${xs[xs.length - 1]}`;
const scrollTop = () => document.querySelector(".vk-scroll")?.scrollTo({ top: 0 });

/* Banner meta dùng chung với hub: "Còn N ngày · hạng …" hoặc "Mở bán dd/mm · hh:mm". */
export const promoOpen = (p: Promo, now = Date.now()) => !p.opensAt || Date.parse(p.opensAt) <= now;
export const promoLive = (p: Promo, now = Date.now()) => !p.expires || Date.parse(p.expires) >= now;
export const promoMeta = (p: Promo, now = Date.now()) => !promoOpen(p, now) ? `Mở bán ${ddmm(p.opensAt!)} · ${hhmm(p.opensAt!)}` : `${p.expires ? `Còn ${Math.max(1, Math.ceil((Date.parse(p.expires) - now) / 864e5))} ngày · ` : ""}hạng ${p.tiers.join(", ")}`;

export function PartnerWebFlow({ entry, onClose }: { entry: PartnerEntry; onClose: () => void }) {
  const brand = BRANDS[entry.brand];
  const isVw = entry.brand === "vinwonders";
  const kind = isVw ? "ticket" : "room";
  const promo = PROMOS.find(p => p.id === entry.promoId);
  const park = PARKS.find(p => p.id === (entry.parkId ?? promo?.parkId)) ?? PARKS[0];
  const hotel = HOTELS.find(h => h.id === (entry.hotelId ?? promo?.hotelId)) ?? HOTELS[0];
  const [defaults] = useState(() => ({ useDate: isoIn(7), checkIn: isoIn(14), checkOut: isoIn(16) }));
  const useDate = promo?.useDate ?? defaults.useDate;
  const checkIn = promo?.checkIn ?? defaults.checkIn, checkOut = promo?.checkOut ?? defaults.checkOut;
  const n = promo?.checkIn && promo.checkOut ? nights(promo.checkIn, promo.checkOut) : 2;

  const [stage, setStage] = useState<"landing" | "site">(promo && entry.view !== "wallet" ? "landing" : "site");
  const [page, setPage] = useState<Page>(entry.view === "wallet" ? "orders" : "loading");
  const [now, setNow] = useState(() => Date.now());
  const [copied, setCopied] = useState(entry.promoPreset === "copied");
  const [reminded, setReminded] = useState(entry.promoPreset === "reminded");
  const [ticketId, setTicketId] = useState("day");
  const [pick, setPick] = useState<{ roomId: string; rateId: string }>({ roomId: hotel.rooms[0].id, rateId: hotel.rooms[0].rates[0].id });
  const [memberCode, setMemberCode] = useState("");
  const [usePoints, setUsePoints] = useState(false);
  const [rail, setRail] = useState<RailId>("vietqr");
  const [code, setCode] = useState("");
  const [redirectStep, setRedirectStep] = useState(0);
  const [sheet, setSheet] = useState(false);
  const saved = useRef(false);
  const orders = usePartnerOrders().filter(o => o.option === "web" && o.brand === entry.brand);
  const go = (p: Page) => { setStage("site"); setPage(p); scrollTop(); };

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(t); }, []);
  useEffect(() => { if (stage !== "site" || page !== "loading") return; const t = setTimeout(() => setPage("listing"), 1400); return () => clearTimeout(t); }, [stage, page]);
  useEffect(() => {
    if (page !== "redirect") return; setRedirectStep(0); saved.current = false;
    const a = setTimeout(() => setRedirectStep(1), 1200), b = setTimeout(() => { setCode(newOrderId(entry.brand)); setPage("success"); }, 2000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [page, entry.brand]);

  /* Giá niêm yết trên site; mã hạng áp ở giỏ, rồi ưu đãi phương thức, rồi VPoint của site. */
  const ticket = TICKETS.find(t => t.id === ticketId) ?? TICKETS[0];
  const room = hotel.rooms.find(r => r.id === pick.roomId) ?? hotel.rooms[0];
  const rate = room.rates.find(r => r.id === pick.rateId) ?? room.rates[0];
  const listAmount = isVw ? ticketSubtotal(ticket, park, PAX) : roomSubtotal(rate, n, GUESTS);
  const rule = tierRule();
  const tierOff = memberCode.trim().toUpperCase() === rule.code ? tierDiscount(listAmount) : 0;
  const railOff = railDiscount(listAmount - tierOff, rail, kind);
  const pointsUsed = usePoints ? Math.min(SITE_POINTS, Math.floor((listAmount - tierOff - railOff) / VPOINT_VALUE)) : 0;
  const amount = listAmount - tierOff - railOff - pointsUsed * VPOINT_VALUE;
  const title = isVw ? park.name : hotel.short;
  const subtitle = isVw ? `${ticket.title} · ${fmtDate(useDate)} · 2 người lớn, 1 trẻ em` : `${room.name} · ${rate.label} · ${fmtDate(checkIn)} đến ${fmtDate(checkOut)}`;

  useEffect(() => {
    if (page !== "success" || !code || saved.current) return; saved.current = true;
    upsertPartnerOrder({ id: code, code, brand: entry.brand, kind, option: "web", title, subtitle, created: new Date().toISOString(), useDate: isVw ? useDate : checkIn, endDate: isVw ? undefined : checkOut,
      listAmount, tierDiscount: tierOff, railDiscount: railOff, pointsUsed, amount, rail: "site", status: "paid",
      ...(isVw ? { pax: PAX, parkId: park.id, ticketId: ticket.id } : { guests: GUESTS, hotelId: hotel.id, roomId: room.id, rateId: rate.id, refundable: rate.refundable }) });
    pushNotice({ kind: "booking", title: isVw ? "Đã mua vé VinWonders" : "Đã đặt phòng Vinpearl", sub: `${title} · mã ${code}` });
    setSheet(true);
  }, [page, code]); // eslint-disable-line react-hooks/exhaustive-deps

  if (stage === "landing" && promo) {
    const open = promoOpen(promo, now);
    const left = Math.max(0, Date.parse(promo.expires ?? "") - now);
    const countdown = `Còn ${Math.floor(left / 864e5)} ngày ${pad(Math.floor(left / 36e5) % 24)}:${pad(Math.floor(left / 6e4) % 60)}`;
    const copy = async () => { try { await navigator.clipboard.writeText(rule.code); } catch { /* clipboard blocked: vẫn coi như đã chép để review */ } setCopied(true); };
    const remind = () => { if (reminded) return; pushNotice({ kind: "reminder", title: "Sẽ nhắc khi mở bán", sub: `${promo.title} · ${ddmm(promo.opensAt!)} ${hhmm(promo.opensAt!)}` }); setReminded(true); };
    const header = <Header variant="default" title="" className="xw-nav" showStatusBar={false} leading={<BackButton onBack={onClose} />} />;
    /* 1 CTA đáy: đang mở = sang kênh thương hiệu; chưa mở = Nhắc tôi (primary), đã bật thì khoá. */
    const footer = open
      ? <Button variant="primary" size="48" className="w-full" onClick={() => go("loading")}>{isVw ? "Chọn vé trên VinWonders" : "Chọn phòng trên Vinpearl"}</Button>
      : <><Button variant="primary" size="48" className="w-full" disabled={reminded} onClick={remind}>{reminded ? <><Check size={18} />Đã bật nhắc</> : "Nhắc tôi khi mở bán"}</Button>
        <p className="xw-foot-note">Khi mở bán, nút này đổi thành “Chọn phòng trên Vinpearl” và bạn qua phòng chờ trước.</p></>;
    return <Screen title={promo.title} onBack={onClose} inline header={header} footer={footer} ariaLabel={promo.title}>
      <div className="xw-light xw-promo">
        {/* Hero kiểu App Store Today: ảnh tràn thẻ, lớp tối trong thẻ, eyebrow + tiêu đề trên, thương hiệu + thời gian dưới. */}
        <div className="xw-hero dark">
          <ImageFrame src={promo.image} alt="" ratio="tall" className="xw-hero-image" />
          <i className="xw-hero-scrim" aria-hidden="true" />
          <div className="xw-hero-top">
            <small>{promo.eyebrow}</small>
            <h2>{promo.title}</h2>
          </div>
          <div className="xw-hero-bottom">
            <span className="xw-brand-chip"><img src={brand.logo} alt={brand.name} width={32} height={32} /></span>
            <span className="xw-hero-badges">
              {open ? <Badge variant="default">{countdown}</Badge> : <Badge variant="danger">Mở bán {ddmm(promo.opensAt!)} · {hhmm(promo.opensAt!)}</Badge>}
              <Badge variant="default">Hạng {MEMBER_TIER} −{rule.percent}%</Badge>
            </span>
          </div>
        </div>
        {!promo.tiers.includes(MEMBER_TIER) && <div className="xw-note"><InformMessage data-slot="inform-message" hierarchy="secondary" icon={<Info size={24} />} body={`Ưu đãi dành cho hạng ${joinVi(promo.tiers)}. Bạn vẫn đặt được với giá hạng ${MEMBER_TIER}.`} /></div>}
        {/* Khối điều kiện gọn = dòng biên lai dùng chung (InfoRows, vòng 3 §2): hạng · mã + Sao chép · thanh toán. */}
        <InfoRows className="xw-facts" aria-label="Điều kiện áp dụng" items={[
          { label: "Hạng của bạn", value: `${MEMBER_TIER} · giảm ${rule.percent}%` },
          { label: "Mã áp dụng", value: <span className="xw-code-value"><b>{rule.code}</b>
            <Button variant="secondary" size="32" onClick={copy} aria-live="polite">{copied ? <><Check size={16} />Đã sao chép</> : "Sao chép"}</Button></span> },
          { label: "Thanh toán", value: isVw ? "VietQR −15%, tối đa 300k" : "VietQR −15%, tối đa 1,2tr" },
        ]} />
        <Section title="Điều kiện">
          <ul className="xw-terms">{promo.conditions.map(c => <li key={c}>{c}</li>)}<li className="xw-warn">{promo.noRefundLine}</li></ul>
          <p className="xw-where">Bạn sẽ mua trên {brand.site}. Đăng nhập bằng số điện thoại VinClub.</p>
        </Section>
      </div>
    </Screen>;
  }

  /* ===== Trang thương hiệu mô phỏng trong webview ===== */
  const host = brand.bookingHost;
  const url = page === "checkout" ? `https://${host}${brand.locale}/cart`
    : page === "success" ? `https://${host}${brand.successPath}?id=${code}`
    : page === "orders" ? `https://${host}${brand.ordersPath}`
    : page === "redirect" ? `https://${host}${brand.locale}/payment`
    : isVw ? siteUrl("vinwonders", { parkCode: park.code, useDate }) : siteUrl("vinpearl", { hotelId: hotel.id, checkIn, checkOut, guests: GUESTS });
  /* Vỏ app quanh webview: Header DLS (đóng = back x=22) + thanh địa chỉ kiểu trình duyệt trong app. */
  const shell = <div className="xw-shell">
    <Header variant="default" title={`Bạn đang mua trên ${brand.name}`} showStatusBar={false} leading={<BackButton onBack={onClose} label="Đóng" />} />
    <p className="xw-address" title={url}>{host} · đã đăng nhập · {brand.locale}</p>
  </div>;
  const footer = page === "orders" ? <Button variant="secondary" size="48" className="w-full" onClick={onClose}>Về VinClub</Button> : undefined;
  const phone = typeof document !== "undefined" ? document.querySelector(".vk-phone") : null;

  return <Screen title={`Bạn đang mua trên ${brand.name}`} onBack={onClose} inline header={shell} footer={footer}>
    <div className="xw-light xw-site" data-page={page} data-align-exempt="Simulated partner website inside the webview: the partner's own layout, not VinClub DLS" data-parity-exempt="Simulated partner website (third-party UI), not VinClub surface">
      <p className="xw-url" title={url}>{url}</p>
      <div className="xw-brand"><img src={brand.logo} alt="" width={24} height={24} /><b>{brand.site}</b><span>{ACCOUNT.phone}</span></div>

      {page === "loading" && <div className="xw-list" aria-busy="true" aria-label="Đang tải trang">{[0, 1, 2].map(i => <div key={i} className="xw-card xw-col"><Skeleton variant="rect" height={64} /><Skeleton width="70%" /><Skeleton width="40%" /></div>)}</div>}

      {page === "listing" && <>
        <div className="xw-filters">
          {isVw ? <><Chip size="sm" selected>{park.short}</Chip><Chip size="sm">{ddmm(`${useDate}T00:00:00`)}</Chip><Chip size="sm">Tất cả</Chip></>
            : <><Chip size="sm" selected>{hotel.short}</Chip><Chip size="sm">{ddmm(`${checkIn}T00:00:00`)} – {ddmm(`${checkOut}T00:00:00`)}</Chip><Chip size="sm">2 NL · 1 TE</Chip></>}
        </div>
        <div className="xw-list">
          {isVw ? TICKETS.filter(t => (t.phase === 1 && t.group === "entry") || t.id === "combo-safari").map(t => <div key={t.id} className="xw-card">
            <div className="xw-card-main"><b>{t.title}</b><small>{t.sub}</small><span className="xw-price">Từ {fmtVnd(Math.round(t.base * park.priceFactor / 1000) * 1000)}</span></div>
            <Button variant="secondary" size="32" disabled={t.soldOut} onClick={() => { setTicketId(t.id); go("checkout"); }}>{t.soldOut ? "Hết vé" : "Chọn"}</Button>
          </div>)
          : hotel.rooms.flatMap(r => r.rates.filter(x => x.phase === 1).map(x => <div key={`${r.id}-${x.id}`} className="xw-card">
            <div className="xw-card-main"><b>{r.name}</b><small>{x.label}</small><small className={x.refundable ? "xw-ok" : "xw-warn"}>{x.refundable ? `Hủy miễn phí trước ${x.freeCancelDaysBefore} ngày` : "Không hoàn, không đổi ngày"}</small><span className="xw-price">{fmtVnd(x.perNight)} / đêm</span></div>
            <Button variant="secondary" size="32" onClick={() => { setPick({ roomId: r.id, rateId: x.id }); go("checkout"); }}>Chọn</Button>
          </div>))}
        </div>
        <p className="xw-fine">Giá niêm yết. Mã hội viên áp dụng ở bước giỏ hàng.</p>
      </>}

      {page === "checkout" && <div className="xw-list">
        {/* dls-allow: raw-button — simulated Vinpearl website inside the webview (partner UI, not VinClub DLS). */}
        <button type="button" className="xw-back" onClick={() => go("listing")}><ChevronLeft size={14} />Quay lại danh sách</button>
        <div className="xw-card xw-col">
          <b>{isVw ? `${ticket.title} · ${park.short}` : `${room.name} · ${rate.label}`}</b>
          <small>{isVw ? `${fmtDate(useDate)} · 2 người lớn · 1 trẻ 100–139 cm` : `${fmtDate(checkIn)} đến ${fmtDate(checkOut)} · ${n} đêm · 2 người lớn · 1 trẻ 4–11`}</small>
          <span className="xw-line"><span>Tạm tính</span><b>{fmtVnd(listAmount)}</b></span>
        </div>
        <div className="xw-card xw-col">
          <div className="xw-code">
            <TextField label="Mã hội viên" value={memberCode} onChange={e => setMemberCode(e.target.value)} wrapperClassName="flex-1" />
            {!memberCode && <Button variant="secondary" size="32" onClick={() => setMemberCode(rule.code)}>Dán</Button>}
          </div>
          {tierOff > 0 && <span className="xw-line xw-ok"><span>−{rule.percent}% · {rule.code}</span><b>−{fmtVnd(tierOff)}</b></span>}
        </div>
        <div className="xw-card xw-row">
          <div className="xw-card-main"><b>Dùng VPoint</b><small>Số dư {SITE_POINTS.toLocaleString("vi-VN")} điểm · 1 điểm = {fmtVnd(VPOINT_VALUE)}</small></div>
          <Toggle checked={usePoints} onChange={setUsePoints} aria-label="Dùng VPoint" />
        </div>
        <div className="xw-card xw-col" role="radiogroup" aria-label="Phương thức">
          <b>Phương thức</b>
          {SITE_RAILS.map(r => <label key={r.id} className="xw-rail"><Radio checked={rail === r.id} onChange={() => setRail(r.id)} aria-label={r.label} /><span>{r.label}</span></label>)}
        </div>
        <div className="xw-card xw-col">
          {railOff > 0 && <span className="xw-line"><span>Ưu đãi phương thức</span><b>−{fmtVnd(railOff)}</b></span>}
          {pointsUsed > 0 && <span className="xw-line"><span>VPoint ({pointsUsed.toLocaleString("vi-VN")} điểm)</span><b>−{fmtVnd(pointsUsed * VPOINT_VALUE)}</b></span>}
          <span className="xw-line xw-total"><span>Tổng</span><b>{fmtVnd(amount)}</b></span>
          <Button variant="primary" size="48" className="w-full" onClick={() => go("redirect")}>Thanh toán</Button>
        </div>
      </div>}

      {page === "redirect" && <div className="xw-status" role="status"><LoaderCircle size={28} className="xw-spin" aria-hidden="true" />{redirectStep === 0 ? "Đang mở app ngân hàng…" : `Quay lại ${brand.name}…`}</div>}

      {page === "success" && <div className="xw-list">
        <div className="xw-card xw-col xw-center"><CheckCircle2 size={28} className="xw-ok" aria-hidden="true" /><b>Đặt chỗ thành công · mã {code}</b><small>{subtitle}</small><span className="xw-line xw-total"><span>Tổng</span><b>{fmtVnd(amount)}</b></span></div>
        <Button variant="secondary" size="32" className="xw-self" onClick={() => go("orders")}>Đơn hàng của tôi</Button>
      </div>}

      {page === "orders" && <div className="xw-list">
        <h2 className="xw-h">Đơn hàng của tôi</h2>
        {orders.length === 0 ? <p className="xw-fine">Chưa có đơn nào</p> : orders.map(o => <div key={o.id} className="xw-card xw-col">
          <span className="xw-line"><b>{o.title}</b><Badge variant="success">Đã thanh toán</Badge></span>
          <small>{o.subtitle}</small>
          <span className="xw-line"><small>Mã {o.code}</small><b>{fmtVnd(o.amount)}</b></span>
        </div>)}
      </div>}
    </div>
    <p className="xw-sim-note">Mô phỏng trang {brand.site} để review luồng, không phải trang thật</p>

    {sheet && phone && createPortal(<div className="vr-experience-overlay"><BottomSheet open onClose={() => setSheet(false)}><div role="dialog" aria-modal="true" aria-label="Đã đặt xong" className="xw-sheet">
      <span className="xw-mark"><CheckCircle2 size={36} aria-hidden="true" /></span>
      <h2>Đã đặt xong</h2>
      <p>Vé nằm trong Đơn hàng của tôi trên {brand.name}. Email xác nhận gửi tới {ACCOUNT.email}.</p>
      <Button variant="primary" size="48" className="w-full" onClick={() => { setSheet(false); go("orders"); }}>Xem vé</Button>
      <Button variant="secondary" size="48" className="w-full" onClick={() => { setSheet(false); onClose(); }}>Về VinClub</Button>
    </div></BottomSheet></div>, phone)}
  </Screen>;
}
