"use client";

/* Modal hướng dẫn đầu chương và màn hoàn thành chương (chiến lợi phẩm, lên cấp, nhiệm vụ đời thật). */

import { Button } from "@vsp/design-system/components/base/button/button";
import type { CSSProperties } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

/* Hướng dẫn đầu chương: modal nằm trên cảnh chơi (cảnh đã hiện phía sau), gọn trong một màn. */
export function Intro({ onStart, onBack }: { onStart: () => void; onBack: () => void }) {
  const steps = [
    { icon: 0, t: "Kéo để nhìn quanh" },
    { icon: 1, t: "Chạm để khám phá tiện ích" },
    { icon: 2, t: "Chọn điểm đến" },
  ];
  return (
    <div className="g-modal" role="dialog" aria-modal="true" aria-labelledby="g-guide-t">
      <div className="g-guide">
        <button type="button" className="g-guide-x" onClick={onBack} aria-label="Đóng, quay lại chọn màn"><HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={2} /></button>
        <h1 id="g-guide-t" className="g-guide-title">Khám phá Đảo Ngọc</h1>
        <p className="g-guide-lead">Dạo quanh khu đô thị và ghé thăm nhà mẫu.</p>
        <ol className="g-guide-steps">{steps.map(s => <li key={s.t}>
          <span className={`g-guide-ico g-guide-art g-guide-art-${s.icon}`} aria-hidden="true" />
          <span><b>{s.t}</b></span>
        </li>)}</ol>
        <Button type="button" className="g-btn g-btn-gold" onClick={onStart} variant="primary">Đã hiểu</Button>
      </div>
    </div>
  );
}

export function Complete({ onClaim }: { onClaim: () => void }) {
  return <section className="g-celebration" aria-labelledby="g-celebration-title">
    <div className="g-success-content">
      <div className="g-success-heading"><span className="g-success-check" aria-hidden="true"><HugeiconsIcon icon={Tick02Icon} size={18} strokeWidth={2.5} /></span><h1 id="g-celebration-title">Hoàn thành khám phá</h1></div>
      <p className="g-success-description">Bạn đã hoàn thành 6 nhiệm vụ tại Đảo Ngọc.</p>
      <div className="g-success-reward">
        <span className="g-success-reward-label">Phần thưởng của bạn</span>
        <div className="g-success-visual" aria-hidden="true">
          <div className="g-success-halo" />
          <img className="g-success-coin" src="/vinclub/dls/vpoint.png" alt="" />
          <div className="g-confetti">{Array.from({ length: 88 }, (_, i) => {
        const random = (n: number) => { const x = Math.sin((i + 1) * n) * 43758.5453; return x - Math.floor(x); };
        const angle = random(12.9898) * Math.PI * 2;
        const distance = 25 + Math.sqrt(random(78.233)) * 160;
        const style = { "--confetti-x": `${Math.cos(angle) * distance}px`, "--confetti-y": `${Math.sin(angle) * distance * .62 - 30}px`, "--confetti-rotation": `${Math.round(random(31.416) * 720)}deg`, animationDelay: `${random(45.164) * .3}s` } as CSSProperties;
        return <i key={i} style={style} />;
          })}</div>
        </div>
        <strong>200 <span>VPoint</span></strong><small>Phần thưởng mô phỏng</small>
      </div>
    </div>
    <div className="g-celebration-footer"><Button type="button" className="g-btn g-btn-gold" variant="primary" size="48" onClick={onClaim}>Nhận thưởng</Button></div>
  </section>;
}
