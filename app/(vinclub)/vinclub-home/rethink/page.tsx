"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { Card } from "@vinclub/components/ui/card";
import { FixedBottom } from "@vinclub/components/ui/fixed-bottom";
import { StatusBar } from "@vinclub/components/ui/header";
import { ExperienceRail, EventsPage } from "../events";
import { OffersPage } from "../ref-layouts";
import { TierCard } from "../december/home-content-tabs";
import { LegacyEnhancements } from "../december/legacy-enhancements";
import { BENEFITS_INITIAL_SUMMARY, readBenefitsSummary } from "../december/benefits";
import { NOTIFICATION_EVENTS, unreadCount } from "../december/notifications";
import { SiriSearch } from "../siri-search";
import { VinPayMiniApp } from "@vinclub/components/mini-app/vinpay";
import { useHoloMaterial } from "../premium/use-holo-material";
import { HomeIcon, HomeSolidIcon, DashboardSquareIcon, DashboardSquareSolidIcon, ShoppingBagIcon, ShoppingBagSolidIcon, VoucherIcon, VoucherSolidIcon, QrCodeIcon, ProfileSolidIcon, NotificationSolidIcon, WalletSolidIcon, StarCircleIcon, PrivilegeIcon } from "../december/source-icons";
import "../vinclub-home.css";
import "../brand-colors.css";
import "../premium/premium.css";
import "./rethink.css";

type Layout = "atelier" | "daily" | "editorial";
const LAYOUTS = [{ id: "atelier", name: "Member atelier", note: "Bento tài sản/hạng → hành động → panorama + list" }, { id: "daily", name: "Daily", note: "Tài sản rõ → việc nên làm → khám phá" }, { id: "editorial", name: "Editorial", note: "Trải nghiệm dẫn đầu → search → tài khoản gọn" }] as const;
const openFlow = (view: string) => window.dispatchEvent(new CustomEvent("vinclub:release-open", { detail: view }));

export default function RethinkHome() {
  const host = useRef<HTMLDivElement>(null);
  useHoloMaterial(host);
  const [layout, setLayout] = useState<Layout>("atelier");
  const [ready, setReady] = useState(false);
  const [searchLayout, setSearchLayout] = useState<Layout | null>(null);
  useEffect(() => setSearchLayout(layout), [layout]);
  const [tier, setTier] = useState("Thành viên");
  const [tab, setTab] = useState("home");
  const [wallet, setWallet] = useState(false);
  const [busy, setBusy] = useState(false);
  const [rankOpen, setRankOpen] = useState(false);
  const [devNote, setDevNote] = useState(0);
  const [unread, setUnread] = useState(0);
  useEffect(() => { const sync = () => setUnread(unreadCount()); sync(); NOTIFICATION_EVENTS.forEach(event => window.addEventListener(event, sync)); return () => NOTIFICATION_EVENTS.forEach(event => window.removeEventListener(event, sync)); }, []);
  const [hidden, setHidden] = useState(false);
  const [summary, setSummary] = useState(BENEFITS_INITIAL_SUMMARY);
  const [embedded, setEmbedded] = useState(false);
  const walletTrigger = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const overlayWasOpen = useRef(false);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (LAYOUTS.some(item => item.id === q.get("layout"))) setLayout(q.get("layout") as Layout);
    if (["Thành viên", "Vàng", "Bạch Kim", "Kim Cương"].includes(q.get("tier") || "")) setTier(q.get("tier")!);
    setEmbedded(window.parent !== window || q.get("embedded") === "1");
    setReady(true);
    const sync = () => setSummary(readBenefitsSummary()); sync();
    window.addEventListener("vinclub:benefits-updated", sync);
    return () => window.removeEventListener("vinclub:benefits-updated", sync);
  }, []);
  useEffect(() => { const note = () => setDevNote(Date.now()); window.addEventListener("vinclub:dev-note", note); return () => window.removeEventListener("vinclub:dev-note", note); }, []);
  useEffect(() => { if (!devNote) return; const timer = setTimeout(() => setDevNote(0), 2200); return () => clearTimeout(timer); }, [devNote]);
  useEffect(() => { const on = () => setWallet(true); window.addEventListener("vinclub:open-wallet", on); return () => window.removeEventListener("vinclub:open-wallet", on); }, []);
  useEffect(() => {
    const phone = host.current?.querySelector(".rh-phone"); if (!phone) return;
    const sync = () => setRankOpen(!!phone.querySelector(".td-root, .vr-experience-overlay"));
    const observer = new MutationObserver(sync); observer.observe(phone, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const open = wallet || busy || rankOpen;
    if (!open && overlayWasOpen.current) requestAnimationFrame(() => { if (returnFocus.current?.isConnected) returnFocus.current.focus({ preventScroll: true }); });
    overlayWasOpen.current = open;
  }, [wallet, busy, rankOpen]);
  const openMembership = () => host.current?.querySelector<HTMLButtonElement>(".rh-pass .vl-tier-head")?.click();
  const closeWallet = useCallback(() => { setWallet(false); requestAnimationFrame(() => walletTrigger.current?.focus()); }, []);
  const changeLayout = (next: Layout) => { setLayout(next); const u = new URL(location.href); u.searchParams.set("layout", next); history.replaceState(null, "", u); };
  const changeTab = (next: string) => { setTab(next); document.querySelector(".rh-scroll")?.scrollTo({ top: 0 }); };
  const walletCard = <Card className="rh-wallet rounded-28" data-info="wallet"><div className="rh-wallet-label"><span><WalletSolidIcon width={16} height={16} />Ví VinPay</span><Button variant="secondary" className="rh-eye rh-clear" aria-label={hidden ? "Hiện số dư" : "Ẩn số dư"} aria-pressed={hidden} onClick={() => setHidden(!hidden)}>{hidden ? <EyeOff size={17} /> : <Eye size={17} />}</Button></div><Button ref={walletTrigger} variant="secondary" className="rh-money rh-clear" aria-label={hidden ? "Ví VinPay, số dư đang ẩn" : "Số dư VinPay, 28.650.000 đồng"} onClick={() => setWallet(true)}><span>{hidden ? "••••••••" : "28.650.000"}<small>₫</small></span><ChevronRight size={16} /></Button><span className="rh-asset-caption">Số dư khả dụng</span></Card>;
  const pointsCard = <Card className="rh-points rounded-28" data-info="points"><Button variant="secondary" className="rh-point-action rh-clear" aria-label={hidden ? "VPoint, số điểm đang ẩn" : `VPoint, ${summary.points.toLocaleString("vi-VN")} điểm`} onClick={() => openFlow("points")}><span><small><StarCircleIcon width={16} height={16} />VPoint của bạn</small><strong>{hidden ? "••••" : summary.points.toLocaleString("vi-VN")}<em>VPoint</em></strong></span><ChevronRight size={16} /></Button></Card>;
  const memberPass = <div className="rh-pass vl-balance-top" data-info="membership"><TierCard tier={tier} label="Hạng của bạn" decoration={<span className="rh-etched-mark" aria-hidden="true"/>} onMember={() => openFlow("tier")} /></div>;
  const context = <Button variant="secondary" className="rh-context rounded-14" onClick={openMembership}><span className="rh-context-glyph"><PrivilegeIcon width={25} height={25} /></span><span className="rh-context-copy"><strong>{tier === "Thành viên" ? "Hiểu quyền lợi, tận hưởng nhiều hơn" : "Đặc quyền dành riêng cho bạn"}</strong><small>{tier === "Thành viên" ? "Nhận VPoint chuyển tặng sau eKYC. Tích khi chi tiêu từ Vàng." : "Khám phá điều kiện và quyền lợi của hạng hiện tại."}</small></span><ChevronRight size={16} /></Button>;
  const accounts = <div className="rh-account-grid">{walletCard}{pointsCard}{memberPass}</div>;
  const editorialTools = <div className="rh-editorial-tools"><div className="rh-editorial-account">{accounts}</div><div className="rh-context-wrap">{context}</div><div className="rh-discovery-heading pt-[24px] pb-[12px]"><h2>Thêm những cuộc hẹn mới</h2><span>VINCLUB SELECT</span></div></div>;
  const header = <header className="rh-header"><div className="rh-status vk-status"><StatusBar /></div><div className="rh-nav"><Button variant="secondary" className="rh-avatar" aria-label="Hồ sơ cá nhân" onClick={() => openFlow("profile")}><ProfileSolidIcon width={20} height={20} /></Button><div className="rh-greeting"><small>VINCLUB</small><h1>Chào Minh<span>.</span></h1></div><Button variant="secondary" className="rh-bell" aria-label={unread ? `Thông báo, ${unread} chưa đọc` : "Thông báo"} onClick={() => openFlow("notifications")}><NotificationSolidIcon width={22} height={22} />{unread > 0 && <span className="rh-unread" aria-hidden="true">{unread > 9 ? "9+" : unread}</span>}</Button></div></header>;

  return <div ref={host} className="nc-premium" onClickCapture={event => { const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button"); if (event.isTrusted && button?.closest(".rh-underlay")) returnFocus.current = button; }}>
    <main id="vinclub-home" className="vk-page rh-page" data-rethink={layout} data-tier={tier} data-mode="light" data-ready={ready} data-embedded={embedded || undefined}>
      {!embedded && <aside className="rh-controls" aria-label="Bố cục Home"><a href="/vinclub-home?tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member">← Bản gốc</a><p>HOME · RETHINK</p><h2>Đổi cách tổ chức.<br />Giữ trọn giá trị.</h2><div role="group" aria-label="Chọn bố cục">{LAYOUTS.map(item => <Button variant="secondary" key={item.id} disabled={wallet || busy || rankOpen} aria-pressed={layout === item.id} onClick={() => changeLayout(item.id)}><span><strong>{item.name}</strong><small>{item.note}</small></span></Button>)}</div><p>Feedback độc lập → sửa bố cục → render và thử flow → feedback lại.</p></aside>}
      <div className="vk-phone rh-phone" data-tab={tab}>
        <div className="rh-underlay" inert={wallet || busy || rankOpen} aria-hidden={wallet || busy || rankOpen || undefined}>
          <div className="vk-scroll rh-scroll" data-keep-home hidden={tab !== "home"}>
            {header}
            <div className="rh-home-content">
              {layout !== "editorial" && <><section className="rh-owned" aria-label="Tài sản và hội viên">{accounts}</section><div className="rh-home-search ss-event-anchor" data-home-search-anchor/><div className="rh-context-wrap">{context}</div><div className="rh-discovery-heading pt-[24px] pb-[12px]"><h2>{layout === "atelier" ? "Trải nghiệm dành cho bạn" : "Gợi ý cho ngày của bạn"}</h2><span>VINCLUB SELECT</span></div></>}
              <section className="rh-experiences" aria-label="Sự kiện và trải nghiệm"><ExperienceRail showSearchAnchor={layout === "editorial"} afterFeatured={layout === "editorial" ? editorialTools : undefined} /></section>
              <p className="rh-demo-note">Nội dung, số dư và giá minh họa. Điều kiện áp dụng theo từng đối tác.</p>
            </div>
          </div>
          {tab !== "home" && <div className="vk-scroll rh-flow-scroll" key={tab}><div className="rh-status vk-status"><StatusBar /></div>{tab === "events" ? <EventsPage enhanced /> : <OffersPage opts={{ enhanced: 1 }} />}</div>}
          <FixedBottom className="rh-bottom"><nav aria-label="Điều hướng chính">{[{ id: "home", label: "Trang chủ", Icon: HomeIcon, Active: HomeSolidIcon }, { id: "utilities", label: "Tiện ích", Icon: DashboardSquareIcon, Active: DashboardSquareSolidIcon }, { id: "events", label: "Mua sắm", Icon: ShoppingBagIcon, Active: ShoppingBagSolidIcon }, { id: "offers", label: "VinCare", Icon: VoucherIcon, Active: VoucherSolidIcon }].map(item => <Button variant="secondary" className="rh-nav-item rh-clear" key={item.id} aria-current={tab === item.id ? "page" : undefined} onClick={() => item.id === "utilities" ? setWallet(true) : changeTab(item.id)}><span>{tab === item.id ? <item.Active width={21} height={21} /> : <item.Icon width={21} height={21} />}<small>{item.label}</small></span></Button>)}<Button variant="primary" className="rh-qr" aria-label="Quét QR" onClick={() => openFlow("qr")}><QrCodeIcon width={24} height={24} /></Button></nav><div className="rh-indicator w-[139px] h-[5px] bg-foreground rounded-full" aria-hidden="true" /></FixedBottom>
        </div>
        {ready && searchLayout === layout && tab === "home" && !wallet && !busy && !rankOpen && <SiriSearch key={layout} tier={tier} onOpen={target => target === "member" ? openMembership() : target === "wallet" ? setWallet(true) : changeTab(target)} />}
        {devNote > 0 && <div className="vk-dev-note" role="status">Tính năng đang được phát triển</div>}
        <LegacyEnhancements enabled loaded={ready} mode="light" memberTier={tier} onBusy={setBusy} />
        {wallet && <VinPayMiniApp mode="light" onClose={closeWallet} />}
      </div>
    </main>
  </div>;
}
