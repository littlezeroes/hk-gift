"use client";

import { useEffect, useMemo, useState } from "react";
import { HOME_BACKGROUNDS } from "@vinpay/lib/home-backgrounds";
import "./dashboard.css";

/* VinClub UI dashboard: every latest screen on one page, with its options and the picks you lock in. */

type Option = { value: string; label: string };
type Group = { key: string; title: string; options: Option[] };
type Screen = { id: string; app: string; title: string; note: string; path: string; base: Record<string, string>; groups: string[] };

const opts = (labels: string[], start = 1): Option[] => labels.map((label, i) => ({ value: String(i + start), label }));

const GROUPS: Record<string, Group> = {
  mode: { key: "mode", title: "Giao diện", options: [{ value: "light", label: "Sáng" }, { value: "dark", label: "Tối" }] },
  tier: { key: "tier", title: "Hạng hội viên", options: ["Bạc", "Vàng", "Bạch Kim", "Nhân viên"].map(t => ({ value: t, label: t })) },
  bg: { key: "bg", title: "Nền header Trang chủ", options: [{ value: "auto", label: "Mặc định của app" }, { value: "", label: "Mesh (không ảnh)" }, ...HOME_BACKGROUNDS.map(b => ({ value: b.id, label: b.label }))] },
  vinclubState: { key: "vinclubState", title: "Trạng thái VinClub", options: opts(["Đã là hội viên", "Chưa kích hoạt"]) },
  stack: { key: "stack", title: "Xếp thẻ ví", options: opts(["Gốc", "Gọn", "Chiều sâu", "Sâu + tối", "Deck hẹp", "Đồng bạc", "Đồng vàng", "3D", "Kính mờ", "Chia đôi", "Tách lớp", "Pill", "So le", "Một thẻ 2 cột", "Graphite", "Không thẻ", "Dải mỏng", "Cascade phải", "Pastel", "Đảo màu", "Deck mỏng", "Swipe", "Chạm để mở", "Lật thẻ", "Chạm để đổi", "Một thẻ 3 dòng", "Số dư + 2 ô", "Tự xoay", "Tab", "Kéo để mở", "Chip ngoài ví", "Thẻ dọc", "Đảo màu + thẻ nhỏ", "Đảo màu + thẻ nhỏ + Swipe"], 0) },
  state: { key: "state", title: "Tài khoản ví", options: [{ value: "", label: "Đang dùng" }, { value: "new", label: "Người dùng mới" }] },
  baseline: { key: "baseline", title: "Phiên bản Trải nghiệm", options: [{ value: "", label: "Bản nâng cấp" }, { value: "1", label: "Bản gốc" }] },
  offerHeader: { key: "offerHeader", title: "Header thẻ ưu đãi", options: opts(["Tên PNL", "Icon nhỏ + PNL", "Tên PNL lớn", "PNL + mô tả ngắn", "PNL có vạch nhấn", "PNL trên nhãn", "Icon trong ô · tên bên dưới", "Nhãn ngành · tên thương hiệu", "Tên + mũi tên", "Nhãn đặc quyền hội viên", "Số thứ tự · editorial", "Dải header tương phản"]) },
  giftTone: { key: "giftTone", title: "Màu card quà", options: opts(["Champagne", "Vàng · đào", "Hồng · lavender", "Lavender · xanh băng", "Xanh băng · mint", "Mint · chanh", "Hoàng hôn", "Aurora", "Cầu vồng pastel", "Ngọc trai"]) },
  giftCount: { key: "giftCount", title: "Số Quà tặng mỗi ngày", options: opts(["1 thẻ", "2 thẻ xếp chồng", "3 thẻ xếp chồng", "4 thẻ xếp chồng"]) },
};

/* Defaults = what each screen shows today with no query. */
const DEFAULTS: Record<string, string> = { mode: "light", tier: "Vàng", bg: "auto", vinclubState: "1", stack: "32", state: "", baseline: "", offerHeader: "1", giftTone: "2", giftCount: "3" };

const HOME = "/vinclub-home";
const WALLET = "/ui-templates/sumeria/vsp";
const WALLET_BASE = { host: "vinclub", embedded: "1", hostBack: "1", hostTab: "1" };

const SCREENS: Screen[] = [
  { id: "splash", app: "VinClub", title: "Mở app", note: "Splash rồi vào Trang chủ", path: HOME, base: { embedded: "1" }, groups: ["mode", "tier"] },
  { id: "home", app: "VinClub", title: "Trang chủ", note: "Hạng, ví, quà, flash sale", path: HOME, base: { embedded: "1", launch: "0" }, groups: ["bg", "tier", "vinclubState", "giftCount", "giftTone", "offerHeader", "mode"] },
  { id: "utilities", app: "VinClub", title: "Tiện ích", note: "Ví V-Smart nhúng trong VinClub", path: HOME, base: { embedded: "1", launch: "0", home: "utilities" }, groups: ["stack", "mode"] },
  { id: "events", app: "VinClub", title: "Trải nghiệm", note: "Sự kiện, Vincom, địa điểm", path: HOME, base: { embedded: "1", launch: "0", tab: "events" }, groups: ["baseline", "mode"] },
  { id: "offers", app: "VinClub", title: "VinCare", note: "Ưu đãi dạng sheet", path: HOME, base: { embedded: "1", launch: "0", tab: "offers" }, groups: ["giftCount", "giftTone", "offerHeader", "mode"] },
  { id: "member", app: "VinClub", title: "Hạng hội viên", note: "Hạng, đặc quyền, huy hiệu", path: HOME, base: { embedded: "1", launch: "0", tab: "member" }, groups: ["tier"] },
  { id: "wallet", app: "Ví V-Smart", title: "Ví · Trang chính", note: "VPoint, Sinh lời, Số dư", path: WALLET, base: WALLET_BASE, groups: ["stack", "state", "mode"] },
  { id: "topup", app: "Ví V-Smart", title: "Nạp tiền", note: "Flow F01", path: WALLET, base: { ...WALLET_BASE, flow: "F01-S02" }, groups: ["mode"] },
  { id: "receive", app: "Ví V-Smart", title: "Nhận tiền", note: "Flow F13", path: WALLET, base: { ...WALLET_BASE, flow: "F13-S01" }, groups: ["mode"] },
  { id: "scan", app: "Ví V-Smart", title: "Quét QR", note: "Flow F10", path: WALLET, base: { ...WALLET_BASE, flow: "F10-S01" }, groups: ["mode"] },
  { id: "history", app: "Ví V-Smart", title: "Lịch sử giao dịch", note: "Flow F22", path: WALLET, base: { ...WALLET_BASE, view: "history" }, groups: ["mode"] },
  { id: "earn", app: "Ví V-Smart", title: "Sinh lời", note: "Tài khoản sinh lời", path: WALLET, base: { ...WALLET_BASE, view: "earn" }, groups: ["mode"] },
  { id: "account", app: "Ví V-Smart", title: "Tài khoản", note: "Hồ sơ và cài đặt ví", path: WALLET, base: { ...WALLET_BASE, view: "account" }, groups: ["mode"] },
];

const APPS = Array.from(new Set(SCREENS.map(s => s.app)));
const ZOOMS = [{ value: 0.42, label: "Nhỏ" }, { value: 0.56, label: "Vừa" }, { value: 0.8, label: "Lớn" }];
const STORE = "vinclub-dashboard-v1";

type Store = { values: Record<string, Record<string, string>>; locked: Record<string, string>; hidden: string[]; zoom: number };
const EMPTY: Store = { values: {}, locked: {}, hidden: [], zoom: 0.56 };

const label = (key: string, value: string) => GROUPS[key].options.find(o => o.value === value)?.label ?? value;

export default function VinClubDashboard() {
  const [store, setStore] = useState<Store>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [selected, setSelected] = useState("home");
  const [focus, setFocus] = useState(false);
  const [query, setQuery] = useState("");
  const [nonce, setNonce] = useState(0);
  const [copied, setCopied] = useState(false);
  /* Compare: every value of one option group side by side on one screen. */
  const [compare, setCompare] = useState<string | null>(null);

  useEffect(() => {
    try { const raw = localStorage.getItem(STORE); if (raw) setStore({ ...EMPTY, ...JSON.parse(raw) }); } catch {}
    const q = new URLSearchParams(location.search);
    if (q.get("screen") && SCREENS.some(s => s.id === q.get("screen"))) { setSelected(q.get("screen")!); setFocus(q.get("focus") === "1"); if (q.get("compare") && GROUPS[q.get("compare")!]) { setFocus(true); setCompare(q.get("compare")); } }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(STORE, JSON.stringify(store)); }, [store, loaded]);

  /* Locked picks are the decision; a screen-level value only previews. */
  const valueOf = (screen: string, key: string) => store.values[screen]?.[key] ?? store.locked[key] ?? DEFAULTS[key];
  const setValue = (screen: string, key: string, value: string) => setStore(s => ({ ...s, values: { ...s.values, [screen]: { ...s.values[screen], [key]: value } } }));
  const setAll = (key: string, value: string) => setStore(s => ({ ...s, values: Object.fromEntries(SCREENS.map(sc => [sc.id, sc.groups.includes(key) ? { ...s.values[sc.id], [key]: value } : { ...s.values[sc.id] }])) }));
  const lock = (key: string, value: string) => setStore(s => { const locked = { ...s.locked }; if (locked[key] === value) delete locked[key]; else locked[key] = value; return { ...s, locked }; });
  const toggleHidden = (id: string) => setStore(s => ({ ...s, hidden: s.hidden.includes(id) ? s.hidden.filter(h => h !== id) : [...s.hidden, id] }));
  const resetScreen = (id: string) => setStore(s => { const values = { ...s.values }; delete values[id]; return { ...s, values }; });

  const urlOf = (screen: Screen, override: Record<string, string> = {}) => {
    const params = new URLSearchParams(screen.base);
    for (const key of screen.groups) { const v = override[key] ?? valueOf(screen.id, key); if (v !== "" && v !== DEFAULTS[key]) params.set(key, v); else if (key === "bg" && v === "") params.set("bg", ""); }
    return `${screen.path}?${params.toString()}`;
  };

  const shown = SCREENS.filter(s => !store.hidden.includes(s.id) && (!query || `${s.title} ${s.note} ${s.app}`.toLowerCase().includes(query.toLowerCase())));
  const current = SCREENS.find(s => s.id === selected) ?? SCREENS[0];
  const lockedList = Object.entries(store.locked);
  const optionCount = useMemo(() => SCREENS.reduce((n, s) => n + s.groups.reduce((m, g) => m + GROUPS[g].options.length, 0), 0), []);

  const copySummary = async () => {
    const lines = ["VinClub · Lựa chọn đã chốt", ...lockedList.map(([k, v]) => `- ${GROUPS[k].title}: ${label(k, v)}`)];
    if (!lockedList.length) lines.push("- (chưa chốt mục nào)");
    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true); setTimeout(() => setCopied(false), 1400);
  };

  const phone = (screen: Screen, zoom: number, override: Record<string, string> = {}) => (
    <div className="vd-phone" style={{ width: 390 * zoom, height: 844 * zoom }}>
      <iframe key={`${urlOf(screen, override)}#${nonce}`} title={screen.title} src={urlOf(screen, override)} loading="lazy" style={{ transform: `scale(${zoom})` }} />
    </div>
  );

  return (
    <div className="vd-root">
      <aside className="vd-side" aria-label="Danh sách màn hình">
        <div className="vd-brand"><b>VinClub UI</b><small>{SCREENS.length} màn · {Object.keys(GROUPS).length} nhóm option · {optionCount} lựa chọn</small></div>
        <input className="vd-search" placeholder="Tìm màn hình" value={query} onChange={e => setQuery(e.target.value)} />
        {APPS.map(app => (
          <section key={app} className="vd-side-group">
            <h2>{app}</h2>
            {SCREENS.filter(s => s.app === app).map(s => (
              <div key={s.id} className="vd-side-row" data-active={s.id === selected || undefined}>
                <input type="checkbox" aria-label={`Hiện ${s.title}`} checked={!store.hidden.includes(s.id)} onChange={() => toggleHidden(s.id)} />
                <button type="button" onClick={() => { setSelected(s.id); setFocus(true); setCompare(null); }}><span>{s.title}</span><small>{s.note}</small></button>
              </div>
            ))}
          </section>
        ))}
        <section className="vd-locked">
          <h2>Đã chốt <span>{lockedList.length}</span></h2>
          {lockedList.length ? <ul>{lockedList.map(([k, v]) => <li key={k}><span>{GROUPS[k].title}</span><b>{label(k, v)}</b><button type="button" aria-label="Bỏ chốt" onClick={() => lock(k, v)}>×</button></li>)}</ul> : <p>Chọn option rồi bấm ★ để chốt. Màn nào dùng option đó sẽ theo lựa chọn đã chốt.</p>}
          <div className="vd-row"><button type="button" onClick={copySummary}>{copied ? "Đã copy" : "Copy tóm tắt"}</button>{lockedList.length > 0 && <button type="button" onClick={() => setStore(s => ({ ...s, locked: {} }))}>Xoá hết</button>}</div>
        </section>
      </aside>

      <main className="vd-main">
        <header className="vd-toolbar">
          <div className="vd-seg" role="group" aria-label="Cách xem">
            <button type="button" aria-pressed={!focus} onClick={() => { setFocus(false); setCompare(null); }}>Tất cả màn</button>
            <button type="button" aria-pressed={focus} onClick={() => setFocus(true)}>Từng màn</button>
          </div>
          {!focus && <div className="vd-seg" role="group" aria-label="Kích thước">{ZOOMS.map(z => <button type="button" key={z.value} aria-pressed={store.zoom === z.value} onClick={() => setStore(s => ({ ...s, zoom: z.value }))}>{z.label}</button>)}</div>}
          <div className="vd-seg" role="group" aria-label="Giao diện tất cả">{GROUPS.mode.options.map(o => <button type="button" key={o.value} onClick={() => setAll("mode", o.value)}>{o.label} tất cả</button>)}</div>
          <label className="vd-select">Hạng tất cả<select onChange={e => setAll("tier", e.target.value)} defaultValue=""><option value="" disabled>Chọn</option>{GROUPS.tier.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
          <span className="vd-spacer" />
          <button type="button" className="vd-ghost" onClick={() => setNonce(n => n + 1)}>Tải lại</button>
          <button type="button" className="vd-ghost" onClick={() => setStore(s => ({ ...s, values: {}, hidden: [] }))}>Về mặc định</button>
        </header>

        {focus && compare && current.groups.includes(compare) ? (
          <div className="vd-compare">
            <div className="vd-compare-head"><button type="button" className="vd-ghost" onClick={() => setCompare(null)}>‹ Quay lại</button><h2>{current.title} · {GROUPS[compare].title}<small>{GROUPS[compare].options.length} option · bấm ★ để chốt</small></h2></div>
            <div className="vd-grid">
              {GROUPS[compare].options.map((o, i) => (
                <article key={o.value} className="vd-card" data-active={valueOf(current.id, compare) === o.value || undefined} data-locked={store.locked[compare] === o.value || undefined}>
                  <div className="vd-card-head"><div><small>Option {compare === "stack" ? i : i + 1}</small><b>{o.label}</b></div><a href={urlOf(current, { [compare]: o.value })} target="_blank" rel="noreferrer" aria-label={`Mở ${o.label} tab mới`}>↗</a></div>
                  {phone(current, store.zoom, { [compare]: o.value })}
                  <div className="vd-row"><button type="button" className="vd-edit" onClick={() => { setValue(current.id, compare, o.value); setCompare(null); }}>Xem lớn</button><button type="button" className="vd-edit" aria-pressed={store.locked[compare] === o.value} onClick={() => lock(compare, o.value)}>{store.locked[compare] === o.value ? "★ Đã chốt" : "☆ Chốt"}</button></div>
                </article>
              ))}
            </div>
          </div>
        ) : focus ? (
          <div className="vd-focus">
            <div className="vd-focus-stage">
              <div className="vd-card-head"><div><small>{current.app}</small><b>{current.title}</b></div><a href={urlOf(current)} target="_blank" rel="noreferrer">Mở tab mới ↗</a></div>
              {phone(current, 0.86)}
              <code className="vd-url">{urlOf(current)}</code>
            </div>
            <section className="vd-inspector" aria-label={`Option ${current.title}`}>
              <div className="vd-inspector-head"><h2>Option · {current.title}</h2><button type="button" className="vd-ghost" onClick={() => resetScreen(current.id)}>Về mặc định</button></div>
              {current.groups.map(key => {
                const g = GROUPS[key]; const v = valueOf(current.id, key);
                return (
                  <div key={key} className="vd-group">
                    <h3>{g.title}<small>{label(key, v)}{store.locked[key] === v ? " · đã chốt" : ""}</small>{g.options.length > 2 && <button type="button" className="vd-compare-open" onClick={() => setCompare(key)}>Xem tất cả {g.options.length} option</button>}</h3>
                    <div className="vd-options" data-many={g.options.length > 8 || undefined}>
                      {g.options.map((o, i) => (
                        <div key={o.value} className="vd-option" data-on={v === o.value || undefined} data-locked={store.locked[key] === o.value || undefined}>
                          <button type="button" onClick={() => setValue(current.id, key, o.value)}><i>{key === "stack" || g.options.length > 8 ? i + (key === "stack" ? 0 : 1) : ""}</i>{o.label}</button>
                          <button type="button" className="vd-star" aria-label={`Chốt ${o.label}`} aria-pressed={store.locked[key] === o.value} onClick={() => lock(key, o.value)}>★</button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
              <p className="vd-hint">Màn khác cùng dùng option: {SCREENS.filter(s => s.id !== current.id && s.groups.some(g => current.groups.includes(g) && g !== "mode")).map(s => s.title).join(", ") || "không có"}.</p>
            </section>
          </div>
        ) : (
          <div className="vd-grid">
            {shown.map(s => (
              <article key={s.id} className="vd-card" data-active={s.id === selected || undefined}>
                <div className="vd-card-head"><div><small>{s.app}</small><b>{s.title}</b></div><a href={urlOf(s)} target="_blank" rel="noreferrer" aria-label={`Mở ${s.title} tab mới`}>↗</a></div>
                {phone(s, store.zoom)}
                <div className="vd-chips">{s.groups.filter(g => valueOf(s.id, g) !== DEFAULTS[g]).map(g => <span key={g}>{label(g, valueOf(s.id, g))}</span>)}</div>
                <button type="button" className="vd-edit" onClick={() => { setSelected(s.id); setFocus(true); }}>Chỉnh option ({s.groups.length})</button>
              </article>
            ))}
            {!shown.length && <p className="vd-empty">Không có màn nào. Bật lại ở danh sách bên trái.</p>}
          </div>
        )}
      </main>
    </div>
  );
}
