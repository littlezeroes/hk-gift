"use client";

/* Cảnh: ảnh render thật full-bleed, kéo ngang để nhìn quanh. Trên cảnh có 3 loại điểm:
 *  - Vật phẩm (cột sáng + vòng xoay): chạm để nhặt.
 *  - Điểm khám phá (hình thoi vàng): chạm để xem thông tin tiện ích, lần đầu được XP.
 *  - Lối đi (mũi tên dưới đất + nhãn): sang cảnh khác; có lối cần vật phẩm mới mở. */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Navigation03Icon, SquareLock02Icon } from "@hugeicons/core-free-icons";
import { ITEM_INFO, RARITY, type Explore, type Go, type Pickup, type Scene } from "./data";
import { ItemArt } from "./hud";

export function SceneView({ scene, got, seen, owned, onPickup, onExplore, onGo, focus, focusKey }: {
  scene: Scene; got: string[]; seen: string[]; owned: (k: Go["lock"]) => boolean;
  onPickup: (p: Pickup, el: HTMLElement) => void; onExplore: (e: Explore) => void; onGo: (g: Go) => void;
  focus?: string; focusKey?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(0), [vh, setVh] = useState(0);
  const w = vh * scene.ratio;
  const [x, setX] = useState<number | null>(null);
  const drag = useRef<{ x0: number; s0: number; moved: boolean } | null>(null);
  const moved = useRef(false);
  const [taking, setTaking] = useState<string | null>(null);

  useLayoutEffect(() => {
    const el = wrap.current!; const ro = new ResizeObserver(() => { setVw(el.clientWidth); setVh(el.clientHeight); });
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const clamp = (v: number) => Math.min(0, Math.max(vw - w, v));
  /* Vào cảnh: nhìn về hướng start (hoặc điểm cần chỉ). */
  useEffect(() => {
    if (!vw || !vh) return;
    const f = focus ? [...scene.pickups, ...scene.explores].find(p => p.id === focus) : undefined;
    setX(clamp(-(((f?.x ?? scene.start) / 100) * w - vw / 2)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.id, vw, vh, focus, focusKey]);

  const down = (e: React.PointerEvent) => { drag.current = { x0: e.clientX, s0: x ?? 0, moved: false }; moved.current = false; };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x0;
    if (Math.abs(dx) > 6) { d.moved = true; moved.current = true; }
    if (d.moved) setX(clamp(d.s0 + dx));
  };
  const up = () => { drag.current = null; };
  const tap = (fn: () => void) => () => { if (!moved.current) fn(); };

  const pct = (p: { x: number; y: number }) => ({ left: `${p.x}%`, top: `${p.y}%` });

  return (
    <div ref={wrap} className="g-scene" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}>
      <div className="g-pan" data-dragging={drag.current?.moved || undefined}
        style={{ width: w || undefined, transform: `translate3d(${x ?? 0}px,0,0)`, opacity: x === null ? 0 : 1 }}>
        <img src={scene.img} alt={scene.name} draggable={false} />
        {scene.go.map(g => {
          const locked = !!g.lock && !owned(g.lock);
          return <button key={g.to + g.x} type="button" className="g-go" data-primary={g.to === "villa" || undefined} style={{ ...pct(g), top: `min(${g.y}%, calc(100% - 285px))` }} data-locked={locked || undefined}
            onClick={tap(() => onGo(g))} aria-label={locked ? `${g.label}, cần ${ITEM_INFO[g.lock!].name}` : `Đi tới ${g.label}`}>
            <span className="g-go-label"><span className="g-go-ico" aria-hidden="true"><HugeiconsIcon icon={locked ? SquareLock02Icon : Navigation03Icon} size={13} strokeWidth={2.4} /></span>{g.label}<span className="g-action-arrow" aria-hidden="true">›</span></span>
            <span className="g-go-beam" aria-hidden="true" />
            <span className="g-go-pad" aria-hidden="true">
              <span className="g-go-ring1" /><span className="g-go-ring2" /><span className="g-go-ring3" />
              <span className="g-go-chev"><i /><i /><i /></span>
              <span className="g-go-lockpad"><HugeiconsIcon icon={SquareLock02Icon} size={26} strokeWidth={2} /></span>
            </span>
          </button>;
        })}
        {scene.explores.map(e => {
          const done = seen.includes(e.id);
          return <button key={e.id} type="button" className="g-poi" style={{ ...pct(e), top: `min(${e.y}%, calc(100% - var(--g-hud-height, 200px) - 80px))` }} data-focus={focus === e.id || undefined} data-done={done || undefined}
            onClick={tap(() => onExplore(e))} aria-label={`${e.title}${done ? ", đã khám phá" : ", chưa khám phá"}`}>
            <span className="g-poi-d" aria-hidden="true" />
            <span className="g-poi-label">{e.title}</span>
          </button>;
        })}

      </div>
    </div>
  );
}
