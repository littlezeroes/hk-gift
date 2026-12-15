"use client";
/* user 04/12 "mày clone y hệt cashapp trước ko dùng vinpay" — Type Kích hoạt ví, bước 1: clone 1:1 màn chào Cash App.
   Nguồn đo: /Users/huykieu/Downloads/file.mp4 (1080×2338, 60 khung/giây, đúng một vòng 12,85s), so từng khung bằng Stealuxe
   (dự án "Cash App · Welcome motion"); ?cwT=<giây> dừng đúng mốc đó để chụp so. Đổi nội dung VinPay làm sau.
   0–0,9 rải vật thể → 0,9–1,3 lao tới thẻ số dư mờ trên cùng → 1,3–4,0 thẻ "Cash balance" mở lần lượt Stocks · Bitcoin · Cash · Savings,
   ô $ tiền cảnh nhoè đổi màu → 4,1 thẻ bay ra trên trái, 4,25 điện thoại lướt từ phải vào ($6 → $65) → 5,75 sheet "Pay $65 to"
   → 7,0 bàn phím, 7,3 gõ ghi chú → 7,75 điện thoại phóng nhoè bay ra, thẻ pastel lao vào từ dưới trái → lật: teal 8,0 · lime 8,75 · đen 9,45 ·
   đen hoa văn 10,05, vật thể mờ trôi phía sau (cuộn tiền, bánh mì, tượng, tất, chuối) và khoá mờ dưới → 10,55 thẻ thu về, vật thể rải lại.
   Mỗi phần tử có keyframe [giây, x%, y%, scale, blur px, opacity]; tính mỗi khung (rAF) và ghi thẳng vào style. */
import { useEffect, useRef } from "react";
import { Button } from "@vsp/design-system/components/base/button/button";
import { VINPAY_CARD_GLASS_MARK } from "@registry/blocks/wallet-card/wallet-logo";
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button";
import { EARN_BENEFITS } from "./earn-benefits";
import "./activate-welcome.css";

const SPEED = 0.6;
/* Huy 10/12 "bỏ cái này chỉ xoay giữ thẻ và UI thôi": bỏ cảnh rải vật thể (ô logo, dịch vụ, thẻ, khoá); vòng chỉ còn UI Tiện ích trong điện thoại → ba thẻ xoay, rồi lặp. */
/* Huy 10/12 "đầu video giới thiệu thêm một cái giống như thế này, xoay 3D logo VinPay": mở vòng bằng logo app VinPay (V kính) xoay nhẹ (1,6–4,2s gốc) rồi mới vào điện thoại. */
const FROM = 1.6, TO = 11.75;
const LOGO_SPIN: [number, number] = [1.75, 3.95];
/* Thẻ VinPay dựng y hệt thẻ VinClub ở Home (chất liệu machined, logo V khắc mặt kim cương ở giữa, VINPAY góc phải, tên thẻ chữ đơn cách) — không hiện số tiền (user 04/12). Thẻ trong màn điện thoại vẫn là ảnh chụp ví thật. */
const VP_CARD = (n: string) => `/activate-welcome/vp-card-${n}.jpg`;
const WD_CARD = (n: string) => `/activate-welcome/wd-card-${n}.jpg`;
const OBJ_SCR = (n: string) => `/activate-welcome/${n}.jpg`;
type K = [t: number, x: number, y: number, s: number, b: number, o: number, r?: number];

/* Keyframe theo phần trăm màn (tâm phần tử). Đo từ bản quay. */
const TRACKS: Record<string, K[]> = {
  /* Đo trên khung 390×844 của file.mp4 (lưới 10%). x,y = tâm theo % khung. */
  logo: [[0, 50, 40, .92, 8, 0], [1.6, 50, 40, .92, 8, 0], [1.9, 50, 40, 1, 0, 1], [3.9, 50, 40, 1, 0, 1], [4.25, 50, 38, 1.12, 10, 0], [12.85, 50, 40, .92, 8, 0]],
  phone: [[0, 50.6, 56, .6, 16, 0], [4.1, 50.6, 56, .6, 16, 0], [4.35, 50.6, 54.5, 1.15, 8, .7], [4.6, 50.6, 53.3, 1.6, 1, 1], [4.8, 50.6, 53, 1.7, 0, 1], [7.5, 50.6, 53, 1.7, 0, 1], [7.75, 50.6, 52, 1.9, 4, .75], [7.95, 50.6, 51, 2.15, 12, .25], [8.05, 50.6, 51, 2.3, 16, 0], [12.85, 50.6, 56, .6, 16, 0]],
  /* Huy 10/12 "bị bug cái thẻ rớt xuống": thẻ không bay vào từ góc dưới trái nữa — hiện tại chỗ (mờ → rõ, phóng nhẹ) khi điện thoại phóng ra. */
  big: [[0, 50.5, 37.3, .9, 8, 0], [7.85, 50.5, 37.3, .9, 8, 0], [8.15, 50.5, 37.3, 1, 0, 1], [11.4, 50.5, 37.3, 1, 0, 1], [11.7, 50.5, 37.3, .92, 10, 0], [12.85, 50.5, 37.3, .9, 8, 0]],
};
/* Thẻ số dư: dòng đang mở (0 Stocks · 1 Bitcoin · 2 Cash · 3 Savings); thẻ mờ trên cùng lúc rải vật thể đang ở Savings. */
/* Thẻ lớn đổi mặt (lật 3D). */
/* user 06/12 "chưa kể dc câu chuyện gì cả": thẻ Sinh lời đứng lâu hơn (đúng lúc kể chương Sinh lời). */
/* Huy 10/12 "bỏ thẻ VPoint đi": chỉ hai thẻ xoay Tài khoản chính ↔ Sinh lời. */
const CARD_SEQ: [number, string][] = [[0, "main"], [8.9, "earn"], [10.6, "main"]];
const BIG = ["main", "earn"] as const;
/* user 06/12 "ví vinpay có nhiều tiện ích hàng ngày / ví vinpay có sinh lời": tiêu đề kể theo cảnh —
   vật thể dịch vụ + điện thoại → tiện ích hằng ngày; thẻ xoay tới VinPay Earn → sinh lời; thu về → lời mời kích hoạt. */
const MAX_EARN_RATE = EARN_BENEFITS[EARN_BENEFITS.length - 1].rate;
const CHAPTERS = [
  { title: "Thanh toán tiện ích hằng ngày trong một ví", sub: "Điện, nước, internet, nạp điện thoại, bảo hiểm" },
  { title: "Tiền nhàn rỗi tự sinh lời mỗi ngày", sub: `VinPay Earn, lợi suất lên đến ${MAX_EARN_RATE}%/năm` },
  { title: "Kích hoạt ví, mở mọi tiện ích", sub: "Bảo vệ bằng Smart OTP" },
  { title: "Ví VinPay cho hội viên VinClub", sub: "Thanh toán, tiện ích và sinh lời trong một ví" },
] as const;
const chapterAt = (t: number) => t < 4.1 ? 3 : t >= 8.3 && t < 10.6 ? 1 : t >= 10.6 ? 2 : 0;

/* user 04/12 "xoay chậm như animation gốc": mỗi lượt quay 0,62s gốc (≈1s thật ở SPEED 0,6), các lượt nối nhau thành một vòng xoay chậm. */
const ROT = 0.62;
function sample(track: K[], t: number) {
  let i = 0; while (i < track.length - 2 && t > track[i + 1][0]) i++;
  const a = track[i], b = track[i + 1], span = b[0] - a[0] || 1, p = Math.min(1, Math.max(0, (t - a[0]) / span));
  const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease-in-out
  return a.slice(1).map((v, j) => (v as number) + (((b[j + 1] as number) ?? (v as number)) - (v as number)) * e);
}

/* Chồng thẻ ví như đầu màn Tiện ích: VPoint · Số dư Sinh lời · Tài khoản chính; thẻ đang chọn mở to hiện số dư lớn. */
const CONTACTS = [["Carissa Thompson", "$cariss"], ["Lynn Slater", "$lynslater"], ["Josh Hues", "$jhues"], ["Will Barton", "$jhues"]];


/* Chồng thẻ ở màn Tiện ích: như app thật — mặt kim loại trơn, tên thẻ + số tiền ẩn, KHÔNG logo (user 04/12 "lúc ở màn tiện ích animation thì ko thể có logo vẫn phải có ****").
   Bấm vào thẻ (thẻ bay ra, dải thẻ trong Ví của tôi) thì là thẻ VinPay có logo (user 04/12 "khi click vào trong thẻ thì có logo mà"). */
const UI_CARD = { main: ["VinPay", "••••••đ"], earn: ["VinPay Earn", "••••••đ"] } as const;
function UiCard({ n }: { n: keyof typeof UI_CARD }) {
  const [label, amount] = UI_CARD[n];
  return <span className="cw-ucard" data-u={n}><img src={`/activate-welcome/vp-field-${n}.jpg`} alt="" /><span className="cw-urow"><b>{label}</b><em data-main={n === "main" || undefined}>{amount} ›</em></span></span>;
}
export function ActivateWelcome({ onStart, inHost = false, paused = false }: { onStart: () => void; inHost?: boolean; paused?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current; if (!el) return;
    const spin = el.querySelector<HTMLElement>(".cw-tspin");
    const cyl = [...el.querySelectorAll<HTMLElement>(".cw-flip [data-c]")];
    const flip = el.querySelector<HTMLElement>(".cw-flip"), stage = el.querySelector<HTMLElement>(".cw-frame");
    const nodes = Object.fromEntries(Object.keys(TRACKS).map(k => [k, el.querySelector<HTMLElement>(`[data-track="${k}"]`)]));
    /* ?cwT=3.5 dừng ở đúng mốc giây đó (để so từng khung với bản quay gốc). */
    const fixed = Number(new URLSearchParams(location.search).get("cwT") ?? NaN);
    const still = !Number.isNaN(fixed) || matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* Hiệu năng: chỉ ghi style/attribute khi giá trị đổi (blur làm tròn 1px → lớp nhoè được giữ, chỉ transform chạy trên GPU),
       vật đang ẩn thì visibility:hidden và bỏ qua; kích thước khung đọc qua ResizeObserver; ngừng chạy khi màn bị che hoặc tab ẩn. */
    let W = stage?.clientWidth ?? el.clientWidth, H = stage?.clientHeight ?? el.clientHeight;
    const ro = new ResizeObserver(() => { W = stage?.clientWidth ?? el.clientWidth; H = stage?.clientHeight ?? el.clientHeight });
    ro.observe(stage ?? el);
    const last = new Map<string, string>();
    const put = (key: string, v: string, apply: () => void) => { if (last.get(key) !== v) { last.set(key, v); apply() } };
    const attr = (name: string, v: string | null) => put("@" + name, String(v), () => v === null ? el.removeAttribute(name) : el.setAttribute(name, v));
    let visible = true, raf = 0, start = performance.now(), pausedAt = 0, logoReady = false;
    const mounted = performance.now();
    const frame = (now: number) => {
      /* user 04/12: "bỏ" chồng thẻ số dư (cắt đoạn 1,35–4,0s của timeline gốc) và "mọi thứ nhanh quá" (chạy ×SPEED). ?cwT vẫn tính theo giây gốc. */
      /* Huy 10/12 "logo phải 3D xoay 360": khối 3D (three.js) nạp mất ~1s → giữ đồng hồ ở đầu cảnh tới khi logo vẽ xong khung đầu (tối đa 3s),
         không thì cảnh logo trôi qua lúc canvas còn trống. */
      if (!logoReady) { logoReady = (el.querySelector<HTMLImageElement>("img.cw-logo3d")?.complete ?? true) || now - mounted > 3000; if (!logoReady) start = now }
      const run = ((now - start) / 1000 * SPEED) % (TO - FROM), t = still ? (Number.isNaN(fixed) ? 5 : fixed) : FROM + run;
      for (const [k, tr] of Object.entries(TRACKS)) {
        const n = nodes[k]; if (!n) continue;
        const [x, y, s, b, o] = sample(tr, t);
        const hidden = o < .02;
        put(k + "v", hidden ? "h" : "v", () => { n.style.visibility = hidden ? "hidden" : "" });
        if (hidden) continue;
        n.style.transform = `translate3d(${(x * W / 100).toFixed(1)}px,${(y * H / 100).toFixed(1)}px,0) translate(-50%,-50%) scale(${s.toFixed(3)})`;
        const bl = Math.min(8, Math.round(b / 2) * 2); /* Huy 10/12 "giảm lag": nhoè bước 2px, tối đa 8px — ít lần vẽ lại lớp nhoè */ put(k + "b", String(bl), () => { n.style.filter = bl ? `blur(${bl}px)` : "none" });
        const op = o.toFixed(2); put(k + "o", op, () => { n.style.opacity = op });
      }
      /* Logo 3D nhìn thẳng (Huy 11/12, ref WWDC): vệt sáng lớn quét ngang mặt kính suốt cảnh logo (ease in-out) — tua video render theo tiến độ cảnh. */
      if (spin && t < 4.3) {
        const p = Math.min(1, Math.max(0, (t - LOGO_SPIN[0]) / (LOGO_SPIN[1] - LOGO_SPIN[0]))), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, a = (360 * e).toFixed(1); /* Huy "quý tộc": quay chậm vào–ra (ease in-out), không quay đều máy móc */
        put("spin", a, () => {});
      }
      /* Hai thẻ (Tài khoản chính · Sinh lời) xoay trên một trục ngang như màn Thẻ hội viên (/vinclub-home/member-card-flip): mỗi thẻ là một mặt
         tiếp tuyến của hình trụ bán kính R, cách nhau 360°/số thẻ; tới mỗi mốc đổi thẻ, trụ quay ROT (ease in-out) đưa thẻ kế tiếp ra trước. */
      if (cyl.length) {
        let step = 0; for (const [k] of CARD_SEQ.slice(1)) { const p = Math.min(1, Math.max(0, (t - (k - ROT)) / ROT)); step += p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2 }
        /* Huy 10/12 "có 2 thẻ nên lật lật ko ổn", "cái thẻ animation ko ok" → chọn "2 thẻ xếp chồng": thẻ sau ló mép trên, sẫm hơn;
           tới lượt đổi, thẻ sau nhô lên khỏi thẻ trước rồi ra trước, thẻ trước lùi xuống ra sau (thứ tự bằng translateZ). Không lật, không trượt ngang. */
        const Hc = flip?.clientHeight ?? 200;
        put("cyl", step.toFixed(3), () => cyl.forEach((n, i) => {
          let d = i - step; d = ((d + 1) % 2 + 2) % 2 - 1;
          const ad = Math.abs(d), arc = Math.sin(Math.PI * ad);
          const y = d > 0 ? -(.14 * ad + .42 * arc) * Hc : (.06 * arc - .14 * ad) * Hc;
          n.style.transform = `translate3d(0,${y.toFixed(1)}px,${(-ad * 60).toFixed(1)}px) scale(${(1 - .08 * ad).toFixed(3)})`;
          n.style.opacity = ""; n.style.visibility = "";
          const shade = n.querySelector<HTMLElement>(".cw-shade"); if (shade) shade.style.opacity = (.5 * ad).toFixed(2);
        }));
      }
      attr("data-phone", t < 5.75 ? "keypad" : t < 6.15 ? "open" : "sheet"); attr("data-tap", t >= 5.35 && t < 5.8 ? "" : null); attr("data-deck", t < 6.55 ? "0" : "1");
      attr("data-chapter", String(chapterAt(t)));
      if (!still && visible) raf = requestAnimationFrame(frame);
    };
    const setVisible = (v: boolean) => {
      if (v === visible || still) return; visible = v;
      if (v) { start += performance.now() - pausedAt; raf = requestAnimationFrame(frame) } else { pausedAt = performance.now(); cancelAnimationFrame(raf) }
    };
    /* Sheet chia sẻ đang mở (data-paused) → dừng cảnh sau sheet, đóng sheet chạy tiếp đúng chỗ (user 04/12 "bug quá check cho mượt"). */
    let inView = true;
    const sync = () => setVisible(inView && !document.hidden && !el.hasAttribute("data-paused"));
    const mo = new MutationObserver(sync); mo.observe(el, { attributes: true, attributeFilter: ["data-paused"] });
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync() }); io.observe(el);
    const onVis = sync; document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); document.removeEventListener("visibilitychange", onVis) };
  }, []);
  return (
    <main ref={root} className="cw" data-full={inHost ? "" : undefined} /* Huy 10/12 "tạm ẩn tab glass bottom, full màn hình đen, có X bên trái bên trên": trong Home không chừa thanh tab (bỏ data-host), X báo Home về Trang chủ */ data-paused={paused ? "" : undefined} aria-labelledby="cw-title" data-phone="keypad" data-chapter="0">
      <div className="cw-frame">
      <div className="cw-stage" aria-hidden>
        {/* user 06/12 "bỏ cái này trong video": bỏ màn Tiện ích cũ (ảnh chụp còn số dư, nút Xem ví) trượt vào từ mép phải */}
        {/* Ổ khoá = ổ khoá kính mở của Smart OTP (user 04/12 "ổ khóa lấy ổ khóa của soTP"). */}
        {/* Điện thoại: Tiện ích → bấm "Xem ví" → Ví của tôi (Tài khoản chính) trượt lên → cuộn tới Giao dịch gần đây. Ảnh chụp từ chính prototype. */}
        {/* Huy 10/12 "sai bét rồi cái logo", "làm đơn giản thôi", "cái logo 3D đâu … phải lấy 3D": logo V VinPay dựng 3D thật (đùn vector, kính champagne, three.js) lơ lửng, xoay quanh trục đứng. */}
        <div className="cw-t cw-logo" data-track="logo"><span className="cw-tspin">{/* Huy 11/12 "không phải cái gốc của tao" → "logo 3D trực diện, ánh sáng chạy qua, giống 100% logo gốc" (ref WWDC): render Blender Cycles từ chính file 3D gốc logo kính (vsp-design-os champagne-3d/app-icon-v9-glass/vinpay.blend), góc nhìn gốc, chỉ dời 2 tấm phản sáng trắng quét trái → phải (48 khung) */}{/* Huy 15/12 "sai logo", "đổi logo luôn": logo VinPay đã chốt (bộ 2026, dấu V lượn vàng) thay bản render V kính cũ; ánh sáng quét giữ nhịp cũ. */}<img className="cw-logo3d" src={VINPAY_CARD_GLASS_MARK} alt="" aria-hidden="true" />{/* Huy 15/12 "logo glass mà mày có file rồi": dấu V kính vàng (cắt từ icon app 2026) */}</span></div>
        <div className="cw-t cw-phone" data-track="phone">
          {/* Quầng hologram phía sau máy (user 04/12 "hologram phía sau ko phải border"). */}
          <i className="cw-holo" />
          <span className="cw-device">
          <img className="cw-scr" src={OBJ_SCR("screen-utilities")} alt="" />
          {/* Chồng thẻ ở màn Tiện ích phủ bằng thẻ VinPay mới cho đồng bộ với cảnh thẻ xoay (user 04/12 "card trong animation UI chưa đồng bộ"). */}
          {/* Giống UI Tiện ích thật: mỗi thẻ vẫn có tên + số tiền đang ẩn (user 04/12 "thẻ ở UI tiện ích vẫn có số tiền ẩn"). */}
          <span className="cw-ustack">{(["earn", "main"] as const).map(n => <UiCard key={n} n={n} />)}{/* Huy 11/12 "bỏ cái thẻ VPoint": chồng thẻ chỉ còn Sinh lời · Tài khoản chính */}</span>
          <span className="cw-sheet">{["screen-wallet", "screen-wallet-earn"].map((n, i) => <img key={n} className="cw-scr" data-deck={i} src={OBJ_SCR(n)} alt="" />)}</span>
          {/* Huy 10/12 "trong ví của tôi khi click vào sao UI này khác UI bên sinh lời": dải thẻ trong màn Ví của tôi = chính thẻ thật của màn đó (chụp từ wallet-deck, số dư ẩn), không phủ thẻ VINPAY của cảnh xoay. */}
          <span className="cw-deck"><span className="cw-deck-track">{["main", "earn"].map(n => <img key={n} src={WD_CARD(n)} alt="" />)}</span></span>
          <i className="cw-tap" />
          </span>
        </div>
        <div className="cw-t cw-big" data-track="big"><span className="cw-flip">{BIG.map((f, i) => <span key={f} className="cw-slab" data-c={i} data-card={f}><img className="cw-visa" src={VP_CARD(f)} alt="" /><i className="cw-shade" />{f === "earn" && <span className="cw-rate" /* Huy 10/12 "sinh lời thêm badge 5.7%" */>Lên đến {MAX_EARN_RATE}%/năm</span>}<i className="cw-rim" data-e="top" /><i className="cw-rim" data-e="bottom" /></span>)}</span></div>
      </div>
      {inHost && <IconButton icon="close" tone="white" className="cw-close" /* Huy 10/12 "X đơn giản ko cần border" */ label="Đóng" onClick={() => window.parent.postMessage({ type: "vsp-welcome-close" }, window.location.origin)} />}
      <div className="cw-foot" data-theme="dark">
        {/* Ba chương chồng cùng một ô (không nhảy bố cục); chương đang kể hiện, còn lại mờ đi. Trình đọc màn hình đọc lời mời cuối. */}
        <h1 id="cw-title" className="cw-title" aria-label={CHAPTERS[2].title}>{CHAPTERS.map((c, i) => <span key={i} data-ch={i} aria-hidden>{c.title}</span>)}</h1>
        <p className="cw-sub" aria-hidden>{CHAPTERS.map((c, i) => <span key={i} data-ch={i}>{c.sub}</span>)}</p>
        {/* user 04/12 "màu vàng": nút chính vàng thương hiệu VinPay (Button primary mặc định), tia laser chạy quanh viền. */}
        <span className="cw-cta-wrap"><Button className="cw-cta" variant="primary" size="48" onClick={onStart}>Kích hoạt ngay</Button></span>
      </div>
      </div>
    </main>
  );
}
