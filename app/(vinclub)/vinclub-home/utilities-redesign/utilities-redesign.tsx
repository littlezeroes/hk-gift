"use client";
/* eslint-disable @next/next/no-img-element -- Reuse existing local illustrations at explicit dimensions in this prototype. */

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDownLeft, ArrowLeft, ArrowUpDown, ArrowUpRight, ChevronRight, Clock3, Eye, EyeOff, Grid2X2, Search, ScanLine, Wallet, X } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { Card } from "@vinclub/components/ui/card";
import { Input } from "@vinclub/components/ui/input";
import { StatusBar } from "@vinclub/components/ui/header";
import { ItemListItem } from "@vinclub/components/ui/item-list";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@vinclub/components/ui/sheet";
import { HomeIcon, DashboardSquareSolidIcon, ShoppingBagIcon, VoucherIcon } from "../december/source-icons";
import "./utilities-redesign.css";
import "./sculpted-gold.css";

const PointsSculpture = dynamic(() => import("./points-sculpture"), { ssr: false });

type Scenario = "active" | "inactive" | "bills";
type Service = { id: string; label: string; description: string; art: string; view?: string; route?: string };
const green = "/vinclub-visual/vinclub/icon-service-green-v2/";
const points = "/vinclub-visual/vinclub/icon-service/";
const paymentServices: Service[] = [
  { id: "phone", label: "Nạp điện thoại", description: "Nạp tiền di động", art: green + "phone.webp", view: "bills" },
  { id: "data", label: "Data", description: "Gói data di động", art: green + "data.webp", view: "bills" },
  { id: "bills", label: "Hóa đơn", description: "Hóa đơn của tôi", art: green + "bill.webp", view: "bills" },
  { id: "electricity", label: "Điện", description: "Thanh toán tiền điện", art: green + "electricity.webp", view: "bills" },
  { id: "water", label: "Nước", description: "Thanh toán tiền nước", art: green + "water.webp", view: "bills" },
  { id: "internet", label: "Internet/WiFi", description: "Thanh toán internet", art: green + "internet.webp", view: "bills" },
];
const pointServices: Service[] = [
  { id: "voucher", label: "Đổi voucher", description: "Dùng VPoint đổi ưu đãi trong VinClub.", art: points + "voucher-vpoint.webp" },
  { id: "greensm", label: "Đi Green SM", description: "Khám phá dịch vụ di chuyển Green SM.", art: points + "greensm.webp" },
  { id: "vinfast", label: "Mua xe VinFast", description: "Khám phá các dòng xe VinFast.", art: points + "vinfast.webp" },
  { id: "vinpearl", label: "Đặt phòng Vinpearl", description: "Khám phá kỳ nghỉ tại Vinpearl.", art: points + "vinpearl.webp" },
];
const financeServices: Service[] = [
  { id: "earn", label: "Sinh lời", description: "Số dư Sinh lời", art: green + "saving.webp", view: "earn" },
  { id: "loan", label: "Khoản vay", description: "Quản lý khoản vay", art: green + "loan.webp", route: "/cash-loan" },
];
const allServices = [...paymentServices, ...pointServices, ...financeServices];
const fold = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const legacyBase = "/ui-templates/sumeria/vsp?host=vinclub&header=glass&walletLook=whiteglass&reminders=0&embedded=1&hostBack=1&hostTab=1&mode=light";

function ServiceButton({ service, onOpen }: { service: Service; onOpen: (service: Service) => void }) {
  return <Button variant="secondary" className="ur-flat ur-service" onClick={() => onOpen(service)}>
    {/* Local illustrations already used by the source screen. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={service.art} width={48} height={48} alt="" />
    <span className="ur-service-label">{service.label}</span>
  </Button>;
}

function UtilitiesScreen({ scenario, visual }: { scenario: Scenario; visual: boolean }) {
  const [concealed, setConcealed] = useState(false);
  const [catalogue, setCatalogue] = useState(false);
  const [query, setQuery] = useState("");
  const [detail, setDetail] = useState<Service | null>(null);
  const [flow, setFlow] = useState<{ title: string; src: string } | null>(null);
  const [flowLoaded, setFlowLoaded] = useState(false);
  const [flowFailed, setFlowFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const loadTimeout = useRef<number | undefined>(undefined);
  const active = scenario !== "inactive";
  const showFlow = (title: string, params: string) => {
    setCatalogue(false); setDetail(null); setFlowLoaded(false); setFlowFailed(false);
    setFlow({ title, src: legacyBase + params });
  };
  const activate = () => {
    setFlowLoaded(false); setFlowFailed(false);
    setFlow({ title: "Kích hoạt VinPay", src: "/driver-care/activate?embedded=1&wallet=1&hostCanvas=sumeria&brand=vsp&theme=light" });
  };
  const openService = (service: Service) => {
    if (service.view) showFlow(service.label, `&view=${service.view}`);
    else if (service.route) {
      setCatalogue(false); setFlowLoaded(false); setFlowFailed(false);
      setFlow({ title: service.label, src: service.route });
    } else { setCatalogue(false); setDetail(service); }
  };
  useEffect(() => {
    if (!flow) return;
    loadTimeout.current = window.setTimeout(() => setFlowFailed(true), 20000);
    const receive = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === "mini-app:close" || event.data?.type === "vsp-activation-close") setFlow(null);
    };
    window.addEventListener("message", receive);
    return () => { clearTimeout(loadTimeout.current); window.removeEventListener("message", receive); };
  }, [flow, retry]);
  const matches = allServices.filter(service => fold(service.label + " " + service.description).includes(fold(query)));

  return <main className={`ur-screen ${visual ? "ur-art" : ""}`} data-scenario={scenario}>
    <header className="ur-header">
      <StatusBar />
      <div className="ur-title-row"><div>{visual && <span className="ur-club-label">VINCLUB · EVERYDAY</span>}<h1>Tiện ích</h1></div><Button variant="secondary" size="32" className="ur-history" onClick={() => showFlow("Lịch sử", "&view=history")}><Clock3 size={18} />Lịch sử</Button></div>
    </header>
    <div className="ur-scroll">
      <section className="ur-account" aria-label="Ví VinPay">
        <Card className="ur-wallet rounded-28 border-0 shadow-none">
          {visual && <div className="ur-wallet-engraving" aria-hidden="true"><span /><span /><span /><span /><span /></div>}
          <div className="ur-wallet-heading"><span><Wallet size={18} />VinPay</span><Button variant="secondary" className="ur-icon" aria-label={concealed ? "Hiện số dư" : "Ẩn số dư"} aria-pressed={concealed} onClick={() => setConcealed(!concealed)}>{concealed ? <EyeOff size={18} /> : <Eye size={18} />}</Button></div>
          {active ? <><p className="ur-wallet-caption">Tài khoản chính</p><p className="ur-amount" aria-label={concealed ? "Số dư đã ẩn" : "Số dư 2.328.000 đồng"}>{concealed ? "••••••" : "2.328.000"}<span>đ</span></p></> : <div className="ur-activation"><p>Ví cho những tiện ích mỗi ngày</p><Button variant="secondary" size="32" onClick={activate}>Kích hoạt VinPay<ArrowUpRight size={16} /></Button></div>}
          {visual && active && <span className="ur-wallet-footnote">Sẵn sàng cho mỗi ngày</span>}
        </Card>
        <div className="ur-money-actions" aria-label="Giao dịch ví">{[
          { label: "Nạp / Rút", Icon: ArrowUpDown, params: "&flow=F01-S01" },
          { label: "Chuyển tiền", Icon: ArrowUpRight, params: "&flow=F06-S01" },
          { label: "Nhận tiền", Icon: ArrowDownLeft, params: "&flow=F13-S01" },
        ].map(({ label, Icon, params }) => <Button key={label} variant="secondary" className="ur-flat ur-money-action" onClick={() => {
          if (!active) activate();
          else if (label === "Nhận tiền") setDetail({ id: "receive", label, description: "Nhận tiền vào ví VinPay.", art: "" });
          else showFlow(label, params);
        }}><span className="ur-action-icon"><Icon size={23} /></span><span>{label}</span></Button>)}</div>
      </section>

      {scenario === "bills" && <Card className="ur-bill-reminder rounded-14 border-0 shadow-none"><div><strong>Hóa đơn đến hạn</strong><p>Xem và thanh toán hóa đơn của bạn</p></div><Button variant="secondary" size="32" onClick={() => showFlow("Hóa đơn", "&view=bills")}>Xem<ChevronRight size={16} /></Button></Card>}

      <section className="ur-section" aria-labelledby="ur-payments-title">
        <div className="ur-section-heading"><h2 id="ur-payments-title">{visual ? "Mỗi ngày, nhẹ tênh" : "Thanh toán hằng ngày"}</h2><Button variant="secondary" size="32" className="ur-flat ur-text-action" onClick={() => { setQuery(""); setCatalogue(true); }}>Tất cả<ChevronRight size={16} /></Button></div>
        <div className="ur-service-grid">{paymentServices.slice(0, 3).map(service => <ServiceButton key={service.id} service={service} onOpen={openService} />)}<Button variant="secondary" className="ur-flat ur-service" onClick={() => { setQuery(""); setCatalogue(true); }}><span className="ur-more-icon"><Grid2X2 size={24} /></span><span className="ur-service-label">Dịch vụ khác</span></Button></div>
      </section>

      <section className="ur-section ur-points" aria-labelledby="ur-points-title">
        {visual ? <div className="ur-points-hero"><div className="ur-points-copy"><h2 id="ur-points-title">VPOINT CỦA BẠN</h2><p className="ur-points-value">{concealed ? "••••" : "12.450"}</p><p>Dành cho điều bạn thích.</p><Button variant="secondary" size="32" className="ur-flat ur-points-cta" onClick={() => openService(pointServices[0])}>Khám phá ưu đãi<ArrowUpRight size={16} /></Button></div><PointsSculpture /></div> : <div className="ur-section-heading"><h2 id="ur-points-title">Dùng VPoint</h2><span className="ur-point-balance">{concealed ? "••••" : "12.450"}<small>VPoint</small></span></div>}
        <div className="ur-service-grid">{pointServices.map(service => <ServiceButton key={service.id} service={service} onOpen={openService} />)}</div>
      </section>

      {visual && <section className="ur-section ur-experience" aria-labelledby="ur-experience-title"><div className="ur-section-heading"><h2 id="ur-experience-title">Một chút thảnh thơi</h2><span className="ur-edition">VINCLUB SELECT</span></div><Button variant="secondary" className="ur-experience-card" onClick={() => openService(pointServices[3])}><img src="/vinclub-visual/utilities-sculpted-gold/coastal-retreat.webp" alt="Mô hình kiến trúc ven biển bằng đá sáng với hồ nước xanh" width={700} height={467} /><span className="ur-experience-caption"><span><small>CẢM HỨNG NGHỈ DƯỠNG</small><strong>Đổi nhịp, thêm trải nghiệm.</strong></span><span className="ur-experience-arrow"><ArrowUpRight size={20} /></span></span></Button></section>}

      <section className="ur-section ur-finance" aria-labelledby="ur-finance-title"><h2 id="ur-finance-title">Tài chính</h2><Card className="ur-finance-card rounded-28 border-0 shadow-none">{financeServices.map((service, index) => <ItemListItem key={service.id} label={service.label} sublabel={service.id === "earn" ? active ? concealed ? "Số dư đã ẩn" : "12.500.000đ" : "Khám phá Sinh lời" : service.description} divider={index === 0} showChevron onPress={() => openService(service)} prefix={
        // eslint-disable-next-line @next/next/no-img-element
        <img src={service.art} width={44} height={44} alt="" />
      } />)}</Card></section>

      <section className="ur-section ur-recommendations" aria-labelledby="ur-recommendations-title"><h2 id="ur-recommendations-title">Dành cho bạn</h2><Card className="ur-promo rounded-28 border-0 shadow-none"><div><span className="ur-eyebrow">SINH LỜI</span><h3>Vừa chi tiêu,<br />vừa sinh lời</h3><p>Đến 5,7%/năm</p><Button variant="secondary" size="32" onClick={() => showFlow("Sinh lời", "&view=earn")}>Xem chi tiết<ArrowUpRight size={16} /></Button></div>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={green + "saving.webp"} width={112} height={112} alt="" /></Card><ItemListItem label="Chủ động cho những dự định mới" sublabel="Khám phá giải pháp vay linh hoạt" showChevron onPress={() => openService(financeServices[1])} /></section>
    </div>

    <footer className="ur-footer"><nav aria-label="Điều hướng chính"><div className="ur-nav-tabs">{[
      { label: "Trang chủ", Icon: HomeIcon, route: "/vinclub-home/visual-10?visual=V15&layout=2" },
      { label: "Tiện ích", Icon: DashboardSquareSolidIcon, route: "" },
      { label: "Mua sắm", Icon: ShoppingBagIcon, route: "/vinclub-home?tab=events&embedded=1&launch=0&user=member" },
      { label: "VinCare", Icon: VoucherIcon, route: "/vinclub-home?tab=offers&embedded=1&launch=0&user=member" },
    ].map(({ label, Icon, route }) => <Button key={label} variant="secondary" className={`ur-flat ur-nav-item ${!route ? "ur-current" : ""}`} aria-current={!route ? "page" : undefined} onClick={() => route ? location.assign(route) : document.querySelector(".ur-scroll")?.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}><Icon /><small>{label}</small></Button>)}</div><Button aria-label="Quét QR" className="ur-scan" onClick={() => active ? showFlow("Quét QR", "&flow=F10-S01") : activate()}><ScanLine size={25} /></Button></nav><div className="ur-home-indicator" aria-hidden="true" /></footer>

    <Sheet open={catalogue} onOpenChange={setCatalogue}><SheetContent side="bottom" showCloseButton={false} className="ur-sheet"><div className="ur-sheet-heading"><div><SheetTitle>Tất cả tiện ích</SheetTitle><SheetDescription>Thanh toán, VPoint và tài chính</SheetDescription></div><Button variant="secondary" className="ur-close" aria-label="Đóng danh sách tiện ích" onClick={() => setCatalogue(false)}><X size={20} /></Button></div><div className="ur-search"><Search size={20} /><Input autoComplete="off" aria-label="Tìm tiện ích" placeholder="Tìm tiện ích" value={query} onChange={event => setQuery(event.target.value)} />{query && <Button variant="secondary" className="ur-close" aria-label="Xóa tìm kiếm" onClick={() => setQuery("")}><X size={18} /></Button>}</div><div className="ur-catalogue" aria-live="polite">{matches.length ? matches.map(service => <ItemListItem key={service.id} label={service.label} sublabel={service.description} showChevron onPress={() => openService(service)} prefix={
      // eslint-disable-next-line @next/next/no-img-element
      <img src={service.art} width={44} height={44} alt="" />
    } />) : <div className="ur-empty"><Search size={28} /><h3>Chưa tìm thấy tiện ích</h3><p>Thử tên khác, như “điện” hoặc “VPoint”.</p><Button variant="secondary" size="32" onClick={() => setQuery("")}>Xóa tìm kiếm</Button></div>}</div></SheetContent></Sheet>

    <Sheet open={Boolean(detail)} onOpenChange={open => { if (!open) setDetail(null); }}><SheetContent side="bottom" showCloseButton={false} className="ur-sheet ur-detail"><div className="ur-sheet-heading"><SheetTitle>{detail?.label}</SheetTitle><Button variant="secondary" className="ur-close" aria-label="Đóng chi tiết" onClick={() => setDetail(null)}><X size={20} /></Button></div><SheetDescription>{detail?.description}</SheetDescription><p>Chức năng này chưa có trong bản thử nghiệm.</p><Button onClick={() => setDetail(null)}>Đã hiểu</Button></SheetContent></Sheet>

    <Sheet open={Boolean(flow)} onOpenChange={open => { if (!open) setFlow(null); }}><SheetContent side="bottom" showCloseButton={false} className="ur-flow"><div className="ur-flow-header"><Button variant="secondary" className="ur-close" aria-label="Quay lại Tiện ích" onClick={() => setFlow(null)}><ArrowLeft size={22} /></Button><SheetTitle>{flow?.title}</SheetTitle><span className="ur-demo-badge">Bản thử nghiệm</span></div><SheetDescription className="sr-only">Mở luồng có sẵn trong prototype. Số dư và giao dịch là dữ liệu mẫu.</SheetDescription>{!flowLoaded && !flowFailed && <p className="ur-flow-status" role="status">Đang mở {flow?.title.toLowerCase()}…</p>}{flowFailed && <div className="ur-flow-status" role="alert"><p>Chưa mở được nội dung.</p><Button variant="secondary" onClick={() => { setFlowLoaded(false); setFlowFailed(false); setRetry(value => value + 1); }}>Thử lại</Button></div>}{flow && <iframe key={flow.src + retry} ref={frame} title={flow.title} src={flow.src} hidden={flowFailed} onLoad={() => { clearTimeout(loadTimeout.current); setFlowLoaded(true); setFlowFailed(false); }} />}</SheetContent></Sheet>
  </main>;
}

export default function UtilitiesRedesign() {
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState(false);
  const [scenario, setScenario] = useState<Scenario>("active");
  const [visual, setVisual] = useState(true);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const value = params.get("scenario");
    setVisual(params.get("visual") !== "original");
    if (value === "inactive" || value === "bills") setScenario(value);
    setPreview(params.get("screen") !== "1" && matchMedia("(min-width: 600px)").matches);
    setReady(true);
  }, []);
  if (!ready) return <div className="ur-loading" aria-label="Đang mở Tiện ích" aria-busy="true" />;
  if (!preview) return <UtilitiesScreen scenario={scenario} visual={visual} />;
  return <div className={`ur-preview ${visual ? "ur-art-preview" : ""}`}><aside className="ur-preview-note"><span>VINCLUB / VISUAL EXPLORATION 01</span><h1>{visual ? <>Tiện ích.<br /><em>Thêm cảm hứng.</em></> : <>Tiện ích,<br />rõ việc hơn.</>}</h1><p>{visual ? "Những việc nhỏ mỗi ngày. Một thế giới trải nghiệm phía sau." : "Ví gọn hơn. Dịch vụ được nhóm theo việc cần làm."}</p><div className="ur-visual-switch" role="group" aria-label="So sánh thiết kế"><button aria-pressed={visual} onClick={() => setVisual(true)}>Sculpted gold</button><button aria-pressed={!visual} onClick={() => setVisual(false)}>Bản trước</button></div><a href="/vinclub-home/v15">Mở bản gốc v15 ↗</a><label>Trạng thái<select aria-label="Trạng thái bản thử" value={scenario} onChange={event => setScenario(event.target.value as Scenario)}><option value="active">Đã mở ví</option><option value="inactive">Chưa mở ví</option><option value="bills">Hóa đơn đến hạn</option></select></label><small>Dữ liệu mẫu · Prototype web<br />{visual ? "VPoint 3D · GLSL · Ảnh tạo riêng" : "Chưa kiểm chứng trên thiết bị native."}</small></aside><iframe className="ur-preview-frame" title="Tiện ích redesign · 393 × 852" src={`/vinclub-home/utilities-redesign?screen=1&scenario=${scenario}&visual=${visual ? "sculpted" : "original"}`} width={393} height={852} /></div>;
}
