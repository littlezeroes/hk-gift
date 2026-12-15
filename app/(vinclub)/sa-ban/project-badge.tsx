"use client";

/* Badge trạng thái trên ảnh card dự án Sa bàn ảo: kính tối ("dark glass").
 *   tour3d:     viền vàng, icon khối 3D xoay mỗi chu kỳ 4.5s (chỉ chạy khi badge trong viewport).
 *   comingSoon: cùng khung, không viền vàng, icon đồng hồ, không animation.
 * Chỉ mang tính thông tin (không bấm được). Icon ẩn với trình đọc màn hình. */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, CubeIcon } from "@hugeicons/core-free-icons";

export type ProjectBadgeVariant = "tour3d" | "comingSoon";

export function ProjectBadge({ variant, index = 0 }: { variant: ProjectBadgeVariant; /** Lệch pha animation giữa các card. */ index?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const tour = variant === "tour3d";

  /* Chỉ chạy animation khi badge nằm trong viewport. */
  useEffect(() => {
    const el = ref.current;
    if (!tour || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, [tour]);

  return (
    <span ref={ref} className="sb-pbadge" data-variant={variant} data-play={tour && inView ? "" : undefined}
      style={{ "--sb-pbadge-delay": `${(index * 0.8) % 4.5}s` } as CSSProperties}
      role="img" aria-label={tour ? "Có tour 3D" : "Tour 3D mở dự kiến"}>
      <span className="sb-pbadge-icon" aria-hidden="true">
        {tour
          ? <HugeiconsIcon icon={CubeIcon} size={15} strokeWidth={2} />
          : <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2.2} />}
      </span>
      <span className="sb-pbadge-text" aria-hidden="true">{tour ? "Tour 3D" : "Tour 3D mở dự kiến"}</span>
    </span>
  );
}
