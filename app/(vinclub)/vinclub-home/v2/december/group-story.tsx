"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";

/* Story của Ban Truyền thông: tin ngắn theo từng P&L, viết lại từ báo chí 2026 (xem nguồn). Ảnh 3D minh họa, nền một màu. Cần Ban Truyền thông duyệt trước khi phát hành. */
export const GROUP_STORIES = [
  { icon: "car", tag: "VinFast", title: "Hơn 23.600 xe điện đến tay khách Việt trong tháng 9", sub: "9 tháng 2026, VinFast đã giao 177.697 xe, vượt cả năm 2025.", source: "VOV, 10/2026", image: "/vinclub-assets/group-stories-3d/vinfast.webp" },
  { icon: "home", tag: "Vinhomes", title: "Vinhomes Hải Vân Bay ra mắt tại Đà Nẵng", sub: "Đại đô thị biển hơn 512 ha bên vịnh Hải Vân.", source: "Mekong ASEAN, 2026", image: "/vinclub-assets/group-stories-3d/vinhomes.webp" },
  { icon: "stay", tag: "Vinpearl", title: "Mỹ Lâm, điểm nghỉ dưỡng onsen mới của Vinpearl", sub: "Khách sạn, VinWonders, sân golf và onsen tại Tuyên Quang, dự kiến đón khách quý 4/2026.", source: "Thị trường Tài chính Tiền tệ, 2026", image: "/vinclub-assets/group-stories-3d/vinpearl.webp" },
  { icon: "car", tag: "Green SM", title: "Green SM đưa taxi điện Việt ra thế giới", sub: "Ấn Độ là thị trường quốc tế thứ năm, sau Việt Nam, Lào, Indonesia và Philippines.", source: "Green SM, 06/2026", image: "/vinclub-assets/group-stories-3d/greensm.webp" },
  { icon: "home", tag: "Vinschool", title: "Vinschool vào Top 10 thương hiệu mạnh nhất Việt Nam", sub: "Brand Finance xếp hạng 9 năm 2026; mở thêm 4 cơ sở mầm non trong năm.", source: "Vinschool, 2026", image: "/vinclub-assets/group-stories-3d/vinschool.webp" },
  { icon: "stay", tag: "Vinmec", title: "Vinmec nhận 3 giải thưởng HR Asia Awards 2026", sub: "Ghi nhận nơi làm việc tốt nhất châu Á cho đội ngũ y tế.", source: "HR Asia, 07/2026", image: "/vinclub-assets/group-stories-3d/vinmec.webp" },
];
const SEEN_KEY = "vinclub:group-story-seen";
const readSeen = (): number[] => { try { return JSON.parse(sessionStorage.getItem(SEEN_KEY) || "[]"); } catch { return []; } };
const markSeen = (i: number) => { const next = Array.from(new Set([...readSeen(), i])); try { sessionStorage.setItem(SEEN_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ } window.dispatchEvent(new Event("vinclub:group-story-seen")); };

/* Hàng story tròn ngay dưới header Trang chủ. Viền champagne = tin chưa xem. */
export function GroupStoryRow() {
  const [seen, setSeen] = useState<number[]>([]);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => { const sync = () => setSeen(readSeen()); sync(); window.addEventListener("vinclub:group-story-seen", sync); return () => window.removeEventListener("vinclub:group-story-seen", sync); }, []);
  return <div ref={row} className="vl-story-row" role="group" aria-label="Tin Tập đoàn">{GROUP_STORIES.map((s, i) => <Button key={s.title} variant="secondary" className="vl-story-bubble" data-seen={seen.includes(i) || undefined} aria-label={`${s.tag}: ${s.title}`} onClick={() => setOpenAt(i)}><span className="vl-story-ring">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={s.image} alt="" /></span><span className="vl-story-label">{s.tag}</span></Button>)}
    {openAt !== null && <GroupStoryViewer anchor={row.current} start={openAt} onClose={() => setOpenAt(null)} />}</div>;
}

/* Ảnh story nhỏ cạnh số dư ví: ảnh tin mới nhất chưa xem. Viền champagne = còn tin chưa xem. */
export function GroupStoryThumb() {
  const [seen, setSeen] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  const host = useRef<HTMLButtonElement>(null);
  useEffect(() => { const sync = () => setSeen(readSeen()); sync(); window.addEventListener("vinclub:group-story-seen", sync); return () => window.removeEventListener("vinclub:group-story-seen", sync); }, []);
  const next = GROUP_STORIES.findIndex((_, i) => !seen.includes(i));
  const start = next === -1 ? 0 : next;
  const story = GROUP_STORIES[start];
  return <><Button ref={host} variant="secondary" className="vl-story-thumb" data-seen={next === -1 || undefined} aria-label={`Vingroup hôm nay: ${story.title}`} onClick={() => setOpen(true)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img key={story.image} className="vl-story-thumb-photo" src={story.image} alt="" /><span className="vl-story-thumb-copy">{next === -1 ? story.tag : "Tin mới"}</span></Button>
    {open && <GroupStoryViewer anchor={host.current} start={start} onClose={() => setOpen(false)} />}</>;
}

export function GroupStoryViewer({ anchor, start = 0, onClose }: { anchor: HTMLElement | null; start?: number; onClose: () => void }) {
  const [step, setStep] = useState(start);
  const viewer = useRef<HTMLElement>(null);
  const touch = useRef<number | null>(null);
  const last = GROUP_STORIES.length - 1;
  const move = (delta: number) => { if (step + delta > last) { onClose(); return; } setStep(Math.max(0, step + delta)); };
  useEffect(() => { viewer.current?.focus(); }, []);
  useEffect(() => { markSeen(step); }, [step]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); if (event.key === "ArrowRight") move(1); if (event.key === "ArrowLeft") move(-1); };
    window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key);
  });
  const phone = anchor?.closest(".vk-phone");
  if (!phone) return null;
  const story = GROUP_STORIES[step];
  return createPortal(<section ref={viewer} tabIndex={-1} role="dialog" aria-modal="true" aria-label={`Tin Tập đoàn: ${story.title}`} className="vr-story-viewer vr-home-story-viewer vl-group-story"
    onClick={event => { if ((event.target as Element).closest("button")) return; const box = event.currentTarget.getBoundingClientRect(); move(event.clientX - box.left < box.width / 3 ? -1 : 1); }}
    onTouchStart={event => { touch.current = event.touches[0].clientX; }} onTouchEnd={event => { if (touch.current !== null) { const d = event.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) move(d < 0 ? 1 : -1); } touch.current = null; }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="vl-group-story-image" src={story.image} alt="" />
    <span className="vl-group-story-shade" aria-hidden="true" />
    <div className="vr-story-progress">{GROUP_STORIES.map((s, i) => <Button key={s.title} variant="secondary" size="32" aria-label={`Tin ${i + 1}`} aria-current={step === i ? "step" : undefined} onClick={() => setStep(i)}><span data-seen={i <= step || undefined} /></Button>)}</div>
    <header className="vr-story-nav"><div><strong>Vingroup hôm nay</strong><small>Ban Truyền thông</small></div><Button variant="secondary" size="32" aria-label="Đóng story" onClick={onClose}><X size={20} /></Button></header>
    <div className="vl-group-story-copy"><small>{story.tag}</small><h2>{story.title}</h2><p>{story.sub}</p><p className="vl-group-story-note">Nguồn: {story.source}</p></div>
  </section>, phone);
}
