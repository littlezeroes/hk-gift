"use client";

/* Trang chọn dự án (màn đầu tiên), nền trắng, danh sách thẻ một cột.
 * Danh sách và ảnh dùng chung với Sa bàn ảo (sa-ban/data.ts). Mùa 1 chỉ mở Vinhomes Ocean Park 3, dự án khác "Sắp mở". */

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Location01Icon } from "@hugeicons/core-free-icons";
import { Header } from "@vsp/design-system/components/composite/header/header";
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { Chip } from "@vsp/design-system/components/base/chip/chip";
import { REGIONS, type Region } from "./sa-ban-data";
import { PROJECT, ZONES, chapterDone, levelOf, quests, type State } from "./data";

export function ProjectSelect({ state, onBack, onOpen }: { state: State; onBack: () => void; onOpen: () => void }) {
  const [region, setRegion] = useState<Region | "all">("all");
  const showFeat = region === "all" || region === PROJECT.region;
  const qs = quests(state);
  const pct = qs.filter(q => q.have >= q.need).length / qs.length;
  const opened = 1 + (chapterDone(state) ? 1 : 0);
  const total = ZONES.reduce((s, z) => s + z.reward, 0);
  const lv = levelOf(state.xp);

  return (
    <div className="g-pjw bg-background text-foreground">
      <Header hostTypography title="Khám phá khu đô thị số" leading={<IconButton icon="back" label="Quay lại" onClick={onBack} />} className="shrink-0" />
      <div className="g-pjw-scroll">
        <div className="g-pjw-chips" role="group" aria-label="Lọc theo khu vực">
          {REGIONS.map(r => <Chip key={r.id} presentation="surface" size="md" selected={region === r.id} aria-pressed={region === r.id} onClick={() => setRegion(r.id)}>{r.label}</Chip>)}
        </div>

        <ul className="g-pjw-list">
          {showFeat && <li>
            <button type="button" className="g-pjw-card" data-open onClick={onOpen} aria-label={`${PROJECT.name}, đang mở`}>
              <span className="g-pjw-img"><img src={PROJECT.cover} alt="" /></span>
              <span className="g-pjw-body">
                <span className="g-pjw-place"><HugeiconsIcon icon={Location01Icon} size={14} strokeWidth={1.8} aria-hidden="true" />{PROJECT.place}</span>
                <b className="g-pjw-name">{PROJECT.name}</b>
                <span className="g-pjw-stats">Tham quan Đảo Ngọc và khám phá các tiện ích</span>
                <span className="g-pjw-cta">{pct > 0 ? "Tiếp tục khám phá" : "Khám phá"}<HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2.2} aria-hidden="true" /></span>
              </span>
            </button>
          </li>}
        </ul>
      </div>
    </div>
  );
}
