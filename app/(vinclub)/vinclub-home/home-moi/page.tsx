"use client";

/* Home mới (Huy 11/12: "1 version new home cần mày múc lại theo DS").
 * Nguồn bố cục / copy / ảnh: bản HTML tĩnh vcl-design-concept/car/index.html (tab Home). Dựng lại bằng component + token DLS,
 * không chép CSS của bản HTML. Biến thể riêng, không thay Home hiện tại (visual-10).
 * Trạng thái mở thẳng (Design Engine), qua query:
 *   ?brief=hang|vpoint|laithu|checkin|khieunai   giữ cố định một trạng thái của dải tin (không có = tự xoay)
 *   ?section=vinfast|kham-pha                    cuộn tới mục đó khi mở
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight01Icon, ArrowRight01Icon, AiChat02Icon, Notification03Icon } from "@hugeicons/core-free-icons";
import { Header } from "@vsp/design-system/components/composite/header/header";
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { Avatar, AvatarImage, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar";
import { BadgeIndicator } from "@vsp/design-system/components/base/badge/badge";
import { Text } from "@vsp/design-system/components/base/text/text";
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button";
import { Icon } from "@vsp/design-system/components/base/icon/icon";
import { Section } from "@vsp/design-system/components/composite/section/section";
import { Card } from "@vsp/design-system/components/composite/card/card";
import { GlassSurface } from "@vsp/design-system/components/composite/glass-surface/glass-surface";
import { HomeBottomBar } from "@vsp/design-system/src/react-dom/home-bottom-bar";
import { FluidSurface } from "@vsp/design-system/src/react-dom/fluid-surface";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@vsp/design-system/components/base/tooltip/tooltip";
import { HomeIcon, HomeSolidIcon, ShoppingBagIcon, ShoppingBagSolidIcon, ProfileIcon, ProfileSolidIcon } from "@vsp/design-system/components/base/icons-home/icons-home";
import "./home-moi.css";

const A = "/vinclub-home/home-moi/";

type Brief = { key: string; label: string; value: string; caption: string; deck?: boolean };
const BRIEFS: Brief[] = [
  { key: "hang", label: "Hạng", value: "Platinum", caption: "Còn 21.550 điểm để lên hạng Diamond", deck: true },
  { key: "vpoint", label: "V-Point", value: "128.450", caption: "+1.200 điểm từ giao dịch gần nhất" },
  { key: "laithu", label: "Hẹn lái thử", value: "12/12", caption: "VinFast VF 8 · Thứ Bảy, 9:00 · Đã xác nhận" },
  { key: "checkin", label: "Check-in", value: "Vinpearl 25/12", caption: "Vinpearl Resort · 3 đêm · còn 16 ngày" },
  { key: "khieunai", label: "Khiếu nại", value: "1 đang xử lý", caption: "Hoá đơn Vincom Plaza bị tính trùng 2 lần" },
];

const EXPLORE = [
  { name: "Vinpearl", text: "Mang đến triệu niềm vui", img: "i3d-pearl.png" },
  { name: "VinWonders", text: "Tuyệt hơn mơ, vui bất ngờ", img: "i3d-wonder.png" },
  { name: "Vincom Plaza", text: "Phong cách mỗi ngày", img: "i3d-plaza.png" },
  { name: "Đổi quà", text: "Voucher và quà tặng", img: "i3d-gift.png" },
];

const WILD = [
  { src: "vf-wild.webp", alt: "VinFast VF Wild màu đỏ chạy trên đường đá ven hồ", pos: "40% 60%" },
  { src: "vf-wild-2.webp", alt: "VinFast VF Wild tung bụi trên đường đất", pos: "50% 60%" },
  { src: "vf-wild-3.webp", alt: "VinFast VF Wild màu bạc trên đồi cát", pos: "24% 50%" },
];

function TierDeck() {
  return <span className="hm-deck" aria-hidden>
    {["vc-card-member.png", "vc-card-gold.png", "vc-card-platinum.png"].map((f, i) =>
      <img key={f} src={A + f} alt="" className="hm-deck-card" style={{ "--hm-i": i } as CSSProperties} />)}
  </span>;
}

function useBrief(fixed?: string) {
  const start = Math.max(0, BRIEFS.findIndex(b => b.key === fixed));
  const [i, setI] = useState(start);
  useEffect(() => {
    if (fixed) return;
    const t = setInterval(() => setI(n => (n + 1) % BRIEFS.length), 4000);
    return () => clearInterval(t);
  }, [fixed]);
  return BRIEFS[i];
}

function BriefTitle({ b }: { b: Brief }) {
  return <span className="hm-brief-row" key={b.key}>
    <Text variant="titleXl" color="foregroundTertiary">{b.label}</Text>
    {b.deck && <TierDeck />}
    <Text variant="titleXl" color="foregroundPrimary">{b.value}</Text>
  </span>;
}

/* Đầu mục: Section DS chỉ có tiêu đề Title/S (16) → cùng cỡ với mô tả, mất phân cấp (Huy 11/12: "font cũ ổn hơn, cái này ko còn phân cấp gì").
 * Giữ thang chữ của bản cũ bằng vai trò chữ DS: tiêu đề Title/L (24) · mô tả Body/S (14) xám · hành động TextButton 24 + mũi tên. */
function SectionHead({ title, sub, action, onAction }: { title: string; sub: string; action: string; onAction: () => void }) {
  return <div className="hm-head">
    <div className="hm-head-row">
      <Text as="h2" variant="titleL" color="foregroundPrimary">{title}</Text>
      <TextButton size={24} label={action} rightIcon={<Icon icon={ArrowRight01Icon} size={16} />} onClick={onAction} />
    </div>
    <Text as="p" variant="bodyS" color="foregroundSecondary">{sub}</Text>
  </div>;
}

function Hero({ eyebrow, title, label, children }: { eyebrow: string; title: string[]; label: string; children: React.ReactNode }) {
  return <Card padding="none" gap="none" className="hm-hero" onPress={() => {}} aria-label={label}>
    {children}
    <span className="hm-hero-shade" aria-hidden />
    <span className="hm-hero-copy">
      <Text variant="captionMCaps" color="foregroundWhite">{eyebrow}</Text>
      <Text as="h3" variant="titleXl" color="foregroundWhite">{title.map((t, k) => <span key={t} className="hm-line">{t}{k < title.length - 1 && " "}</span>)}</Text>
    </span>
    <GlassSurface className="hm-hero-go" aria-hidden><Icon icon={ArrowUpRight01Icon} size={20} /></GlassSurface>
  </Card>;
}

function WildSlides() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % WILD.length), 5000); return () => clearInterval(t); }, []);
  return <>{WILD.map((w, k) => <img key={w.src} src={A + w.src} alt={w.alt} className="hm-hero-media hm-wild" data-on={k === i || undefined} style={{ objectPosition: w.pos }} />)}</>;
}

export default function HomeMoiPage() {
  const q = useSearchParams();
  const brief = q.get("brief") ?? undefined;
  const section = q.get("section");
  const [tab, setTab] = useState("Home");
  const b = useBrief(brief);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!section) return;
    root.current?.querySelector(`[data-anchor="${section}"]`)?.scrollIntoView({ block: "start" });
  }, [section]);

  return <div className="hm-screen" data-home-moi ref={root}>
    <Header hostTypography variant="large-title-28" background={false}
      leading={<span className="hm-greet">
        <Avatar size="lg"><AvatarImage src={A + "av-vinclub.png"} alt="Ảnh đại diện VinClub" /><AvatarFallback>H</AvatarFallback></Avatar>
        <span className="hm-greet-text"><Text variant="captionM" color="foregroundSecondary">Chào buổi sáng,</Text><Text variant="titleS" color="foregroundPrimary">Huy</Text></span>
      </span>}
      trailing={<span className="hm-bell"><BadgeIndicator type="dot" outline className="hm-bell-dot" /><IconButton icon={Notification03Icon} shape="circle" label="Thông báo, 2 mới" /></span>}
      largeTitle={<BriefTitle b={b} />} description={b.caption} aria-live="polite" />

    <div className="hm-body">
      <Section paddingBottom={false}>
        <SectionHead title="Vinhomes" sub="Không gian sống đẳng cấp bên biển." action="Tất cả" onAction={() => {}} />
        <Hero eyebrow="BIỆT THỰ BIỂN" title={["Vinhomes", "Hải Vân Bay"]} label="Vinhomes Hải Vân Bay, biệt thự biển">
          <video className="hm-hero-media" src={A + "house.mp4"} poster={A + "house-poster.jpg"} autoPlay muted loop playsInline aria-label="Video flycam dự án Vinhomes Hải Vân Bay" style={{ objectPosition: "64% 50%" }} />
          <img src={A + "hvb-logo-white.png"} alt="Logo Vinhomes Hải Vân Bay" className="hm-hero-logo" />
        </Hero>
      </Section>

      <Section paddingBottom={false} data-anchor="vinfast">
        <SectionHead title="VinFast" sub="Xe điện thông minh cho mọi hành trình." action="Tất cả" onAction={() => {}} />
        <div className="hm-stack">
          <Hero eyebrow="TRỌN TRẢI NGHIỆM CHUẨN 5 SAO" title={["VinFast VF 8"]} label="VinFast VF 8, đặt lịch lái thử">
            <video className="hm-hero-media" src={A + "car.mp4"} poster={A + "car-poster.jpg"} autoPlay muted loop playsInline aria-label="Video xe VinFast VF 8 chạy trên đường ven biển" style={{ objectPosition: "45% 50%" }} />
          </Hero>
          <Hero eyebrow="CHẤT CỦA NGƯỜI DẪN ĐẦU" title={["VinFast VF Wild"]} label="VinFast VF Wild, chất của người dẫn đầu"><WildSlides /></Hero>
        </div>
      </Section>

      <Section data-anchor="kham-pha">
        <SectionHead title="Khám phá" sub="Nghỉ dưỡng, vui chơi và mua sắm cùng Vingroup." action="Mua sắm" onAction={() => setTab("Mua sắm")} />
        <div className="hm-grid" role="list">
          {EXPLORE.map(x => <Card key={x.name} tone="secondary" padding="md" className="hm-tile" role="listitem" onPress={() => {}} aria-label={`${x.name}, ${x.text}`}>
            <img src={A + x.img} alt="" className="hm-tile-art" />
            <span className="hm-tile-text"><Text as="h3" variant="titleS">{x.name}</Text>
            <Text as="p" variant="bodyS" color="foregroundSecondary">{x.text}</Text></span>
          </Card>)}
        </div>
      </Section>
    </div>

    <HomeBottomBar look="labels" presentation="vinclub" homeIndicator="auto" value={tab} onChange={setTab} items={[
      { value: "Home", label: "Home", icon: <HomeIcon />, activeIcon: <HomeSolidIcon /> },
      { value: "Mua sắm", label: "Mua sắm", icon: <ShoppingBagIcon />, activeIcon: <ShoppingBagSolidIcon /> },
      { value: "Tài khoản", label: "Tài khoản", icon: <ProfileIcon />, activeIcon: <ProfileSolidIcon /> },
    ]} mainItem={{ icon: <span className="hm-ai-glyph"><Icon icon={AiChat02Icon} size={28} /></span>, background: <FluidSurface tone="blackgold" />, accessibilityLabel: "Trợ lý AI", onPress: () => {} }} />
    {/* Lời chào của trợ lý: Tooltip DS neo vào vị trí nút chính của thanh tab */}
    <TooltipProvider><Tooltip open>
      <TooltipTrigger asChild><span className="hm-ai-anchor" aria-hidden /></TooltipTrigger>
      <TooltipContent tone="dark" side="top" align="end">Chào Huy, cần mình giúp gì?</TooltipContent>
    </Tooltip></TooltipProvider>
  </div>;
}
