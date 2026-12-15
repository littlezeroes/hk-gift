"use client"
/* user 01/12 "mấy cái entrypoint khi click vào làm giống figma, chỉ dùng DLS của mình" — Figma VCL 1rS77miyXSu0uIkCgZThX3,
   trang ⭐️ Mini App ⭐️: khung chung (25273:77183 "Mini app" + "Xin quyền"), Ô tô (27777:22684), Xe máy (28020:47168),
   Sắp ra mắt (Mini app · "Nền tảng Mini App sắp ra mắt"). Ảnh: ảnh có sẵn trong repo / Codex gen — không dùng hình Figma. */
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { MoreHorizontalIcon, CallIcon, UserIcon, SmartPhone01Icon, Mail01Icon, Location01Icon, Notification03Icon, Camera01Icon, Mic01Icon, CoinsDollarIcon, CrownIcon, InformationCircleIcon, Shield01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { Text } from "@vsp/design-system/components/base/text/text"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Dropdown } from "@vsp/design-system/components/composite/dropdown/dropdown"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { VinWondersMiniApp } from "./miniapp-vinwonders"
import { VinFastCarMiniApp } from "./miniapp-vinfast-car"
import { VinEarnMiniApp } from "./miniapp-vinearn"
import { SERVICE_VISUAL_ROOT } from "@vsp/design-system/components/composite/service-artwork/service-visual"
import { SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { PROJECTS, REGIONS, hasTour } from "@vinclub-app/sa-ban/data"
import { Header } from "@vsp/design-system/components/composite/header/header"
import "./miniapp.css"

export type MiniAppId = "vinfast-car" | "vinfast-bike" | "vinwonders" | "vinhomes" | "vinearn" | "soon"
type Perm = { id: string; label: string; icon: typeof UserIcon }
const PERMS: Perm[] = [
  { id: "profile", label: "Tên và ảnh đại diện", icon: UserIcon }, { id: "phone", label: "Số điện thoại", icon: SmartPhone01Icon },
  { id: "email", label: "Email", icon: Mail01Icon }, { id: "vpoint", label: "Thông tin VPoint", icon: CoinsDollarIcon },
  { id: "tier", label: "Hạng thành viên", icon: CrownIcon }, { id: "location", label: "Vị trí", icon: Location01Icon },
  { id: "notify", label: "Gửi thông báo", icon: Notification03Icon }, { id: "camera", label: "Máy ảnh", icon: Camera01Icon }, { id: "mic", label: "Micro", icon: Mic01Icon },
]
const APPS: Record<MiniAppId, { name: string; partner: string; logo: string; about: string; asks: string[]; icon?: string }> = {
  "vinfast-car": { name: "VinFast Ô tô", partner: "VinFast", logo: "/vinclub/dls/brand-vinfast.png", about: "Khám phá các dòng ô tô điện VinFast, đăng ký tư vấn và lái thử ngay trên VinClub.", asks: ["profile", "phone"], icon: "/shopping/codex-2412/car-vf3.webp" },
  "vinfast-bike": { name: "VinFast Xe máy", partner: "VinFast", logo: "/vinclub/dls/brand-vinfast.png", about: "Khám phá các dòng xe máy điện VinFast, đăng ký tư vấn và lái thử ngay trên VinClub.", asks: ["profile", "phone"], icon: "/shopping/codex-2412/bike.webp?v=0112d" },
  vinwonders: { name: "VinWonders", partner: "VinWonders", logo: "/vinclub-vouchers/logos-cut/vinwonders.png", about: "Mua vé vui chơi VinWonders trên toàn quốc, nhận vé điện tử ngay trên VinClub.", asks: ["profile", "phone"], icon: `${SERVICE_VISUAL_ROOT}/experience.webp` },
  vinhomes: { name: "Vinhomes", partner: "Vinhomes", logo: "/vinclub/dls/brand-vinhomes.png", about: "Cập nhật thông tin và đặc quyền dự án Vinhomes dành cho thành viên VinClub, đăng ký tư vấn mua nhà.", asks: ["profile", "phone"], icon: `${SERVICE_VISUAL_ROOT}/home.webp` },
  /* Huy 07/12 (O2O BĐS): tiền đặt chỗ mua nhà sinh lời, khách quản lý trong mini app VinEarn */
  vinearn: { name: "VinEarn", partner: "VinPay", logo: `${SERVICE_VISUAL_ROOT}/saving-service.webp`, about: "Quản lý các khoản tiền đang sinh lời, gồm tiền đăng ký mua nhà, ngay trên VinClub.", asks: ["profile"], icon: `${SERVICE_VISUAL_ROOT}/saving-service.webp` },
  soon: { name: "Mini App", partner: "VinClub", logo: "/vinclub/dls/brand-vinfast.png", about: "", asks: [] },
}
const CARS = [["vf9", "VF 9"], ["vf8", "VF 8"], ["vf7", "VF 7"], ["vf6", "VF 6"], ["vf5", "VF 5"], ["vf3", "VF 3"], ["ec-van", "EC Van"]] as const
/* Figma "Mini App / 1.1 Xe máy" (28020:47168): 14 mẫu, banner riêng */
const BIKES = [["theon-s", "Theon S"], ["vento-s", "Vento S"], ["vento-neo", "Vento Neo"], ["feliz-s", "Feliz S"], ["feliz-neo", "Feliz Neo"], ["klara-s2", "Klara S2"], ["klara-neo", "Klara Neo"], ["motio", "Motio"], ["evo-200", "Evo 200"], ["evo-neo", "Evo Neo"], ["evo-200-lite", "Evo 200 Lite"], ["evo-lite-neo", "Evo Lite Neo"], ["evo-grand", "Evo Grand"], ["evo-grand-lite", "Evo Grand Lite"]] as const
const grantedKey = (app: MiniAppId) => `vinclub:miniapp:granted:${app}`

/* user 02/12 "loading giữa 2 ứng dụng" theo mvu2501/loading-demo (HANDOFF.md):
   Loading 1 do VinClub hiện (nền mờ dần vào, icon bay từ ô dịch vụ ra giữa, chữ trồi lên) đến khi mini app vẽ được frame đầu;
   Loading 2 do mini app hiện, giữ nguyên bố cục (không bay): thanh chạy 64×3 + vệt sáng lướt trên icon, đến khi tải xong dữ liệu.
   Bố cục chung: cột giữa, gap 20, đáy 40 · icon 128 · tên 20/700 · rãnh 64×3, −4. Huy 05/12: bỏ "Đang mở dịch vụ…", thanh chạy hiện cả hai giai đoạn. */
export const LOAD_1_MS = 600, LOAD_2_MS = 900 /* user 05/12 "animation chậm quá": tổng 2,5s → 1,5s */
export type LaunchOrigin = { x: number; y: number; size: number }
export const miniAppLaunchMeta = (app: MiniAppId) => ({ name: APPS[app].name, icon: APPS[app].icon ?? APPS[app].logo })
export function MiniAppLoading({ name, icon, stage, origin }: { name: string; icon: string; stage: 1 | 2; origin?: LaunchOrigin | null }) {
  const img = React.useRef<HTMLImageElement>(null)
  React.useEffect(() => {
    const el = img.current
    if (stage !== 1 || !el || !el.animate) return
    const go = () => {
      el.style.opacity = ""
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
      if (origin && !reduce) {
        const r = el.getBoundingClientRect(), k = origin.size / (r.width * 0.82)
        el.animate([{ transform: `translate(${origin.x - (r.left + r.width / 2)}px,${origin.y - (r.top + r.height / 2)}px) scale(${k})` }, { transform: "none" }], { duration: 360, easing: "cubic-bezier(.25,.8,.25,1)" })
      }
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" })
    }
    if (el.complete && el.naturalWidth) go(); else { el.style.opacity = "0"; el.addEventListener("load", go, { once: true }) }
  }, [stage, origin])
  return <div className="sm-launch" data-stage={stage} role="status" aria-label={`Đang mở ${name}`}>
    <div className="sm-launch-ico"><img ref={img} src={icon} alt="" />{stage === 2 && <span className="sm-launch-shine" style={{ WebkitMaskImage: `url("${icon}")`, maskImage: `url("${icon}")` }} aria-hidden />}</div>
    <div className="sm-launch-txt"><Text variant="titleM" className="sm-launch-name">{name}</Text></div>
    <div className="sm-launch-track" aria-hidden><span className="sm-launch-bar"><i /></span></div>
  </div>
}

function Ico({ icon, size = 24 }: { icon: typeof UserIcon; size?: number }) { return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} /> }

/** Figma "Mini app": Loading → lần đầu "Cho phép truy cập thông tin" → nội dung; cụm [··· | ✕] → Thông tin mini app → Quản lý quyền truy cập. */
export function MiniApp({ app, onExit, onTestDrive }: { app: MiniAppId; onExit: () => void; onTestDrive?: () => void }) {
  const meta = APPS[app]
  /* ảnh chụp chart flow (trình duyệt tự động) → vào thẳng nội dung mini app */
  /* Huy 07/12: Design Engine mở thẳng một màn trong mini app Ô tô (?vf=deposit|order|deliver) → bỏ qua loading + xin quyền */
  const [veStart] = React.useState(() => app === "vinearn" && typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("ve") ?? undefined : undefined)
  const [vfStart] = React.useState(() => app === "vinfast-car" && typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("vf") ?? undefined : undefined)
  const [phase, setPhase] = React.useState<"loading" | "ask" | "ready">(app === "soon" || vfStart || (typeof navigator !== "undefined" && navigator.webdriver) ? "ready" : "loading")
  const [consent, setConsent] = React.useState(false)
  const [info, setInfo] = React.useState(false), [manage, setManage] = React.useState(false), [toast, setToast] = React.useState("")
  const [grants, setGrants] = React.useState<Record<string, boolean>>(() => Object.fromEntries(meta.asks.map(id => [id, true])))
  const [draft, setDraft] = React.useState(grants)
  React.useEffect(() => {
    if (app === "soon" || vfStart || navigator.webdriver) return
    /* Loading 2 (mini app): giữ bố cục Loading 1 của VinClub, chạy thanh + vệt sáng đến khi tải xong */
    const t = window.setTimeout(() => { let ok = false; try { ok = sessionStorage.getItem(grantedKey(app)) === "1" } catch {} setPhase(ok || app === "vinhomes" || app === "vinearn" || app === "vinfast-car" ? "ready" : "ask") }, LOAD_2_MS) /* Huy 07/12: mini app Mua nhà Vinhomes + VinFast Ô tô bỏ sheet cho phép truy cập */
    return () => window.clearTimeout(t)
  }, [app])
  React.useEffect(() => { if (!toast) return; const t = window.setTimeout(() => setToast(""), 1800); return () => window.clearTimeout(t) }, [toast])
  const allow = () => { try { sessionStorage.setItem(grantedKey(app), "1") } catch {} setPhase("ready") }
  const dirty = JSON.stringify(draft) !== JSON.stringify(grants)

  return <div className="sm-mini" data-app={app} data-phase={phase}>
    {/* Cụm điều khiển mini app (Figma "functional"): ··· thông tin · ✕ đóng */}
    {/* Loading 2 giữ đúng bố cục Loading 1 của VinClub (không có cụm điều khiển) để lúc chuyển không bị giật */}
    {/* user 02/12: mini app Ô tô tạm bỏ cụm [··· | ✕], dùng nút back trong header của nó */}
    {phase !== "loading" && app !== "vinfast-car" && (<div className="sm-mini-capsule">
      {app !== "soon" && <IconButton icon={MoreHorizontalIcon} tone={app === "vinhomes" ? undefined : "white"} label="Thông tin mini app" onClick={() => setInfo(true)} />}
      <IconButton icon="close" tone={app === "vinhomes" ? undefined : "white"} label="Đóng mini app" onClick={onExit} />
    </div>)}
    {phase === "loading" && <MiniAppLoading stage={2} {...miniAppLaunchMeta(app)} />}
    {phase !== "loading" && (app === "vinhomes" ? <HomesApp /> : app === "vinfast-car" ? <VinFastCarMiniApp onExit={onExit} ready={phase === "ready"} start={vfStart} /* user 02/12: mini app Ô tô mới (Xe · Đại lý · Đặt lịch); ready → chạy hiệu ứng vào sau khi đóng màn xin quyền */ /> : app === "vinfast-bike" ? <VehicleApp kind="bike" onTestDrive={onTestDrive} /> : app === "vinwonders" ? <VinWondersMiniApp onExit={onExit} /> : app === "vinearn" ? <VinEarnMiniApp start={veStart} onPick={() => { window.location.href = "/sa-ban?embedded=1&view=buy&step=deposit" }} /> : <SoonApp />)}

    {/* Figma "Xin quyền": sheet Cho phép truy cập thông tin */}
    <BottomSheet open={phase === "ask"} onClose={onExit} height="hug" className="sm-mini-sheet">
      <div className="sm-mini-ask">
        <span className="sm-mini-logo"><img src={meta.logo} alt="" /></span>
        <Text as="h2" variant="titleM">Cho phép truy cập thông tin</Text>
        <Text as="p" variant="bodyS" className="sm-mini-muted">{meta.partner} xin phép truy cập các thông tin sau để hỗ trợ bạn trong quá trình sử dụng.</Text>
        <div className="sm-mini-perm-list">{meta.asks.map(id => { const p = PERMS.find(x => x.id === id)!; return <ItemListItem key={id} prefix={<Ico icon={p.icon} />} prefixType="icon" label={p.label} suffix={<Toggle checked={!!grants[id]} onChange={v => { setGrants(g => ({ ...g, [id]: v })); setDraft(g => ({ ...g, [id]: v })) }} aria-label={p.label} />} /> })}</div>
        <label className="sm-mini-consent"><Checkbox checked={consent} onChange={setConsent} aria-label="Đồng ý điều khoản" /><Text variant="bodyS">Tôi đồng ý với Điều khoản dịch vụ, Chính sách bảo vệ dữ liệu cá nhân (DLCN) của VinClub và chấp thuận để VinClub xử lý DLCN của tôi theo quy định.</Text></label>
        <div className="sm-mini-actions"><Button variant="secondary" size="48" onClick={onExit}>Từ chối</Button><Button size="48" disabled={!consent} onClick={allow}>Cho phép</Button></div>
      </div>
    </BottomSheet>

    {/* Figma "Mini App / 1.1 Mini App Info" */}
    <BottomSheet open={info} onClose={() => setInfo(false)} height="hug" className="sm-mini-sheet">
      <div className="sm-mini-info">
        <div className="sm-mini-info-head"><span className="sm-mini-logo"><img src={meta.logo} alt="" /></span><span><Text as="h2" variant="titleS">{meta.name}</Text><Text variant="bodyS" className="sm-mini-muted">Đối tác {meta.partner}</Text></span></div>
        <Text as="p" variant="bodyS" className="sm-mini-muted">{meta.about}</Text>
        <ItemListItem prefix={<Ico icon={Shield01Icon} />} prefixType="icon" label="Quản lý quyền truy cập" showChevron divider onPress={() => { setDraft(grants); setInfo(false); setManage(true) }} />
        <ItemListItem prefix={<Ico icon={InformationCircleIcon} />} prefixType="icon" label="Thông tin thêm về ứng dụng" showChevron onPress={() => setToast("Phiên bản 1.0 · cung cấp bởi " + meta.partner)} />
      </div>
    </BottomSheet>

    {/* Figma "Mini App / 1.1 Permission Management": Cập nhật chỉ bật khi có thay đổi → toast "Cập nhật thành công" */}
    <BottomSheet open={manage} onClose={() => setManage(false)} height="hug" className="sm-mini-sheet" title="Quản lý quyền truy cập">
      <div className="sm-mini-manage">
        <Text as="p" variant="bodyS" className="sm-mini-muted">{meta.partner} xin phép truy cập các thông tin sau để hỗ trợ bạn trong quá trình sử dụng.</Text>
        <div className="sm-mini-perm-list">{PERMS.map(p => <ItemListItem key={p.id} prefix={<Ico icon={p.icon} />} prefixType="icon" label={p.label} suffix={<Toggle checked={!!draft[p.id]} onChange={v => setDraft(d => ({ ...d, [p.id]: v }))} aria-label={p.label} />} />)}</div>
        <Button size="48" disabled={!dirty} onClick={() => { setGrants(draft); setManage(false); setToast("Cập nhật thành công") }}>Cập nhật</Button>
      </div>
    </BottomSheet>
    {toast && <div className="sm-mini-toast" role="status"><Ico icon={CheckmarkCircle02Icon} size={20} />{toast}</div>}
  </div>
}

/** Figma "Mini App / 1.1 Oto" + "Xe máy": banner Lái thử · lưới 2 cột mẫu xe · đáy [Liên hệ] [Tư vấn – Lái thử]; Liên hệ → sheet → Gửi yêu cầu thành công. */
function VehicleApp({ kind, onTestDrive }: { kind: "car" | "bike"; onTestDrive?: () => void }) {
  const list: readonly (readonly [string, string])[] = kind === "car" ? CARS : BIKES
  const [contact, setContact] = React.useState(false), [agree, setAgree] = React.useState(false), [sent, setSent] = React.useState(false)
  /* user 01/12 "ruột khi click vào icon cần giống cũ" (board VinClub App Audit · Mua xe máy / Mua xe ô tô):
     bấm ảnh xe → trang V-App; nút "Tư vấn mua xe" → form tư vấn (banner, Dòng xe quan tâm, Địa chỉ nhận xe, Thời điểm mua) → Gửi thông tin */
  const [view, setView] = React.useState<"list" | "consult" | "vapp">("list")
  const [model, setModel] = React.useState(""), [place, setPlace] = React.useState(""), [when, setWhen] = React.useState(""), [formAgree, setFormAgree] = React.useState(false)
  const banner = kind === "car" ? "/shopping/curated/drive-photo-v2.webp" : "/shopping/vinfast/bike-banner.webp"
  if (view === "vapp") return <div className="sm-mini-page">
    <div className="sm-mini-page-head"><IconButton icon="back" label="Quay lại" onClick={() => setView("list")} /></div>
    <div className="sm-mini-vapp"><span className="sm-mini-vapp-logo" aria-hidden><Text variant="titleL">V</Text></span><Text variant="titleS">V-App</Text>
      <Text as="p" variant="bodyS" className="sm-mini-muted">Xem chi tiết và đặt mua xe VinFast trên ứng dụng V-App.</Text></div>
    <div className="sm-mini-footer"><Button size="48" onClick={() => setView("list")}>Tải V-App trên App Store</Button></div>
  </div>
  if (view === "consult") {
    const ready = !!model && !!place && !!when && formAgree
    return <div className="sm-mini-page">
      <div className="sm-mini-page-head"><IconButton icon="back" label="Quay lại" onClick={() => setView("list")} /></div>
      <div className="sm-mini-form">
        <img className="sm-mini-form-banner" src={banner} alt="" />
        <Text as="h1" variant="titleM">{kind === "car" ? "Tư vấn mua xe Ô tô điện VinFast" : "Tư vấn mua xe máy điện VinFast"}</Text>
        {kind === "car"
          ? <fieldset className="sm-mini-radios"><legend><Text variant="titleXs">Dòng xe quan tâm *</Text></legend>{list.map(([id, name]) => <label key={id} className="sm-mini-radio"><Radio checked={model === name} onChange={() => setModel(name)} aria-label={name} /><Text variant="bodyS">{name}</Text></label>)}</fieldset>
          : <Dropdown label="Dòng xe quan tâm *" placeholder="Chọn" value={model} onChange={setModel} options={list.map(([, name]) => ({ label: name, value: name }))} />}
        <Dropdown label="Địa chỉ nhận xe *" placeholder="Chọn" value={place} onChange={setPlace} options={["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Cần Thơ"].map(x => ({ label: x, value: x }))} />
        <Dropdown label={kind === "car" ? "Thời điểm muốn mua xe *" : "Thời điểm muốn mua xe *"} placeholder="Chọn" value={when} onChange={setWhen} options={["Trong 1 tháng", "1 – 3 tháng", "Trên 3 tháng"].map(x => ({ label: x, value: x }))} />
        <label className="sm-mini-consent"><Checkbox checked={formAgree} onChange={setFormAgree} aria-label="Đồng ý chia sẻ thông tin" /><Text variant="bodyXs">Tôi đồng ý với Điều khoản dịch vụ, Chính sách bảo vệ dữ liệu cá nhân (DLCN) của VinClub và chấp thuận để VinClub xử lý DLCN của tôi theo quy định.</Text></label>
      </div>
      <div className="sm-mini-footer"><Button size="48" disabled={!ready} onClick={() => { setView("list"); setContact(true); setSent(true) }}>Gửi thông tin</Button></div>
    </div>
  }
  return <>
    <div className="sm-mini-banner"><img src={banner} alt={kind === "car" ? "Lái thử xe VinFast tại nhà" : "Xe máy điện VinFast"} /><span className="sm-mini-dots" aria-hidden><i data-on /><i /><i /><i /><i /></span></div>
    <div className="sm-mini-body">
      <div className="sm-mini-grid">{list.map(([id, name]) => <button type="button" key={id} className="sm-mini-model" onClick={() => setView("vapp")}>
        <Text variant="titleS">{name}</Text><Text variant="bodyXs" className="sm-mini-muted">VinFast</Text>
        <img src={`/shopping/vinfast/${id}.webp`} alt="" loading="lazy" />
      </button>)}</div>
    </div>
    <div className="sm-mini-footer"><Button variant="secondary" size="48" leftIcon={<Ico icon={CallIcon} size={20} />} onClick={() => { setAgree(false); setSent(false); setContact(true) }}>Liên hệ</Button><Button size="48" onClick={() => { setModel(""); setPlace(""); setWhen(""); setFormAgree(false); setView("consult") }}>Tư vấn mua xe</Button></div>

    <BottomSheet open={contact && !sent} onClose={() => setContact(false)} height="hug" className="sm-mini-sheet" title="Liên hệ với VinFast" closeIcon="x">
      <div className="sm-mini-contact">
        <Text as="p" variant="bodyS" className="sm-mini-muted">Cảm ơn bạn đã quan tâm đến {kind === "car" ? "Ô tô" : "Xe máy"} VinFast. Vui lòng chọn hình thức liên hệ bên dưới:</Text>
        <div className="sm-mini-card sm-mini-card-row"><span><Text variant="titleXs">Dịch vụ khách hàng</Text><Text variant="bodyXs" className="sm-mini-muted">1900 23 23 89 (phím 1)</Text></span><Button size="32" onClick={() => { window.location.href = "tel:1900232389" }}>Gọi ngay</Button></div>
        <div className="sm-mini-card"><Text variant="titleXs">Liên hệ lại tôi</Text><Text variant="bodyXs" className="sm-mini-muted">VinFast sẽ liên hệ bạn qua số điện thoại hoặc email đã đăng ký với VinClub.</Text>
          <label className="sm-mini-consent"><Checkbox checked={agree} onChange={setAgree} aria-label="Đồng ý chia sẻ thông tin" /><Text variant="bodyXs">Tôi đồng ý với Điều khoản dịch vụ, Chính sách bảo vệ dữ liệu cá nhân (DLCN) của VinClub và chấp thuận để VinClub xử lý DLCN của tôi theo quy định.</Text></label>
          <div className="sm-mini-card-end"><Button size="32" disabled={!agree} onClick={() => setSent(true)}>Gửi yêu cầu</Button></div>
        </div>
      </div>
    </BottomSheet>
    <BottomSheet open={contact && sent} onClose={() => setContact(false)} height="hug" className="sm-mini-sheet">
      <div className="sm-mini-done"><span className="sm-mini-done-icon"><Ico icon={CheckmarkCircle02Icon} size={40} /></span><Text as="h2" variant="titleM">Gửi yêu cầu thành công</Text><Text as="p" variant="bodyS" className="sm-mini-muted">Nhân viên VinFast sẽ liên hệ lại bạn trong thời gian sớm nhất.</Text><Button size="48" onClick={() => setContact(false)}>Hoàn thành</Button></div>
    </BottomSheet>
  </>
}

/* user 01/12 "ruột giống cũ" — board VinClub App Audit · "Mua BĐS sơ cấp": lưới ảnh dự án; Liên hệ với Vinhomes (hotline + Liên hệ lại tôi);
   "Tư vấn mua nhà" → form cập nhật thông tin dự án; bấm ảnh dự án → trang thông tin & đặc quyền dự án có form. */
const HOMES = [["green-paradise", "Vinhomes Green Paradise"], ["ocean-park-3", "Vinhomes Ocean Park 3"], ["royal-island", "Vinhomes Royal Island"], ["ha-long-xanh", "Vinhomes Global Gate Hạ Long"], ["wonder-city", "Vinhomes Wonder City"], ["grand-park", "Vinhomes Grand Park"], ["smart-city", "Vinhomes Smart City"], ["ocean-park-2", "Vinhomes Ocean Park 2"]] as const
const HOME_PERKS = ["Cập nhật sớm những thông tin quan trọng về dự án, chính sách bán hàng ngay từ giai đoạn đầu", "Nhận tư vấn 1:1 cùng chuyên gia Vinhomes Market, xây dựng chiến lược đầu tư phù hợp với khả năng tài chính và mục tiêu riêng", "Khám phá các đặc quyền dành riêng cho thành viên VinClub cùng những cơ hội sở hữu căn tinh tuyển, chọn lọc"]
/* Ocean Park 3 có sa bàn ảo và mua căn trên VinClub (O2O, Tờ trình PL1): bấm vào dự án là vào sa bàn; dự án khác vẫn là form tư vấn. */
function HomesApp() {
  const [q, setQ] = React.useState(""), [region, setRegion] = React.useState<string>("all")
  const list = PROJECTS.filter(p => p.cover && (region === "all" || p.region === region) && (!q.trim() || `${p.name} ${p.location} ${p.tagline ?? ""}`.toLowerCase().includes(q.trim().toLowerCase())))
  const [contact, setContact] = React.useState(false), [agree, setAgree] = React.useState(false), [sent, setSent] = React.useState(false)
  const [view, setView] = React.useState<{ kind: "list" } | { kind: "form"; project?: string }>({ kind: "list" })
  const [pick, setPick] = React.useState(""), [formAgree, setFormAgree] = React.useState(false)
  const open = (project?: string) => { setPick(project ?? ""); setFormAgree(false); setView({ kind: "form", project }) }
  if (view.kind === "form") {
    const project = view.project, cover = project ? `/sa-ban/projects/${HOMES.find(h => h[1] === project)?.[0]}.webp` : "/sa-ban/projects/ocean-park-3.webp"
    return <div className="sm-mini-page">
      <div className="sm-mini-page-head"><IconButton icon="back" label="Quay lại" onClick={() => setView({ kind: "list" })} /></div>
      <div className="sm-mini-form">
        <img className="sm-mini-form-banner" src={cover} alt="" />
        <Text as="h1" variant="titleM">{project ? `${project}: Cập nhật thông tin và đặc quyền dành cho thành viên VinClub` : "Cập nhật thông tin mới nhất các dự án Vinhomes dành cho thành viên VinClub"}</Text>
        <Text as="p" variant="bodyS" className="sm-mini-muted">Nhận thông tin tư vấn nhanh và chính sách từ Chủ đầu tư Vinhomes:</Text>
        <ul className="sm-mini-perks">{HOME_PERKS.map(x => <li key={x}><Text variant="bodyS">{x}</Text></li>)}</ul>
        {!project && <Dropdown label="Quý thành viên đang quan tâm đến dự án nào? *" placeholder="Chọn" value={pick} onChange={setPick} options={HOMES.map(([, n]) => ({ label: n, value: n }))} />}
        <label className="sm-mini-consent"><Checkbox checked={formAgree} onChange={setFormAgree} aria-label="Đồng ý chia sẻ thông tin" /><Text variant="bodyXs">Tôi đồng ý với Điều khoản dịch vụ, Chính sách bảo vệ dữ liệu cá nhân (DLCN) của VinClub và chấp thuận để VinClub xử lý DLCN của tôi theo quy định pháp luật về bảo vệ DLCN.</Text></label>
        <Text variant="bodyXs" className="sm-mini-muted sm-mini-copyright">Bản quyền © 2026 thuộc về Tập đoàn Vingroup.</Text>
      </div>
      <div className="sm-mini-footer"><Button size="48" disabled={!formAgree || !pick} onClick={() => { setView({ kind: "list" }); setContact(true); setSent(true) }}>Gửi thông tin</Button></div>
    </div>
  }
  /* Huy 07/12 "design theo kiểu Airbnb": tìm kiếm, lọc theo miền, thẻ ảnh lớn bo tròn + tên, nơi, quy mô. Dữ liệu dự án lấy từ sa bàn. */
  return <div className="sm-mini-page">
    {/* Huy 07/12 "bar có đủ status bar, kiểu mini app": thanh trạng thái DS, hàng tên mini app ngang cụm [··· | ✕], tìm kiếm bên dưới */}
    <Header hostTypography showNavigationBar={false} background className="shrink-0" />
    <div className="vh-title"><Text variant="titleM">Vinhomes</Text></div>
    <div className="vh-top"><SearchBar value={q} onChange={setQ} onClear={() => setQ("")} placeholder="Tìm dự án, khu vực" aria-label="Tìm dự án Vinhomes" /></div>
    <div className="vh-chips" role="group" aria-label="Lọc theo miền">{REGIONS.map(r => <Chip key={r.id} size="sm" selected={region === r.id} onClick={() => setRegion(r.id)}>{r.label}</Chip>)}</div>
    <div className="vh-list">{list.length ? list.map(p => <button type="button" key={p.id} className="vh-card" onClick={() => p.id === "ocean-park-3" ? void (window.location.href = "/sa-ban?embedded=1&view=buy&step=list") : open(p.name)}>
      <span className="vh-photo"><ImageFrame src={p.cover} alt="" ratio="wide" />{hasTour(p) && <Badge variant="default" className="vh-badge">Sa bàn ảo</Badge>}</span>
      <span className="vh-text"><Text variant="titleS">{p.name}</Text><Text variant="bodyS" color="foregroundSecondary">{[p.location, p.area !== "Đang cập nhật" ? p.area : ""].filter(Boolean).join(" · ")}</Text></span>
    </button>) : <Text variant="bodyM" color="foregroundSecondary" className="vh-empty">Không có dự án phù hợp</Text>}</div>
    <BottomSheet open={contact && !sent} onClose={() => setContact(false)} height="hug" className="sm-mini-sheet" title="Liên hệ với Vinhomes" closeIcon="x">
      <div className="sm-mini-contact">
        <Text as="p" variant="bodyS" className="sm-mini-muted">Cảm ơn bạn đã quan tâm đến Bất động sản Vinhomes</Text>
        <div className="sm-mini-card sm-mini-card-row"><span><Text variant="titleXs">Dịch vụ khách hàng</Text><Text variant="bodyXs" className="sm-mini-muted">1900 999 823</Text></span><Button size="32" onClick={() => { window.location.href = "tel:1900999823" }}>Gọi ngay</Button></div>
        <div className="sm-mini-card"><Text variant="titleXs">Liên hệ lại tôi</Text><Text variant="bodyXs" className="sm-mini-muted">Vinhomes sẽ liên hệ bạn qua số điện thoại hoặc email đã đăng ký với VinClub.</Text>
          <label className="sm-mini-consent"><Checkbox checked={agree} onChange={setAgree} aria-label="Đồng ý chia sẻ thông tin" /><Text variant="bodyXs">Tôi đồng ý với Điều khoản dịch vụ, Chính sách bảo vệ dữ liệu cá nhân (DLCN) của VinClub và chấp thuận để VinClub xử lý DLCN của tôi theo quy định pháp luật về bảo vệ DLCN.</Text></label>
          <div className="sm-mini-card-end"><Button size="32" disabled={!agree} onClick={() => setSent(true)}>Gửi yêu cầu</Button></div>
        </div>
      </div>
    </BottomSheet>
    <BottomSheet open={contact && sent} onClose={() => setContact(false)} height="hug" className="sm-mini-sheet">
      <div className="sm-mini-done"><span className="sm-mini-done-icon"><Ico icon={CheckmarkCircle02Icon} size={40} /></span><Text as="h2" variant="titleM">Gửi yêu cầu thành công</Text><Text as="p" variant="bodyS" className="sm-mini-muted">Chuyên viên Vinhomes sẽ liên hệ với bạn trong thời gian sớm nhất.</Text></div>
    </BottomSheet>
  </div>
}

/** Figma "Mini app" · Sắp ra mắt: "Nền tảng Mini App sắp ra mắt trên ứng dụng VinClub". */
function SoonApp() {
  return <div className="sm-mini-soon">
    <Text variant="captionM" className="sm-mini-muted">Sắp ra mắt</Text>
    <Text as="h1" variant="titleM">Nền tảng Mini App sắp ra mắt trên ứng dụng VinClub</Text>
    <Text as="p" variant="bodyS" className="sm-mini-muted">Trải nghiệm đa dịch vụ như thanh toán hoá đơn, đặt xe, mua vé, đặt khách sạn… ngay trên VinClub.</Text>
    <img src="/visual-system/glass-champagne-v3/illustration/wallet.webp" alt="" />
  </div>
}
