"use client";

/* Hành trình Vinhomes (tên tạm). Tính năng trong VinClub, entry point do PO làm; đây là các màn bên trong.
 * Game khám phá trong cảnh render thật của Vinhomes Ocean Park 3: kéo để nhìn quanh, nhặt vật phẩm, khám phá tiện ích,
 * tìm chìa khoá mở căn mẫu ĐN4-122 → hoàn thành chương → V-Point + nhiệm vụ đời thật (đặt lịch xem nhà mẫu).
 *
 * Mở thẳng một trạng thái (Design Engine / catalog), qua query:
 *   (mặc định) / ?view=projects            trang chọn dự án Vinhomes
 *   ?view=hub[&tab=missions]                 Ocean Park 3: chọn phân khu / nhiệm vụ
 *   ?view=intro                      modal hướng dẫn đầu chương (trên cảnh chơi)
 *   ?view=play[&scene=cong|pho|ho-boi|the-thao|villa][&preset=mid|full][&bag=1]
 *   ?view=done                       hoàn thành chương
 */

import { Button } from "@vsp/design-system/components/base/button/button";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ALL_EXPLORES, ALL_PICKUPS, ITEM_INFO, START, XP_EXPLORE, XP_ITEM, CHAPTER_BONUS, chapterDone, sceneById,
  type Explore, type Go, type ItemKind, type Pickup, type SceneId, type State,
} from "./data";
import { SceneView } from "./scene";
import { ExploreSheet, SceneMapSheet } from "./explore-sheet";
import { Bag, BagButton, Banner, InfoCard, ItemArt, LootPopup, MiniMap, Subtitle, Toasts, TopHud, type Toast } from "./hud";
import { Complete } from "./screens";
import { Hub } from "./hub";
import { ProjectSelect } from "./projects";
import "./hanh-trinh.css";

type View = "projects" | "hub" | "intro" | "play" | "done";
const kindOf = (id: string) => ALL_PICKUPS.find(p => p.id === id)!.kind;

function preset(name: string | null): State {
  if (name === "mid") return { ...START, scene: "pho", got: ["c1", "c2"], seen: ["e-cong", "e-bot", "e-bien"], point: START.point + 40, xp: START.xp + 90 };
  if (name === "full") {
    const got = ALL_PICKUPS.map(p => p.id), seen = ALL_EXPLORES.map(e => e.id);
    const pts = got.reduce((s, id) => s + ITEM_INFO[kindOf(id)].point, 0);
    return { scene: "villa", got, seen, point: START.point + pts, xp: START.xp + got.length * XP_ITEM + seen.length * XP_EXPLORE };
  }
  return { ...START };
}

export default function HanhTrinhPage() {
  const router = useRouter();
  const root = useRef<HTMLElement>(null);
  const pointRef = useRef<HTMLSpanElement>(null), bagRef = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>("hub");
  const [fromProjectList, setFromProjectList] = useState(false);
  const [tab, setTab] = useState<"zones" | "missions">("zones");
  const [s, setS] = useState<State>({ ...START });
  const [visited, setVisited] = useState<SceneId[]>([]);
  const [sub, setSub] = useState<string | null>(null);
  const [info, setInfo] = useState<{ e: Explore; fresh: boolean } | null>(null);
  const [popup, setPopup] = useState<ItemKind | null>(null);
  const [bag, setBag] = useState(false);
  const [bagNew, setBagNew] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [fly, setFly] = useState<{ id: number; kind: ItemKind; x: number; y: number; tx: number; ty: number; go: boolean }[]>([]);
  const [fade, setFade] = useState(false);
  const [hint, setHint] = useState(false);
  const [bump, setBump] = useState(0);
  const [claimed, setClaimed] = useState(false);
  const [claims, setClaims] = useState<string[]>([]);
  const [askExit, setAskExit] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [focus, setFocus] = useState<{ point?: string; key: number }>({ key: 0 });
  const tid = useRef(0);

  const scene = sceneById(s.scene)!;


  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const v = q.get("view");
    const st = preset(q.get("preset"));
    const sc = sceneById(q.get("scene"));
    if (sc) st.scene = sc.id;
    if (q.get("tab") === "missions") setTab("missions");
    if (v === "projects") setView("projects");
    else if (v === "hub" || q.get("tab")) setView("hub");
    if (v === "intro") setView("intro");
    else if (v === "done") { setS(preset("full")); setView("done"); }
    else if (v === "play") { setS(st); setView("play"); setVisited([st.scene]); setBag(q.get("bag") === "1"); if (st.scene === "cong" && !st.seen.some(id => ["e-cong", "e-bot", "e-bien"].includes(id))) setFocus({ point: "e-cong", key: 1 }); if (!q.get("preset")) setSub(sceneById(st.scene)!.say ?? null); }
    setReady(true);
  }, []);

  const toast = useCallback((kind: Toast["kind"], text: string) => {
    const id = ++tid.current;
    setToasts(l => [...l.slice(-3), { id, kind, text }]);
    setTimeout(() => setToasts(l => l.filter(t => t.id !== id)), 2600);
  }, []);

  /* Xong chương: chờ popup / thẻ đóng rồi mới chuyển màn. */
  useEffect(() => {
    if (view === "play" && !claimed && chapterDone(s) && !popup && !info && !bag) {
      const t = setTimeout(() => setView("done"), 900); return () => clearTimeout(t);
    }
  }, [s, view, popup, info, bag, claimed]);

  const enter = (to: SceneId, point?: string) => {
    setInfo(null); setSub(null);
    if (to === s.scene) { setFocus(previous => ({ point, key: previous.key + 1 })); return; }
    setFade(true);
    setTimeout(() => {
      setS(v => ({ ...v, scene: to }));
      setFocus(previous => ({ point, key: previous.key + 1 }));
      if (!visited.includes(to)) { setVisited(v => [...v, to]); const say = sceneById(to)!.say; if (say) setTimeout(() => setSub(say), 900); }
      setFade(false);
    }, 380);
  };

  const pickup = (p: Pickup, el: HTMLElement) => {
    const it = ITEM_INFO[p.kind];
    const r0 = root.current!.getBoundingClientRect(), a = el.getBoundingClientRect();
    const target = (p.kind === "vpoint" ? pointRef.current : bagRef.current)!.getBoundingClientRect();
    const id = ++tid.current;
    const f = { id, kind: p.kind, x: a.left - r0.left + a.width / 2, y: a.top - r0.top + a.height / 2, tx: target.left - r0.left + 18, ty: target.top - r0.top + target.height / 2, go: false };
    setFly(l => [...l, f]);
    requestAnimationFrame(() => requestAnimationFrame(() => setFly(l => l.map(x => x.id === id ? { ...x, go: true } : x))));
    setTimeout(() => {
      setFly(l => l.filter(x => x.id !== id));
      setS(v => ({ ...v, got: [...v.got, p.id], point: v.point + it.point, xp: v.xp + XP_ITEM }));
      setBump(b => b + 1);
      toast(p.kind, `+${it.point} V-Point`);
      if (p.kind !== "vpoint") { setBagNew(n => n + 1); setPopup(p.kind); }
    }, 620);
    setHint(false);
  };

  const explore = (e: Explore) => {
    const fresh = !s.seen.includes(e.id);
    setInfo({ e, fresh }); setSub(null);
    if (fresh) { setS(v => ({ ...v, seen: [...v.seen, e.id], xp: v.xp + XP_EXPLORE })); toast("xp", `+${XP_EXPLORE} XP · ${e.title}`); }
  };

  const go = (g: Go) => {
    if (g.lock && !s.got.some(id => kindOf(id) === g.lock)) {
      setSub(`Cửa căn mẫu A-122 đang khoá. Tìm ${ITEM_INFO[g.lock].name} quanh phố để mở.`);
      return;
    }
    enter(g.to);
  };

  const start = () => {
    if (s.scene === "cong" && !s.seen.some(id => ["e-cong", "e-bot", "e-bien"].includes(id))) setFocus(previous => ({ point: "e-cong", key: previous.key + 1 }));
    setView("play"); setVisited([s.scene]);
    setTimeout(() => setSub(scene.say ?? null), 900);
  };
  const exit = () => { if (window.history.length > 1) router.back(); };
  const toHub = () => { setInfo(null); setSub(null); setBag(false); setView("hub"); };
  const play = () => { if (s.scene === "cong" && !s.seen.some(id => ["e-cong", "e-bot", "e-bien"].includes(id))) setFocus(previous => ({ point: "e-cong", key: previous.key + 1 })); setView("play"); setVisited(v => v.length ? v : [s.scene]); };
  const redeem = () => router.push("/core-wallet/vpoint");
  const claim = () => { if (!claimed) { setClaimed(true); setS(v => ({ ...v, point: v.point + CHAPTER_BONUS })); } };
  const earned = s.got.reduce((t, id) => t + ITEM_INFO[kindOf(id)].point, 0);

  if (!ready) return <main className="g-root" />;

  return (
    <main ref={root} data-theme="light" className="g-root" lang="vi" data-experience={view === "play" || view === "intro" || view === "done" || undefined}>
      {view === "projects" && <ProjectSelect state={s} onBack={exit} onOpen={() => { setFromProjectList(true); setView("hub"); }} />}
      {view === "hub" && <Hub state={s} initialTab={tab} onBack={() => fromProjectList ? setView("projects") : exit()} onPlay={play} onBook={h => router.push(h)} onRedeem={redeem}
        claims={claims} onClaim={m => { setClaims(c => [...c, m.id]); setS(v => ({ ...v, point: v.point + m.point })); }} />}
      {(view === "play" || view === "done" || view === "intro") && <>
        <SceneView scene={scene} focus={focus.point} focusKey={focus.key} got={s.got} seen={s.seen} onPickup={pickup} onExplore={explore} onGo={go}
          owned={k => !!k && s.got.some(id => kindOf(id) === k)} />
        <div className="g-vignette" aria-hidden="true" />
        <TopHud scene={scene} state={s} onBack={() => (view === "play" ? setAskExit(true) : toHub())} pointRef={pointRef} bump={bump} />

        <MiniMap scene={scene} visited={visited} onOpen={() => setMapOpen(true)} />
        <SceneMapSheet open={mapOpen} onClose={() => setMapOpen(false)} onVisit={enter} current={scene.id} />
        <ExploreSheet state={s} initial={view === "intro"} onStart={start} onVisit={enter} onOpenPoint={id => { const point = scene.explores.find(item => item.id === id); if (point) explore(point); }} focusedPoint={focus.point} infoOpen={!!info} />
        <Banner scene={scene} />
        {hint && <div className="g-hint" aria-hidden="true"><span className="g-hint-hand" /><span className="g-caps">Kéo để nhìn quanh</span></div>}
        <div className="g-bottom">
          {info && <InfoCard e={info.e} fresh={info.fresh} onClose={() => setInfo(null)} />}
          {!info && <span className="g-sp" />}

        </div>
        {fly.map(f => <span key={f.id} className="g-fly" data-go={f.go || undefined}
          style={{ left: f.x, top: f.y, "--tx": `${f.tx - f.x}px`, "--ty": `${f.ty - f.y}px` } as React.CSSProperties}><ItemArt kind={f.kind} size={36} /></span>)}
        {popup && <LootPopup kind={popup} onClose={() => setPopup(null)} />}
        {bag && <Bag state={s} onClose={() => setBag(false)} onRedeem={redeem} />}
        <div className="g-fade" data-on={fade || undefined} aria-hidden="true" />
        {askExit && <div className="g-modal" role="alertdialog" aria-modal="true" aria-labelledby="g-exit-t">
          <div className="g-confirm">
            <b id="g-exit-t">Tạm rời trải nghiệm?</b>
            <p>Bạn có thể tiếp tục khám phá khu đô thị.</p>
            <div className="g-confirm-act">
              <Button type="button" className="g-btn g-btn-gold" onClick={() => setAskExit(false)} variant="primary">Tiếp tục khám phá</Button>
              <Button type="button" className="g-btn g-btn-ghost" onClick={() => { setAskExit(false); toHub(); }} variant="secondary">Rời màn</Button>
            </div>
          </div>
        </div>}
      </>}

      {view === "done" && <Complete onClaim={() => { claim(); toHub(); }} />}
    </main>
  );
}
