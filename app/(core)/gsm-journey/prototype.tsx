"use client"
import { useEffect, useMemo, useState } from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { SegmentTab } from "@vsp/design-system/components/base/segment-tab/segment-tab"
import css from "./journey.module.css"
import { EDUCATE_KEY, EDUCATE_MAX } from "@vinpay-app/ui-templates/sumeria/vsp/sdk-loading"

/* Huy 15/12 "làm thành 1 prototype brand là GSM": một khung máy chạy app thật brand GSM, menu bên trái chọn điểm bắt đầu.
   Huy 15/12 "sai bét rồi mấy cái config on off lịch sử giao dịch…": cấu hình màn ví = các nhóm độc lập, mỗi nhóm chọn 1, ghép lại thành
   một URL (không còn mỗi nút một preset ghi đè nhau). Mỗi giá trị là tham số client.tsx đọc thật, Home GSM chuyển tiếp vào ví (gold-home utilityDeep). */
const GSM_HOME_INACTIVE = "/gsm-journey/home"
const HOST = "/vinclub-home/visual-10?visual=V15&layout=2&tier=V%C3%A0ng&bar=labels&walletDesign=noir&entryTab=utilities&brand=gsm&wallet=active"

type Option = { label: string; q: string; short?: string }
type Group = { id: string; title: string; options: Option[] }
const GROUPS: Group[] = [
  { id: "balance", title: "Số dư ví", options: [
    { label: "0đ (vừa kích hoạt)", short: "0đ", q: "state=new" },
    { label: "Có tiền", q: "" },
  ] },
  { id: "earn", title: "Sinh lời", options: [
    { label: "Chưa bật", q: "earn=0" },
    { label: "Đã bật · 0đ", short: "0đ", q: "earn=empty" },
    { label: "Đã bật · có tiền", short: "Có tiền", q: "" },
  ] },
  /* Huy 16/12 "chốt phương án này": bỏ nhóm Nền — nền GSM cố định Foil ánh nhũ (gsm-bg/gsm-bg.webp) */
  /* Huy 15/12 "Thẻ chốt 1 còn lại bỏ hết": bỏ nhóm Thẻ — thẻ GSM chỉ còn Teal + đen vàng */
  /* Huy 15/12 "A Aurora mềm gen tối hơn còn lại bỏ hết": bỏ nhóm Nền — nền GSM chỉ còn một (Aurora tối) */
]
/* Mặc định = ví vừa kích hoạt: 0đ, chưa bật Sinh lời, nhắc Smart OTP, chưa có giao dịch (số dư 0đ thì danh sách luôn trống). */
const DEFAULT: Record<string, number> = { balance: 0, earn: 0 }
/* Reminder cố định: Smart OTP, Thanh toán tự động. */
/* Huy 16/12 "page animation click đủ các animation, click vào thì chạy, có 1 button run animation" → "gộp chung, Xem animation ở dưới loading":
   danh sách animation ngay dưới dock; bấm dòng nào khung máy chạy dòng đó (ví có tiền, Sinh lời có tiền), nút Chạy animation phát lại. */
type Anim = { id: string; title: string; note: string; q: string; educate?: boolean }
const ANIMS: Anim[] = [
  { id: "loading", title: "Loading vào ví", note: "Màn chờ nền tối, logo VinPay và thanh chạy teal; ví sẵn sàng thì logo bay vào thẻ Số dư ví.", q: "" },
  { id: "educate", title: "Educate thẻ Sinh lời", note: `Sau màn chờ, thẻ Sinh lời nâng lên, hiện “Xem chi tiết” và vệt sáng. Bấm thẻ đủ ${EDUCATE_MAX} lần thì không hiện nữa.`, q: "", educate: true },
  { id: "welcome", title: "Linh vật Welcome", note: "Chi tiết Sinh lời, chuỗi ngắn: linh vật cười chào.", q: "sdkLoading=0&view=earn&streak=3" },
  { id: "vui", title: "Linh vật Vui · xu rơi", note: "Chi tiết Sinh lời, có lãi đều: linh vật vui, xu vàng rơi.", q: "sdkLoading=0&view=earn&streak=90" },
  { id: "buon", title: "Linh vật Buồn", note: "Chi tiết Sinh lời, đứt chuỗi: linh vật khóc, xu không rơi.", q: "sdkLoading=0&view=earn&streak=0" },
]
const readClicks = () => { try { return Number(localStorage.getItem(EDUCATE_KEY) ?? 0) || 0 } catch { return 0 } }
const REM_QUERY = "otpReminder=1&rem=autolink" /* Huy 15/12: reminder chỉ Smart OTP + Thanh toán tự động bằng nguồn tiền liên kết */
/* Huy 15/12 "bỏ cái menu làm cái config đơn giản thôi": bỏ menu trái (Bắt đầu, preset); chỉ còn khối config 3 nhóm cạnh khung máy + 2 nút nổi Kích hoạt / Home. Reminder cố định nhắc Smart OTP. */
export function GsmPrototype() {
  const [pick, setPick] = useState(DEFAULT)
  const [flow, setFlow] = useState<string>("")
  const [n, setN] = useState(0)
  /* Huy 15/12 "bỏ Giao dịch Có / Chưa có vì logic phải đi theo 2 cái trên": có giao dịch khi ví có tiền hoặc Sinh lời có tiền; còn lại chưa có. */
  const config = useMemo(() => { const hasTx = pick.balance === 1 || pick.earn === 2; return [...GROUPS.map(g => g.options[pick[g.id]].q), hasTx ? "" : "history=0", REM_QUERY].filter(Boolean).join("&") }, [pick])
  /* Huy 15/12 "mỗi lần chọn là nó load lại hơi phiền, lúc nào f5 mới load lại đi": màn chờ mở ví chỉ chạy ở lần mở trang đầu (F5);
     đổi cấu hình / bấm Home sau đó thì tải thẳng ví (sdkLoading=0), không chạy lại màn chờ. */
  /* Huy 16/12 "thêm nút xem loading trên prototype": bấm Xem loading = mở lại ví có màn chờ SDK, hiện ngay (không tải ngầm sau khung cũ). */
  const [replayLoad, setReplayLoad] = useState(false)
  const [anim, setAnim] = useState<string | null>(null)
  const [animPick, setAnimPick] = useState(ANIMS[0].id)
  const animNow = ANIMS.find(x => x.id === animPick)!
  const runAnim = (id: string) => { setAnimPick(id); setAnim(id); setFlow(""); setReplayLoad(true); setN(v => v + 1) }
  const [clicks, setClicks] = useState(0)
  useEffect(() => { const id = window.setInterval(() => setClicks(readClicks()), 500); return () => window.clearInterval(id) }, [])
  const animQ = anim ? ANIMS.find(x => x.id === anim)!.q : ""
  const src = anim ? `${HOST}&${REM_QUERY}${animQ ? "&" + animQ : ""}` : flow === "home" ? GSM_HOME_INACTIVE : `${HOST}${config ? "&" + config : ""}${flow ? "&" + flow : ""}${n > 0 && !replayLoad ? "&sdkLoading=0" : ""}`
  const [frames, setFrames] = useState<{ key: number; src: string }[]>([])
  const [live, setLive] = useState(0)
  const loading = frames.some(f => f.key > live)
  /* Huy 15/12 "khi load lại ko được reset menu": lựa chọn lưu trong URL trang (?balance=1&earn=2…), F5 mở lại đúng cấu hình đang xem. */
  const [restored, setRestored] = useState(false)
  useEffect(() => {
    const url = new URLSearchParams(location.search), saved: Record<string, number> = {}
    for (const g of GROUPS) { const v = Number(url.get(g.id)); if (url.has(g.id) && Number.isInteger(v) && v >= 0 && v < g.options.length) saved[g.id] = v }
    setPick(p => ({ ...p, ...saved })); setDraft(p => ({ ...p, ...saved })); setRestored(true)
  }, [])
  useEffect(() => {
    if (!restored) return
    const url = new URL(location.href)
    for (const g of GROUPS) { if (pick[g.id] === DEFAULT[g.id]) url.searchParams.delete(g.id); else url.searchParams.set(g.id, String(pick[g.id])) }
    history.replaceState(null, "", url)
  }, [pick, restored])
  useEffect(() => {
    if (!restored) return
    if (replayLoad) { setFrames([{ key: n, src }]); setLive(n); setReplayLoad(false); return }
    setFrames(fs => fs.some(f => f.key === n) ? fs : [...fs.filter(f => f.key === live), { key: n, src }])
  }, [n, restored]) // eslint-disable-line react-hooks/exhaustive-deps
  /* Khung mới chỉ lên khi trang bên trong đã vẽ xong ví (Home GSM lồng Tiện ích: tìm .lw-card ở mọi tầng iframe cùng origin), tối đa 8s. */
  const waitReady = (frame: HTMLIFrameElement, key: number) => {
    const t0 = performance.now()
    /* ví đã vẽ: có .lw-card ở bất kỳ tầng iframe nào (Home GSM lồng Tiện ích); màn không có ví (Kích hoạt) thì sau 2,5s coi như xong */
    const has = (w: Window | null): boolean => { try { if (!w) return false; const d = w.document; if (d.querySelector(".lw-card") && !d.querySelector("[data-sdk-loading]")) return true; return [...d.querySelectorAll("iframe")].some(i => has(i.contentWindow)) } catch { return false } }
    const ready = (w: Window | null) => has(w) || (flow === "home" && performance.now() - t0 > 2500)
    const tick = () => { if (ready(frame.contentWindow) || performance.now() - t0 > 8000) { setLive(key); setFrames(fs => fs.filter(f => f.key >= key)) } else window.setTimeout(tick, 120) }
    tick()
  }
  /* Huy 15/12 "menu chọn xong phải có nút apply sẽ load lại": chọn chỉ đổi bản nháp; bấm Áp dụng mới tải lại khung (tải ngầm, xong mới đổi). */
  const [draft, setDraft] = useState(DEFAULT)
  const dirty = GROUPS.some(g => draft[g.id] !== pick[g.id])
  const choose = (id: string, i: number) => setDraft(d => ({ ...d, [id]: i }))
  const apply = () => { setAnim(null); setPick(draft); if (flow === "home") setFlow(""); setN(v => v + 1) }
  return <main className={css.page}>
    <div className={css.stage}><div className={css.phone} data-dark={flow !== "home" || undefined}>
      {/* Huy 15/12 "nó load nhiều quá, real time luôn dc ko": đổi cấu hình = tải ngầm khung mới phía sau, khung cũ vẫn hiện tới khi ví mới vẽ xong rồi mới đổi — không còn màn đen chờ. */}
      {frames.map(f => <iframe key={f.key} src={f.src} title="GSM prototype" data-live={f.key === live || undefined} aria-hidden={f.key !== live || undefined} tabIndex={f.key === live ? undefined : -1} onLoad={e => waitReady(e.currentTarget, f.key)} />)}
    </div>
      {/* Huy 15/12 "menu ko ok làm lại đi": khối config = thẻ có tiêu đề, mỗi nhóm một SegmentTab DLS nhãn ngắn (thay hàng chip vỡ dòng) */}
      {/* Huy 16/12 "rework lại đi menu lúc trên lúc dưới — Cấu hình ví chỉ khi click vào Home, click qua animation thì cấu hình khác":
         một bảng duy nhất cạnh khung máy, nội dung theo nút đang chọn ở dock; Kích hoạt không có cấu hình (giữ chỗ để khung máy không xê dịch). */}
      {anim ? <aside className={css.config} aria-label="Xem animation">
        <h1 className={`vp-type-title-s ${css.configTitle}`}>Xem animation</h1>
        <div className={css.animList}>
          {ANIMS.map(x => <Button key={x.id} size="40" variant={anim === x.id ? "primary" : "surface"} aria-pressed={anim === x.id} onClick={() => runAnim(x.id)}>{x.title}</Button>)}
        </div>
        <p className={`vp-type-caption-m ${css.animNote}`}>{animNow.note}{animNow.educate ? ` Đã bấm thẻ ${clicks}/${EDUCATE_MAX} lần.` : ""}</p>
        <Button size="40" variant="primary" disabled={loading} onClick={() => runAnim(animPick)}>Chạy animation</Button>
        {animNow.educate && <Button size="40" variant="surface" onClick={() => { try { localStorage.removeItem(EDUCATE_KEY) } catch {} setClicks(0); runAnim("educate") }}>Đặt lại lượt bấm</Button>}
      </aside> : flow === "home" ? <div className={css.config} data-empty aria-hidden /> : <aside className={css.config} aria-label="Cấu hình prototype">
          <h1 className={`vp-type-title-s ${css.configTitle}`}>Cấu hình ví</h1>
          {GROUPS.map(g => <section key={g.id} className={css.group}>
            <h2 className={`vp-type-caption-m ${css.groupTitle}`}>{g.title}</h2>
            <SegmentTab aria-label={g.title} items={g.options.map((o, i) => ({ value: String(i), label: o.short ?? o.label }))} value={String(draft[g.id])} onChange={v => choose(g.id, Number(v))} />
          </section>)}
          <Button size="40" variant="primary" disabled={!dirty || loading} onClick={apply}>{loading ? "Đang tải…" : "Áp dụng"}</Button>
        </aside>}
      {/* Huy 15/12 "Kích hoạt, Home cái này to lên", "Cái kích hoạt ví note rõ animation sẽ làm ở phase sau" */}
      <div className={css.dockWrap}>
        <div className={css.dock}>
        <Button size="48" variant={!anim && flow === "home" ? "primary" : "surface"} aria-current={!anim && flow === "home"} onClick={() => { setAnim(null); setFlow("home"); setN(v => v + 1) }}>Kích hoạt</Button>
        <Button size="48" variant={!anim && flow === "" ? "primary" : "surface"} aria-current={!anim && flow === ""} onClick={() => { setAnim(null); setFlow(""); setN(v => v + 1) }}>Home</Button>
        {/* Huy 16/12 "3 cái: Kích hoạt, Home, Xem animation" */}
        <Button size="48" variant={anim ? "primary" : "surface"} aria-current={!!anim} aria-expanded={!!anim} disabled={loading} onClick={() => runAnim(animPick)}>Xem animation</Button>
        </div>
        {/* Huy 16/12 "khi click vào Kích hoạt ví mới hiện" */}
        {!anim && flow === "home" && <p className={`vp-type-caption-m ${css.dockNote}`}>Kích hoạt ví: các animation chưa làm được, sẽ làm ở phase sau.</p>}
      </div>
    </div>
  </main>
}
