"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Task01Icon, CheckmarkCircle02Icon, Compass01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { squirclePath, FIGMA_SMOOTHING } from "@vsp/design-system/components/shared/squircle";
import { BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/bottom-sheet";
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { Button } from "@vsp/design-system/components/base/button/button";
import { missionTarget, quests, SCENES, type SceneId, type State } from "./data";

const vinActivities = ["Ngắm pháo hoa ở công viên nước", "Lái thử xe VinFast", "Tùy chỉnh nội thất nhà mẫu", "Dạo trung tâm thương mại Vincom"];
const guide = ["Kéo màn hình để nhìn quanh", "Chạm vào điểm sáng để khám phá", "Chọn điểm đến để di chuyển"];

export function ExploreSheet({ state, initial = false, onStart, onVisit, onOpenPoint, focusedPoint, infoOpen = false }: { state: State; initial?: boolean; onStart?: () => void; onVisit: (scene: SceneId, point?: string) => void; onOpenPoint: (point: string) => void; focusedPoint?: string; infoOpen?: boolean }) {
  const hudRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const previousDone = useRef<string[]>([]);
  const pendingNext = useRef<string | null>(null);
  const autoScrollUntil = useRef(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  useEffect(() => {
    const hud = hudRef.current;
    const root = hud?.closest<HTMLElement>(".g-root");
    if (!hud || !root) return;
    const update = () => {
      root.style.setProperty("--g-hud-height", `${hud.offsetHeight}px`);
      const radius = Math.min(parseFloat(getComputedStyle(hud).borderTopLeftRadius) || 0, hud.offsetHeight / 2);
      if (radius && hud.offsetWidth && hud.offsetHeight) hud.style.clipPath = `path('${squirclePath(hud.offsetWidth, hud.offsetHeight, radius, FIGMA_SMOOTHING)}')`;
    };
    const observer = new ResizeObserver(update);
    observer.observe(hud); update();
    return () => { observer.disconnect(); root.style.removeProperty("--g-hud-height"); };
  }, []);
  const [open, setOpen] = useState(initial);
  const [starting, setStarting] = useState(initial);
  const close = () => { setOpen(false); if (starting) { setStarting(false); onStart?.(); } };
  const missions = quests(state);
  const completed = missions.filter(q => q.have >= q.need).length;
  const next = missions.find(q => q.have < q.need);
  const active = missions.find(q => q.id === activeId) ?? next;
  useEffect(() => {
    const doneIds = missions.filter(q => q.have >= q.need).map(q => q.id);
    const newlyDone = doneIds.find(id => !previousDone.current.includes(id));
    previousDone.current = doneIds;
    if (newlyDone && activeId) {
      const index = missions.findIndex(q => q.id === newlyDone);
      const ordered = [...missions.slice(index + 1), ...missions.slice(0, index)];
      pendingNext.current = ordered.find(q => q.have < q.need)?.id ?? null;
    }
    if (!activeId && next) setActiveId(next.id);
    if (!infoOpen && pendingNext.current) {
      const suggestion = pendingNext.current;
      pendingNext.current = null;
      setActiveId(suggestion);
      requestAnimationFrame(() => {
        const rail = railRef.current;
        const card = rail?.querySelector<HTMLElement>(`[data-mission="${suggestion}"]`);
        if (rail && card) {
          autoScrollUntil.current = performance.now() + 800;
          rail.scrollTo({ left: card.offsetLeft - rail.offsetLeft, behavior: "smooth" });
        }
      });
    }
  }, [activeId, completed, infoOpen]);
  return <>
    <nav className="g-points-panel" ref={hudRef} aria-label="Tiến độ các điểm khám phá">
      <div className="g-points-heading g-points-heading-reward"><span>Nhiệm vụ</span><span className="g-points-reward"><img src="/vinclub/dls/vpoint.png" alt="" />+200 VPoint</span></div>
      <div className="g-points-progress" role="progressbar" aria-label="Tiến độ khám phá" aria-valuemin={0} aria-valuemax={missions.length} aria-valuenow={completed}>
        {missions.map(q => <span key={q.id} data-done={q.have >= q.need || undefined} data-selected={q.id === active?.id || undefined} />)}
      </div>
      <div className="g-points-scroll" ref={railRef} aria-label="Các điểm khám phá" onPointerDown={() => { autoScrollUntil.current = 0; }} onScroll={e => {
        if (performance.now() < autoScrollUntil.current) return;
        const rail = e.currentTarget;
        const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-mission]"));
        const nearest = cards.reduce<HTMLElement | null>((best, card) => !best || Math.abs(card.offsetLeft - rail.offsetLeft - rail.scrollLeft) < Math.abs(best.offsetLeft - rail.offsetLeft - rail.scrollLeft) ? card : best, null);
        if (nearest?.dataset.mission) setActiveId(nearest.dataset.mission);
      }}>
        {missions.map((q, index) => { const done = q.have >= q.need; const target = missionTarget(q.id, state); const selected = q.id === active?.id; const canOpen = !!target && target.scene === state.scene && target.point === focusedPoint; return <MissionCard key={q.id} id={q.id} label={q.label} index={index} done={done} selected={selected} hint={canOpen ? "Mở để khám phá" : "Đi tới địa điểm"} action={canOpen ? "Mở" : "Đi tới"} onClick={() => { setActiveId(q.id); if (target) { if (canOpen) onOpenPoint(target.point); else onVisit(target.scene, target.point); } }} />; })}
      </div>
    </nav>
    <button type="button" className="g-sheet-trigger" onClick={() => setOpen(true)} aria-label="Mở nhiệm vụ và hướng dẫn">
      <HugeiconsIcon icon={Task01Icon} size={22} strokeWidth={1.8} aria-hidden="true" />
    </button>
    <BottomSheet open={open} onClose={close} aria-label="Nhiệm vụ và hướng dẫn" contentClassName="g-sheet-content" footer={starting ? <div className="g-sheet-footer"><Button variant="primary" size="48" className="g-sheet-start" onClick={close}>Bắt đầu khám phá</Button></div> : undefined}>
      <div className="g-explore-sheet">
        <div className="g-explore-sheet-head"><h2>Nhiệm vụ khám phá</h2><IconButton icon="close" label="Đóng" onClick={close} /></div>
        <details className="g-explore-help"><summary>Cách khám phá</summary><ul className="g-guide-list">{guide.map((text, index) => <li key={text}><span className={`g-guide-art g-guide-art-${index}`} aria-hidden="true" /><span>{text}</span></li>)}</ul></details>
        <div className="g-explore-panel">
          <div className="g-mission-summary"><div><h3>Khám phá Đảo Ngọc</h3><span>{completed}/{missions.length} nhiệm vụ hoàn thành</span></div><span className="g-mission-summary-mark"><HugeiconsIcon icon={Task01Icon} size={24} strokeWidth={1.8} /></span><span className="g-mission-progress" role="progressbar" aria-label="Tiến độ khám phá" aria-valuemin={0} aria-valuemax={missions.length} aria-valuenow={completed}><span style={{ width: `${completed / missions.length * 100}%` }} /></span></div>
          <ul className="g-explore-list">{missions.map((q, index) => { const done = q.have >= q.need; const target = missionTarget(q.id, state); return <li key={q.id} data-done={done || undefined}>
            <button type="button" className="g-mission-action" onClick={() => { close(); if (target) onVisit(target.scene, target.point); }} aria-label={`${q.label}, ${done ? "đã khám phá" : `${q.have} trên ${q.need}`}. Đi đến địa điểm`}><span className="g-mission-icon"><span className={`g-mission-art g-mission-art-${index}`} aria-hidden="true" />{done && <span className="g-mission-check"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} strokeWidth={2} /></span>}</span><span className="g-mission-label">{q.label}</span><span className="g-explore-status">{done ? <><HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} strokeWidth={2} aria-hidden="true" />Hoàn thành</> : `${q.have}/${q.need}`}</span><span aria-hidden="true">›</span></button>
          </li>; })}</ul>
          <h3>Trải nghiệm Vin</h3>
          <ul className="g-explore-list">{vinActivities.map((title, index) => <li key={title}><span className={`g-vin-art g-vin-art-${index}`} aria-hidden="true" /><span className="g-mission-label">{title}</span><span className="g-explore-status">Chưa mở</span></li>)}</ul>
        </div>
      </div>
    </BottomSheet>
  </>;
}

function MissionCard({ id, label, index, done, selected, hint, action, onClick }: { id: string; label: string; index: number; done: boolean; selected: boolean; hint: string; action: string; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const card = ref.current;
    if (!card) return;
    const update = () => {
      const radius = Math.min(parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0, card.offsetHeight / 2);
      if (radius && card.offsetWidth && card.offsetHeight) card.style.clipPath = `path('${squirclePath(card.offsetWidth, card.offsetHeight, radius, FIGMA_SMOOTHING)}')`;
    };
    const observer = new ResizeObserver(update); observer.observe(card); update();
    return () => observer.disconnect();
  }, []);
  return <button ref={ref} type="button" className="g-point-card" data-mission={id} data-selected={selected || undefined} data-done={done || undefined} onClick={onClick} aria-label={`${label}, ${done ? "đã hoàn thành" : hint}`}>
    <span className="g-point-art"><span className={`g-mission-art g-mission-art-${index}`} aria-hidden="true" />{done && <span className="g-point-done"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={20} strokeWidth={2.5} aria-hidden="true" /></span>}</span>
    <span className="g-point-copy"><span className="g-point-name">{label}</span></span>
    {selected && <span className="g-point-action" aria-hidden="true"><span>{action}</span><HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2} /></span>}
  </button>;
}

export function SceneMapSheet({ open, onClose, onVisit, current }: { open: boolean; onClose: () => void; onVisit: (scene: SceneId) => void; current: SceneId }) {
  return <BottomSheet open={open} onClose={onClose} aria-label="Bản đồ địa điểm" contentClassName="g-sheet-content">
    <div className="g-explore-sheet"><div className="g-explore-sheet-head"><h2>Bản đồ địa điểm</h2><IconButton icon="close" label="Đóng" onClick={onClose} /></div>
      <p className="g-map-caption">Chọn địa điểm để khám phá</p>
      <ul className="g-map-list">{SCENES.map(scene => <li key={scene.id}><button type="button" onClick={() => { onClose(); onVisit(scene.id); }}><span><b>{scene.name}</b><small>{scene.sub}</small></span>{current === scene.id ? <span className="g-map-current">Đang ở đây</span> : <span aria-hidden="true">›</span>}</button></li>)}</ul>
    </div>
  </BottomSheet>;
}
