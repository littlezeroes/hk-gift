"use client";
import { Membership } from "../vinclub-dualsurface/membership";
import "../vinclub-dualsurface/dualsurface.css";
import { useHomeVisual } from "./use-home-visual";

import { BLOCK_LABELS, GUEST_TIER, gameOf, gameParam, scenarioFor, userOf, userParam } from "./december/persona-home";
import { lockPageBounce } from "@vinclub/lib/no-bounce";
import { installTapHaptics, nativeBridge } from "@vinclub/lib/haptic";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { HomeIcon, HomeSolidIcon, DashboardSquareIcon, DashboardSquareSolidIcon, QrCodeIcon, ShoppingBagIcon, ShoppingBagSolidIcon, VoucherIcon, VoucherSolidIcon } from "./december/source-icons";

import "@vinclub/components/vinclub/home-skeleton.css";
import { Button } from "@vinclub/components/ui/button";
import Image from "next/image";
import { TetGame } from "@vinclub/components/mini-app/tet-game";
import { VinPayMiniApp } from "@vinclub/components/mini-app/vinpay";
import { GlassLaunchPreview } from "@vinclub-app/brand-splash/glass-launch-preview";
import "@vinclub-app/brand-splash/glass-studies.css";
import { EventsPage } from "./events";
import { PartnerPanel } from "./experience/partner/panel";
import { VINPAY_APP_ORIGIN } from "@vinclub/lib/app-origins";
import {playRevolutZoom} from "./revolut-zoom";
import { VinClubOnboarding } from "./vinclub-onboarding";
import { VinClubActivation, VINCLUB_ACTIVATION_DRAFT, seedActivationDraft } from "./vinclub-activation";
import { RankMember } from "./rank/member";
import { Plan } from "./approaches-more";
import { APPROACHES as HOOK_APPROACHES, FIXED_LAYOUT, HookHome, LAYOUTS } from "./hooks";
import "./hooks.css";
import { OffersPage, HOOK_DETAILS, SECTION_REVIEW, STACK_OPTIONS } from "./ref-layouts";
import "./ref-layouts.css";
import "./approaches.css";
import "./approaches-more.css";
import "./vinclub-home.css";
import "./directions.css";
import "./brand-colors.css";
import "./hierarchy.css";
import "./member-red.css";
import { HIERARCHIES } from "./hierarchy";
import { LegacyEnhancements } from "./december/legacy-enhancements";
import { SiriSearch } from "./siri-search";
import { HomeScreen } from "./directions-20/home-screen";
import { directions as homeDirections } from "./directions-20/options";
import "./home-copy.css";
import "./modes.css";
import "./tier-backgrounds.css";


/* One approach each, numbered like the Header visual menu on Home VinPay. */
const APPROACHES = [
  ...HOOK_APPROACHES.map(item => ({ id: item.id, name: item.name, hook: item.why, ref: item.refs.map(entry => entry.app).join(", ") })),
  { id: "plan", name: "Theo cấu trúc mới", hook: "Hạng, VPoint, ví; product; lên hạng; gợi ý", ref: "Cấu trúc của mày" },
];
/* Approach 10: every section has its own numbered options, like Header visual on Home VinPay. */
const SECTIONS = [
  { key: "top", title: "Top", hint: "Hạng, VPoint, ví", options: ["Da và thẻ", "Thẻ lớn", "Dải 3 cột", "Chữ lớn"] },
  { key: "promote", title: "Product", hint: "Số sản phẩm", options: ["1", "2", "3", "4"] },
  { key: "unlock", title: "Mở khóa hạng", hint: "Cách hiển thị", options: ["Danh sách việc", "Thẻ cuộn ngang", "Trước và sau khi lên hạng", "1 việc nên làm"] },
  { key: "suggest", title: "Gợi ý", hint: "Ưu đãi, sự kiện, tin", options: ["Chip và danh sách", "Chip và lưới 2 cột", "Poster cuộn ngang", "Thẻ lớn"] },
];
const CONFIRMED_STACK_OPTIONS: Record<string, number> = { header: 1, wallet: 2, products: 3, vouchers: 1, feed: 2, style: 3, pos: 1 };
const number = (id: string) => APPROACHES.findIndex(item => item.id === id) + 1;
const TIERS = ["Thành viên", "Vàng", "Bạch Kim", "Kim Cương"];
const TIER_LABELS: Record<string, string> = { "Thành viên": "Member", "Vàng": "Gold", "Bạch Kim": "Platinum", "Kim Cương": "Diamond" };
const TIER_BGS = [{ id: 1, label: "Nhạt", note: "Ánh thẻ trên trắng" }, { id: 2, label: "Mặt thẻ", note: "Đúng tông kim loại" }, { id: 3, label: "Đậm", note: "Màu thẻ trầm" }, { id: 4, label: "Ánh sáng", note: "Nền trầm, vệt sáng" }, { id: 5, label: "Pha trắng", note: "Chạm màu ở góc" }];

const HOME_BG_OPTIONS = [
  { id: "vingroup-red-gold", label: "Vingroup · Đỏ & Gold" },
  { id: "vinclub-yellow", label: "Vàng Landmark" },
  { id: "vinclub-dao-ngoc", label: "Đảo Ngọc hoàng hôn" },
  { id: "vinclub-ecosystem", label: "Một ngày trong hệ sinh thái" },
  { id: "vinclub-silk", label: "Lụa champagne" },
  { id: "tet-village", label: "Tết sum vầy" },
  { id: "shader-dark", label: "Shader đen" },
];
function Choice({ label, options, value, onChange }: { label: string; options: { id: string; label: string }[]; value: string; onChange: (id: string) => void }) {
  return <div className="vk-control"><p>{label}</p><div role="group" aria-label={label}>{options.map(item => <button type="button" key={item.id} aria-pressed={value === item.id} onClick={() => onChange(item.id)}>{item.label}</button>)}</div></div>;
}

/* 0 is the current light card; 1–10 are black, low-text versions of the same VPoint + VinPay card. */
const CARD_STYLES = ["Sáng · hiện tại", "Đen nhám", "Hai cột", "VinPay làm chính", "Số VPoint ánh vàng", "Kính tối", "Da đen", "Hàng chạm, không nút", "Viền vàng mảnh", "Logo chìm", "Tối giản 3 nút"];
export default function VinClubHomePage() {
  const [goldHost,setGoldHost]=useState(false);
  useEffect(()=>{setGoldHost(new URLSearchParams(location.search).get("hostFrame")==="gold")},[]);
  useHomeVisual();
  /* Haptic chỉ cho thanh điều hướng dưới */
  useEffect(() => installTapHaptics(".vk-bar button"), []);
  useEffect(() => lockPageBounce(), []);
  /* Mobile: không cho vùng cuộn chính lệch ngang (scrollIntoView/iOS pan) */
  useEffect(() => {
    const reset = (event: Event) => { const el = event.target as HTMLElement; if (el instanceof HTMLElement && el.classList.contains("vk-scroll") && el.scrollLeft) el.scrollLeft = 0; };
    document.addEventListener("scroll", reset, true);
    return () => document.removeEventListener("scroll", reset, true);
  }, []);
  const [ready, setReady] = useState(false);
  /* Card-stack exploration: forward ?stack= to the embedded wallet (Tiện ích). */
  const [stackQuery, setStackQuery] = useState("");
  /* Embedded wallet flows (Nạp tiền…) are full-screen: hide the VinClub tab bar while one is open. */
  const [frameFlowOpen, setFrameFlowOpen] = useState(false);
  useEffect(() => {
    const onMessage = (event: MessageEvent) => { if (event.data?.type === "vinpay:flow") setFrameFlowOpen(Boolean(event.data.open)); if (event.data?.type === "vinclub:dev-note") setDevNote(Date.now()); };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
  useEffect(() => { setStackQuery(new URLSearchParams(window.location.search).get("stack") ?? ""); }, []);
  const [releaseBusy, setReleaseBusy] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [homeLoaded, setHomeLoaded] = useState(false);
  const [vinpayWarm, setVinpayWarm] = useState(false);
  const [skeletonVisible, setSkeletonVisible] = useState(true);
  /* Pull to refresh (Trang chủ): chỉ sheet trắng trượt theo ngón tay (transform trực tiếp, không tính lại cả trang); thả quá ngưỡng → làm mới. */
  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>(".vk-scroll[data-keep-home]");
    const phone = document.querySelector<HTMLElement>(".vk-phone");
    if (!scroller || !phone) return;
    const THRESHOLD = 64;
    let spinner = phone.querySelector<HTMLElement>(".vk-ptr");
    if (!spinner) { spinner = document.createElement("div"); spinner.className = "vk-ptr"; spinner.setAttribute("aria-hidden", "true"); phone.appendChild(spinner); }
    let startY = 0, pull = 0, active = false, busy = false, sheet: HTMLElement | null = null, sheetTop = 0;
    const set = (value: number, animate: boolean) => {
      if (!sheet) return;
      const ease = "transform .45s cubic-bezier(.2,.9,.3,1.15)";
      sheet.style.transition = animate ? ease : "none";
      sheet.style.transform = value ? `translate3d(0,${value}px,0)` : "";
      spinner!.style.transition = animate ? "transform .45s cubic-bezier(.2,.9,.3,1.15), opacity .3s" : "none";
      spinner!.style.opacity = String(Math.min(1, value / 60));
      spinner!.style.transform = `translate3d(-50%,${sheetTop + value / 2 - 11}px,0) rotate(${value * 4}deg)`;
    };
    const onStart = (e: TouchEvent) => {
      if (busy || scroller.scrollTop > 0) return;
      sheet = scroller.querySelector<HTMLElement>(".vl-tab-surface");
      if (!sheet) return;
      sheetTop = sheet.getBoundingClientRect().top - phone.getBoundingClientRect().top;
      sheet.style.willChange = "transform";
      startY = e.touches[0].clientY; active = true; pull = 0;
    };
    const onMove = (e: TouchEvent) => {
      if (!active) return;
      const dy = e.touches[0].clientY - startY;
      if (dy <= 0) { if (pull) set(0, false); pull = 0; return; }
      pull = 130 * (1 - Math.exp(-dy / 170));
      set(pull, false);
    };
    const onEnd = () => {
      if (!active) return; active = false;
      if (pull >= THRESHOLD) {
        busy = true; set(56, true); phone.setAttribute("data-refreshing", "");
        if (navigator.vibrate) navigator.vibrate(10);
        setSkeletonVisible(true);
        window.setTimeout(() => { setSkeletonVisible(false); phone.removeAttribute("data-refreshing"); set(0, true); busy = false; window.setTimeout(() => { if (sheet) sheet.style.willChange = ""; }, 500); }, 1100);
      } else { set(0, true); window.setTimeout(() => { if (sheet) sheet.style.willChange = ""; }, 500); }
      pull = 0;
    };
    scroller.addEventListener("touchstart", onStart, { passive: true });
    /* passive: vùng cuộn đã overscroll-behavior:none nên kéo ở đỉnh không cuộn — không cần preventDefault, cuộn không phải chờ JS */
    scroller.addEventListener("touchmove", onMove, { passive: true });
    scroller.addEventListener("touchend", onEnd);
    scroller.addEventListener("touchcancel", onEnd);
    return () => { scroller.removeEventListener("touchstart", onStart); scroller.removeEventListener("touchmove", onMove); scroller.removeEventListener("touchend", onEnd); scroller.removeEventListener("touchcancel", onEnd); };
  }, [ready]);
  const finishSplash = useCallback(() => setShowSplash(false), []);
  /* Trang chủ chạy hiệu ứng vào khi màn chào bắt đầu mở (giữ thuộc tính để hiệu ứng không bị cắt khi màn chào tắt) */
  const [homeReveal, setHomeReveal] = useState(false);
  const revealHome = useCallback(() => { setHomeReveal(true); window.setTimeout(() => setHomeReveal(false), 1500); }, []);
  /* Fallback: splash WebGL có thể không chạy xong (app thêm vào màn hình chính trên iOS) → tự vào Trang chủ sau 5s */
  useEffect(() => { if (!showSplash) return; const t = window.setTimeout(() => setShowSplash(false), 9000); return () => window.clearTimeout(t); }, [showSplash]);
  const [miniApp, setMiniApp] = useState(false);
  const [onboardingZoom,setOnboardingZoom]=useState(0);
  const zoomPlayed=useRef(0);
  const [membershipStage, setMembershipStage] = useState<"story" | "activation" | null>("story");
  const [gameOpen, setGameOpen] = useState(false);
  const [tetBanner, setTetBanner] = useState(true);
  useEffect(() => { setTetBanner(new URLSearchParams(location.search).get("tetBanner") !== "0"); }, []);
  const toggleTetBanner = () => {
    const next = !tetBanner;
    setTetBanner(next);
    const url = new URL(location.href); url.searchParams.set("tetBanner", next ? "1" : "0"); history.replaceState(null, "", url);
  };
  const gameTrigger = useRef<HTMLButtonElement>(null);
  const closeGame = useCallback(() => { setGameOpen(false); requestAnimationFrame(() => (gameTrigger.current ?? document.querySelector<HTMLButtonElement>(".vt-tet-banner"))?.focus()); }, []);
  const payTrigger = useRef<HTMLButtonElement>(null);
  const closeMiniApp = useCallback(() => { setMiniApp(false); requestAnimationFrame(() => payTrigger.current?.focus()); }, []);
  const [mode] = useState("light");
  /* "gold" = dark base + warm brown palette (data-palette=gold) */
  const tone = mode === "light" ? "light" : "dark";
  const [approach, setApproach] = useState("stack");
  const [tier, setTier] = useState("Vàng");
  const [homeWireframe,setHomeWireframe] = useState<1|2|3>(1);
  /* Nền header theo hạng: 0 = trắng (hiện tại), 1–5 = bộ nền, mỗi bộ có 1 nền riêng cho từng hạng */
  const [tierBg, setTierBg] = useState(2); /* mặc định: Mặt thẻ */
  const [embedded, setEmbedded] = useState(false);
  const [framed, setFramed] = useState(false);
  /* Desktop/tablet: khung 390×844 thu nhỏ vừa chiều cao cửa sổ và luôn nằm giữa (mobile thật ≤500px đã phủ kín màn). */
  useEffect(() => {
    const fit = () => { const scale = Math.min(1, (window.innerHeight - 48) / 844); document.documentElement.style.setProperty("--vk-fit", window.innerWidth > 500 ? String(Math.max(0.5, scale)) : "1"); };
    fit(); window.addEventListener("resize", fit); return () => window.removeEventListener("resize", fit);
  }, []);
  const [showMenus, setShowMenus] = useState(false);
  const [devNote, setDevNote] = useState(0);
  // Level 1 only: Home, VinPay (Nạp tiền), Trải nghiệm, VinCare. Anything deeper shows a "đang phát triển" note.
  const guardLevel1 = (event: ReactMouseEvent) => {
    /* Tab Trải nghiệm (B3 2.1.2.1, 2.2.1.1–3) mở đủ luồng vé, sa bàn, đặt lịch; các tab khác vẫn giữ mức 1. */
    if (tab === "events") return;
    const el = (event.target as Element).closest("button, a, [role=button]");
    if (!el || el.closest('[role="dialog"], [aria-modal="true"]')) return;
    const label = el.getAttribute("aria-label") ?? "";
    const mappedEntry = el.closest(".hm-home") && el.matches(".ma-profile,.ma-notification,.ma-asset-wallet,.hm-balance,.vt-apple-story,.vt-apple-open,.ss-pill");
    const allowed = mappedEntry || el.matches(".vt-tet-banner") || el.hasAttribute("aria-pressed") || el.getAttribute("role") === "tab" || el.closest('[role="tablist"]') || /^(Tiếp tục|Quay lại|Số dư VinPay|Hạng |Nạp tiền|Kích hoạt ví|Chi tiết ví VinPay|Hiện số dư|Ẩn số dư)/.test(label);
    if (allowed) return;
    event.preventDefault(); event.stopPropagation();
    setDevNote(Date.now());
  };
  useEffect(() => { if (!devNote) return; const t = window.setTimeout(() => setDevNote(0), 2200); return () => window.clearTimeout(t); }, [devNote]);
  useEffect(() => { const on = () => setDevNote(Date.now()); window.addEventListener("vinclub:dev-note", on); return () => window.removeEventListener("vinclub:dev-note", on); }, []);
  /* Nền Trang chủ: chọn nhanh trong 5 nền, cập nhật ?bg= và báo cho backdrop */
  const [homeBg, setHomeBg] = useState("vingroup-red-gold");
  useEffect(() => { const q = new URLSearchParams(location.search).get("homeBg"); if (q !== null) setHomeBg(q); }, []);
  const pickHomeBg = (id: string) => { setHomeBg(id); const url = new URL(location.href); url.searchParams.set("homeBg", id); history.replaceState(null, "", url); window.dispatchEvent(new CustomEvent("vinclub:home-bg", { detail: id })); };
  const [tab, setTab] = useState("home");
  const [homeContent, setHomeContent] = useState("vinclub");
  /* Mobile Safari tô vùng status bar theo màu nền trang: đồng bộ với đỉnh màn hình của từng tab để không còn dải trắng. */
  useEffect(() => {
    const color = showSplash ? "#000000" : tab === "events" || tab === "member" ? "#080808" : tab === "offers" ? "#f6dd91" : homeContent === "utilities" ? (tone === "dark" ? "#111d35" : "#eaf2ff") : "#1b1813";
    document.documentElement.style.backgroundColor = color;
    document.documentElement.style.setProperty("--vk-top", color);
    document.body.style.backgroundColor = color;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement("meta"); meta.name = "theme-color"; document.head.appendChild(meta); }
    meta.content = color;
    /* App iOS: chữ thanh trạng thái sáng trên nền tối, tối trên nền sáng */
    const native = nativeBridge();
    if (native) { const dark = ["#000000", "#080808", "#1b1813", "#111d35"].includes(color); void native.call("StatusBar", "setStyle", { style: dark ? "DARK" : "LIGHT" }).catch(() => {}); }
  }, [tab, homeContent, showSplash, tone]);
  useEffect(() => { const on = (e: Event) => setHomeContent(String((e as CustomEvent).detail)); window.addEventListener("vinclub:home-content-changed", on); return () => window.removeEventListener("vinclub:home-content-changed", on); }, []);
  const openHome = (content: "utilities" | "vinclub") => { openTab("home"); setHomeContent(content); window.setTimeout(() => window.dispatchEvent(new CustomEvent("vinclub:home-content", { detail: content })), 0); };
  const [layout, setLayout] = useState(1);
  const [picks, setPicks] = useState<Record<string, number>>({ top: 1, promote: 2, unlock: 1, suggest: 1, skin: 2, header: 1, wallet: 2, products: 3, productCount: 2, enhanced: 1, assetLayout:2, contentTabs:1, walletState: 1, hierarchy: 1, vinclubState: 1, story: 1, offerHeader: 1, giftCount: 3, giftTone: 2, direction: 0, vouchers: 1, feed: 2, style: 3, hook: 1, pos: 1 });
  const pick = (key: string, value: number) => { setPicks(current => ({ ...current, [key]: value })); const url = new URL(location.href); url.searchParams.set(key, String(value)); history.replaceState(null, "", url); };
  const set = (key: string, setter: (value: string) => void) => (value: string) => {
    setter(value);
    const url = new URL(location.href);
    if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
    history.replaceState(null, "", url);
  };
  /* Kịch bản Home theo nhu cầu: Chưa đăng ký (khóa hạng Thành viên, ví chưa kích hoạt) / Đã đăng ký (chọn hạng)
     + công tắc ví chưa xong eKYC, hóa đơn, game. Theme mặc định theo hạng (Bạch Kim+ = Premium). */
  const flags = (patch: Record<string, number> = {}) => ({ user: patch.persona ?? picks.persona, ekyc: patch.ekyc ?? picks.ekyc, bill: patch.bill ?? picks.bill, game: patch.game ?? picks.game });
  const applyScenario = (patch: Record<string, number>, nextTier: string) => {
    const f = flags(patch), guest = f.user === 1, t = guest ? GUEST_TIER : nextTier;
    /* Gắn với trạng thái thật: chưa đăng ký = vinclubState 2; ví chưa kích hoạt khi chưa đăng ký hoặc bật "Ví chưa xong eKYC" */
    setPicks(current => ({ ...current, ...patch, vinclubState: guest ? 2 : 1, walletState: guest || f.ekyc ? 2 : 1 }));
    if (guest) { seedActivationDraft(null); setMembershipStage(null); }
    setTier(t);
    const url = new URL(location.href);
    const u = userParam(f.user); if (u) url.searchParams.set("user", u); else url.searchParams.delete("user");
    for (const k of ["ekyc", "bill"] as const) { if (f[k]) url.searchParams.set(k, "1"); else url.searchParams.delete(k); }
    const g = gameParam(f.game); if (g) url.searchParams.set("game", g); else url.searchParams.delete("game");
    ["vinclubState", "walletState", "persona"].forEach(k => url.searchParams.delete(k));
    url.searchParams.set("tier", t);
    url.searchParams.delete("mode");
    history.replaceState(null, "", url);
    document.querySelector(".vk-scroll[data-keep-home]")?.scrollTo({ top: 0 });
  };
  const chooseScenario = (user: number, nextTier: string) => applyScenario({ persona: user }, nextTier);
  const scenario = scenarioFor({ ...flags(), tier });
  /* Home always uses light mode, independent of tier or saved URL. */
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setHomeWireframe(q.get("homeLayout")==="2"?2:q.get("homeLayout")==="3"?3:1);
    if (q.get("vinclubState") === "2") setShowSplash(false);
    if ((q.get("tab") && q.get("tab") !== "home") || (window.parent !== window && q.get("launch") === "0")) setShowSplash(false);
    /* eslint-disable react-hooks/set-state-in-effect -- URL is only readable after mount */
    if (APPROACHES.some(item => item.id === q.get("approach"))) setApproach(q.get("approach")!);
    const urlUser = userOf(q.get("user"));
    const urlFlags = { ekyc: q.get("ekyc") === "1" || q.get("user") === "ekyc-pending" ? 1 : 0, bill: q.get("bill") === "1" ? 1 : 0, game: gameOf(q.get("game")) };
    const urlTier = urlUser === 1 ? GUEST_TIER : TIERS.includes(q.get("tier") ?? "") ? q.get("tier")! : undefined;
    if (urlUser === 1) { seedActivationDraft(null); setMembershipStage(null); setShowSplash(false); }
    if (urlTier) setTier(urlTier);
    setEmbedded(q.get("embedded") === "1");
    setShowMenus(q.get("menus") === "1");
    if (q.has("tierBg")) { const n = Number(q.get("tierBg")); setTierBg(n >= 0 && n <= TIER_BGS.length ? n : 2); }
    setFramed(window.parent !== window);
    if (["member", "offers", "events"].includes(q.get("tab") || "")) setTab(q.get("tab")!);
    /* Always open on Trang chủ; ?home=utilities no longer lands on the VinPay wallet. */
    if ([1, 2, 3, 4].includes(Number(q.get("layout")))) setLayout(Number(q.get("layout")));
    setPicks(current => Object.fromEntries(Object.entries(current).map(([key, value]) => { const next = Number(q.get(key)); if (key === "hierarchy") return [key, next >= 1 && next <= HIERARCHIES.length ? next : 1]; if (key === "direction") return [key, next >= 0 && next <= 10 ? next : 0]; if (key === "skin") return [key, 2]; if (key === "hook" && next === 8) return [key, 1]; return [key, next >= 1 && next <= (STACK_OPTIONS.find(section => section.key === key)?.options.length ?? 4) ? next : value]; })));
    setPicks(current=>({...current,enhanced:q.get("baseline")==="1"?0:1,assetLayout:Math.max(1,Math.min(6,Number(q.get("assetLayout"))||2)),contentTabs:q.get("contentTabs")==="0"?0:1,persona:urlUser,...urlFlags,...(urlUser===1?{vinclubState:2,walletState:2}:urlUser===2?{vinclubState:1,walletState:urlFlags.ekyc?2:1}:{}),cardStyle:q.has("cardStyle")?Math.max(0,Math.min(10,Number(q.get("cardStyle"))||0)):3}));
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    const images = Array.from(document.querySelectorAll<HTMLImageElement>(".vk-phone .vr-stack img")).slice(0, 8);
    const assets = Promise.all([document.fonts.ready, ...images.map(img => img.decode().catch(() => {}))]);
    let minimumTimer: ReturnType<typeof setTimeout>, deadlineTimer: ReturnType<typeof setTimeout>;
    const minimum = new Promise(resolve => { minimumTimer = setTimeout(resolve, 220); });
    const deadline = new Promise(resolve => { deadlineTimer = setTimeout(resolve, 1400); });
    Promise.all([minimum, Promise.race([assets, deadline])]).then(() => { if (!cancelled) setHomeLoaded(true); });
    return () => { cancelled = true; clearTimeout(minimumTimer); clearTimeout(deadlineTimer); };
  }, [ready]);
  useEffect(() => {
    if (!homeLoaded || showSplash) return;
    const timer = setTimeout(() => setSkeletonVisible(false), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900);
    return () => clearTimeout(timer);
  }, [homeLoaded, showSplash]);
  const openTab = (id: string) => { if (id !== "home" && picks.vinclubState === 2) { let resume = false; try { resume = !!sessionStorage.getItem(VINCLUB_ACTIVATION_DRAFT); } catch {} setMembershipStage(resume ? "activation" : "story"); return; } setTab(id); const url = new URL(location.href); if (id !== "home") url.searchParams.set("tab", id); else url.searchParams.delete("tab"); history.replaceState(null, "", url); };
  useEffect(() => {
    const openOffers = () => openTab("offers");
    const openMember = () => openTab("member");
    window.addEventListener("vinclub:offers", openOffers);
    window.addEventListener("vinclub:member", openMember);
    return () => { window.removeEventListener("vinclub:offers", openOffers); window.removeEventListener("vinclub:member", openMember); };
  }, []);
  const current = APPROACHES.find(item => item.id === approach)!;
  const hookData = HOOK_APPROACHES.find(item => item.id === approach);

  /* App iOS: thanh tab Liquid Glass gốc (NativeTabBar) thay thanh CSS — đồng bộ chọn tab và ẩn/hiện theo màn */
  const nativeTabs = useRef<ReturnType<typeof nativeBridge>>(null);
  const tabActions = useRef<{ openHome: typeof openHome; openTab: typeof openTab }>({ openHome, openTab });
  tabActions.current = { openHome, openTab };
  useEffect(() => {
    const bridge = nativeBridge();
    if (!bridge) return;
    document.documentElement.setAttribute("data-native-tabs", "");
    nativeTabs.current = bridge;
    bridge.listen("NativeTabBar", "select", ({ id }) => { if (id === "home") tabActions.current.openHome("vinclub"); else if (id === "utilities") tabActions.current.openHome("utilities"); else if (typeof id === "string") tabActions.current.openTab(id); });
    bridge.listen("NativeTabBar", "qr", () => window.dispatchEvent(new Event("vinclub:dev-note")));
  }, []);
  const onboardingOpen = ready && !showSplash && homeLoaded && picks.vinclubState === 2 && membershipStage !== null;
  useLayoutEffect(()=>{if(!onboardingZoom||onboardingOpen||!homeLoaded||zoomPlayed.current===onboardingZoom)return;const host=document.querySelector<HTMLElement>("#vinclub-home .vk-phone");if(!host)return;zoomPlayed.current=onboardingZoom;return playRevolutZoom(host,"home")},[onboardingZoom,onboardingOpen,homeLoaded]);
  useEffect(() => {
    const bridge = nativeTabs.current; if (!bridge) return;
    void bridge.call("NativeTabBar", "setSelected", { id: tab === "home" ? (homeContent === "utilities" ? "utilities" : "home") : tab }).catch(() => {});
    const hidden = tab === "member" || showSplash || !homeLoaded || frameFlowOpen || gameOpen || miniApp || onboardingOpen || releaseBusy;
    void bridge.call("NativeTabBar", "setHidden", { hidden }).catch(() => {});
  }, [tab, homeContent, showSplash, homeLoaded, frameFlowOpen, gameOpen, miniApp, onboardingOpen, releaseBusy]);

  /* VinPay (Tiện ích) iframe stays mounted after first warm-up: switching tabs only toggles visibility, no reload. */
  const utilitiesActive = tab === "home" && homeContent === "utilities";
  /* Mỗi lần mở Tiện ích (iframe ví giữ sẵn): báo ví chạy lại animation vào ví. */
  useEffect(() => { if (!utilitiesActive) return; const frame = document.querySelector<HTMLIFrameElement>(".vk-utilities-frame"); frame?.contentWindow?.postMessage({ type: "vinclub:wallet-open" }, window.location.origin); }, [utilitiesActive]);
  /* Pill ví trên header mở tab Tiện ích (ví VinPay). */
  useEffect(() => { const on = () => openHome("utilities"); window.addEventListener("vinclub:open-wallet", on); return () => window.removeEventListener("vinclub:open-wallet", on); });
  const vinpaySrc = `/ui-templates/sumeria/vsp?host=vinclub&header=glass&tint=green&reminders=6&embedded=1&hostBack=1&hostTab=1&mode=light${mode === "gold" || mode === "luxe" ? `&palette=${mode}` : ""}${stackQuery ? `&stack=${stackQuery}` : ""}`;
  useEffect(() => { if (vinpayWarm) return; if (tab === "home" && homeContent === "utilities") { setVinpayWarm(true); return; } if (!homeLoaded) return; /* Điện thoại/app: không chạy ngầm sẵn ví (rất nặng), chỉ tải khi mở Tiện ích */ if (window.matchMedia("(max-width: 500px)").matches) return; const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void }; if (w.requestIdleCallback) { const id = w.requestIdleCallback(() => setVinpayWarm(true), { timeout: 2500 }); return () => w.cancelIdleCallback?.(id); } const t = window.setTimeout(() => setVinpayWarm(true), 1500); return () => window.clearTimeout(t); }, [vinpayWarm, tab, homeContent, homeLoaded]);
  /* Hiệu ứng vào Trang chủ chỉ chạy 1 lần sau màn chào (không lặp lại khi quay về tab) */
  const homeEnter = ready && !showSplash && homeLoaded;
  const [homeSettled, setHomeSettled] = useState(false);
  useEffect(() => { if (!homeEnter || homeSettled) return; const t = window.setTimeout(() => setHomeSettled(true), 1200); return () => window.clearTimeout(t); }, [homeEnter, homeSettled]);
  useEffect(() => {
    const open = () => { if (picks.vinclubState === 2) openTab("member"); else setGameOpen(true); };
    window.addEventListener("vinclub:open-tet", open);
    return () => window.removeEventListener("vinclub:open-tet", open);
  }, [picks.vinclubState]);

  const mappedHome = picks.vinclubState !== 2 && approach === "stack" && picks.enhanced === 1;
  const copiedHome = mappedHome && tab === "home" && homeContent === "vinclub";
  const copiedDirection = homeDirections.find(item=>item.id===(homeWireframe!==1?"19":"17"))!;
  const navigateCopiedHome=(target:string)=>{
    if(target==="Thành viên"){openTab("member");return true}
    if(target==="Ví VinPay"||target==="Tiện ích"){openHome("utilities");return true}
    if(target==="Mua sắm"){openTab("events");return true}
    if(target==="VinCare"){openTab("offers");return true}
    const release:Record<string,string>={"Hồ sơ cá nhân":"profile","Thông báo":"notifications","VPoint":"points","Sinh lời":"earn"};
    if(release[target]){window.dispatchEvent(new CustomEvent("vinclub:release-open",{detail:release[target]}));return true}
    return false;
  };
  const originalBottomBar=<>
      <div className="vk-bar-fade" aria-hidden />
      <nav className="vk-bar" aria-label="Điều hướng chính">
        <button type="button" aria-current={tab === "home" && homeContent === "vinclub" ? "page" : undefined} onClick={() => openHome("vinclub")}>{tab === "home" && homeContent === "vinclub" ? <HomeSolidIcon /> : <HomeIcon />}<small>Trang chủ</small></button>
        <button type="button" aria-current={tab === "home" && homeContent !== "vinclub" ? "page" : undefined} onClick={() => openHome("utilities")}>{tab === "home" && homeContent !== "vinclub" ? <DashboardSquareSolidIcon /> : <DashboardSquareIcon />}<small>Tiện ích</small></button>
        <button type="button" aria-current={tab === "events" ? "page" : undefined} onClick={() => openTab("events")}>{tab === "events" ? <ShoppingBagSolidIcon /> : <ShoppingBagIcon />}<small>Mua sắm</small></button>
        <button type="button" aria-current={tab === "offers" ? "page" : undefined} onClick={() => openTab("offers")}>{tab === "offers" ? <VoucherSolidIcon /> : <VoucherIcon />}<small>VinCare</small></button>
        <span className="vk-qr"><button type="button" aria-label="Quét QR" onClick={()=>{if(picks.vinclubState===2)openTab("member");else setDevNote(Date.now())}}><QrCodeIcon /></button></span>
      </nav>
      <div className="vk-indicator" aria-hidden />
  </>;
  return <main data-gold-host={goldHost||undefined} id="vinclub-home" className={`vk-page vk-home-brand-black${tone === "dark" ? " dark" : ""}`} data-palette={mode === "gold" || mode === "luxe" ? mode : undefined} data-tier={tier} data-home-wireframe={mappedHome?homeWireframe:undefined} data-tet-banner={tetBanner ? "on" : "off"} data-tier-bg={tierBg || undefined} data-home-settled={homeSettled || undefined} data-home-reveal={homeReveal || undefined} inert={!ready} data-ready={ready} data-home-enter={(ready && !showSplash && homeLoaded) || undefined} data-direction={picks.direction} data-hierarchy={picks.hierarchy} data-home-skeleton={(tab === "home" && skeletonVisible) || undefined} data-skeleton-leaving={(homeLoaded && !showSplash) || undefined} data-home-loading={(!homeLoaded && tab === "home") || undefined} data-mode={tone} data-framed={(embedded && framed) || undefined}>
    {mappedHome&&showMenus&&!(embedded&&framed)&&<aside className="vk-panel hm-layout-panel" aria-label="Wireframe đã chốt"><h1>Home layout<small>Map vào visual gốc</small></h1><div className="hm-layout-controls">{([1,2,3] as const).map(value=><Button key={value} variant="secondary" size="32" aria-pressed={homeWireframe===value} onClick={()=>{setHomeWireframe(value);const url=new URL(location.href);url.searchParams.set("homeLayout",String(value));history.replaceState(null,"",url)}}>{value===1?"1 · Card đứng":value===2?"2 · Thẻ ngang":"3 · Gold perspective"}</Button>)}</div></aside>}
    {/* Option column: same panels as Home VinPay. Hidden only when another page hosts this one in a frame. */}
    {!showMenus && !(embedded && framed) && tab === "home" && <div className="vk-left">{picks.enhanced === 1 && <aside className="vk-panel" aria-label="Card đen"><h1>Card đen<small>{CARD_STYLES[picks.cardStyle ?? 3]}</small></h1><div className="vk-numbers" role="group" aria-label="Card đen">{CARD_STYLES.map((label, index) => <button type="button" key={label} title={label} aria-label={`Card ${index}. ${label}`} aria-pressed={(picks.cardStyle ?? 3) === index} onClick={() => { pick("cardStyle", index); pick("contentTabs", 0); }}>{index}</button>)}</div></aside>}<aside className="vk-panel" aria-label="Nền Trang chủ"><h1>Nền Trang chủ<small>{HOME_BG_OPTIONS.find(o => o.id === homeBg)?.label ?? "Vàng gốc"}</small></h1><Choice label="Nền" options={HOME_BG_OPTIONS} value={homeBg} onChange={pickHomeBg} /></aside></div>}
    {showMenus && !(embedded && framed) && <div className="vk-left">
      {tab === "home" && <aside className="vk-panel" aria-label="Nền Trang chủ"><h1>Nền Trang chủ<small>{HOME_BG_OPTIONS.find(o => o.id === homeBg)?.label ?? "Vàng gốc"}</small></h1><Choice label="Nền" options={HOME_BG_OPTIONS} value={homeBg} onChange={pickHomeBg} /></aside>}
      {tab === "home" && picks.enhanced === 1 && <aside className="vk-panel" aria-label="Card đen"><h1>Card đen<small>{CARD_STYLES[picks.cardStyle ?? 3]}</small></h1><div className="vk-numbers" role="group" aria-label="Card đen">{CARD_STYLES.map((label, index) => <button type="button" key={label} title={label} aria-label={`Card ${index}. ${label}`} aria-pressed={(picks.cardStyle ?? 3) === index} onClick={() => { pick("cardStyle", index); pick("contentTabs", 0); }}>{index}</button>)}</div></aside>}
      {tab === "home" && <aside className="vk-panel" aria-label="Visual tổng thể"><h1>Visual tổng thể<small>{HIERARCHIES[picks.hierarchy - 1]?.name}</small></h1><div className="vk-hierarchy-options" role="group" aria-label="Visual tổng thể">{HIERARCHIES.filter(item => item.id === 1).map(item => <Button key={item.id} variant="secondary" size="32" aria-pressed={picks.hierarchy === item.id} onClick={() => pick("hierarchy", item.id)}><span>{item.id}</span><span><strong>{item.name}</strong><small>{item.note}</small></span></Button>)}</div><details className="vk-visual-archive"><summary>Các option chưa chọn · lưu trữ</summary><div className="vk-hierarchy-options">{HIERARCHIES.filter(item => item.id !== 1).map(item => <Button key={item.id} variant="secondary" size="32" aria-pressed={picks.hierarchy === item.id} onClick={() => pick("hierarchy", item.id)}><span>{item.id}</span><span><strong>{item.name}</strong><small>{item.note}</small></span></Button>)}</div></details></aside>}
      {hookData && !FIXED_LAYOUT.has(approach) && tab === "home" && <aside className="vk-panel" aria-label="Layout"><h1>Layout<small>{LAYOUTS[layout - 1]}</small></h1><div className="vk-numbers" role="group" aria-label="Layout">{LAYOUTS.map((label, index) => <button type="button" key={label} title={label} aria-label={`Layout ${index + 1}. ${label}`} aria-pressed={layout === index + 1} onClick={() => { setLayout(index + 1); const url = new URL(location.href); url.searchParams.set("layout", String(index + 1)); history.replaceState(null, "", url); }}>{index + 1}</button>)}</div></aside>}
      {approach === "stack" && tab === "home" && STACK_OPTIONS.filter(section => !CONFIRMED_STACK_OPTIONS[section.key] && !["hook", "giftCount", "giftTone", "offerHeader"].includes(section.key)).map(section => <aside className="vk-panel" key={section.key} aria-label={section.title}><h1>{section.title}<small>{section.options[picks[section.key] - 1]}</small></h1>{SECTION_REVIEW[section.key] && <p className="vk-why">{SECTION_REVIEW[section.key]}</p>}{section.key === "hook" && HOOK_DETAILS[picks.hook] && <p className="vk-why">{HOOK_DETAILS[picks.hook].reward}<br />Nội dung và điều kiện minh họa để review concept.</p>}<div className="vk-numbers" role="group" aria-label={section.title}>{section.options.map((label, index) => section.key === "hook" && index === 7 ? null : <button type="button" key={label} title={label} aria-label={`${section.title} ${index + 1}. ${label}`} aria-pressed={picks[section.key] === index + 1} onClick={() => pick(section.key, index + 1)}>{index + 1}</button>)}</div></aside>)}
      {approach === "plan" && tab === "home" && SECTIONS.map(section => <aside className="vk-panel" key={section.key} aria-label={section.title}><h1>{section.title}<small>{section.options[picks[section.key] - 1]}</small></h1>{SECTION_REVIEW[section.key] && <p className="vk-why">{SECTION_REVIEW[section.key]}</p>}{section.key === "hook" && HOOK_DETAILS[picks.hook] && <p className="vk-why">{HOOK_DETAILS[picks.hook].reward}<br />Nội dung và điều kiện minh họa để review concept.</p>}<div className="vk-numbers" role="group" aria-label={section.title}>{section.options.map((label, index) => section.key === "hook" && index === 7 ? null : <button type="button" key={label} title={label} aria-label={`${section.title} ${index + 1}. ${label}`} aria-pressed={picks[section.key] === index + 1} onClick={() => pick(section.key, index + 1)}>{index + 1}</button>)}</div></aside>)}
      {tab === "offers" && STACK_OPTIONS.filter(section => ["hook", "giftCount", "giftTone"].includes(section.key)).map(section => <aside className="vk-panel" key={section.key} aria-label={section.title}><h1>{section.title}<small>{section.options[picks[section.key] - 1]}</small></h1><div className="vk-numbers" role="group" aria-label={section.title}>{section.options.map((label, index) => section.key === "hook" && index === 7 ? null : <Button variant="secondary" size="32" key={label} title={label} aria-label={`${section.title} ${index + 1}. ${label}`} aria-pressed={picks[section.key] === index + 1} onClick={() => pick(section.key, index + 1)}>{index + 1}</Button>)}</div></aside>)}


    </div>}

    {!(embedded && framed) && <div className="vk-config-stack">
      {tab === "events" && <PartnerPanel />}
      <nav className="vk-theme-dock vk-config-dock" aria-label="Người dùng"><p>Người dùng</p>{[[0, "Mặc định", "Home hiện tại"], [1, "Chưa đăng ký", "Hạng Thành viên, ví chưa có"], [2, "Đã đăng ký", "Chọn hạng bên dưới"]].map(([v, l, d]) => <button type="button" key={v} aria-pressed={(picks.persona ?? 0) === v} onClick={() => chooseScenario(v as number, tier === GUEST_TIER && v === 2 ? "Vàng" : tier)}>{l}<small>{d}</small></button>)}</nav>
      <nav className="vk-theme-dock vk-config-dock" aria-label="Hạng"><p>Hạng</p>{TIERS.map(name => { const locked = picks.persona === 1 && name !== GUEST_TIER; return <button type="button" key={name} data-tier={name} aria-pressed={tier === name} disabled={locked} onClick={() => applyScenario({}, name)}><i aria-hidden />{TIER_LABELS[name]}{picks.persona === 1 && name === GUEST_TIER && <small>Chưa đăng ký</small>}{picks.persona === 2 && ["Vàng", "Bạch Kim", "Kim Cương"].includes(name) && <small>{["Bạch Kim", "Kim Cương"].includes(name) ? "Nhà · xe" : "Tích VPoint"}</small>}</button>; })}</nav>
      {(picks.persona ?? 0) > 0 && <nav className="vk-theme-dock vk-config-dock" aria-label="Trạng thái"><p>Trạng thái</p>
        <button type="button" role="switch" aria-checked={picks.persona === 1 || picks.ekyc === 1} disabled={picks.persona === 1} onClick={() => applyScenario({ ekyc: picks.ekyc ? 0 : 1 }, tier)}>Ví chưa xong eKYC<small>{picks.persona === 1 ? "Luôn bật" : picks.ekyc ? "Bật" : "Tắt"}</small></button>
        {picks.persona === 2 && <button type="button" role="switch" aria-checked={picks.bill === 1} onClick={() => applyScenario({ bill: picks.bill ? 0 : 1 }, tier)}>Có hóa đơn<small>{picks.bill ? "Bật" : "Tắt"}</small></button>}
        <p>Game hằng ngày</p>{[[0, "Tắt"], [1, "Điểm danh"], [2, "Cào thẻ"]].map(([v, l]) => <button type="button" key={v} aria-pressed={(picks.game ?? 0) === v} onClick={() => applyScenario({ game: v as number }, tier)}>{l}</button>)}
      </nav>}
      <nav className="vk-theme-dock vk-config-dock" aria-label="Banner Mở Cửa Tết"><p>Mở Cửa Tết</p><button type="button" role="switch" aria-label="Hiện banner Mở Cửa Tết" aria-checked={tetBanner} onClick={toggleTetBanner}>Banner Mở Cửa Tết<small>{tetBanner ? "Bật" : "Tắt"}</small></button></nav>
      <nav className="vk-theme-dock vk-config-dock vk-tier-bg-dock" aria-label="Nền theo hạng"><p>Nền theo hạng</p>{[{ id: 0, label: "Tắt", note: "Nền gốc" }, ...TIER_BGS].map(item => <button type="button" key={item.id} data-tier-bg-option={item.id} aria-pressed={tierBg === item.id} onClick={() => { setTierBg(item.id); const url = new URL(location.href); url.searchParams.set("tierBg", String(item.id)); history.replaceState(null, "", url); }}><i aria-hidden />{item.label}<small>{item.note}</small></button>)}</nav>
    </div>}
    {!(embedded && framed) && tab === "home" && <aside className="vk-persona-dock" aria-label="Ảnh hưởng của cấu hình">
      <p>Ảnh hưởng</p>
      {scenario ? <div className="vk-persona-config"><strong>{scenario.name}<small>{scenario.segment}</small></strong><ol>{scenario.blocks.map(k => <li key={k}>{BLOCK_LABELS[k]}</li>)}</ol><p className="vk-persona-why">{scenario.why}</p></div> : <p className="vk-persona-why">{"Home mặc định. Chọn Chưa đăng ký hoặc Đã đăng ký để sắp khối theo nhu cầu."}</p>}
      <dl className="vk-impact">
        <div><dt>Sheet Home</dt><dd>{scenario ? `${scenario.blocks.length} khối theo kịch bản` : "Khối mặc định"}</dd></div>
        <div><dt>Thẻ hạng · tag</dt><dd>Huy hiệu {tier}</dd></div>
        <div><dt>Tab Hạng</dt><dd>{tier === "Bạc" || tier === "Bạch Kim" ? tier : tier === "Vàng" ? "Vàng" : "Hiện như Vàng"}</dd></div>
        <div><dt>VinPay mini-app</dt><dd>{mode === "light" ? "Sáng" : mode === "dark" ? "Tối" : "Premium"}</dd></div>
      </dl>
    </aside>}
    <div className="vk-phone-col">
    {showMenus && !(embedded && framed) && <p className="vk-frame-name">{tab === "events" ? <>Mua sắm<small>Chợ VinClub · Không gian thương mại số</small></> : tab === "offers" ? <>VinCare<small>Dạng sheet</small></> : tab === "member" ? <>Hạng<small>Hạng, đặc quyền và huy hiệu</small></> : <><b>{number(current.id)}</b> {current.name}<small>{current.ref}</small></>}</p>}
    <div className={`vk-phone${tab === "member" ? " dark" : ""}`} data-home-copy={copiedHome||undefined} data-approach={approach} data-tab={tab} data-frame-flow={(frameFlowOpen && tab === "home" && homeContent === "utilities") || undefined}>
      {mappedHome&&<div className="home-copy" hidden={!copiedHome} inert={releaseBusy||showSplash||!homeLoaded}><HomeScreen key={homeWireframe} direction={copiedDirection} onNavigate={navigateCopiedHome} nativeChrome/></div>}
      <div data-mini-app-host inert={releaseBusy || miniApp || gameOpen || onboardingOpen || showSplash || (!homeLoaded && tab === "home")} aria-hidden={releaseBusy || miniApp || gameOpen || onboardingOpen || showSplash || (!homeLoaded && tab === "home") || undefined}>{tab !== "home" && <div className="vk-scroll" key={tab} onClickCapture={guardLevel1}>
        <div className="vk-status">9:41</div>
        {tab === "home" && homeContent === "utilities" ? null : tab === "events" ? <EventsPage enhanced={picks.enhanced === 1} /> : tab === "offers" ? <OffersPage opts={picks} /> : tab === "member" ? picks.vinclubState === 2 ? null : <Membership source={null} points={12450} onClose={() => openTab("home")} savedVouchers={[]} onVoucher={() => openTab("offers")} /> : null}
      </div>}
      {/* Trang chủ stays mounted: switching tabs hides it instead of remounting, so text/entry animations and images don't replay. */}
      <div className="vk-scroll" data-keep-home hidden={tab !== "home" || homeContent === "utilities"} onClickCapture={guardLevel1}>
        <div className="vk-status">9:41</div>
        {mappedHome ? null : hookData ? <HookHome key={hookData.id} a={hookData} layout={layout} opts={picks} onOption={pick} tier={tier} onPay={() => setMiniApp(true)} onMember={() => openTab("member")} /> : <Plan tier={tier} onPay={() => setMiniApp(true)} onMember={() => openTab("member")} picks={picks} />}
      </div>
      {vinpayWarm && <iframe className="vk-utilities-frame" data-idle={!utilitiesActive || undefined} aria-hidden={!utilitiesActive || undefined} tabIndex={utilitiesActive ? undefined : -1} title="Tiện ích · ví V-Smart" src={vinpaySrc} />}
      {utilitiesActive && <div className="vk-status vk-utilities-status" aria-hidden>9:41</div>}
      {devNote > 0 && <div className="vk-dev-note" role="status" key={devNote}>Tính năng đang được phát triển</div>}
      {!copiedHome&&originalBottomBar}
      </div>
      {picks.vinclubState !== 2 && tab === "home" && homeContent === "vinclub" && homeLoaded && !showSplash && !releaseBusy && !miniApp && !gameOpen && !onboardingOpen && <SiriSearch tier={tier} onOpen={target => target==="wallet"?openHome("utilities"):target==="dev"?setDevNote(Date.now()):openTab(target)} />}
      {copiedHome&&<div className="home-original-bottom" inert={releaseBusy||showSplash||!homeLoaded}>{originalBottomBar}</div>}
      <LegacyEnhancements guest={picks.vinclubState === 2} enabled={picks.enhanced === 1} loaded={homeLoaded && !showSplash} mode={tone} memberTier={tier} onBusy={setReleaseBusy}/>
      {/* Màn chào có mặt ngay từ HTML server (nền đen) để không lộ Trang chủ trước; video/3D gắn sau khi JS sẵn sàng */}
      {showSplash && <div className="vk-launch glass-studies">{ready && <GlassLaunchPreview look="jewel-glass" paused={false} onComplete={finishSplash} onExitStart={revealHome}/>}</div>}
      {miniApp && <VinPayMiniApp onClose={closeMiniApp} mode={tone}/>}
      {gameOpen && <TetGame onClose={closeGame}/>}
      {onboardingOpen && membershipStage === "story" && <VinClubOnboarding onActivate={() => setMembershipStage("activation")} onClose={() => { setMembershipStage(null); openTab("home"); }} />}
      {onboardingOpen && membershipStage === "activation" && <VinClubActivation mode={tone} onBack={() => { setMembershipStage(null); openTab("home"); }} onActivate={() => { pick("vinclubState", 1); setMembershipStage(null); openTab("home"); setOnboardingZoom(value=>value+1); }} />}
    </div>
    </div>
    {showMenus && !(embedded && framed) && approach === "stack" && tab === "home" && <section className="vk-confirmed" aria-label="Các tuỳ chỉnh đã chốt">
      {approach === "stack" && tab === "home" && STACK_OPTIONS.filter(section => CONFIRMED_STACK_OPTIONS[section.key]).map(section => {
        const confirmed = CONFIRMED_STACK_OPTIONS[section.key];
        const option = (label: string, index: number) => <button type="button" key={label} title={label} aria-label={`${section.title} ${index + 1}. ${label}`} aria-pressed={picks[section.key] === index + 1} onClick={() => pick(section.key, index + 1)}>{index + 1}</button>;
        return <aside className="vk-panel" key={section.key} aria-label={section.title}>
          <h1>{section.title}<small>Đã chốt {confirmed} · {section.options[confirmed - 1]}</small></h1>
          <div className="vk-numbers" role="group" aria-label={section.title}>{option(section.options[confirmed - 1], confirmed - 1)}</div>
          <details className="vk-archive" open={picks[section.key] !== confirmed || undefined}>
            <summary>Archive ({section.options.length - 1})</summary>
            <div className="vk-numbers" role="group" aria-label={`Archive ${section.title}`}>{section.options.map((label, index) => index + 1 !== confirmed ? option(label, index) : null)}</div>
          </details>
        </aside>;
      })}
    </section>}
  </main>;
}

