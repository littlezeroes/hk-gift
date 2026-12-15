"use client";

/* Sa bàn ảo — danh sách dự án Vinhomes (tham khảo Damac Immersvx Lite: thẻ ảnh lớn, bấm để chọn khu rồi vào tham quan).
 * Bấm thẻ dự án → sheet chọn phân khu (zone-sheet.tsx): bản đồ tổng thể + danh sách khu, nút Tham quan ở footer.
 * Bản demo: chỉ Đảo Ngọc (Ocean Park 3) có tour. */

import { useMemo, useRef, useState, type UIEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Building03Icon, Location01Icon } from "@hugeicons/core-free-icons";
import { Header } from "@vsp/design-system/components/composite/header/header";
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { Chip } from "@vsp/design-system/components/base/chip/chip";
import { Button } from "@vsp/design-system/components/base/button/button";
import { Card } from "@vsp/design-system/components/composite/card/card";
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";
import { PROJECTS, REGIONS, hasTour, type Project, type Region, type Zone } from "./data";
import { ZoneSheet, type TourOptions } from "./zone-sheet";
import { ProjectBadge } from "./project-badge";

/* Ảnh dự án chưa có: khối màu theo vùng + logo chữ, ghi rõ ảnh sắp cập nhật (không dùng ảnh dự án khác để tránh nhầm). */
function Cover({ project, size = "card" }: { project: Project; size?: "card" | "thumb" }) {
  if (project.cover && size === "card") return <img className="sb-cover-img" src={project.cover} alt="" loading="lazy" decoding="async" />;
  return <span className="sb-cover-cho" data-region={project.region} data-size={size} aria-hidden="true">
    <HugeiconsIcon icon={Building03Icon} size={size === "card" ? 28 : 20} strokeWidth={1.6} />
    {size === "card" && <small>Ảnh dự án sắp cập nhật</small>}
  </span>;
}

/* Tên hiển thị: tên dự án + tên thương mại (The Crown, The Empire…) nếu có. */
const fullName = (p: Project) => p.tagline ? `${p.name} · ${p.tagline}` : p.name;

export function ProjectList({ onBack, onTour, onBook, initialProject, closeToBack }: {
  onBack: () => void;
  onTour: (project: Project, zone: Zone, opts?: TourOptions) => void;
  onBook: (project: Project) => void;
  initialProject?: string;
  /* user 05/12 "sao back về kì vậy": mở thẳng một dự án từ Mua sắm (?from=shopping) thì đóng sheet khu = quay về Mua sắm, không rơi vào danh sách dự án */
  closeToBack?: boolean;
}) {
  const [region, setRegion] = useState<Region | "all">("all");
  const [open, setOpen] = useState<Project | null>(() => PROJECTS.find(p => p.id === initialProject) ?? null);
  /* user 01/12 "sửa lại case có 1 dự án": chỉ dự án đang có tour 3D (Ocean Park 3 · Đảo Ngọc) */
  const list = useMemo(() => PROJECTS.filter(hasTour).slice(0, 1), []);
  void region;

  /* Large title kiểu iOS: header (back) cố định; tiêu đề lớn cuộn theo nội dung, cuộn qua thì tiêu đề hiện giữa header.
     Hàng tab lọc khu vực dính ngay dưới header. */
  const big = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const h = big.current?.querySelector("h1")?.getBoundingClientRect(), top = e.currentTarget.getBoundingClientRect().top;
    setCollapsed(!!h && h.bottom - top < 4);
  };

  return (
    <div className="sb-screen bg-background text-foreground" data-slot="screen" data-collapsed={collapsed || undefined}>
      {/* user 01/12 "header ko dùng đen, làm simple": header nền sáng mặc định */}
      <Header hostTypography title="Dự án Vinhomes" leading={<IconButton icon="back" label="Quay lại" onClick={onBack} />} className="sb-head shrink-0" />
      <div className="sb-scroll" onScroll={onScroll}>
        <div ref={big} className="sb-intro">
          <Header hostTypography variant="large-title" showStatusBar={false} showNavigationBar={false} largeTitle="Dự án Vinhomes"
            description="Tham quan dự án Vinhomes qua sa bàn 3D." />
          <img className="sb-intro-art" src="/sa-ban/intro-villa-3d.png" alt="" aria-hidden="true" />
        </div>
        <div className="sb-hub-sheet"><ul className="sb-cards" aria-label="Dự án">
          {list.map((p, i) => {
            const tour = hasTour(p);
            const eta = !tour && p.tourEta;
            return <li key={p.id} className="sb-card-li" data-coming={!tour || undefined}>
              <Card bordered padding="md" media={<button type="button" className="sb-card sb-card-media" onClick={() => setOpen(p)} aria-label={`Khám phá ${fullName(p)}`}>
                <span className="sb-card-anh">
                  <Cover project={p} />
                  <span className="sb-card-badge"><ProjectBadge variant={tour ? "tour3d" : "comingSoon"} index={i} /></span>
                  {eta && <span className="sb-card-eta" aria-hidden="true"><small>Tour 3D mở dự kiến</small><b>{p.tourEta}</b></span>}
                </span>
              </button>}>
                <button type="button" className="sb-card sb-card-details" onClick={() => setOpen(p)} aria-label={`${fullName(p)}, ${p.location}${tour ? ", có tour 3D" : eta ? `, tour 3D mở dự kiến ${p.tourEta}` : ", thời gian mở tour 3D đang cập nhật"}`}>
                  <span className="sb-card-tx">
                    <b className="sb-card-ten">{fullName(p)}</b>
                    <span className="sb-card-meta"><HugeiconsIcon icon={Location01Icon} size={14} strokeWidth={1.8} aria-hidden="true" />{p.location} · {p.area}</span>
                  </span>
                </button>
                <Button variant="primary" size="48" /* user 01/12 "CTA to hơn" */ onClick={() => setOpen(p)} aria-label={`Tham quan ${fullName(p)}`}>Tham quan</Button>
              </Card>
            </li>;
          })}
        </ul></div>
        <div className="sb-home-ind" aria-hidden="true"><HomeIndicatorBar /></div>
      </div>

      <ZoneSheet project={open} onClose={() => closeToBack && open?.id === initialProject ? onBack() : setOpen(null)} onTour={(proj, z, opts) => { setOpen(null); onTour(proj, z, opts); }} onBook={onBook} />
    </div>
  );
}
