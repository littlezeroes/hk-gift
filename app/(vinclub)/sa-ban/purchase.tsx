"use client";

/* Mua căn Đảo Ngọc trên VinClub (Huy 07/12, bản chốt sau khi Huy xác nhận sơ đồ màn).
 * Lối vào: tab Mua sắm → Sa bàn ảo, hoặc link chuyên viên gửi trong chat. Cả hai dẫn tới chọn căn trên sa bàn.
 *   Chọn căn ....... trên sa bàn ảo (tour Đảo Ngọc, chặng Dạo phố), căn trống / đang giữ / đã bán
 *   Xem căn ........ vào đúng căn đã chọn, có lối đi xem xung quanh; nút Trò chuyện với chuyên viên, Đặt chỗ
 *   Chat ........... chuyên viên Vinhomes (kiểu Messenger), có link chọn căn và thẻ đặt chỗ; AI gợi ý câu hỏi, trả lời ngay
 *   Đặt chỗ ........ cho đúng căn đang xem, trả qua Ví VinPay; tiền đặt chỗ sinh lời, lãi theo hạng thành viên VinClub
 *   Đặt cọc ........ tiền đặt chỗ chuyển thành cọc; máy tính vay Vietcombank / Techcombank, 20 hoặc 30 năm, gói theo hạng
 *   Hành trình ..... ký hợp đồng cọc điện tử, ký hợp đồng mua bán một lần, thanh toán theo tiến độ
 * AI (Huy 07/12): không phải nút nổi để chat; AI tự gợi ý ngay trong từng bước (AiHint) và gợi ý câu hỏi trong chat.
 * Nguồn: lời Huy 07/12; Tờ trình QHSP Phụ lục 1; file "Đề xuất luồng O2O BĐS & Xe điện" sheet VINHOMES; ghi âm Vincom Center 4.
 * Tờ trình QHSP mục 1 (điểm khác biệt), thể hiện trên màn: giá và tình trạng căn hiện ngay trên sa bàn (không phải hỏi sale),
 * quỹ căn cập nhật trực tiếp từ Vinhomes, tiền vào thẳng chủ đầu tư qua VinPay, không chi tiền ưu đãi giá (hạng chỉ ảnh hưởng sinh lời
 * và gói vay), hai nguồn khách: thành viên tự vào được xem trước quỹ căn; khách do chuyên viên mời qua chat thì đơn ghi nhận cho chuyên viên.
 * Quỹ căn, giá, lãi suất, gói vay là dữ liệu minh hoạ; Huy 07/12: không ghi chú minh hoạ trên màn, UI phải trông như thật. Chỉ DLS. */

import { useRef, useState, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Door01Icon, Home01Icon, RulerIcon, Calculator01Icon, CircleIcon, Clock01Icon, MessageMultiple01Icon, Tick02Icon, UserIcon } from "@hugeicons/core-free-icons";
import { Badge } from "@vsp/design-system/components/base/badge/badge";
import { Button } from "@vsp/design-system/components/base/button/button";
import { Chip } from "@vsp/design-system/components/base/chip/chip";
import { Radio } from "@vsp/design-system/components/base/radio/radio";
import { Text } from "@vsp/design-system/components/base/text/text";
import { Header } from "@vsp/design-system/components/composite/header/header";
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list";
import { LOW_BALANCE, PayResult, useWalletAuth, vnd, type PayOutcome } from "@registry/features/shopping/o2o-pay";
import { AgentCard, AgentChat, AiHint, ChatContext, ChatTitle, type Agent, type ChatItem } from "@registry/features/shopping/o2o-chat";
import { SegmentTab } from "@vsp/design-system/components/base/segment-tab/segment-tab";
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox";
import { ContentSection, DetailsRows, Footer, Identity, Phone, Sheet } from "@core-app/(vsp)/core-wallet/flows/_ui";
import { CW } from "@core-app/(vsp)/core-wallet/_style";
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { PayBill } from "@vsp/design-system/components/composite/pay-bill/pay-bill";
import { MethodCards } from "@vsp/design-system/components/composite/payment-sources/payment-sources";
import { AddLinkedBankRow, BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo";
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button";
import { TourFrame, type LotStatus } from "./tour-frame";
import { AmountHero } from "@vsp/design-system/components/composite/payment-amount/payment-amount";
import { PayCta, PayHomeBar } from "@core-app/(vsp)/core-wallet/_parts";
import { historyStyles as hs } from "@core-app/(vsp)/core-wallet/flows/_history-parts";
import { WalletLogo } from "@core-app/(vsp)/core-wallet/_wallet-logo";
import { cn } from "@core/lib/utils";
import { ArrowDown02Icon } from "@hugeicons/core-free-icons";
import ab from "@registry/features/shopping/o2o-ab.module.css";
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box";
import { EarnRankIcon } from "@vsp/design-system/components/composite/earn-benefits/earn-benefits";
import { EARN_BENEFITS } from "@vinpay-app/ui-templates/sumeria/vsp/earn-benefits";
import { AbSteps, GlassRange } from "@registry/features/shopping/o2o-ab";
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet";
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";
import { ZoneSheet } from "./zone-sheet";
import { PROJECTS } from "./data";
/* Huy 07/12 "icon sinh lời theo rank thành viên": biểu tượng hạng của VinPay Earn (logo V theo hạng, như sheet hạng Sinh lời); hạng Vàng 5,7% ứng với hạng cao nhất của Earn. */
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame";

export type PurchaseStep = "list" | "pick" | "view" | "agent" | "chat" | "booking" | "booked" | "loan" | "deposit" | "deposited" | "sign" | "journey";

/* Căn trên chặng Dạo phố của tour (mã, diện tích lấy đúng từ tour); trạng thái, giá, gợi ý là minh hoạ. */
interface Lot { id: string; land: string; price: number; status: LotStatus; img: string; /** Vị trí ghim giá trên ảnh toàn cảnh Đảo Ngọc (%, minh hoạ). */ pin?: [number, number] }
const LOTS: Lot[] = [
  { id: "ĐN4-56", land: "129,6", price: 21_400_000_000, status: "ban", img: "/sa-ban/dao-ngoc/can-truoc-cong.webp" },
  { id: "ĐN4-58", land: "129,6", price: 21_800_000_000, status: "trong", pin: [36, 50], img: "/sa-ban/units/villa-1.jpg" },
  { id: "ĐN4-60", land: "131,2", price: 22_100_000_000, status: "giu", img: "/sa-ban/dao-ngoc/can-san-vuon-ben.webp" },
  { id: "ĐN4-120", land: "154,8", price: 25_600_000_000, status: "trong", pin: [44, 63], img: "/sa-ban/units/villa-2.jpg" },
  { id: "ĐN4-122", land: "156,2", price: 26_200_000_000, status: "trong", pin: [62, 46], img: "/sa-ban/units/villa-3.jpg" },
  { id: "ĐN4-124", land: "156,2", price: 26_200_000_000, status: "trong", pin: [71, 53], img: "/sa-ban/units/villa-4.jpg" },
];
export const LOT_STATUS = Object.fromEntries(LOTS.map(l => [l.id, l.status])) as Record<string, LotStatus>;
const LOT_PRICE = Object.fromEntries(LOTS.map(l => [l.id, vnd(l.price)])) as Record<string, string>;
const lotOf = (id: string) => LOTS.find(l => l.id === id) ?? LOTS[5];

/* Hạng thành viên VinClub: hạng càng cao, sinh lời tiền đặt chỗ và gói vay càng ưu đãi (minh hoạ). */
type Tier = "Bạc" | "Vàng" | "Kim cương";
const TIER: Tier = "Vàng";
const TIERS: Tier[] = ["Bạc", "Vàng", "Kim cương"];
const EARN: Record<Tier, number> = { "Bạc": 4.7, "Vàng": 5.7, "Kim cương": 6.7 };
type Bank = "vcb" | "tcb";
const BANKS: Record<Bank, { name: string; fixed: number; rate: Record<Tier, number> }> = {
  vcb: { name: "Vietcombank", fixed: 36, rate: { "Bạc": 6.8, "Vàng": 6.3, "Kim cương": 5.9 } },
  tcb: { name: "Techcombank", fixed: 24, rate: { "Bạc": 6.5, "Vàng": 6.0, "Kim cương": 5.6 } },
};
const pct = (n: number) => `${n.toLocaleString("vi-VN", { minimumFractionDigits: 1 })}%`;
/** Trả đều hằng tháng (gốc + lãi) theo lãi suất ưu đãi. */
const monthly = (p: number, rate: number, years: number) => { const r = rate / 100 / 12, n = years * 12; return Math.round(p * r / (1 - Math.pow(1 + r, -n)) / 1000) * 1000; };

export const BOOKING = 100_000_000;
const DEPOSIT = 400_000_000;
const HOME_BALANCE = 450_000_000;   /* số dư Ví VinPay trước khi đặt chỗ; sau đặt chỗ còn 350.000.000đ */
const DAILY = Math.round(BOOKING * EARN[TIER] / 100 / 365 / 100) * 100;
const priced = (l: Lot) => ({ total: l.price });   /* giá chính thức, không giảm theo hạng (Tờ trình mục 1) */
/* Chuyên viên Vinhomes được giao (Tờ trình PL1 bước 2–3), minh hoạ */
const AGENT_PHONE = "0912 345 678"; /* minh hoạ */
const AGENT: Agent = { name: "Đỗ Thu Hà", initials: "TH", code: "VHM-0281", role: "Chuyên viên Vinhomes", brand: "Vinhomes" };

function Ico({ icon, size = 24 }: { icon: typeof UserIcon; size?: number }) { return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} aria-hidden="true" />; }
/* ───────────── Xem căn: vào đúng căn đã chọn, đi xem xung quanh, trò chuyện hoặc đặt chỗ ───────────── */
const AROUND = [{ id: "can-biet-thu", label: "Trong căn" }, { id: "ban-cong", label: "Ban công", room: true }, { id: "ho-boi", label: "Hồ bơi" }, { id: "san-the-thao", label: "Sân thể thao" }, { id: "cong-chao", label: "Cổng chào" }, { id: "dao-pho", label: "Ngoài nhà", outside: true }];
/* Huy 07/12 "trong căn có chọn nội thất các kiểu": ảnh dựng phòng khách theo từng phong cách (có sẵn trong tour). */
const STYLES = [["hien-dai", "Hiện đại"], ["indochine", "Indochine"], ["japandi", "Japandi"], ["tan-co-dien", "Tân cổ điển"], ["scandinavian", "Scandinavian"], ["luxury", "Luxury"]] as const;
/* Tờ trình PL1 bước 1 + khoảnh khắc 1: ban công có thanh giờ, xem view từ nắng sáng đến hoàng hôn. */
function View({ lot, booked, onExit, onChat, onBook, initialAt = "can-biet-thu" }: { lot: Lot; booked?: boolean; onExit: () => void; onChat: () => void; onBook: () => void; initialAt?: string }) {
  const [at, setAt] = useState(initialAt);
  const n = useRef(0);
  const [go, setGo] = useState<{ id: string; n: number; room?: boolean }>();
  /* Huy 07/12 "vừa vào show info nhà, user click bắt đầu mới xem": sheet thông tin căn mở trước; nút ⓘ trong tour mở lại. */
  const [info, setInfo] = useState(initialAt !== "ban-cong");
  const [style, setStyle] = useState<string | null>(null);
  const visit = (id: string) => { setStyle(null); setAt(id); setGo({ id, n: ++n.current, room: AROUND.find(a => a.id === id)?.room }); };
  return <div className="sb-buy-view">
    <div className="sb-buy-view-tour"><TourFrame target={{ projectId: "ocean-park-3", zoneId: "dao-ngoc", start: "villa", track: false, unit: lot.id, ...(initialAt === "ban-cong" ? { resume: { room: "ban-cong", seen: [], total: 0, at: 0 } } : {}) }} go={go} onExit={onExit} onBook={onBook} onInfo={() => setInfo(true)} />{style && <img className="sb-style-shot" src={`/sa-ban/daongoc/scene/mac-nt-${style}.webp`} alt="" />}</div>
    <div className="sb-buy-view-bar">
      <div className="sb-buy-view-foot">
        {at === "can-biet-thu" && <div className="sb-buy-chips sb-buy-styles" role="group" aria-label="Phong cách nội thất">
          {STYLES.map(([id, name]) => <Chip key={id} size="md" selected={style === id} onClick={() => setStyle(style === id ? null : id)}>{name}</Chip>)}
        </div>}
        <div className="sb-buy-chips" role="group" aria-label="Xem xung quanh">
          {AROUND.map(a => <Chip key={a.id} size="md" selected={at === a.id} icon={"outside" in a ? <Ico icon={Door01Icon} size={18} /> : undefined} onClick={() => visit(a.id)}>{a.label}</Chip>)}
        </div>
        <div className="sb-buy-view-cta">
          <Button variant="secondary" size="48" leftIcon={<Ico icon={MessageMultiple01Icon} size={20} />} onClick={onChat}>Nhận tư vấn</Button>
          <Button size="48" onClick={onBook}>Đăng ký mua</Button> {/* Huy 07/12: Trò chuyện → Nhận tư vấn, Giữ căn → Đặt cọc */}
        </div>
        <div className="sb-buy-home" aria-hidden="true"><HomeIndicatorBar ink="white" /></div>
      </div>
    </div>
    <BottomSheet open={info} onClose={() => setInfo(false)} onBack={() => setInfo(false)} height="hug" title={`Căn ${lot.id}`} closeIcon="x">
      <div className="sb-info">
        <img className="sb-info-photo" src={lot.img} alt="" />
        {/* Cùng nội dung thẻ căn ở danh sách, không thêm bảng thông số mới */}
        <span className="sb-unit-text sb-info-text">
          <Text variant="bodyS" color="foregroundSecondary">Căn {lot.id}</Text>
          <Text variant="titleL">{vnd(lot.price)}</Text>
          <span className="sb-unit-meta"><span><Ico icon={Home01Icon} size={16} />Biệt thự đảo</span><span><Ico icon={RulerIcon} size={16} />{lot.land} m²</span></span>
        </span>
        {/* Huy 07/12 "sheet thêm đặt cọc, ưu đãi, sinh lời, vay": cùng số liệu màn Đặt chỗ và máy tính vay (Tờ trình PL1 bước 4–6) */}
        {/* Huy 07/12 "đơn giản, không cần icon" */}
{/* Huy 07/12 "layout lại, rối quá": lưới 2×2, số lớn trên, nhãn ngắn dưới, không gãy dòng */}
        <div className="sb-info-stats">{[
          [trieu(BOOKING), "Đăng ký mua, hoàn lại"],
          [`${EARN[TIER].toLocaleString("vi-VN")}%/năm`, `Sinh lời hạng ${TIER}`],
          ["0%", "Trả góp Kim cương"],
          [`${trieu(monthly(Math.round(lot.price * 0.7), BANKS.tcb.rate[TIER], 30))}/tháng`, `Vay 70%, 30 năm`],
        ].map(([v, l]) => <span key={l} className="sb-info-stat"><Text variant="titleM">{v}</Text><Text variant="bodyS" color="foregroundSecondary">{l}</Text></span>)}</div>
        <Button size="48" className="w-full" onClick={() => setInfo(false)}>Bắt đầu tham quan</Button>
      </div>
    </BottomSheet>
  </div>;
}

/* ───────────── Khung màn: dùng đúng khung của Tiện ích / Core Payment (Phone: status bar + header trắng, footer PayCta, sheet chung).
   Huy 07/12: "cái nào reuse được của tiện ích thì phải reuse" — không tự dựng header, khung thông tin, nguồn tiền. ───────────── */
/* Huy 07/12 "list các căn, có hình ảnh theo kiểu Airbnb, bo góc không cong quá": ảnh lớn, mã căn, diện tích, giá; căn đã bán/đang giữ mờ và không bấm. */
const trieu = (n: number) => `${Math.round(n / 1e6).toLocaleString("vi-VN")} triệu`;
const ty = (n: number) => `${(n / 1e9).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} tỷ`;
function Units({ onBack, onOpen }: { onBack: () => void; onOpen: (id: string) => void }) {
  /* Huy 07/12: "cái trên là map, dưới là sheet" — dùng lại đúng màn dự án (bản đồ tổng thể + sheet), sheet liệt kê căn Đảo Ngọc còn trống. */
  return <div className="sb-register"><ZoneSheet project={PROJECTS.find(p => p.id === "ocean-park-3")!} onClose={onBack} onTour={() => {}} onBook={() => {}}
    units={{ zone: "dao-ngoc", title: "Vinhomes Ocean Park 3", note: "Tham quan nhà và nhận tư vấn", /* Huy 07/12: tiêu đề "Chọn nhà để tham quan", bỏ dòng mô tả */
      /* Huy 07/12 "list ra các căn còn trống như Airbnb": ảnh toàn cảnh Đảo Ngọc, ghim giá từng căn còn trống; bấm ghim là vào xem căn. */
      map: <div className="sb-umap"><div className="sb-umap-in"><img src="/sa-ban/daongoc/scene/mac-toan-canh.webp" alt="Toàn cảnh Đảo Ngọc" />
        {LOTS.filter(l => l.status === "trong" && l.pin).map(l => <button type="button" key={l.id} className="sb-upin" style={{ left: `${l.pin![0]}%`, top: `${l.pin![1]}%` }}
          aria-label={`Căn ${l.id}, ${vnd(l.price)}`} onClick={() => onOpen(l.id)}>{ty(l.price)}</button>)}</div></div>,
      children: <div className="sb-units">{LOTS.filter(l => l.status === "trong").map(l => { /* Huy 07/12 "đã bán rồi show chi": chỉ căn còn mở bán */ const free = l.status === "trong";
      return <div key={l.id} className="sb-unit" role="group" aria-label={`Căn ${l.id}`}>
        <span className="sb-unit-photo"><ImageFrame src={l.img} alt="" ratio="wide" />{/* Huy 07/12 "ưu đãi cho hội viên VinClub: trả góp 0% dành cho hạng Kim cương, gắn tag, viết gọn" */}<span className="sb-unit-badge sb-kc"><img src="/vinclub-design/cards/machined/diamond-emblem-glass.webp" alt="" />Trả góp 0% · Kim cương</span></span>
        <span className="sb-unit-text">{/* Huy 07/12 "tối ưu icon và giá": mã căn, giá nổi bật, thông số có icon */}
          <Text variant="bodyS" color="foregroundSecondary">Căn {l.id}</Text>
          <Text variant="titleL">{vnd(l.price)}</Text>
          <span className="sb-unit-meta"><span><Ico icon={Home01Icon} size={16} />Biệt thự đảo</span><span><Ico icon={RulerIcon} size={16} />{l.land} m²</span></span>
          {/* Huy 07/12 "card nhà thiếu CTA, dùng secondary" */}
          {free && <Button variant="secondary" size="40" className="w-full sb-unit-cta" onClick={() => onOpen(l.id)}>Tham quan</Button>}</span>
      </div>; })}</div> }} /></div>;
}

function Screen({ id, title, onBack, children, footer, overlay }: { id: string; title: string; onBack: () => void; children: ReactNode; footer?: ReactNode; overlay?: ReactNode }) {
  return <div className="sb-register"><Phone title={title} onBack={onBack} headerTone="white" scenarioId={`sa-ban-${id}`} payment footer={footer ?? <Footer />} overlay={overlay}>{children}</Phone></div>;
}
/* Nguồn thanh toán: hàng thẻ nguồn + sheet "Xem tất cả" như Nạp VPoint / Core Payment (MethodCards + SourcePicker). */
interface Src { id: string; name: string; detail: string; bank?: boolean; balance?: number }
const sourcesOf = (wallet: number): Src[] => [
  { id: "wallet", name: "VinPay", detail: vnd(wallet), balance: wallet },
  { id: "tcb", name: "Techcombank", detail: "*789", bank: true },
  { id: "vtb", name: "VietinBank", detail: "*122", bank: true },
  { id: "earn", name: "VinPay Earn", detail: vnd(2_137_500), balance: 2_137_500 },
];
/* Ví VinPay: để MethodCards tự vẽ logo VinPay mặc định của DS (không truyền icon). */
const srcIcon = (s: Src) => s.bank ? <BankLogo variant="recipient" name={s.name} /> : s.id === "earn" ? <Identity name="VinPay Earn" /> : undefined;
function useSources(wallet: number, amount: number) {
  const list = sourcesOf(wallet), ok = (s: Src) => s.balance === undefined || s.balance >= amount;
  const [id, setId] = useState(list.find(ok)!.id);
  const [all, setAll] = useState(false);
  const cards = <div className={CW.sourceSection}><MethodCards options={[...list.filter(ok).map(s => ({ id: s.id, name: s.name, desc: s.detail, bank: s.bank, icon: srcIcon(s) })), { id: "add", name: "Thêm liên kết", action: true }]}
    selectedId={id} onSelect={setId} onSeeAll={() => setAll(true)} onAddLink={() => setAll(true)} /></div>;
  const sheet = all ? <Sheet title="Nguồn thanh toán" onClose={() => setAll(false)}>
    <div>{list.map(s => <ItemListItem key={s.id} prefixType={s.bank ? undefined : "avatar"} prefix={s.bank ? <BankLogo variant="recipient" name={s.name} /> : s.id === "wallet" ? <BankLogo name="vinpay" /> : <Identity name={s.name} />} label={s.name} sublabel={s.detail}
      subtitle={ok(s) ? undefined : "Không đủ số dư"} subtitleTone="warning" disabled={!ok(s)}
      suffix={ok(s) ? <Radio checked={id === s.id} onPress={() => { setId(s.id); setAll(false); }} aria-label={`Chọn nguồn ${s.name}`} /> : undefined} />)}
      <AddLinkedBankRow onPress={() => setAll(false)} /></div>
    <Button variant="secondary" className="w-full" onClick={() => setAll(false)}>Đóng</Button>
  </Sheet> : null;
  return { src: list.find(s => s.id === id)!, cards, sheet };
}
/* Màn thanh toán dùng chung cho Đặt chỗ, Đặt cọc: khối hoá đơn (PayBill) ở trên, nguồn ở dưới, CTA khoá + Face ID. */
function PayScreen({ id, title, onBack, bill, extra, wallet, amount, cta, onDone, sheet }: { id: string; title: string; onBack: () => void; bill: ReactNode; extra?: ReactNode; wallet: number; amount: number; cta: string; onDone: (o: PayOutcome, s: Src) => void; sheet?: ReactNode }) {
  const s = useSources(wallet, amount);
  const auth = useWalletAuth(o => onDone(o, s.src));
  return <Screen id={id} title={title} onBack={onBack} overlay={auth.overlay ?? s.sheet ?? sheet}
    footer={<Footer label={cta} secure loading={auth.authing} onAction={auth.start} />}>
    <div className="min-h-full flex flex-col">
      <div className={CW.amountSection}>{bill}{extra}</div>
      {s.cards}
    </div>
  </Screen>;
}

/* ───────────── Kết nối tư vấn: giao ngay chuyên viên (Tờ trình PL1 bước 2) ───────────── */
function Assigned({ onBack, onChat }: { onBack: () => void; onChat: () => void }) {
  return <Screen id="agent" title="Chuyên viên của bạn" onBack={onBack} footer={<Footer label="Nhắn tin" onAction={onChat} />}>
    <AgentCard agent={AGENT} />
  </Screen>;
}

/* ───────────── Chat Duhat; AI gợi ý câu hỏi, bấm là trả lời ───────────── */
function Chat({ lot, onBack, onPick, onBook }: { lot: Lot; onBack: () => void; onPick: () => void; onBook: () => void }) {
  const loan = Math.round(lot.price * 0.7);
  const ANSWERS: Record<string, string> = {
    "Lãi vay hạng Vàng?": `Techcombank ${pct(BANKS.tcb.rate[TIER])}, Vietcombank ${pct(BANKS.vcb.rate[TIER])}/năm.`,
    "Trả mỗi tháng?": `Vay 70%, 30 năm: ${vnd(monthly(loan, BANKS.tcb.rate[TIER], 30))}/tháng.`,
  };
  const [asked, setAsked] = useState<string[]>([]);
  const items: ChatItem[] = [
    { text: "Chào anh An, em gửi sa bàn Đảo Ngọc ạ." },
    { card: { img: "/sa-ban/daongoc/scene/mac-toan-canh.webp", title: "Sa bàn Đảo Ngọc", note: "Căn trống và giá", action: "Chọn căn", onPress: onPick } },
    { me: true, text: `Anh thích căn ${lot.id}.` },
    { card: { img: lot.img, title: `Đăng ký mua căn ${lot.id}`, note: vnd(BOOKING), action: "Đăng ký mua", onPress: onBook, primary: true } } /* Huy 07/12: thêm hình căn */,
    ...asked.flatMap((q): ChatItem[] => [{ me: true, text: q }, { ai: true, text: ANSWERS[q] }]),
  ];
  return <div className="sb-register"><AgentChat agent={AGENT} items={items}
    context={<ChatContext img={lot.img} title={`Căn ${lot.id} · Đảo Ngọc`} note={`Biệt thự đảo · ${lot.land} m² · ${vnd(lot.price)}`} />}
    top={<Header hostTypography centerControl={<ChatTitle name={AGENT.name} phone={AGENT_PHONE} />} background={false} leading={<IconButton icon="back" label="Quay lại" onClick={onBack} />} />} /></div>;
}

/* ───────────── Đặt chỗ đúng căn đang xem; tiền vào thẳng chủ đầu tư, sinh lời theo hạng ───────────── */
/* Huy 07/12 "giao diện đặt chỗ cần làm khác đi, dùng lại giao diện A chuyển qua B" (màn số tiền v2 bên ví, bố cục ab):
   nguồn tiền (A, có Thay đổi) ↓ Vinhomes (B) · số tiền lớn ở giữa · miễn phí · thông tin sinh lời · nút xác nhận + thanh gạch đáy. */
/* Huy 07/12 "rõ ràng các bước có progress bar": ba bước đặt chỗ → đặt cọc → ký hợp đồng, Stepper DS (chỉ đọc) ở đầu mỗi màn */
/* Huy 07/12 "đặt chỗ khác gì đặt cọc… wording thành gì khác": bước booking gọi là Giữ căn */
/* Huy 07/12 "bỏ cái tính vay ra… nó là 1 bước trong đặt cọc": tính vay nằm trong bước Đặt cọc */
/* Huy 07/12 "Đặt cọc → Phương án mới đến đặt cọc" */
const BUY_FLOW = ["Đăng ký", "Phương án", "Đặt cọc", "Ký kết"] as const; /* Huy 07/12 "Giữ căn thay khái niệm khác": Đăng ký mua (booking hoàn lại được) */ /* Huy 07/12 "không để rớt dòng ở progress bar": nhãn ngắn, một dòng */
/* Thẻ căn gọn (ảnh, mã căn, diện tích, giá) dùng ở Giữ căn và Ký hợp đồng */
function UnitCard({ lot }: { lot: Lot }) {
  return <div className={ab.unit}><span className={ab.unitPhoto}><ImageFrame src={lot.img} alt="" ratio="square" /></span>
    <span className={ab.unitText}><Text variant="titleS">Căn {lot.id}</Text><Text variant="bodyS" color="foregroundSecondary">Biệt thự đảo · {lot.land} m²</Text><Text variant="titleXs">{vnd(lot.price)}</Text></span></div>;
}
function FlowSteps({ at }: { at: number }) { return <AbSteps steps={BUY_FLOW} at={at} label="Các bước mua căn" />; }

/* Thân màn trả tiền kiểu A → B dùng chung cho Đặt chỗ và Đặt cọc: nguồn tiền (Thay đổi) ↓ căn · số tiền lớn · dòng phụ · phần riêng · nút xác nhận */
function PayAB({ id, title, step, lot, balance, amount, subline, onBack, onDone, children, sheet, top }: { top?: ReactNode; id: string; title: string; step: number; lot: Lot; balance: number; amount: number; subline: string; onBack: () => void; onDone: (o: PayOutcome, src: Src) => void; children?: ReactNode; sheet?: ReactNode }) {
  const list = sourcesOf(balance), ok = (x: Src) => x.balance === undefined || x.balance >= amount;
  const [sid, setSid] = useState((list.find(ok) ?? list[0]).id), [pick, setPick] = useState(false);
  const src = list.find(x => x.id === sid)!;
  const auth = useWalletAuth(o => onDone(o, src));
  const fromArt = src.bank ? <span className={ab.partyLogo}><BankLogo variant="recipient" name={src.name} size={28} /></span>
    : <span className={ab.partyLogo}><WalletLogo mono width={28} height={17} /></span>;
  const pickSheet = pick ? <Sheet title="Nguồn tiền" onClose={() => setPick(false)}>
    <div>{list.map(x => <ItemListItem key={x.id} prefixType={x.bank ? undefined : "avatar"} prefix={x.bank ? <BankLogo variant="recipient" name={x.name} /> : <Identity name={x.id === "earn" ? "VinPay Earn" : "VinPay"} />}
      label={x.name} sublabel={ok(x) ? x.detail : `${x.detail} · Không đủ số dư`} disabled={!ok(x)}
      suffix={<Radio checked={sid === x.id} disabled={!ok(x)} onPress={() => { setSid(x.id); setPick(false); }} aria-label={`Chọn ${x.name}`} />} />)}</div>
  </Sheet> : null;
  return <Screen id={id} title={title} onBack={onBack} overlay={auth.overlay ?? pickSheet ?? sheet}
    footer={<div className={ab.footer} data-core-footer><PayCta cta="Xác thực giao dịch" /* Huy 10/12 đổi nhãn */ onCta={auth.start} loading={auth.authing} secure={false} /><PayHomeBar /></div>}>
    <div className={ab.screen}>
      <FlowSteps at={step} />
      <UnitCard lot={lot} /> {/* Huy 07/12 "thẻ căn move lên top, dưới progress bar" */}
      {top /* Huy 07/12 "sinh lời move lên trên cái A → B" */}
      <div className={cn(hs.detailCard, hs.parties, ab.ab)}>
        <div className={hs.party}>{fromArt}<div><strong>{src.name === "VinPay" ? "Ví VinPay" : src.name}</strong><p>{src.bank ? src.detail : `Số dư ${src.detail}`}</p></div>
          <Button size="32" variant="secondary" onClick={() => setPick(true)}>Thay đổi</Button></div>
        <div className={cn(hs.direction, ab.dir)}><HugeiconsIcon icon={ArrowDown02Icon} size={16} /></div>
        {/* Huy 07/12 "bỏ logo Vinhomes lại như cũ" */}<div className={hs.party}><span className={ab.partyLogo}><img src="/vinclub/dls/brand-vinhomes.png" alt="" /></span><div><strong>Vinhomes</strong><p>Căn {lot.id} · Đảo Ngọc</p></div></div>
      </div>
      <div className={ab.amount}>
        <AmountHero value={vnd(amount).replace("đ", "")} unit="đ" readOnly />
        <p className={ab.subline}>{subline}</p>
      </div>
      {children}
    </div>
  </Screen>;
}

/* ───────────── Đặt chỗ đúng căn đang xem; tiền vào thẳng chủ đầu tư, sinh lời theo hạng ───────────── */
/* Huy 07/12 "dùng lại giao diện A chuyển qua B" (màn số tiền v2 bên ví) */
function Booking({ lot, balance, onBack, onDone }: { lot: Lot; balance: number; sale: boolean; onBack: () => void; onDone: (o: PayOutcome, src: Src) => void }) {
  return <PayAB id="booking" title="Đăng ký mua" step={0} lot={lot} balance={balance} amount={BOOKING} subline="Miễn phí giao dịch" onBack={onBack} onDone={onDone} top={<div className={ab.info}><InformMessage hierarchy="secondary" icon={null} /* Huy 07/12 "icon sinh lời theo rank thành viên", "icon sinh lời đâu" */ body={<span className={ab.earnRow}><span className={ab.rankIco}><EarnRankIcon benefit={EARN_BENEFITS[3]} size={36} /></span><Text variant="titleS">{`Số tiền của bạn sẽ được sinh lời theo lãi suất ${pct(EARN[TIER])}/năm.`}</Text></span>} /* icon hạng đặt trong nội dung: khe icon của InformMessage chỉ rộng cho icon nhỏ */ /* Huy 07/12: icon to hơn, chữ đậm hơn */ /></div>}>
    {/* Huy 07/12 "lúc confirm thì show lại card thông tin căn hộ" */}
  </PayAB>;
}

/* ───────────── Tính vay: chọn từng lựa chọn, số trả mỗi tháng tính lại ngay; xong mới sang đặt cọc ───────────── */
/* Huy 07/12 "để vầy rối quá, kiểu như chọn option; tính toán → xong hết mới deposit số tiền và ký" */
export type LoanPick = { bank: Bank | "cash"; years: number; ratio: number };
function LoanStep({ lot, pick, onPick, onBack, onNext }: { lot: Lot; pick: LoanPick; onPick: (p: LoanPick) => void; onBack: () => void; onNext: () => void }) {
  const { bank, years, ratio } = pick;
  const loan = Math.round(lot.price * ratio / 100), rest = lot.price - DEPOSIT;
  const pay = (k: Bank) => monthly(loan, BANKS[k].rate[TIER], years);
  /* Huy 07/12 "làm sao clean và gọn hơn": một con số lớn (trả mỗi tháng hoặc trả hết), một danh sách phương án, hai thanh kéo; số đã trả gom một dòng */
  const opts: { id: Bank | "cash"; label: string; note: string }[] = [
    { id: "tcb", label: "Vay Techcombank", note: `Lãi ${pct(BANKS.tcb.rate[TIER])} · VinClub` },
    { id: "vcb", label: "Vay Vietcombank", note: `Lãi ${pct(BANKS.vcb.rate[TIER])} · VinClub` },
    { id: "cash", label: "Trả hết", note: "Từng đợt qua VinPay, không cần QR" }, /* Tờ trình PL1: hiện nay chuyển khoản theo QR dễ nhầm; trên VinClub trả qua VinPay vào đúng tài khoản VHM */
  ];
  return <Screen id="loan" title="Phương án thanh toán" onBack={onBack} footer={<Footer label="Tiếp tục" onAction={onNext} />}>
    <div className={ab.screen}>
      <FlowSteps at={1} />
      <div className={ab.calcHero}>
        <Text variant="bodyS" color="foregroundSecondary">{bank === "cash" ? "Còn phải trả" : "Trả mỗi tháng"}</Text>
        <Text variant="titleXl">{vnd(bank === "cash" ? rest : pay(bank))}</Text>
        <Text variant="bodyS" color="foregroundSecondary">Đã trả {vnd(BOOKING)} · cọc thêm {vnd(DEPOSIT - BOOKING)}</Text>
      </div>
      <div className={ab.opts}>
        <div className={ab.plain} role="radiogroup" aria-label="Phương án thanh toán">{opts.map(o => <ItemListItem key={o.id} label={o.label} sublabel={o.note}
          prefix={o.id === "cash" ? <span className={ab.partyLogo}><WalletLogo mono width={24} height={15} /></span> : <BankLogo variant="recipient" name={BANKS[o.id].name} />}
          suffix={<Radio checked={bank === o.id} onPress={() => onPick({ ...pick, bank: o.id })} aria-label={o.label} />} onPress={() => onPick({ ...pick, bank: o.id })} />)}</div>
        {bank !== "cash" && <div className={ab.sliders}>
          <label className={ab.opt}><span className={ab.optHead}><Text variant="bodyS" color="foregroundSecondary">Vay {vnd(loan)}</Text><Text variant="titleS">{ratio}%</Text></span>
            <GlassRange min={30} max={70} step={5} value={ratio} onChange={v => onPick({ ...pick, ratio: v })} label="Tỉ lệ vay" /></label>
          <label className={ab.opt}><span className={ab.optHead}><Text variant="bodyS" color="foregroundSecondary">Trả trong</Text><Text variant="titleS">{years} năm</Text></span>
            <GlassRange min={5} max={30} step={5} value={years} onChange={v => onPick({ ...pick, years: v })} label="Thời hạn vay" /></label>
        </div>}
      </div>
    </div>
  </Screen>;
}

/* ───────────── Đặt cọc: chỉ trả phần còn lại cho đủ cọc (giống màn Giữ căn) ───────────── */
function Deposit({ lot, balance, pick, onBack, onDone }: { lot: Lot; balance: number; pick: LoanPick; onBack: () => void; onDone: (o: PayOutcome, src: Src) => void }) {
  const loan = Math.round(lot.price * pick.ratio / 100);
  return <PayAB id="deposit" title="Thanh toán cọc" step={2} lot={lot} balance={balance} amount={DEPOSIT - BOOKING} subline={`Đã trừ ${vnd(BOOKING)} đăng ký mua`} onBack={onBack} onDone={onDone}>
    <div className={ab.info}><InformMessage hierarchy="secondary" body={pick.bank === "cash" ? `Phần còn lại ${vnd(lot.price - DEPOSIT)} trả từng đợt qua VinPay theo tiến độ của Vinhomes, có nhắc trước mỗi đợt.` : `Vay ${BANKS[pick.bank].name} ${pick.ratio}%, ${pick.years} năm: trả ${vnd(monthly(loan, BANKS[pick.bank].rate[TIER], pick.years))} mỗi tháng.`} /></div>
  </PayAB>;
}

/* ───────────── Ký hợp đồng cọc điện tử, hồ sơ từ VNeID (PL1 bước 7) ───────────── */
function Sign({ lot, onBack, onDone }: { lot: Lot; onBack: () => void; onDone: () => void }) {
  const auth = useWalletAuth(o => { if (o !== "failed") onDone(); });
  const [ok, setOk] = useState(false);
  return <Screen id="sign" title="Ký hợp đồng cọc" onBack={onBack} overlay={auth.overlay} footer={<div className={ab.footer} data-core-footer>
      {/* Huy 07/12 "consent nằm sát button" */}
      <label className={cn("sb-buy-agree", ab.signAgree)}><Checkbox checked={ok} onChange={setOk} aria-label="Đồng ý hợp đồng" /><Text variant="bodyM">Tôi đồng ý nội dung hợp đồng</Text></label>
      <PayCta cta="Ký điện tử" onCta={auth.start} disabled={!ok} loading={auth.authing} secure /><PayHomeBar /></div>}>
    {/* Huy 07/12 "ký thì show lại card nhà", thanh bước không bị co */}
    <div className={ab.screen}>
      <FlowSteps at={3} />
      <UnitCard lot={lot} />
      <div className={ab.signRows}><DetailsRows rows={[{ label: "Bên bán", value: "Vinhomes" }, { label: "Bên mua", value: "Nguyễn Văn An" }, { label: "Tiền cọc", value: vnd(DEPOSIT) }]} /></div>
    </div>
  </Screen>;
}

/* ───────────── Hành trình mua căn ───────────── */
function Journey({ lot, signed, onBack, onChat, onSign }: { lot: Lot; signed: boolean; onBack: () => void; onChat: () => void; onSign: () => void }) {
  /* Huy 07/12 "screen hành trình cần clean hơn": thẻ căn, một dòng thời gian (chấm + vạch), chuyên viên một hàng */
  const steps: { label: string; note: string; state: "done" | "now" | "next" }[] = [
    { label: "Đăng ký mua", note: vnd(BOOKING), state: "done" },
    { label: "Đặt cọc", note: vnd(DEPOSIT), state: "done" },
    { label: "Ký hợp đồng cọc", note: signed ? "Đã ký" : "Ký trong app", state: signed ? "done" : "now" },
    { label: "Ký hợp đồng mua bán", note: signed ? "Thứ Bảy, 19/12/2026" : "Đến ký một lần", state: signed ? "now" : "next" },
    { label: "Thanh toán theo tiến độ", note: "Từng đợt qua VinPay", state: "next" },
  ];
  return <Screen id="journey" title="Hành trình mua căn" onBack={onBack}
    footer={signed ? <Footer label="Nhắn chuyên viên" onAction={onChat} /> : <Footer label="Ký hợp đồng cọc" onAction={onSign} />}>
    <div className={ab.screen}>
      <UnitCard lot={lot} />
      <ol className={ab.timeline}>{steps.map(st => <li key={st.label} data-state={st.state}>
        <span className={ab.dot}>{st.state === "done" && <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.5} aria-hidden />}</span>
        <span className={ab.tlText}><Text variant={st.state === "now" ? "titleS" : "bodyM"} color={st.state === "next" ? "foregroundSecondary" : undefined}>{st.label}</Text>
          <Text variant="bodyS" color="foregroundSecondary">{st.note}</Text></span>
      </li>)}</ol>
      <div className={ab.agent}><span className={ab.tlText}><Text variant="titleS">{AGENT.name}</Text><Text variant="bodyS" color="foregroundSecondary">{AGENT_PHONE}</Text></span>
        <Button size="32" variant="secondary" onClick={onChat}>Nhắn tin</Button></div>
    </div>
  </Screen>;
}

/** via: "sale" = khách do chuyên viên mời qua chat (đơn ghi nhận cho chuyên viên); mặc định thành viên tự vào từ tab Mua sắm. */
export function Purchase({ step, setStep, onExit, funds, initialOutcome, initialLot, initialCalc, via, initialAt, initialSigned }: { step: PurchaseStep; setStep: (s: PurchaseStep) => void; onExit: () => void; funds?: "low"; initialOutcome?: PayOutcome; initialLot?: string; initialCalc?: "best"; via?: "sale"; initialAt?: string; initialSigned?: boolean }) {
  const [signed, setSigned] = useState(!!initialSigned);
  /* Đơn ghi nhận cho chuyên viên chỉ khi khách vào từ link chuyên viên (Tờ trình mục 1); thành viên tự bấm Trò chuyện thì không. */
  const [sale] = useState(via === "sale" || step === "chat");
  const [lot, setLot] = useState(initialLot && LOT_STATUS[initialLot] === "trong" ? initialLot : "ĐN4-124");
  const [outcome, setOutcome] = useState<PayOutcome>(initialOutcome ?? "success");
  const [paidFrom, setPaidFrom] = useState<Src>();
  const [loanPick, setLoanPick] = useState<LoanPick>({ bank: "tcb", years: initialCalc === "best" ? 30 : 20, ratio: 70 });
  const [booked, setBooked] = useState(["booked", "loan", "deposit", "deposited", "sign", "journey"].includes(step) && initialOutcome !== "failed");
  const [chatBack, setChatBack] = useState<PurchaseStep | null>(null);
  const [bookBack, setBookBack] = useState<PurchaseStep>("view");
  const l = lotOf(lot);
  const paid = (next: PurchaseStep, ok?: () => void) => (o: PayOutcome, src?: Src) => { setOutcome(o); setPaidFrom(src); if (o !== "failed") ok?.(); setStep(next); };
  const chat = (from: PurchaseStep) => { setChatBack(from); setStep("chat"); };
  const book = (from: PurchaseStep) => { if (booked) { setStep("deposit"); return; } setBookBack(from); setStep("booking"); };
  const source = paidFrom && { name: paidFrom.name, detail: paidFrom.bank ? paidFrom.detail : undefined, bank: paidFrom.bank };
  switch (step) {
    case "list": return <Units onBack={onExit} onOpen={id => { setLot(id); setStep("view"); }} />;
    case "view": return <View lot={l} booked={booked} initialAt={initialAt} onExit={() => setStep("list")} onChat={() => chat("view")} /* Huy 07/12 "phải vào chat ngay": bỏ màn kết nối chuyên viên */ onBook={() => book("view")} />;
    case "agent": return <Assigned onBack={() => setStep("view")} onChat={() => setStep("chat")} />;
    case "chat": return <Chat lot={l} onBack={() => chatBack ? setStep(chatBack) : onExit()} onPick={() => setStep("pick")} onBook={() => book("chat")} />;
    case "booking": return <Booking lot={l} sale={sale} balance={funds === "low" ? LOW_BALANCE : HOME_BALANCE} onBack={() => setStep(bookBack)} onDone={o => { if (o !== "failed") { setBooked(true); setStep("loan"); } }} /* Huy 07/12 "bỏ hết" màn kết quả, VinEarn sau đặt chỗ: đặt chỗ xong sang đặt cọc */ />;
    case "booked": return <div className="sb-register"><PayResult outcome={outcome} amount={BOOKING} source={source} title="Đăng ký mua" service={`Đăng ký mua căn ${l.id}`} payee="Vinhomes" payeeNote={`Sinh lời ${pct(EARN[TIER])}/năm`}
      id="VHM2612070101" primary="Đặt cọc" onPrimary={() => setStep("deposit")} onRetry={() => setStep("booking")} onClose={() => setStep("view")} /></div>;
    case "loan": return <LoanStep lot={l} pick={loanPick} onPick={setLoanPick} onBack={() => setStep("view")} onNext={() => setStep("deposit")} />;
    case "deposit": return <Deposit lot={l} pick={loanPick} balance={funds === "low" ? LOW_BALANCE : HOME_BALANCE - BOOKING} onBack={() => setStep("loan")} onDone={o => { if (o !== "failed") setStep("sign"); }} /* Huy 07/12 "không cần màn kết quả" */ />;
    case "deposited": return <div className="sb-register"><PayResult outcome={outcome} amount={DEPOSIT - BOOKING} source={source} title="Đặt cọc" service={`Đặt cọc căn ${l.id}`} payee="Vinhomes" payeeNote={`Tổng cọc ${vnd(DEPOSIT)}`}
      id="VHM2612070118" primary="Ký hợp đồng cọc" onPrimary={() => setStep("sign")} onRetry={() => setStep("deposit")} onClose={() => setStep("journey")} /></div>;
    case "sign": return <Sign lot={l} onBack={() => setStep("journey")} onDone={() => { setSigned(true); setStep("journey"); }} />;
    case "journey": return <Journey lot={l} signed={signed} onBack={onExit} onChat={() => chat("journey")} onSign={() => setStep("sign")} />;
    default: return <div className="sb-layer"><TourFrame target={{ projectId: "ocean-park-3", zoneId: "dao-ngoc", track: false, buy: LOT_STATUS, focus: initialLot, hint: sale ? "Quỹ căn trực tiếp từ Vinhomes." : "Thành viên xem trước quỹ căn mới.", price: LOT_PRICE }}
      onExit={onExit} onBook={() => chat("pick")} onPick={id => { if (LOT_STATUS[id] === "trong") { setLot(id); setStep("view"); } }} /></div>;
  }
}
