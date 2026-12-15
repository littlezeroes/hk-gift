"use client";

import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { Header } from "@vsp/design-system/components/composite/header/header";
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { Button } from "@vsp/design-system/components/base/button/button";
import { PROJECT, ZONES, type RealMission, type State, type ZoneCard } from "./data";

const activities = [
  "Dạo phố, khám phá các tiện ích",
  "Tham quan nhà mẫu và sân vườn",
  "Hoàn thành các điểm khám phá",
];

export function Hub({ onBack, onPlay }: {
  state: State; onBack: () => void; onPlay: (z: ZoneCard) => void; onBook?: (href: string) => void;
  onRedeem: () => void; claims: string[]; onClaim: (m: RealMission) => void; initialTab?: "zones" | "missions";
}) {
  return <div className="htv-hub htv-onboarding bg-background text-foreground">
    <div className="htv-onboarding-hero">
      <img src="/sa-ban/dao-ngoc/web-dao-pho.webp" alt="" />
      <div className="htv-onboarding-header"><Header hostTypography textTheme="white" background={false} leading={<IconButton icon={ArrowLeft02Icon} shape="circle" tone="default" label="Quay lại" onClick={onBack} />} /></div>
    </div>
    <section className="htv-onboarding-sheet" aria-labelledby="htv-onboarding-title">
      <div className="htv-onboarding-content">
        <h1 id="htv-onboarding-title" className="typo-title-l">Chơi khám phá Đảo Ngọc</h1>
        <p className="typo-body-s text-foreground-secondary">Hoàn thành các nhiệm vụ để nhận thưởng.</p>
        <div className="g-reward-preview"><img src="/vinclub/dls/vpoint.png" alt="" /><span><b>200 VPoint</b><br />Hoàn thành 6 nhiệm vụ · phần thưởng mô phỏng</span></div>
        <ul className="htv-onboarding-list">{activities.map((title, index) => <li key={title}>
          <span className={`htv-benefit-art ${index === 2 ? "htv-benefit-journey" : `htv-benefit-art-${[0, 2][index]}`}`} aria-hidden="true" />
          <span className="typo-title-xs">{title}</span>
        </li>)}</ul>
      </div>
      <div className="htv-onboarding-footer"><Button variant="primary" size="48" className="w-full g-btn g-btn-gold" onClick={() => onPlay(ZONES[0])}>Bắt đầu khám phá</Button></div>
    </section>
  </div>;
}
