"use client";
/* Home theo nhu cầu user. Trục chính: Chưa đăng ký / Đã đăng ký VinClub; sau đó hạng + công tắc (ví chưa xong eKYC, hóa đơn, game).
   Mục tiêu: lý do mở app mỗi ngày (điểm danh / cào thẻ, voucher mới, Vingroup hôm nay, nhắc hóa đơn).
   Luật VPoint (Joey, 04/11/2026): chỉ từ Vàng mới tích VPoint khi chi tiêu ở P&L; Thành viên/Bạc chỉ nhận qua chuyển tặng và phải eKYC.
   Mọi số liệu là dữ liệu mẫu để review concept. URL: ?user=guest|member&tier=&ekyc=1&bill=1&game=checkin|scratch */
import { useState, type ReactNode } from "react";
import { Button } from "@vinclub/components/ui/button";
import { DetailsIcon } from "./source-icons";
import "./persona-home.css";

export type BlockKey = "register" | "vpoint" | "bill" | "game" | "resume-club" | "resume-ekyc" | "alert" | "focus" | "vinpay" | "gsm" | "car" | "home" | "premium" | "expiring" | "perks" | "flash" | "experience" | "news";
type Focus = { eyebrow: string; title: string; desc: string; cta: string; image: string; offer?: Offer };
export type UserStage = "guest" | "member";
export type Persona = { id: number; user: UserStage; tier: string; name: string; segment: string; mode: "light" | "dark" | "luxe"; why: string; focus?: Focus; alert?: { title: string; desc: string; cta: string }; blocks: BlockKey[]; premium: boolean; canEarn: boolean; game: number };
/* Cấu hình review: user 0 Mặc định · 1 Chưa đăng ký · 2 Đã đăng ký; game 0 Tắt · 1 Điểm danh · 2 Cào thẻ */
export type Flags = { user?: number; tier?: string; ekyc?: number; bill?: number; game?: number };
export const GUEST_TIER = "Thành viên";
export const PREMIUM_TIERS = ["Bạch Kim", "Kim Cương"];
export const EARN_TIERS = ["Vàng", "Bạch Kim", "Kim Cương"];
export const userOf = (param?: string | null) => (["guest", "new", "club-pending"].includes(param ?? "") ? 1 : ["member", "returning", "ekyc-pending"].includes(param ?? "") ? 2 : 0);
export const userParam = (user?: number) => (user === 1 ? "guest" : user === 2 ? "member" : undefined);
export const gameOf = (param?: string | null) => (param === "checkin" ? 1 : param === "scratch" ? 2 : 0);
export const gameParam = (game?: number) => (game === 1 ? "checkin" : game === 2 ? "scratch" : undefined);
export function scenarioFor({ user, tier = "Vàng", ekyc = 0, bill = 0, game = 0 }: Flags): Persona | undefined {
  if (!user) return undefined;
  if (user === 1) return { id: 1, user: "guest", tier: GUEST_TIER, premium: false, canEarn: false, game, mode: "light",
    name: "Chưa đăng ký VinClub", segment: "Thành viên · ví chưa kích hoạt · đã dùng Xanh SM, WinMart",
    why: "Chưa hiểu VPoint, chưa có ví. Một việc chính: đăng ký (eKYC một lần cho cả VinClub và ví). Giải thích VPoint đúng luật: nhận khi được tặng, lên Vàng mới tích khi chi tiêu. Ưu đãi gợi ý từ lịch sử dùng Vingroup. Vingroup hôm nay" + (game ? " và game hằng ngày" : "") + " cho lý do quay lại.",
    blocks: ["register", "vpoint", ...(game ? ["game" as const] : []), "gsm", "news"] };
  const premium = PREMIUM_TIERS.includes(tier), canEarn = EARN_TIERS.includes(tier);
  const reasons = [ekyc && "ví chưa xong eKYC nên chưa nhận được VPoint chuyển tặng, chưa nạp/trả", bill && "hóa đơn đến hạn là việc phải làm", game && (game === 1 ? "điểm danh giữ chuỗi ngày" : "mỗi ngày một lượt cào"), premium ? "voucher xoay quanh nhà và xe" : canEarn ? "voucher theo thói quen chi tiêu, có tích VPoint" : "chưa tích VPoint khi chi tiêu: nhắc lên Vàng"].filter(Boolean);
  return { id: 2, user: "member", tier, premium, canEarn, game, mode: premium ? "luxe" : "light",
    name: `Đã đăng ký · ${tier}`, segment: premium ? "Cư dân Vinhomes, chủ xe VinFast" : canEarn ? "Tích VPoint khi chi tiêu tại Vingroup" : "Chỉ nhận VPoint qua chuyển tặng",
    why: "Việc cần làm lên đầu, rồi lý do mở app mỗi ngày: " + reasons.join("; ") + ". Sau đó sự kiện và Vingroup hôm nay.",
    blocks: [...(ekyc ? ["resume-ekyc" as const] : []), ...(bill ? ["bill" as const] : []), ...(game ? ["game" as const] : []), ...(!canEarn && !ekyc ? ["vpoint" as const] : []), "gsm", "experience", "news"] };
}
export const BLOCK_LABELS: Record<BlockKey, string> = { register: "Đăng ký VinClub", vpoint: "VPoint là gì?", bill: "Hóa đơn đến hạn", game: "Game hằng ngày", "resume-club": "Tiếp tục đăng ký VinClub", "resume-ekyc": "Ví chưa xong eKYC", alert: "Nhắc việc có hạn", focus: "Việc chính", vinpay: "VinPay là gì?", gsm: "Ưu đãi dành cho bạn", car: "Xe của bạn", home: "Nhà của bạn", premium: "Đặc quyền Bạch Kim", expiring: "Voucher sắp hết hạn", perks: "Đặc quyền · Ưu đãi", flash: "Flash sale", experience: "Sự kiện dành cho bạn", news: "Vingroup hôm nay" };

const open = (view: string) => window.dispatchEvent(new CustomEvent("vinclub:release-open", { detail: view }));
export const ICON = "/ui-templates/sumeria/home/gold-sharp/";
/* Icon service (dịch vụ + lợi ích) theo visual-system mode "vinclub": chrome bạc + kính xanh */
const SVC_MAP: Record<string, string> = { "svc-bill": "bill", "svc-gift": "gift", "svc-card": "card", wallet: "wallet", "svc-plug": "electricity", internet: "internet" };
const svc = (name: string) => `/vinclub-visual/vinclub/icon-service/${SVC_MAP[name] ?? name}.webp`;
const V2 = "/vinclub-vouchers/illustrations-v2/";
const head = (id: string, title: string) => <div className="vl-home-head px-[22px] pt-[24px] pb-[12px]"><h2 id={id} className="vl-home-h2">{title}</h2></div>;

/* Tiếp tục việc đang dở: các bước đã xong / đang làm / còn lại, một nút tiếp tục, nói rõ mở khóa gì.
   club → mở iframe kích hoạt VinClub ở đúng bước (bản nháp activation-resume); ekyc → mở luồng kích hoạt ví. */
const RESUME = {
  join: { eyebrow: "Đăng ký VinClub", title: "Đăng ký VinClub, dùng luôn ví VinPay", desc: "eKYC một lần, khoảng 2 phút", unlock: "Nhận VPoint được tặng và ưu đãi hội viên", cta: "Đăng ký", steps: ["Số điện thoại", "CCCD", "Khuôn mặt"], done: 0 },
  club: { eyebrow: "Đăng ký VinClub", title: "Còn 1 bước là thành hội viên", desc: "Khoảng 30 giây", unlock: "Nhận VPoint được tặng và ưu đãi hội viên", cta: "Tiếp tục đăng ký", steps: ["Số điện thoại", "CCCD", "Khuôn mặt"], done: 2 },
  ekyc: { eyebrow: "Kích hoạt ví VinPay", title: "Xác thực để nhận VPoint và dùng ví", desc: "Khoảng 2 phút", unlock: "Mở khóa nhận VPoint chuyển tặng, nạp tiền, trả Xanh SM", cta: "Tiếp tục xác thực", steps: ["Thông tin", "CCCD", "Khuôn mặt"], done: 1 },
} as const;
export function ResumeCard({ kind, onContinue }: { kind: keyof typeof RESUME; onContinue: () => void }) {
  const r = RESUME[kind];
  return <section className="px-[22px] pt-[24px]" aria-label={r.eyebrow}><div className="ph-card ph-resume rounded-28" data-kind={kind}>
    <strong>{r.title}</strong>
    <em>Bước {r.done + 1}/{r.steps.length} · {r.desc}</em>
    <ol className="ph-steps" aria-label="Tiến độ">{r.steps.map((step, i) => <li key={step} data-state={i < r.done ? "done" : i === r.done ? "now" : "todo"}><i aria-hidden /><span className="sr-only">{step}</span></li>)}</ol>
    <Button variant="primary" className="ph-resume-cta" aria-label={r.cta} onClick={onContinue}>{r.cta}</Button>
  </div></section>;
}

/* Slot 1: một việc chính. Cùng bề mặt với card "VPoint là gì?"; cả card là một vùng chạm. */
function FocusCard({ f }: { f: Focus }) {
  /* Ưu đãi brand: dùng đúng component card ưu đãi, không tự dựng card riêng */
  if (f.offer) return <section className="px-[22px] pt-[24px]" aria-label={f.eyebrow}><OfferCard x={f.offer} cta={f.cta} wide /></section>;
  return <section className="px-[22px] pt-[24px]" aria-label={f.eyebrow}><Button variant="secondary" className="ph-card ph-focus rounded-28" onClick={() => open("topup")}>
    <span className="ph-copy"><small>{f.eyebrow}</small><strong>{f.title}</strong><em>{f.desc}</em><span className="ph-cta">{f.cta}</span></span>
    <img src={f.image} alt="" />
  </Button></section>;
}

function AlertCard({ a }: { a: NonNullable<Persona["alert"]> }) {
  return <section className="px-[22px] pt-[24px]" aria-label="Nhắc việc"><Button variant="secondary" className="ph-card ph-alert rounded-28" onClick={() => open("points")}>
    <img src={svc("svc-gift")} alt="" />
    <span className="ph-copy"><strong>{a.title}</strong><em>{a.desc}</em></span>
    <span className="ph-cta">{a.cta}</span>
  </Button></section>;
}

/* VinPay là gì: một card, ba lợi ích ngang hàng, icon 3D vàng cùng bộ với Tiện ích. */
const VINPAY_WHY = [
  { t: "Trả chuyến Xanh SM", i: "wallet" },
  { t: "Hóa đơn một chạm", i: "svc-bill" },
  { t: "Nhận VPoint chuyển tặng", i: "svc-gift" },
];
export function VinPayExplainer() {
  return <section className="px-[22px] pt-[24px]" aria-label="VinPay là gì?"><Button variant="secondary" className="ph-card ph-explain rounded-28" onClick={() => open("topup")}>
    <span className="ph-copy"><small>Tìm hiểu VinPay</small><strong>VinPay là gì?</strong><em>Ví điện tử của hệ sinh thái Vingroup</em></span>
    <span className="ph-why">{VINPAY_WHY.map(x => <span key={x.t}><img src={svc(x.i)} alt="" /><b>{x.t}</b></span>)}</span>
  </Button></section>;
}

/* Ưu đãi dành cho bạn — nền pastel theo màu brand của từng P&L, số ưu đãi chữ rất lớn,
   monogram brand tròn, chip hạn dùng nổi trên vật thể 3D bạc–vàng (illustrations-v5) tràn mép card. */
/* Minh hoạ theo style anodized (vinclub-design-main), màu chủ đạo theo từng P&L */
const V5 = "/vinclub-vouchers/illustrations-v11/";
export type Offer = { brand: string; mono: string; value: string; title: string; until: string; tone: "xanhsm" | "vinpearl" | "winmart" | "vinwonders" | "vinmec" | "vinfast" | "vinhomes"; image: string };
export const FOR_YOU: Offer[] = [
  { brand: "Xanh SM", mono: "SM", value: "−30%", title: "Chuyến đầu trả bằng VinPay", until: "Còn 3 ngày", tone: "xanhsm", image: "xanhsm" },
  { brand: "Vinpearl", mono: "VP", value: "−25%", title: "Phòng nghỉ cuối tuần", until: "Đến 30/11", tone: "vinpearl", image: "vinpearl" },
  { brand: "WinMart", mono: "WM", value: "100K", title: "Cho đơn từ 500.000\u00a0₫", until: "Còn 5 ngày", tone: "winmart", image: "winmart" },
  { brand: "VinWonders", mono: "VW", value: "1+1", title: "Vé vào cổng cuối tuần", until: "Đến 15/12", tone: "vinwonders", image: "vinwonders" },
  { brand: "Vinmec", mono: "VM", value: "−20%", title: "Gói khám tổng quát", until: "Đến 31/12", tone: "vinmec", image: "vinmec" },
];
/* Tile 1:1 (Codex rethink): cả tile là một nút, chỉ brand · giá trị · mô tả · vật thể. Bỏ chip hạn dùng, monogram và CTA riêng. */
export function OfferCard({ x, cta = "Xem ưu đãi", wide }: { x: Offer; cta?: string; wide?: boolean }) {
  return <Button type="button" variant="secondary" size="32" className="ph-offer rounded-28" data-tone={x.tone} data-wide={wide || undefined} onClick={() => open("offers")} aria-label={`${cta}: ${x.brand}, ${x.value}, ${x.title}`}>
    <span className="ph-offer-content">
      <span className="ph-offer-brand">{x.brand}</span>
      <strong className="ph-offer-value">{x.value}</strong>
      <span className="ph-offer-title">{x.title}</span>
      <img className="ph-offer-art" src={`${V5}${x.image}.webp`} alt="" loading="lazy" decoding="async" draggable={false} />
    </span>
  </Button>;
}
/* Hạng Bạch Kim+: voucher xoay quanh nhà và xe. Ảnh 3D bạc–vàng icons-v2 (đường dẫn tương đối từ thư mục ảnh ưu đãi). */
const FOR_HOME_CAR: Offer[] = [
  { brand: "VinFast", mono: "VF", value: "6 tháng", title: "Sạc miễn phí tại trạm V-Green", until: "Đến 31/12", tone: "vinfast", image: "../../vinclub-assets/icons-v2/car" },
  { brand: "Vinhomes", mono: "VH", value: "−50%", title: "Phí gửi xe tháng 12 tại Ocean Park", until: "Đến 30/11", tone: "vinhomes", image: "../../vinclub-assets/icons-v2/home" },
  { brand: "VinFast", mono: "VF", value: "−30%", title: "Bảo dưỡng định kỳ VF 8", until: "Đến 15/12", tone: "vinfast", image: "../../vinclub-assets/icons-v2/car" },
  { brand: "Vinhomes", mono: "VH", value: "0\u00a0₫", title: "Vệ sinh điều hòa căn hộ", until: "Đến 31/12", tone: "vinhomes", image: "../../vinclub-assets/icons-v2/home" },
];
export function ForYouOffers({ premium, guest }: { premium?: boolean; guest?: boolean }) {
  const list = premium ? FOR_HOME_CAR : FOR_YOU;
  const sub = guest ? "Gợi ý từ lịch sử dùng Xanh SM, WinMart của bạn" : premium ? "Cho nhà và xe của bạn · làm mới mỗi ngày" : "Làm mới mỗi ngày theo thói quen của bạn";
  return <section aria-labelledby="ph-gsm"><div className="vl-home-head px-[22px] pt-[24px] pb-[12px]"><h2 id="ph-gsm" className="vl-home-h2">Ưu đãi dành cho bạn</h2><p className="ph-sub">{sub}</p></div><div className="vl-group-rail ph-offer-rail">
    {list.map((x, i) => <OfferCard key={x.brand + i} x={x} />)}
  </div></section>;
}

/* VPoint là gì: đúng luật — nhận khi được tặng (cần eKYC); lên Vàng mới tích khi chi tiêu ở Vingroup. */
export function VPointExplainer({ guest }: { guest?: boolean }) {
  const rows = guest ? [
    { t: "Nhận VPoint", d: "Nhận từ người thân sau eKYC", i: "svc-gift" },
    { t: "Đổi voucher", d: "Xanh SM, WinMart, Vinpearl…", i: "svc-card" },
    { t: "Lên Vàng, tích điểm", d: "Tích VPoint khi chi tiêu tại Vingroup", i: "wallet" },
  ] : [
    { t: "Nhận khi được tặng", d: "Bạn bè, người thân chuyển VPoint cho bạn · cần eKYC", i: "svc-gift" },
    { t: "Đổi voucher", d: "Xanh SM, WinMart, Vinpearl… dùng như tiền", i: "svc-card" },
    { t: "Lên Vàng để tích khi chi tiêu", d: "Mỗi lần trả tại Vingroup đều cộng VPoint", i: "wallet" },
  ];
  return <section className="px-[22px] pt-[24px]" aria-label="VPoint là gì?"><div className="ph-card ph-vpoint rounded-28">
    <span className="ph-copy"><small>{guest ? "Tìm hiểu VPoint" : "Hạng của bạn chưa tích VPoint khi chi tiêu"}</small><strong>VPoint là gì?</strong><em>{guest ? "Điểm thưởng trong hệ sinh thái Vingroup" : "Điểm thưởng dùng chung cả hệ sinh thái Vingroup"}</em></span>
    <ul className="ph-vpoint-rows">{rows.map(x => <li key={x.t}><img src={svc(x.i)} alt="" /><span><b>{x.t}</b><small>{x.d}</small></span></li>)}</ul>
  </div></section>;
}

/* Hóa đơn đến hạn: việc phải làm, nhắc theo hạn. Premium = phí nhà + sạc xe. Chỉ hạng tích VPoint mới hiện "+VPoint". */
export function BillCard({ premium, canEarn }: { premium?: boolean; canEarn?: boolean }) {
  const rows = premium
    ? [{ t: "Phí quản lý T11", d: "Vinhomes Ocean Park · S2.05-1208", a: "2.150.000", due: "Còn 3 ngày", i: "svc-bill" }, { t: "Sạc VinFast T10", d: "V-Green · VF 8 30A-888.68", a: "486.000", due: "Còn 8 ngày", i: "svc-plug" }]
    : [{ t: "Tiền điện T11", d: "EVN Hà Nội · PD13000123", a: "1.250.000", due: "Còn 3 ngày", i: "svc-bill" }, { t: "Internet T11", d: "FPT Telecom · SGH123456", a: "245.000", due: "Còn 6 ngày", i: "internet" }];
  return <section aria-labelledby="ph-bill"><div className="vl-home-head px-[22px] pt-[24px] pb-[12px]"><h2 id="ph-bill" className="vl-home-h2">Hóa đơn đến hạn</h2></div><div className="px-[22px]"><div className="ph-card ph-bill rounded-28">
    {rows.map(x => <div key={x.t} className="ph-bill-row"><img src={svc(x.i)} alt="" /><span className="ph-bill-copy"><b>{x.t}</b><small>{x.d}</small></span><span className="ph-bill-amt"><b>{x.a}&nbsp;₫</b><small data-soon={x.due === "Còn 3 ngày" || undefined}>{x.due}</small></span><Button variant="secondary" size="32" className="ph-bill-pay" aria-label={`Thanh toán ${x.t}`} onClick={() => open("bills")}>Trả</Button></div>)}
    {canEarn && <p className="ph-bill-note">Trả bằng VinPay, tích thêm VPoint</p>}
  </div></div></section>;
}

/* Game hằng ngày: lý do mở app mỗi ngày. Điểm danh giữ chuỗi 7 ngày; cào thẻ 1 lượt/ngày (bấm để cào, mẫu). */
const CHECKIN = ["Voucher 10K", "Voucher 10K", "Lượt cào", "Voucher 20K", "Lượt cào", "Voucher 30K", "Quà lớn"];
export function DailyGame({ kind, guest }: { kind: number; guest?: boolean }) {
  const [revealed, setRevealed] = useState(false);
  const today = guest ? 0 : 3;
  if (kind === 1) return <section aria-labelledby="ph-game"><div className="vl-home-head px-[22px] pt-[24px] pb-[12px]"><h2 id="ph-game" className="vl-home-h2">Điểm danh nhận quà</h2><p className="ph-sub">{guest ? "Đăng ký để bắt đầu chuỗi 7 ngày" : `Chuỗi ${today} ngày · đừng bỏ lỡ hôm nay`}</p></div><div className="px-[22px]"><div className="ph-card ph-checkin rounded-28">
    <ol className="ph-days">{CHECKIN.map((g, i) => <li key={i} data-state={i < today ? "done" : i === today ? "today" : "todo"} data-big={i === 6 || undefined}><small>{i === today ? "Hôm nay" : `Ngày ${i + 1}`}</small><b>{i < today ? "✓" : g}</b></li>)}</ol>
    <Button variant="secondary" className="ph-game-cta" aria-label={guest ? "Đăng ký để điểm danh" : "Điểm danh hôm nay"} onClick={() => open("checkin")}>{guest ? "Đăng ký để điểm danh" : "Điểm danh hôm nay"}</Button>
  </div></div></section>;
  return <section aria-labelledby="ph-game"><div className="vl-home-head px-[22px] pt-[24px] pb-[12px]"><h2 id="ph-game" className="vl-home-h2">Cào thẻ hôm nay</h2><p className="ph-sub">{guest ? "Đăng ký để nhận lượt cào mỗi ngày" : "1 lượt mỗi ngày · quà đến 100K"}</p></div><div className="px-[22px]"><div className="ph-card ph-scratch rounded-28">
    <Button variant="secondary" className="ph-foil" data-revealed={revealed || undefined} aria-label={revealed ? "Quà hôm nay: giảm 20% WinMart" : guest ? "Đăng ký để cào thẻ" : "Cào thẻ"} onClick={() => !guest && setRevealed(true)}>
      {revealed ? <span className="ph-prize"><small>Bạn nhận được</small><b>−20% WinMart</b><em>Đã lưu vào ví voucher</em></span> : <span className="ph-foil-copy"><b>Chạm để cào</b><small>Còn 1 lượt hôm nay</small></span>}
    </Button>
  </div></div></section>;
}

/* Tài sản của bạn: ảnh tông đỏ/navy VinClub, tối đa 2 số liệu, một hành động. */
export function AssetCard({ id, title, image, label, name, stats, cta, view }: { id: string; title: string; image: string; label: string; name: string; stats: [string, string][]; cta: string; view: string }) {
  return <section aria-labelledby={id}>{head(id, title)}<div className="px-[22px]"><Button variant="secondary" className="ph-card ph-asset rounded-28" onClick={() => open(view)}>
    <span className="ph-asset-media"><img src={image} alt="" /><span><small>{label}</small><strong>{name}</strong></span></span>
    <span className="ph-asset-foot"><span className="ph-stats">{stats.map(([k, v]) => <span key={k}><small>{k}</small><b>{v}</b></span>)}</span><span className="ph-cta">{cta}</span></span>
  </Button></div></section>;
}
const MyCar = () => <AssetCard id="ph-car" title="Xe của bạn" image="/vinclub-assets/group-news/vinfast-vinclub-v3.jpg" label="VinFast VF 8" name="30A-888.68" stats={[["Pin", "72%"], ["Bảo dưỡng sau", "1.200 km"]]} cta="Tìm trạm sạc" view="charging" />;
const MyHome = () => <AssetCard id="ph-home" title="Nhà của bạn" image="/vinclub-assets/group-news/vinhomes-vinclub-v3.jpg" label="Vinhomes Ocean Park" name="S2.05 · Căn 1208" stats={[["Phí quản lý T11", "2.150.000 ₫"], ["Đến hạn", "15/11"]]} cta="Thanh toán" view="bills" />;

/* Danh sách trong một card (đặc quyền Bạch Kim, voucher sắp hết hạn): không viền chia, cách nhau bằng khoảng trắng. */
export function ListCard({ id, title, rows, action }: { id: string; title: string; rows: { t: string; d: string; i: string }[]; action?: string }) {
  return <section aria-labelledby={id}>{head(id, title)}<div className="px-[22px]"><div className="ph-card ph-list rounded-28">
    {rows.map(x => <Button key={x.t} variant="secondary" className="ph-row" onClick={() => open(action ? "offers" : "tier")}><img src={x.i} alt="" /><span className="ph-copy"><strong>{x.t}</strong><em>{x.d}</em></span>{action ? <span className="ph-cta">{action}</span> : <DetailsIcon width={16} height={16} aria-hidden />}</Button>)}
  </div></div></section>;
}
const PremiumRights = () => <ListCard id="ph-premium" title="Đặc quyền Bạch Kim" rows={[
  { t: "Phòng chờ thương gia", d: "Nội Bài, Tân Sơn Nhất · 4 lượt/năm", i: ICON + "svc-card.webp" },
  { t: "Nâng hạng phòng Vinpearl", d: "Khi còn phòng, không phụ phí", i: ICON + "svc-umbrella.webp" },
  { t: "Khám ưu tiên tại Vinmec", d: "Không xếp hàng, có điều phối riêng", i: ICON + "insurance.webp" },
]} />;
const Expiring = () => <ListCard id="ph-exp" title="Voucher sắp hết hạn" action="Dùng" rows={[
  { t: "Hoàn 15% chuyến Xanh SM", d: "Còn 2 ngày", i: V2 + "xanhsm.webp" },
  { t: "Giảm 100.000 ₫ tại WinMart", d: "Đơn từ 500.000 ₫ · Còn 3 ngày", i: V2 + "winmart.webp" },
]} />;

/* Sắp khối theo kịch bản. `base` là các khối Home có sẵn (Đặc quyền/Ưu đãi, Flash sale, Mua sắm & trải nghiệm, Vingroup hôm nay). */
export function PersonaSections({ persona, base }: { persona: Persona; base: Partial<Record<BlockKey, ReactNode>> }) {
  const render = (k: BlockKey): ReactNode => {
    switch (k) {
      case "register": return <ResumeCard kind="join" onContinue={() => window.dispatchEvent(new CustomEvent("vinclub:club-resume"))} />;
      case "vpoint": return <VPointExplainer guest={persona.user === "guest"} />;
      case "bill": return <BillCard premium={persona.premium} canEarn={persona.canEarn} />;
      case "game": return <DailyGame kind={persona.game} guest={persona.user === "guest"} />;
      case "resume-club": return <ResumeCard kind="club" onContinue={() => window.dispatchEvent(new CustomEvent("vinclub:club-resume"))} />;
      case "resume-ekyc": return <ResumeCard kind="ekyc" onContinue={() => window.dispatchEvent(new CustomEvent("vinclub:wallet-activate"))} />;
      case "alert": return persona.alert ? <AlertCard a={persona.alert} /> : null;
      case "focus": return persona.focus ? <FocusCard f={persona.focus} /> : null;
      case "vinpay": return <VinPayExplainer />;
      case "gsm": return <ForYouOffers premium={persona.premium} guest={persona.user === "guest"} />;
      case "car": return <MyCar />;
      case "home": return <MyHome />;
      case "premium": return <PremiumRights />;
      case "expiring": return <Expiring />;
      default: return base[k] ?? null;
    }
  };
  return <div className="ph-sections" data-persona={persona.id}>{persona.blocks.filter(k => persona.user !== "guest" || !["news", "gsm"].includes(k)).map(k => <div key={k} className="ph-block" data-block={k}>{render(k)}</div>)}</div>;
}
