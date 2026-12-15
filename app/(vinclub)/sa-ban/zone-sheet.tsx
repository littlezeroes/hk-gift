"use client";

/* Sheet chọn phân khu của một dự án Sa bàn ảo.
 *
 * Bố cục: header (tên dự án đầy đủ, vị trí · số phân khu · diện tích, nút đóng) → bản đồ tổng thể có vùng chạm từng khu
 * (ảnh top view, vùng khu sáng khi chọn) → danh sách khu (cuộn riêng) → footer cố định (Đặt lịch xem nhà mẫu); nút Tham quan nằm ở từng dòng khu.
 * Chọn 2 chiều: chạm vùng trên bản đồ hoặc dòng trong danh sách đều đổi khu đang chọn; nút Tham quan / Tiếp tục ở từng dòng mở tour khu đó.
 * Mặc định chọn khu đang xem dở gần nhất, không có thì khu đầu tiên.
 * Mọi số liệu lấy từ data.ts / progress.ts; field nào trống thì ẩn phần UI tương ứng. */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, Building03Icon, Calendar03Icon, Cancel01Icon, Location01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@vsp/design-system/components/base/badge/badge";
import { Button } from "@vsp/design-system/components/base/button/button";
import { Header } from "@vsp/design-system/components/composite/header/header";
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { canVisit, type MapArea, type Project, type Zone } from "./data";
import { doneCount, getZoneProgress, isFinished, isInProgress, type ZoneProgress } from "./progress";

export interface TourOptions {
  /** Vào lại đúng chỗ đang xem dở (chặng / phòng) và giữ các điểm đã qua. */
  resume?: ZoneProgress;
  /** Mở sa bàn 3D từ toàn cảnh, không theo tiến độ khu. */
  overview?: boolean;
}

const fullName = (p: Project) => p.tagline ? `${p.name} · ${p.tagline}` : p.name;
/* Tên dự án và tên thương mại không bị ngắt giữa chữ; tên dài chỉ xuống dòng sau dấu "·". */
const nb = (s: string) => s.replace(/ /g, " ");
const sheetTitle = (p: Project) => p.tagline ? `${nb(p.name)} · ${nb(p.tagline)}` : p.name;

/* Haptic nhẹ khi đổi khu (Android/Chrome; iOS Safari không hỗ trợ Vibration API). TODO: app thật gọi haptic native. */
const haptic = () => { try { navigator.vibrate?.(8); } catch { /* không hỗ trợ */ } };

function useProgress(project: Project | null) {
  const [map, setMap] = useState<Record<string, ZoneProgress | null>>({});
  useEffect(() => {
    if (!project) return;
    setMap(Object.fromEntries(project.zones.map(z => [z.id, getZoneProgress(project.id, z.id)])));
  }, [project]);
  return map;
}

function defaultZone(project: Project, prog: Record<string, ZoneProgress | null>) {
  const dang = project.zones.filter(z => isInProgress(prog[z.id] ?? null)).sort((a, b) => (prog[b.id]!.at) - (prog[a.id]!.at));
  return (dang[0] ?? project.zones[0])?.id;
}

/* Bản đồ tổng thể: ảnh top view (masterplanImage) + vùng đa giác từng khu, sáng vàng khi chọn.
 * Không có ảnh thì vẽ bản đồ minh hoạ (nền be, hồ, đường) với vùng chữ nhật / oval.
 * Mỗi khu có marker kiểu game: cột sáng bốc lên từ giữa vùng, badge tên nằm trên đỉnh cột (đỉnh = mapArea.beamTop).
 * Vùng đa giác bấm được bằng chuột / chạm; badge tên là button thật cho bàn phím và trình đọc màn hình. */
const base = (a: MapArea): [number, number] => {
  if (a.poly) { const xs = a.poly.map(p => p[0]), ys = a.poly.map(p => p[1]); return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]; }
  return [(a.x ?? 0) + (a.w ?? 0) / 2, (a.y ?? 0) + (a.h ?? 0) / 2];
};
/* Đỉnh cột sáng (chỗ đặt badge), % theo chiều cao khung. Mặc định cao 18% trên tâm vùng. */
const tip = (a: MapArea) => a.beamTop ?? Math.max(base(a)[1] - 18, 12);

export function Masterplan({ project, selected, onSelect, focus }: {
  project: Project; selected?: string; onSelect: (id: string) => void;
  /** Mở sẵn bản đồ dịch về khu đang chọn (màn danh sách căn, Huy 07/12 "thiếu bản đồ tổng thể Đảo Ngọc phía trên"). */
  focus?: boolean;
}) {
  const zones = project.zones.filter(z => z.mapArea);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragging = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const preventClick = useRef(false);
  const anh = !!project.masterplanImage;
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current, a = project.zones.find(z => z.id === selected)?.mapArea;
    if (!focus || !el || !a) return;
    const [cx] = base(a), w = el.getBoundingClientRect().width;
    setPan({ x: Math.max(-w * .5, Math.min(w * .5, (50 - cx) / 100 * w * 1.8 * .5)), y: 0 });
  }, [focus, selected, project]);
  return (
    <div ref={box} className="zs-map" data-image={anh || undefined} data-co-chon={selected ? "" : undefined}
      onPointerDown={e => { dragging.current = { x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y, moved: false }; }}
      onPointerMove={e => { const d = dragging.current; if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (Math.abs(dx) + Math.abs(dy) > 5) d.moved = true; if (d.moved) { e.currentTarget.setPointerCapture(e.pointerId); const r = e.currentTarget.getBoundingClientRect(); setPan({x: Math.max(-r.width * .5, Math.min(r.width * .5, d.ox + dx)), y: Math.max(-r.height * .1, Math.min(r.height * .1, d.oy + dy))}); } }}
      onPointerUp={() => { preventClick.current = !!dragging.current?.moved; dragging.current = null; }}
      onPointerCancel={() => { dragging.current = null; }}
      onClickCapture={e => { if (preventClick.current) { e.stopPropagation(); preventClick.current = false; } }}>
      <div className="zs-map-content" style={{ transform: `translate(${pan.x}px, ${pan.y}px) translateY(-50%) scale(1.8)` }}>
      {anh
        ? <img className="zs-map-img" src={project.masterplanImage} alt="" />
        : <div className="zs-map-ve" aria-hidden="true"><i className="duong d1" /><i className="duong d2" /><i className="duong d3" /><i className="ho" /></div>}
      <svg className="zs-map-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {zones.filter(z => z.mapArea!.poly).map(z => <polygon key={z.id} className="zs-poly" data-selected={z.id === selected || undefined}
          points={z.mapArea!.poly!.map(p => p.join(",")).join(" ")} onClick={() => onSelect(z.id)} />)}
        {/* Vệt sáng chạy quanh viền khu đang chọn (trang trí). */}
        {zones.filter(z => z.id === selected && z.mapArea!.poly).map(z => <polygon key={`vet-${z.id}`} className="zs-vet" pathLength={100}
          points={z.mapArea!.poly!.map(p => p.join(",")).join(" ")} />)}
      </svg>
      {zones.filter(z => !z.mapArea!.poly).map(z => {
        const a = z.mapArea!;
        return <span key={z.id} className="zs-vung" data-shape={a.shape ?? "rect"} data-selected={z.id === selected || undefined} aria-hidden="true"
          style={{ left: `${a.x}%`, top: `${a.y}%`, width: `${a.w}%`, height: `${a.h}%` }} onClick={() => onSelect(z.id)} />;
      })}
      {zones.map(z => {
        const on = z.id === selected, [bx, by] = base(z.mapArea!), ty = tip(z.mapArea!);
        return <div key={z.id} className="zs-mark" data-selected={on || undefined}>
          <span className="zs-cot" aria-hidden="true" style={{ left: `${bx}%`, top: `${ty}%`, height: `${by - ty}%` }} />
          <span className="zs-goc" aria-hidden="true" style={{ left: `${bx}%`, top: `${by}%` }} />
          <button type="button" className="zs-chip" style={{ left: `${bx}%`, top: `${ty}%` }}
            aria-pressed={on} aria-label={`Khu ${z.name}, ${on ? "đang chọn" : "chưa chọn"}`} onClick={() => onSelect(z.id)}>
            {z.name}
          </button>
        </div>;
      })}
      </div>
    </div>
  );
}

function Status({ zone, prog }: { zone: Zone; prog: ZoneProgress | null }) {
  const total = prog?.total ?? zone.stops;
  const parts = [total ? `${total} điểm` : null, zone.minutes ? `~${zone.minutes} phút` : null].filter(Boolean);
  const done = isFinished(prog), dang = isInProgress(prog);
  if (!parts.length && !done && !dang) return null;
  return (
    <span className="zs-meta">
      {parts.length > 0 && <span>{parts.join(" · ")}</span>}
      {done && <span className="zs-da-xem"><HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} aria-hidden="true" />Đã xem</span>}

    </span>
  );
}

export function ZoneSheet({ project, onClose, onTour, onBook, units }: {
  project: Project | null;
  /** Mua căn (Huy 07/12 "trên là map, dưới là sheet list căn"): giữ đúng khung bản đồ + sheet, sheet liệt kê căn của một phân khu. */
  units?: { zone: string; title: string; note: string; children: ReactNode; map?: ReactNode };
  onClose: () => void;
  onTour: (project: Project, zone: Zone, opts?: TourOptions) => void;
  onBook: (project: Project) => void;
}) {
  const prog = useProgress(project);
  const [selected, setSelected] = useState<string>();
  const [expanded, setExpanded] = useState(false);
  const gestureStart = useRef<number | null>(null);
  const sheetScroll = useRef<HTMLDivElement>(null);
  const finishGesture = (y: number) => { const start = gestureStart.current; gestureStart.current = null; if (start == null) return; const delta = y - start; if (delta < -40) setExpanded(true); else if (delta > 40 && (sheetScroll.current?.scrollTop ?? 0) <= 0) setExpanded(false); };
  const rows = useRef<Record<string, HTMLLIElement | null>>({});

  /* Mở sheet (hoặc đọc xong tiến độ): chọn khu mặc định. */
  const loaded = project && project.zones.every(z => z.id in prog);
  useEffect(() => { if (project && loaded) setSelected(defaultZone(project, prog)); }, [project, loaded]); // eslint-disable-line react-hooks/exhaustive-deps

  const select = (id: string, from: "map" | "list") => {
    if (id === selected) return;
    setSelected(id); haptic();
    if (from === "map") rows.current[id]?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };


  const go = (z: Zone) => { if (!project) return; const zp = prog[z.id] ?? null; onTour(project, z, isInProgress(zp) ? { resume: zp! } : undefined); };

  if (!project) return null;
  return (
    <div className="zs zs-page" data-slot="screen">
      <Header hostTypography textTheme="white" background={false} leading={<IconButton icon={ArrowLeft02Icon} shape="circle" tone="default" iconSize={20} label="Quay lại" onClick={onClose} />} />
      <div className="zs-page-content">
        {units?.map ? units.map : project.zones.some(z => z.mapArea) ? <Masterplan project={project} selected={units ? units.zone : selected} focus={!!units} onSelect={id => units ? undefined : select(id, "map")} /> : project.cover && <img className="zs-project-cover" src={project.cover} alt="" />}
        {!units && !expanded && project.zones.length > 0 && <div className="zs-book-map"><Button variant="secondary" size="32" onClick={() => onBook(project)}><HugeiconsIcon icon={Calendar03Icon} size={18} strokeWidth={1.8} aria-hidden="true" />Đặt lịch xem nhà mẫu</Button></div>}
        <div className="zs-page-sheet" data-empty={!project.zones.length || undefined} data-expanded={expanded || undefined}
          onTouchStart={e => { gestureStart.current = e.touches[0].clientY; }}
          onTouchEnd={e => finishGesture(e.changedTouches[0].clientY)}
          onPointerDown={e => { if (e.pointerType === "mouse") gestureStart.current = e.clientY; }}
          onPointerUp={e => { if (e.pointerType === "mouse") finishGesture(e.clientY); }}>
          {project.zones.length > 0 && <button type="button" className="zs-sheet-handle" aria-label={expanded ? "Thu gọn danh sách phân khu" : "Mở rộng danh sách phân khu"} aria-expanded={expanded} onClick={() => setExpanded(value => !value)}><span /></button>}
          <div ref={sheetScroll} className="zs-sheet-scroll">
          {units ? <><h2 className="zs-goi-y">{units.title}</h2>{units.note && <p className="zs-project-description">{units.note}</p>}{units.children}</> : <>
          <h2 className="zs-goi-y">{project.zones.length ? "Chọn phân khu tham quan" : "Tour 3D đang được chuẩn bị"}</h2>
          <p className="zs-project-description">{fullName(project)}</p>
      {project.zones.length === 0 && <p className="zs-project-description">Tour riêng đang được chuẩn bị. Anh/chị có thể trải nghiệm tour mẫu Đảo Ngọc trong lúc chờ.</p>}
          {project.zones.length === 0 && <Button variant="primary" size="48" className="w-full" onClick={() => onTour(project, { id: "tour-mau", name: "Tour mẫu Đảo Ngọc", kind: "Tour mẫu" })}>Tham quan tour mẫu</Button>}
      {project && <ul className="zs-list" aria-label="Phân khu">
        {project.zones.map(z => {
          const on = z.id === selected, p = prog[z.id] ?? null;
          return <li key={z.id} ref={el => { rows.current[z.id] = el; }} className="zs-row" data-selected={on || undefined}>
            <button type="button" className="zs-pick" aria-pressed={on} onClick={() => select(z.id, "list")}>
              <span className="zs-thumb">
                {z.cover ? <img src={z.cover} alt="" loading="lazy" decoding="async" /> : <HugeiconsIcon icon={Building03Icon} size={20} strokeWidth={1.6} aria-hidden="true" />}
              </span>
              <span className="zs-tx">
                <span className="zs-ten"><b>{z.name}</b></span>
                <span className="zs-loai">{z.kind}</span>
                <Status zone={z} prog={p} />
                {!z.tour && <span className="zs-meta">Tour mẫu Đảo Ngọc</span>}
              </span>
            </button>
            <Button variant="primary" size="32" className="zs-go" onClick={() => go(z)} aria-label={`${isInProgress(p) ? "Tiếp tục tham quan" : "Tham quan"} ${z.name}`}>
              {isInProgress(p) ? "Tiếp tục" : "Tham quan"}
            </Button>
          </li>;
        })}
      </ul>}
          </>}
          {!units && expanded && project.zones.length > 0 && <div className="zs-chan"><Button variant="secondary" size="48" className="w-full zs-dat" onClick={() => onBook(project)}><HugeiconsIcon icon={Calendar03Icon} size={18} strokeWidth={1.8} aria-hidden="true" />Đặt lịch xem nhà mẫu</Button></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
