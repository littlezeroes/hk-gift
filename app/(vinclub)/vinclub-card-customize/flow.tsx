"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";
import { Check, ChevronLeft, Lock } from "lucide-react";
import { ClubButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field";
import { ToastBar } from "@vinclub/components/ui/toast-bar";
import { CardBack, CardFront, MiniCard, stickerBox } from "./card";
import { useTier } from "./tier";
import {
  BORDERS, CARD, EARNED_ID, LEAF_LAYOUTS, LOCKED_STICKERS, NAME_MAX, NAME_SUGGESTIONS, NO_STICKER_ZONE, RARITIES, SAVED_CARD, STICKERS, TIER_RANK,
  placeSticker, stickerById, type CardDesign, type Placement, type Rarity,
} from "./data";

type Screen = "earned" | "album" | "customize" | "preview";
type Tool = "leaf" | "name" | "border" | "sticker";

export const SCREENS: { id: Screen; label: string }[] = [
  { id: "earned", label: "01 · Nhận nhãn mới" },
  { id: "album", label: "02 · Bộ sưu tập nhãn" },
  { id: "customize", label: "03 · Tuỳ chỉnh thẻ" },
  { id: "preview", label: "04 · Xem trước" },
];

/* ------------------------------------------------------------------ geometry */

const MIN_W = 32;
const MAX_HALF_H = (NO_STICKER_ZONE.y - 8) / 2; // a sticker's bounding box must fit above the nameplate

/** Keep a sticker on the card, above the nameplate, at a sane size. */
function constrain(p: Placement): Placement {
  const ratio = stickerById(p.stickerId).ratio;
  const r = (p.rot * Math.PI) / 180;
  const sin = Math.abs(Math.sin(r));
  const cos = Math.abs(Math.cos(r));
  let w = Math.max(MIN_W, Math.min(p.w, 200));
  let halfH = (w * sin + w * ratio * cos) / 2;
  if (halfH > MAX_HALF_H) {
    w *= MAX_HALF_H / halfH;
    halfH = MAX_HALF_H;
  }
  const halfW = (w * cos + w * ratio * sin) / 2;
  const x = Math.min(Math.max(p.x, halfW * 0.6), CARD.w - halfW * 0.6);
  const y = Math.min(Math.max(p.y, halfH * 0.6), NO_STICKER_ZONE.y - halfH);
  return { ...p, w, x, y };
}

type Pt = { x: number; y: number };
const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
const angle = (a: Pt, b: Pt) => (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;

type Gesture =
  | { mode: "drag"; uid: string; start: Placement; from: Pt; pid: number }
  | { mode: "pinch"; uid: string; start: Placement; pids: [number, number]; d0: number; a0: number; m0: Pt }
  | { mode: "handle"; uid: string; start: Placement; v0: Pt; pid: number };

/* ------------------------------------------------------------------ small UI */

function StatusBar() {
  return (
    <div className="cc-status" aria-hidden>
      <span>9:41</span>
    </div>
  );
}

function Nav({ title, onBack, right }: { title?: string; onBack: () => void; right?: React.ReactNode }) {
  return (
    <div className="cc-nav">
      <button type="button" className="cc-nav-back" onClick={onBack} aria-label="Quay lại">
        <ChevronLeft size={26} strokeWidth={2} />
      </button>
      {title ? <h1 className="cc-nav-title">{title}</h1> : <span />}
      <div className="cc-nav-right">{right}</div>
    </div>
  );
}

function Pip({ rarity }: { rarity: Rarity }) {
  return <i className="cc-pip" data-rarity={rarity} aria-hidden />;
}

/* ------------------------------------------------------------------ flow */

export function CardCustomizeFlow({ screen, onScreen }: { screen: Screen; onScreen: (s: Screen) => void }) {
  const TIER = useTier();
  const [saved, setSaved] = useState<CardDesign>(SAVED_CARD);
  const [draft, setDraft] = useState<CardDesign>(SAVED_CARD);
  const [selected, setSelected] = useState<string | null>(null);
  const [tool, setTool] = useState<Tool>("sticker");
  const [face, setFace] = useState<"front" | "back">("front");
  const [toast, setToast] = useState<string | null>(null);
  const [history, setHistory] = useState<Screen[]>([]);

  const toastTimer = useRef<number | undefined>(undefined);
  const say = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const go = (next: Screen) => {
    setHistory((h) => [...h, screen]);
    onScreen(next);
  };
  const back = () => {
    const prev = history[history.length - 1] ?? "earned";
    setHistory((h) => h.slice(0, -1));
    onScreen(prev);
  };

  const slotsUsed = draft.placed.length;
  const slotsFull = slotsUsed >= TIER.slots;

  /** Put a sticker on the draft card (if a slot is free) and select it. */
  const addSticker = (id: string, base: CardDesign = draft) => {
    const existing = base.placed.find((p) => p.stickerId === id);
    if (existing) {
      setSelected(existing.uid);
      return base;
    }
    if (base.placed.length >= TIER.slots) {
      say(TIER.next ? `Hết chỗ dán. Gỡ một nhãn, hoặc lên hạng ${TIER.next} để mở chỗ thứ ${TIER.slots + 1}.` : `Đã dùng hết ${TIER.slots} chỗ dán. Gỡ một nhãn để dán nhãn khác.`);
      return base;
    }
    const p = constrain(placeSticker(stickerById(id)));
    const next = { ...base, placed: [...base.placed, p] };
    setDraft(next);
    setSelected(p.uid);
    return next;
  };

  const removeSticker = (uid: string) => {
    setDraft((d) => ({ ...d, placed: d.placed.filter((p) => p.uid !== uid) }));
    setSelected((s) => (s === uid ? null : s));
  };

  const updatePlacement = useCallback((uid: string, next: Placement) => {
    setDraft((d) => ({ ...d, placed: d.placed.map((p) => (p.uid === uid ? constrain(next) : p)) }));
  }, []);

  const openEditor = (stickerId?: string) => {
    const base = saved;
    setDraft(base);
    setSelected(null);
    setTool("sticker");
    if (stickerId) addSticker(stickerId, base);
    go("customize");
  };

  return (
    <div className="cc-screen-host" data-tier={TIER.id}>
      {screen === "earned" && <EarnedScreen onPlace={() => openEditor(EARNED_ID)} onCollect={() => go("album")} />}
      {screen === "album" && <AlbumScreen onBack={back} onPick={(id) => openEditor(id)} placedIds={saved.placed.map((p) => p.stickerId)} />}
      {screen === "customize" && (
        <CustomizeScreen
          draft={draft}
          setDraft={setDraft}
          selected={selected}
          setSelected={setSelected}
          tool={tool}
          setTool={setTool}
          slotsUsed={slotsUsed}
          slotsFull={slotsFull}
          onToggleSticker={(id) => {
            const p = draft.placed.find((x) => x.stickerId === id);
            if (p) removeSticker(p.uid);
            else addSticker(id);
          }}
          onRemove={removeSticker}
          onUpdate={updatePlacement}
          onReset={() => {
            setDraft(saved);
            setSelected(null);
            say("Đã đặt lại thẻ như lần lưu gần nhất.");
          }}
          onBack={back}
          onPreview={() => {
            setSelected(null);
            setFace("front");
            go("preview");
          }}
        />
      )}
      {screen === "preview" && (
        <PreviewScreen
          design={draft}
          face={face}
          setFace={setFace}
          onBack={back}
          onEdit={back}
          onSave={() => {
            setSaved(draft);
            setHistory([]);
            onScreen("album");
            say("Đã lưu thẻ. Thẻ mới hiện ở Trang chủ và Ví.");
          }}
        />
      )}
      <div className="cc-toast" role="status" aria-live="polite" data-show={toast ? "" : undefined}>
        {toast && <ToastBar body={toast} />}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 01 · New sticker earned */

function EarnedScreen({ onPlace, onCollect }: { onPlace: () => void; onCollect: () => void }) {
  const s = stickerById(EARNED_ID);
  const rarity = RARITIES.find((r) => r.id === s.rarity)!;
  return (
    <section className="cc-screen cc-screen--award dark" aria-label="Nhận nhãn mới">
      <StatusBar />
      <div className="cc-earned">
        <div className="cc-rarity-line">
          <span className="cc-pips" aria-hidden>
            <Pip rarity="moc" />
            <Pip rarity="son" />
            <Pip rarity="thep-vang" />
            <Pip rarity="kham-trai" />
          </span>
          <span className="cc-eyebrow">{rarity.label}</span>
        </div>
        <img className="cc-earned-art" src={s.src} alt={`Nhãn ${s.name}`} draggable={false} />
        <div className="cc-earned-copy">
          <h1 className="cc-earned-title">Bạn nhận được nhãn {s.name}</h1>
          <p className="cc-earned-source">{s.source}</p>
        </div>
        <span className="cc-chip">{s.reason}</span>
        <div className="cc-actions">
          <Button className="w-full" onClick={onPlace}>
            Dán lên thẻ
          </Button>
          <Button variant="secondary" className="w-full" onClick={onCollect}>
            Cất vào bộ sưu tập
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 02 · Sticker album */

function AlbumScreen({ onBack, onPick, placedIds }: { onBack: () => void; onPick: (id: string) => void; placedIds: string[] }) {
  return (
    <section className="cc-screen cc-screen--light" aria-label="Bộ sưu tập nhãn">
      <StatusBar />
      <Nav onBack={onBack} right={<span className="cc-count">{STICKERS.length} nhãn</span>} />
      <div className="cc-album">
        <header className="cc-page-head">
          <h1>Bộ sưu tập nhãn</h1>
          <p>Mỗi đơn ở hệ sinh thái Vingroup cho một nhãn. Đơn càng lớn, nhãn càng quý.</p>
        </header>
        <ul className="cc-group">
          {RARITIES.map((r) => (
            <li key={r.id} className="cc-group-row">
              <div className="cc-legend-label">
                <span className="cc-legend-name">
                  <Pip rarity={r.id} />
                  {r.name}
                </span>
                <span className="cc-legend-range">{r.range}</span>
              </div>
              <div className="cc-legend-stickers">
                {STICKERS.filter((s) => s.rarity === r.id).map((s) => {
                  const on = placedIds.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className="cc-album-item"
                      onClick={() => onPick(s.id)}
                      aria-label={on ? `${s.name}, đang trên thẻ. Mở tuỳ chỉnh thẻ` : `${s.name}. Dán lên thẻ`}
                    >
                      <span className="cc-album-art" style={{ backgroundImage: `url(${s.src})` }}>
                        {on && (
                          <span className="cc-check" aria-hidden>
                            <Check size={11} strokeWidth={3} />
                          </span>
                        )}
                      </span>
                      <span className="cc-album-caption">{s.name}</span>
                    </button>
                  );
                })}
                {LOCKED_STICKERS.filter((s) => s.rarity === r.id).map((s) => (
                  <div key={s.name} className="cc-album-item cc-album-item--locked" aria-label={`${s.name}, chưa mở`}>
                    <span className="cc-album-lock">
                      <Lock size={16} strokeWidth={2} />
                    </span>
                    <span className="cc-album-caption">{s.name}</span>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 03 · Customize card */

type CustomizeProps = {
  draft: CardDesign;
  setDraft: React.Dispatch<React.SetStateAction<CardDesign>>;
  selected: string | null;
  setSelected: (uid: string | null) => void;
  tool: Tool;
  setTool: (t: Tool) => void;
  slotsUsed: number;
  slotsFull: boolean;
  onToggleSticker: (id: string) => void;
  onRemove: (uid: string) => void;
  onUpdate: (uid: string, p: Placement) => void;
  onReset: () => void;
  onBack: () => void;
  onPreview: () => void;
};

const TOOLS: { id: Tool; label: string }[] = [
  { id: "sticker", label: "Nhãn dán" },
  { id: "leaf", label: "Ánh vàng" },
  { id: "name", label: "Tên" },
  { id: "border", label: "Viền" },
];

function CustomizeScreen(props: CustomizeProps) {
  const TIER = useTier();
  const { draft, setDraft, tool, setTool, setSelected, slotsUsed, onReset, onBack, onPreview } = props;
  const nameEmpty = draft.name.trim().length === 0;
  return (
    <section className="cc-screen cc-screen--split" aria-label="Tuỳ chỉnh thẻ">
      <div className="cc-hero dark">
        <StatusBar />
        <Nav
          title="Tuỳ chỉnh thẻ"
          onBack={onBack}
          right={
            <Button variant="secondary" size="32" onClick={onReset}>
              Đặt lại
            </Button>
          }
        />
        <StickerStage {...props} />
        <p className="cc-hint">{tool === "sticker" ? "Kéo để đặt · chụm để đổi cỡ và xoay" : `${TIER.accent} thuộc hạng ${TIER.name}, không đổi được`}</p>
      </div>

      <div className="cc-sheet">
        <div className="cc-tabs" role="tablist" aria-label="Công cụ">
          {TOOLS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`cc-tab-${id}`}
              aria-selected={tool === id}
              aria-controls="cc-panel"
              className="cc-tab"
              onClick={() => {
                setTool(id);
                if (id !== "sticker") setSelected(null);
              }}
            >
              {id === "leaf" ? TIER.accent : label}
            </button>
          ))}
        </div>

        <div className="cc-panel" id="cc-panel" role="tabpanel" aria-labelledby={`cc-tab-${tool}`}>
          {tool === "sticker" && <StickerTray {...props} />}

          {tool === "leaf" && (
            <>
              <div className="cc-panel-head">
                <h2>Vị trí {TIER.accent.toLowerCase()}</h2>
                <span className="cc-badge">Hạng {TIER.name}</span>
              </div>
              <div className="cc-options" role="radiogroup" aria-label={`Vị trí ${TIER.accent.toLowerCase()}`}>
                {LEAF_LAYOUTS.map((l) => (
                  <button key={l.id} type="button" role="radio" aria-checked={draft.leaf === l.id} className="cc-option" onClick={() => setDraft((d) => ({ ...d, leaf: l.id }))}>
                    <MiniCard design={{ ...draft, leaf: l.id }} />
                    <span>{l.name}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {tool === "border" && (
            <>
              <div className="cc-panel-head">
                <h2>Viền thẻ</h2>
              </div>
              <div className="cc-options cc-options--4" role="radiogroup" aria-label="Viền thẻ">
                {BORDERS.map((b) => {
                  const locked = Boolean(b.unlock && TIER_RANK[b.unlock] > TIER.rank);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      role="radio"
                      aria-checked={draft.border === b.id}
                      aria-disabled={locked || undefined}
                      aria-label={locked ? `${b.name}, mở ở hạng ${b.unlock}` : b.name}
                      className="cc-option"
                      data-locked={locked ? "" : undefined}
                      onClick={() => !locked && setDraft((d) => ({ ...d, border: b.id }))}
                    >
                      <MiniCard design={{ ...draft, border: b.id }} />
                      <span>
                        {locked && <Lock size={11} strokeWidth={2.4} aria-hidden />}
                        {b.name}
                      </span>
                      {locked && <small>{b.unlock}</small>}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {tool === "name" && (
            <>
              <TextField variant="vinclub"
                id="cc-name"
                label="Tên in trên thẻ"
                value={draft.name}
                maxLength={NAME_MAX}
                autoComplete="name"
                error={nameEmpty ? "Nhập tên để xem trước thẻ." : undefined}
                helpText={`Tên in như bạn nhập · ${draft.name.length}/${NAME_MAX} ký tự`}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              />
              <div className="cc-suggest" role="group" aria-label="Gợi ý">
                {NAME_SUGGESTIONS.map((n) => (
                  <Button
                    key={n}
                    size="32"
                    variant={draft.name === n ? "primary" : "secondary"}
                    aria-pressed={draft.name === n}
                    onClick={() => setDraft((d) => ({ ...d, name: n }))}
                  >
                    {n}
                  </Button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="cc-footer">
          <Button className="w-full" onClick={onPreview} disabled={nameEmpty}>
            Xem trước
          </Button>
          <span className="cc-visually-hidden" aria-live="polite">
            {slotsUsed}/{TIER.slots} chỗ dán đã dùng
          </span>
        </div>
      </div>
    </section>
  );
}

function StickerTray({ draft, slotsUsed, onToggleSticker }: CustomizeProps) {
  const TIER = useTier();
  return (
    <>
      <div className="cc-panel-head">
        <h2>Nhãn của bạn</h2>
        <span className="cc-badge">
          {slotsUsed}/{TIER.slots} chỗ dán · {TIER.name}
        </span>
      </div>
      <div className="cc-tray" role="group" aria-label="Nhãn của bạn">
        {STICKERS.map((s) => {
          const on = draft.placed.some((p) => p.stickerId === s.id);
          return (
            <button
              key={s.id}
              type="button"
              className="cc-tray-item"
              aria-pressed={on}
              aria-label={on ? `${s.name}, đang trên thẻ. Chạm để gỡ` : `${s.name}. Chạm để dán`}
              onClick={() => onToggleSticker(s.id)}
            >
              <span className="cc-tray-art" style={{ backgroundImage: `url(${s.src})` }} />
              {on && (
                <span className="cc-check" aria-hidden>
                  <Check size={11} strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      {TIER.next ? (
        <p className="cc-note">
          <Lock size={13} strokeWidth={2} aria-hidden /> Chỗ dán thứ {TIER.slots + 1} mở ở hạng {TIER.next}
        </p>
      ) : (
        <p className="cc-note">
          <Check size={13} strokeWidth={2.4} aria-hidden /> Hạng cao nhất · đủ {TIER.slots} chỗ dán
        </p>
      )}
    </>
  );
}

/** The editable card: drag to move, pinch (or the corner handles) to resize and rotate. */
function StickerStage({ draft, selected, setSelected, onUpdate, onRemove, tool, setTool }: CustomizeProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const pts = useRef(new Map<number, Pt>());
  const [active, setActive] = useState(false);

  const toCard = (e: { clientX: number; clientY: number }): Pt => {
    const r = cardRef.current!.getBoundingClientRect();
    const k = CARD.w / r.width;
    return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
  };
  const byUid = (uid: string) => draft.placed.find((p) => p.uid === uid);

  const onPointerDown = (e: RPointerEvent<HTMLDivElement>) => {
    const target = e.target as Element;
    const pt = toCard(e);
    pts.current.set(e.pointerId, pt);
    const handle = target.closest("[data-handle]");
    const uid = target.closest<HTMLElement>("[data-uid]")?.dataset.uid;
    const g = gesture.current;

    if (handle && selected) {
      const p = byUid(selected)!;
      gesture.current = { mode: "handle", uid: selected, start: p, v0: { x: pt.x - p.x, y: pt.y - p.y }, pid: e.pointerId };
    } else if (g?.mode === "drag" && pts.current.size === 2) {
      // second finger joins: pinch the sticker being dragged
      const [a, b] = [pts.current.get(g.pid)!, pt];
      gesture.current = { mode: "pinch", uid: g.uid, start: byUid(g.uid)!, pids: [g.pid, e.pointerId], d0: dist(a, b), a0: angle(a, b), m0: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
    } else if (uid) {
      if (tool !== "sticker") setTool("sticker");
      setSelected(uid);
      gesture.current = { mode: "drag", uid, start: byUid(uid)!, from: pt, pid: e.pointerId };
    } else {
      pts.current.delete(e.pointerId);
      setSelected(null);
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setActive(true);
  };

  const onPointerMove = (e: RPointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || !pts.current.has(e.pointerId)) return;
    const pt = toCard(e);
    pts.current.set(e.pointerId, pt);
    if (g.mode === "drag" && e.pointerId === g.pid) {
      onUpdate(g.uid, { ...g.start, x: g.start.x + pt.x - g.from.x, y: g.start.y + pt.y - g.from.y });
    } else if (g.mode === "pinch") {
      const a = pts.current.get(g.pids[0]);
      const b = pts.current.get(g.pids[1]);
      if (!a || !b) return;
      const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      onUpdate(g.uid, {
        ...g.start,
        w: (g.start.w * dist(a, b)) / Math.max(g.d0, 1),
        rot: g.start.rot + angle(a, b) - g.a0,
        x: g.start.x + m.x - g.m0.x,
        y: g.start.y + m.y - g.m0.y,
      });
    } else if (g.mode === "handle" && e.pointerId === g.pid) {
      const v = { x: pt.x - g.start.x, y: pt.y - g.start.y };
      const k = Math.hypot(v.x, v.y) / Math.max(Math.hypot(g.v0.x, g.v0.y), 1);
      onUpdate(g.uid, { ...g.start, w: g.start.w * k, rot: g.start.rot + angle({ x: 0, y: 0 }, v) - angle({ x: 0, y: 0 }, g.v0) });
    }
  };

  const onPointerUp = (e: RPointerEvent<HTMLDivElement>) => {
    pts.current.delete(e.pointerId);
    const g = gesture.current;
    if (g?.mode === "pinch" && pts.current.size === 1) {
      // one finger lifted: continue as a drag with the remaining finger
      const [pid, pt] = [...pts.current.entries()][0];
      gesture.current = { mode: "drag", uid: g.uid, start: byUid(g.uid)!, from: pt, pid };
      return;
    }
    if (pts.current.size === 0) {
      gesture.current = null;
      setActive(false);
    }
  };

  const onKey = (uid: string) => (e: KeyboardEvent) => {
    const p = byUid(uid);
    if (!p) return;
    const step = e.shiftKey ? 12 : 4;
    const map: Record<string, Partial<Placement>> = {
      ArrowLeft: { x: p.x - step },
      ArrowRight: { x: p.x + step },
      ArrowUp: { y: p.y - step },
      ArrowDown: { y: p.y + step },
      "+": { w: p.w * 1.08 },
      "=": { w: p.w * 1.08 },
      "-": { w: p.w / 1.08 },
      "[": { rot: p.rot - 5 },
      "]": { rot: p.rot + 5 },
    };
    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      onRemove(uid);
    } else if (map[e.key]) {
      e.preventDefault();
      onUpdate(uid, { ...p, ...map[e.key] });
    } else if (e.key === "Escape") {
      setSelected(null);
    }
  };

  const sel = selected ? byUid(selected) : undefined;
  const editing = Boolean(sel) || active;

  return (
    <div className="cc-stage">
      <div
        className="cc-stage-card"
        ref={cardRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        data-active={active ? "" : undefined}
      >
        <CardFront
          design={draft}
          stickers={draft.placed.map((p) => {
            const s = stickerById(p.stickerId);
            return (
              <div
                key={p.uid}
                data-uid={p.uid}
                className="cc-sticker cc-sticker--edit"
                style={{ ...stickerBox(p), backgroundImage: `url(${s.src})` }}
                role="button"
                tabIndex={0}
                aria-label={`${s.name}. Phím mũi tên để di chuyển, cộng trừ để đổi cỡ, ngoặc vuông để xoay, Delete để gỡ`}
                aria-pressed={selected === p.uid}
                onFocus={() => setSelected(p.uid)}
                onKeyDown={onKey(p.uid)}
              />
            );
          })}
        />
        {/* Overlay (not clipped by the card): nameplate zone + selection */}
        <div className="cc-overlay" aria-hidden>
          <div
            className="cc-zone"
            data-show={editing ? "" : undefined}
            style={{ left: NO_STICKER_ZONE.x, top: NO_STICKER_ZONE.y, width: NO_STICKER_ZONE.w, height: NO_STICKER_ZONE.h }}
          />
          {sel && (
            <div className="cc-selection" style={selectionBox(sel)}>
              <span className="cc-handle cc-handle--tl" data-handle="tl">
                <i />
              </span>
              <span className="cc-handle cc-handle--tr" data-handle="tr">
                <i />
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function selectionBox(p: Placement) {
  const pad = 6;
  const h = p.w * stickerById(p.stickerId).ratio;
  return { left: p.x - p.w / 2 - pad, top: p.y - h / 2 - pad, width: p.w + pad * 2, height: h + pad * 2, transform: `rotate(${p.rot}deg)` };
}

/* ------------------------------------------------------------------ 04 · Preview */

function PreviewScreen({
  design, face, setFace, onBack, onEdit, onSave,
}: {
  design: CardDesign;
  face: "front" | "back";
  setFace: (f: "front" | "back") => void;
  onBack: () => void;
  onEdit: () => void;
  onSave: () => void;
}) {
  const TIER = useTier();
  const names = useMemo(() => design.placed.map((p) => stickerById(p.stickerId).name).join(", ") || "Chưa dán nhãn", [design.placed]);
  const leaf = LEAF_LAYOUTS.find((l) => l.id === design.leaf)!.name;
  const border = BORDERS.find((b) => b.id === design.border)!.name;
  return (
    <section className="cc-screen cc-screen--split" aria-label="Xem trước">
      <div className="cc-hero dark">
        <StatusBar />
        <Nav title="Xem trước" onBack={onBack} />
        <div className="cc-preview-head">
          <h2 className="cc-preview-title">Trông ổn chứ?</h2>
          <div className="cc-seg" role="tablist" aria-label="Mặt thẻ">
            {(["front", "back"] as const).map((f) => (
              <button key={f} type="button" role="tab" aria-selected={face === f} onClick={() => setFace(f)}>
                {f === "front" ? "Mặt trước" : "Mặt sau"}
              </button>
            ))}
          </div>
        </div>
        <div className="cc-stage cc-stage--preview">
          <button type="button" className="cc-flip" data-face={face} onClick={() => setFace(face === "front" ? "back" : "front")} aria-label="Lật thẻ">
            <span className="cc-flip-inner">
              <CardFront design={design} className="cc-face cc-face--front" />
              <CardBack className="cc-face cc-face--back" />
            </span>
          </button>
        </div>
      </div>
      <div className="cc-sheet">
        <dl className="cc-summary">
          <div>
            <dt>Nhãn dán</dt>
            <dd>{names}</dd>
          </div>
          <div>
            <dt>Chỗ dán</dt>
            <dd>
              {design.placed.length}/{TIER.slots} · hạng {TIER.name}
            </dd>
          </div>
          <div>
            <dt>{TIER.accent} · Viền</dt>
            <dd>
              {leaf} · {border}
            </dd>
          </div>
        </dl>
        <div className="cc-footer cc-footer--stack">
          <Button className="w-full" onClick={onSave}>
            Lưu thẻ
          </Button>
          <Button variant="secondary" className="w-full" onClick={onEdit}>
            Chỉnh tiếp
          </Button>
        </div>
      </div>
    </section>
  );
}
