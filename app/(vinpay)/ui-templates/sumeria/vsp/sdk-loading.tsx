"use client"

import * as React from "react"

import css from "./sdk-loading.module.css"

/* Huy 15/12 "vào SG phải có 1 màn loading — background trắng, icon ví đã chốt, VinPay, loading chạy ngang ngang màu teal; mở bất kì SDK ví phải như thế".
 * Màn chờ khi Xanh SM mở SDK ví VinPay: nền trắng, icon ví vàng (bộ handoff gsm-icon đã duyệt), chữ VinPay, thanh chạy ngang teal; tự mờ đi khi SDK sẵn sàng.
 * Chỉ brand GSM; bỏ qua khi đang quay lại ví (arrive) để không chặn hiệu ứng vào ví. */
export type SdkFly = { x: number; y: number; size: number; card?: { l: number; t: number; r: number; b: number; radius: string } }
const MARK_SELECTOR = ".lw-card-app-mark"
/* Huy 15/12 "xong nhập vào cái thẻ": vị trí dấu VinPay trên thẻ ví (tâm + cỡ, toạ độ khung nhìn) để dấu ở màn chờ bay vào đúng chỗ */
export function sdkMarkTarget(doc: Document = document): SdkFly | undefined {
  const el = doc.querySelector<HTMLElement>(MARK_SELECTOR); if (!el) return undefined
  const r = el.getBoundingClientRect(); if (!r.width) return undefined
  /* khung thẻ ví đen chứa dấu: nền tối của màn chờ thu lại đúng vào khung này (Huy 15/12 "logo animation vào vẫn ko hợp lý") */
  const cardEl = el.closest<HTMLElement>(".lw-card"), c = cardEl?.getBoundingClientRect()
  const card = c ? { l: c.left, t: c.top, r: c.right, b: c.bottom, radius: getComputedStyle(cardEl!).borderTopLeftRadius } : undefined
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width, card }
}

/* Huy 16/12 "educate user click vào thẻ, sau 3 lần click thì ko hiện lại": đếm số lần bấm thẻ Sinh lời (localStorage);
   đủ EDUCATE_MAX lần thì thôi nâng thẻ + nhãn Xem chi tiết sau màn chờ. Trang /gsm-journey/animations xoá khoá này để xem lại. */
export const EDUCATE_KEY = "vsp-earn-card-clicks"
export const EDUCATE_MAX = 3
const educateClicks = () => { try { return Number(localStorage.getItem(EDUCATE_KEY) ?? 0) || 0 } catch { return 0 } }

export function WalletSdkLoading({ minMs = 1400, initialOn = false }: { minMs?: number; initialOn?: boolean }) {
  const [phase, setPhase] = React.useState<"off" | "on" | "out">(initialOn ? "on" : "off")
  const [fly, setFly] = React.useState<SdkFly>()
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.(".lw .lw-card[data-kind=earn]")) return
      try { localStorage.setItem(EDUCATE_KEY, String(educateClicks() + 1)) } catch {}
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])
  React.useLayoutEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const gsm = q.get("brand") === "gsm" || document.documentElement.dataset.brand === "gsm"
    if (!gsm || q.get("arrive") || q.get("sdkLoading") === "0") { setPhase("off"); return }
    setPhase("on")
    /* Huy 15/12 "màn loading vinpay thì ko cần bottom bar": báo app chủ ẩn thanh tab trong lúc chờ */
    const tell = (on: boolean, target?: SdkFly) => { if (window.parent !== window) window.parent.postMessage({ type: "vsp-sdk-loading", on, target }, location.origin) }
    tell(true)
    let t2 = 0, t3 = 0, idle = 0
    /* Huy 15/12 "xong cái thẻ sinh lời nó nhún lên": dấu đáp xong thì thẻ Sinh lời phía sau nhún một nhịp lò xo.
       Chạy bằng Web Animations trên `translate` để cộng song song với hiệu ứng sáng (gsm-earn-glow) đang có trên thẻ, không đè. */
    const land = () => { if (educateClicks() >= EDUCATE_MAX) return; t3 = window.setTimeout(() => {
      const earn = document.querySelector<HTMLElement>(".lw .lw-card[data-kind=earn]")
      if (!earn || matchMedia("(prefers-reduced-motion: reduce)").matches) return
      /* Huy 15/12 "cái thẻ chưa nhún lên để biết là click dc" → "nhúng yếu quá ko premium": thẻ nâng hẳn lên (lộ rõ nội dung) theo nhịp lò xo,
         giữ một nhịp, vệt sáng lướt ngang thẻ, rồi hạ về êm. Dùng transform vì thẻ mời bật Sinh lời khoá translate (!important). */
      /* Huy 15/12 "lúc đẩy lên có button Kích hoạt ngay hoặc xem chi tiết tùy case": phần thẻ lộ ra khi nâng có một nút —
         chưa bật Sinh lời (thẻ mời, data-invite) = "Kích hoạt ngay", đã bật = "Xem chi tiết". Là nhãn trong chính thẻ (thẻ đã là nút bấm, không lồng thêm nút),
         bấm vào đi đúng hành động của thẻ. */
      const LIFT = 32, /* Huy 15/12 "button nằm xa quá": nút sát ngay dưới dòng lợi suất */ bal = document.querySelector<HTMLElement>(".lw .lw-card[data-kind=balance]")
      const strip = bal ? Math.max(0, bal.getBoundingClientRect().top - earn.getBoundingClientRect().top) : 30
      /* Huy 15/12 "nếu kích hoạt ngay thì ko cần button vì button là primary": chưa bật Sinh lời → nút Kích hoạt Sinh lời nằm ở túi ví (nút chính), thẻ không có nút */
      const invite = earn.hasAttribute("data-invite")
      const cta = document.createElement("span"); cta.className = `${css.earnCta} vp-type-caption-m`; cta.setAttribute("aria-hidden", "")
      cta.textContent = "Xem chi tiết"
      cta.style.setProperty("--sdk-cta-top", `${strip}px`); cta.style.setProperty("--sdk-cta-band", `${LIFT}px`)
      /* Huy 15/12 "alignment text với text": mép phải chữ "Xem chi tiết" = mép phải chữ số dư Sinh lời (đo glyph thật, không tính chevron) */
      /* Huy 15/12 "xem chi tiết nằm xa số quá": ngay dưới số dư (cách 2px), không giữa dải lộ */
      const valueEl = earn.querySelector(".lw-card-row > b, .lw-card-value"), walker = valueEl ? document.createTreeWalker(valueEl, NodeFilter.SHOW_TEXT) : null
      let digits: Node | null = null; while (walker?.nextNode()) if (/\d/.test(walker.currentNode.textContent ?? "")) digits = walker.currentNode
      if (digits) { const r = document.createRange(); r.selectNodeContents(digits); const g = r.getBoundingClientRect(), e = earn.getBoundingClientRect()
        cta.style.right = `${Math.round(e.right - g.right)}px`; cta.style.top = `${Math.round(g.bottom - e.top + 2)}px` }
      const shine = document.createElement("span"); shine.className = css.earnShine; shine.setAttribute("aria-hidden", "")
      shine.appendChild(document.createElement("i")); if (invite) earn.append(shine); else earn.append(cta, shine)
      const base = getComputedStyle(earn).transform, t = (y: number, sc = 1) => `${base === "none" ? "" : base + " "}translateY(${y}px) scale(${sc})`
      const DUR = 4000 /* Huy 15/12 "lâu 1 chút để đọc dc" */
      /* Huy 15/12 "bug cắt nè": .lw-cards overflow:hidden, mép trên chỉ cách thẻ ~10px → nâng 32px bị cắt mất số dư Sinh lời.
         Trong lúc nâng: mở cắt phía trên (clip-path âm ở cạnh trên), các cạnh khác vẫn cắt như cũ; hạ xong trả lại. */
      const deck = earn.closest<HTMLElement>(".lw-cards"), keep = deck ? [deck.style.overflow, deck.style.clipPath] : null
      if (deck) { deck.style.clipPath = `inset(-${LIFT + 16}px 0 0 0 round ${getComputedStyle(deck).borderRadius})`; deck.style.overflow = "visible" }
      window.setTimeout(() => { if (deck && keep) { deck.style.overflow = keep[0]; deck.style.clipPath = keep[1] } }, DUR + 50)
      earn.animate([
        { transform: t(0), easing: "cubic-bezier(.2,.9,.25,1.2)" },
        { transform: t(-LIFT, 1.015), offset: .12, easing: "linear" },
        { transform: t(-LIFT, 1.015), offset: .86, easing: "cubic-bezier(.4,0,.2,1)" },
        { transform: t(0) },
      ], { duration: DUR })
      window.setTimeout(() => { shine.remove(); cta.remove() }, DUR + 50)
    }, FLY_MS + 220) }  /* sau khi lớp chờ tan hẳn (tan bắt đầu ở FLY_MS − 140, dài 320ms) để thấy rõ cú nhún */
    /* Huy 15/12 "animation ko mượt": chỉ bay khi trang ví đã rảnh (sau hydrate, ảnh thẻ đã vẽ) để không tranh luồng chính */
    const go = () => {
      const target = sdkMarkTarget()
      /* app chủ đang che bằng màn chờ của nó → app chủ bay dấu, màn chờ ở đây tắt ngay để thẻ hiện bên dưới */
      let hostCovers = false
      try { hostCovers = window.parent !== window && Boolean(window.parent.document.querySelector("[data-sdk-host]")) } catch {}
      tell(false, target)
      if (target) land() /* Huy 16/12 "mất animation rồi, cái xem chi tiết đâu": bật lại cú nâng thẻ Sinh lời + nhãn Xem chi tiết sau màn chờ */
      if (hostCovers) { setPhase("off"); return }
      if (target) { setFly(target); t2 = window.setTimeout(() => setPhase("off"), FLY_MS + 320) }
      else { setPhase("out"); t2 = window.setTimeout(() => setPhase("off"), 520) }
    }
    const t1 = window.setTimeout(() => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
      if (ric) idle = ric(() => requestAnimationFrame(() => requestAnimationFrame(go)), { timeout: 600 }); else go()
    }, minMs)
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); window.clearTimeout(t3); if (idle) (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(idle); tell(false) }
  }, [minMs])
  if (phase === "off") return null
  return <SdkLoadingView phase={phase} fly={fly} />
}

export const FLY_MS = 700
/* Huy 15/12 "ko premium gì cả" → chọn "Icon lớn + ánh vàng", rồi "hay chơi background xanh đen rồi gold logo ở giữa":
 * nền gần đen ánh teal góc trên trái (như nút quét GSM), dấu VinPay kính vàng 3D (mark-gold-glass, cùng dấu trên thẻ ví; Huy 15/12 "flash qua cái logo glass",
 * "logo glass ko phải 2D hoặc logo app") to ở giữa, quầng vàng thở chậm, vệt sáng lướt. Xong thì nền mờ đi và dấu thu nhỏ bay vào đúng dấu trên thẻ ví
 * (Huy 15/12 "xong nhập vào cái thẻ"). Không spinner, không chữ (Huy 15/12 "bỏ text luôn"). Dùng chung cho app chủ (host: che nền lúc iframe chưa vẽ). */
export function SdkLoadingView({ phase = "on", fly, host }: { phase?: "on" | "out"; fly?: SdkFly; host?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [landed, setLanded] = React.useState(false)
  React.useEffect(() => { setLanded(false); if (!fly) return; const t = window.setTimeout(() => setLanded(true), FLY_MS - 140); return () => window.clearTimeout(t) }, [fly])
  const style = fly && ref.current ? {
    "--sdk-dx": `${fly.x - ref.current.clientWidth / 2}px`,
    "--sdk-dy": `${fly.y - ref.current.clientHeight / 2}px`,
    "--sdk-scale": String(fly.size / ref.current.querySelector<HTMLElement>("[data-mark]")!.offsetWidth),
    ...(fly.card ? { "--sdk-clip": `inset(${fly.card.t}px ${ref.current.clientWidth - fly.card.r}px ${ref.current.clientHeight - fly.card.b}px ${fly.card.l}px round ${fly.card.radius})` } : {}),
  } as React.CSSProperties : undefined
  return <div ref={ref} className={css.root} data-phase={fly ? (landed ? "landed" : "fly") : phase} data-sdk-host={host && phase === "on" ? "" : undefined} style={style} role="status" aria-label="Đang mở VinPay">
    <span className={css.bg} aria-hidden />
    <span className={css.glow} aria-hidden />
    {/* hai lớp: .mark chỉ nhận transform bay (transition), .markIn giữ hiệu ứng hiện lên — chung một lớp thì transform nhảy thẳng tới đích */}
    <span className={css.mark} data-mark aria-hidden>
      <span className={css.markIn}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={css.logo} src="/brand/vinpay-2026/mark-gold-glass.webp" alt="" width={290} height={290} decoding="async" />
        <i className={css.sheen} />
      </span>
    </span>
    {/* Huy 15/12 "có text vinpay bên dưới": logo chữ VinPay bộ 2026 bản trắng dưới dấu (thay lần "bỏ text luôn" ở bản nền trắng); mờ đi khi dấu bay vào thẻ */}
    <span className={css.wordmark} aria-hidden />
  </div>
}
