"use client";

/* HUD kiểu game: thẻ người chơi (cấp + vòng XP), số V-Point, túi đồ, theo dõi nhiệm vụ, bản đồ nhỏ,
 * thông báo nhặt đồ, phụ đề hướng dẫn viên, banner địa điểm, thẻ thông tin, popup vật phẩm hiếm, túi đồ. */

import { Button } from "@vsp/design-system/components/base/button/button";
import { useEffect, useRef, useState } from "react";
import { squirclePath, FIGMA_SMOOTHING } from "@vsp/design-system/components/shared/squircle";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon, Backpack03Icon, Cancel01Icon, MapsIcon, CheckmarkCircle02Icon, Key01Icon, Ticket01Icon, TennisBallIcon, Award01Icon, ShellIcon, SunglassesIcon, BlueprintIcon, TrophyIcon, GiftIcon, Car01Icon, Compass01Icon,
} from "@hugeicons/core-free-icons";
import { ALL_PICKUPS, ITEM_INFO, RARITY, SCENES, levelOf, quests, type Explore, type ItemKind, type Scene, type State, type QuestIcon } from "./data";


/* Biểu tượng vật phẩm dùng cùng hệ icon với UI game. */
const ITEM_ICONS = { key: Key01Icon, ticket: Ticket01Icon, racket: TennisBallIcon, badge: Award01Icon, shell: ShellIcon, sunglasses: SunglassesIcon, blueprint: BlueprintIcon, trophy: TrophyIcon, chest: GiftIcon, vf3: Car01Icon, compass: Compass01Icon };
const ITEM_ART: Partial<Record<ItemKind | "compass", string>> = {
  compass: "/hanh-trinh/icons-3d/compass.png", key: "/hanh-trinh/icons-3d/key.png", ticket: "/hanh-trinh/icons-3d/ticket.png", racket: "/hanh-trinh/icons-3d/racket.png", badge: "/hanh-trinh/icons-3d/badge.png", vpoint: "/vinclub/dls/vpoint.png",
};
function GameIcon({ kind, size }: { kind: ItemKind | "compass"; size: number }) {
  const src = ITEM_ART[kind];
  return src ? <img className="g-illustration" src={src} width={size} height={size} alt="" draggable={false} /> : <span className="g-flat-item" style={{ width: size, height: size }} aria-hidden="true"><HugeiconsIcon icon={ITEM_ICONS[kind as keyof typeof ITEM_ICONS]} size={size * .65} strokeWidth={2} /></span>;
}
export function QuestArt({ kinds, size = 34 }: { kinds: QuestIcon[]; size?: number }) {
  return <span className="g-qart" data-n={kinds.length}>{kinds.map(k => <GameIcon key={k} kind={k} size={kinds.length > 1 ? size * .8 : size} />)}</span>;
}
export function ItemArt({ kind, size = 40 }: { kind: ItemKind; size?: number }) {
  return <GameIcon kind={kind} size={size} />;
}

export function TopHud({ state, onBack, pointRef, bump, scene }: {
  state: State; onBack: () => void; pointRef: React.Ref<HTMLSpanElement>; bump: number; scene?: Scene;
}) {
  return (
    <div className="g-top">
      <button type="button" className="g-round g-glass" onClick={onBack} aria-label="Thoát"><HugeiconsIcon icon={Cancel01Icon} size={22} strokeWidth={1.8} /></button>
      <span ref={pointRef} hidden />
    </div>
  );
}

export function BagButton({ count, onClick, bagRef }: { count: number; onClick: () => void; bagRef: React.Ref<HTMLButtonElement> }) {
  return <button ref={bagRef} type="button" className="g-bag-btn g-glass" onClick={onClick} aria-label={`Túi đồ${count ? `, ${count} vật phẩm mới` : ""}`}>
    <HugeiconsIcon icon={Backpack03Icon} size={26} strokeWidth={1.7} /><small>Túi đồ</small>{count > 0 && <span className="g-dot">{count}</span>}
  </button>;
}

export function QuestTracker({ state }: { state: State }) {
  const [open, setOpen] = useState(false);
  const qs = quests(state);
  const cur = qs.find(q => q.have < q.need);
  return (
    <div className="g-quest g-glass" data-open={open || undefined}>
      <button type="button" className="g-quest-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="g-caps">Điểm khám phá</span>
        <span className="g-quest-count">{qs.filter(q => q.have >= q.need).length}/{qs.length} {open ? "▴" : "▾"}</span>
      </button>
      {open ? <ul>{qs.map(q => {
        const done = q.have >= q.need;
        return <li key={q.id} data-done={done || undefined} data-cur={q === cur || undefined}>
          <span className="g-q-mark" aria-hidden="true" />
          <span className="g-q-label">{q.label}</span>
          {q.need > 1 && <span className="g-q-n">{q.have}/{q.need}</span>}
        </li>;
      })}</ul> : cur && <p className="g-quest-cur">{cur.label}{cur.need > 1 && ` ${cur.have}/${cur.need}`}</p>}
    </div>
  );
}

/* Bản đồ nhỏ: sơ đồ đảo (vẽ tạm), chấm các khu, vị trí người chơi. */
export function MiniMap({ scene, onOpen }: { scene: Scene; visited: string[]; onOpen: () => void }) {
  return <button type="button" className="g-minimap g-glass" onClick={onOpen} aria-label={`Mở bản đồ địa điểm. Đang ở ${scene.name}`}><HugeiconsIcon icon={MapsIcon} size={20} strokeWidth={1.8} aria-hidden="true" /><span>Bản đồ</span></button>;
}

export type Toast = { id: number; kind: ItemKind | "xp"; text: string };
export function Toasts({ list }: { list: Toast[] }) {
  return <div className="g-toasts" aria-live="polite">{list.map(t =>
    <div key={t.id} className="g-toast" data-kind={t.kind}>
      {t.kind === "xp" ? <span className="g-xp-tag">XP</span> : <ItemArt kind={t.kind} size={22} />}
      <span>{t.text}</span>
    </div>)}</div>;
}

export function Subtitle({ text, onClose }: { text: string; onClose: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const t = setInterval(() => setN(v => (v >= text.length ? (clearInterval(t), v) : v + 1)), 18);
    return () => clearInterval(t);
  }, [text]);
  return <button type="button" className="g-sub" onClick={() => (n < text.length ? setN(text.length) : onClose())}>
    <span className="g-caps g-sub-who">Hướng dẫn viên</span>
    <span className="g-sub-tx">{text.slice(0, n)}</span>
  </button>;
}

export function Banner({ scene }: { scene: Scene }) {
  return <div className="g-banner" key={scene.id} aria-hidden="true">
    <span className="g-banner-line" /><b>{scene.name}</b><small>{scene.sub}</small><span className="g-banner-line" />
  </div>;
}

export function InfoCard({ e, fresh, onClose }: { e: Explore; fresh: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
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
  return <div ref={ref} className="g-card g-glass" role="dialog" aria-label={e.title}>
    <div className="g-card-head">
      <span className="g-poi-d g-poi-static" aria-hidden="true" />
      <b>{e.title}</b>
      <button type="button" className="g-x" onClick={onClose} aria-label="Đóng"><HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={2} /></button>
    </div>
    <p>{e.desc}</p>
    <Button type="button" className="g-btn g-btn-gold g-card-continue" variant="primary" onClick={onClose}>Tiếp tục</Button>
  </div>;
}

export function LootPopup({ kind, onClose }: { kind: ItemKind; onClose: () => void }) {
  const it = ITEM_INFO[kind];
  return <div className="g-modal" role="dialog" aria-label={it.name}>
    <div className="g-loot-pop" data-rarity={it.rarity}>
      <span className="g-caps g-rarity">Vật phẩm {RARITY[it.rarity].toLowerCase()}</span>
      <span className="g-loot-pop-art"><span className="g-rays" aria-hidden="true" /><ItemArt kind={kind} size={96} /></span>
      <b className="g-loot-pop-name">{it.name}</b>
      <p>{it.desc}</p>
      <span className="g-loot-pop-pt"><ItemArt kind="vpoint" size={20} />+{it.point} V-Point</span>
      <Button type="button" className="g-btn g-btn-gold" onClick={onClose} variant="primary">Nhận</Button>
    </div>
  </div>;
}

export function Bag({ state, onClose, onRedeem }: { state: State; onClose: () => void; onRedeem: () => void }) {
  const kinds: ItemKind[] = state.got.map(id => ALL_PICKUPS.find(p => p.id === id)!.kind);
  const coins = kinds.filter(k => k === "vpoint").length;
  const rest = (["key", "ticket", "racket", "badge"] as const).filter(k => kinds.includes(k));
  const slots: (ItemKind | null)[] = [...(coins ? ["vpoint" as const] : []), ...rest];
  while (slots.length < 12) slots.push(null);
  const [sel, setSel] = useState<ItemKind | null>(slots[0]);
  const it = sel ? ITEM_INFO[sel] : null;
  return <div className="g-modal g-modal-bottom" role="dialog" aria-label="Túi đồ" onClick={onClose}>
    <div className="g-bag g-glass-solid" onClick={e => e.stopPropagation()}>
      <div className="g-bag-head">
        <b>Túi đồ</b>
        <span className="g-points"><ItemArt kind="vpoint" size={20} />{state.point.toLocaleString("vi-VN")}</span>
        <button type="button" className="g-x" onClick={onClose} aria-label="Đóng"><HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={2} /></button>
      </div>
      <div className="g-slots">{slots.map((k, i) => k
        ? <button key={i} type="button" className="g-slot" data-rarity={ITEM_INFO[k].rarity} data-sel={sel === k || undefined} onClick={() => setSel(k)} aria-label={ITEM_INFO[k].name}>
            <ItemArt kind={k} size={34} />{k === "vpoint" && <small>×{coins}</small>}
          </button>
        : <span key={i} className="g-slot" data-empty />)}</div>
      {it ? <div className="g-bag-detail">
        <span className="g-caps g-rarity" data-rarity={it.rarity}>{RARITY[it.rarity]}</span>
        <b>{it.name}{sel === "vpoint" && ` ×${coins}`}</b>
        <p>{it.desc}</p>
      </div> : <p className="g-bag-empty">Túi còn trống. Nhặt vật phẩm phát sáng trong cảnh để cất vào đây.</p>}
      <Button type="button" className="g-btn g-btn-gold" onClick={onRedeem} variant="primary">Đổi thưởng</Button>
    </div>
  </div>;
}
