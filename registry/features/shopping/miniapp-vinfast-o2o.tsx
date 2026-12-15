"use client"
/* Mini app VinFast Ô tô · các màn O2O theo Tờ trình QHSP PL2 (Huy 07/12 "tự thêm, gen hình"):
   bước 1 Bấm thử tính năng trên xe · bước 2 Cá nhân hoá xe · bước 4 Lái thử tận nhà.
   Ảnh do Figma AI tạo (minh hoạ, file "O2O ảnh căn Đảo Ngọc"); màu ngoại thất dùng ảnh xe có sẵn của mini app. Chỉ component DS + token. */
import * as React from "react"
import { createPortal } from "react-dom"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { HomeIndicator } from "@vsp/design-system/components/composite/screen/screen"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { carOf, carImage, paintOf, COLOR_META, type ColorId } from "./vinfast-car-data"
import { TopBar } from "./vinfast-car-chrome"
import { vnd } from "./o2o-pay"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { Cancel01Icon, Car01Icon, InformationCircleIcon, MessageMultiple01Icon, VolumeHighIcon, VolumeMute02Icon } from "@hugeicons/core-free-icons"
import { StatusBar } from "@vsp/design-system/components/composite/header/header"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar"
import "./miniapp-vinfast-o2o.css"

const IMG = "/vinclub-car/o2o"
function Foot({ slot, children }: { slot: HTMLDivElement | null; children: React.ReactNode }) {
  return slot ? createPortal(<FixedBottom placement="payment" className="vf-foot">{children}<HomeIndicator placement="payment" /></FixedBottom>, slot) /* Huy 07/12 "thiếu spacing bottom bar" */ : null
}

/* ───────────── Bước 1 · Bấm thử tính năng: bấm nút, xe phản hồi (ảnh đổi theo) ───────────── */
const FEATURES = [
  { id: "cop", label: "Mở cốp điện", note: "Cốp mở bằng nút trên chìa khoá hoặc đá chân dưới đuôi xe", img: `${IMG}/try-cop.jpg` },
  { id: "den", label: "Bật đèn", note: "Dải đèn LED chạy ngang đầu xe, tự bật khi trời tối", img: `${IMG}/try-den.jpg` },
  { id: "guong", label: "Gập gương", note: "Gương tự gập khi khoá xe", img: `${IMG}/try-guong.jpg` },
  { id: "che-do", label: "Chế độ lái", note: "Chọn Eco, Normal hoặc Sport ngay trên màn hình giữa", img: `${IMG}/try-che-do.jpg` },
] as const
/* Huy 07/12 "chưa giống UI của xem nhà": dựng đúng khuôn màn xem căn của sa bàn (purchase.tsx View) — hàng nút kính trên cùng
   (X · viên thuốc · i · loa), ảnh phủ kín, đáy gradient tối có hàng chip kính vuốt ngang, 2 nút Trò chuyện + hành động chính, gạch home trắng */
export function TryScreen({ carId, onBack, onNext, onChat }: { carId: string; onBack: () => void; onNext: () => void; onChat?: () => void; slot?: HTMLDivElement | null }) {
  const [at, setAt] = React.useState<(typeof FEATURES)[number]["id"]>("cop")
  const [mute, setMute] = React.useState(false)
  const f = FEATURES.find(x => x.id === at)!
  return <div className="vfo-view">
    <div className="vfo-view-status"><StatusBar white /></div>
    <div className="vfo-view-tour">{FEATURES.map(x => <img key={x.id} className="vfo-try-img" data-on={x.id === at || undefined} src={x.img} alt="" />)}</div>
    <div className="vfo-view-top">
      <button type="button" className="vfo-glass vfo-round" aria-label="Thoát" onClick={onBack}><Ico icon={Cancel01Icon} size={22} /></button>
      <span className="vfo-glass vfo-pill"><Ico icon={Car01Icon} size={20} /><span>{carOf(carId).name} · {f.label}</span></span>
      <button type="button" className="vfo-glass vfo-round" aria-label={f.note} title={f.note}><Ico icon={InformationCircleIcon} size={22} /></button>
      <button type="button" className="vfo-glass vfo-round" aria-label={mute ? "Bật âm thanh" : "Tắt âm thanh"} onClick={() => setMute(m => !m)}><Ico icon={mute ? VolumeMute02Icon : VolumeHighIcon} size={22} /></button>
    </div>
    <div className="vfo-view-bar">
      <div className="vfo-view-foot">
        <div className="vfo-view-chips" role="group" aria-label="Bấm thử tính năng">
          {FEATURES.map(x => <Chip key={x.id} size="md" selected={x.id === at} onClick={() => setAt(x.id)}>{x.label}</Chip>)}
        </div>
        <div className="vfo-view-cta">
          <Button variant="secondary" size="48" leftIcon={<Ico icon={MessageMultiple01Icon} size={20} />} onClick={onChat ?? onBack}>Trò chuyện</Button>
          <Button size="48" onClick={onNext}>Xem xe 3D</Button>
        </div>
        <div className="vfo-view-home" aria-hidden="true"><HomeIndicatorBar ink="white" /></div>
      </div>
    </div>
  </div>
}
/* Tờ trình PL2 bước 4 · Lái thử trong sa bàn ảo: cùng khuôn màn xem căn (Huy 07/12 "dùng lại đúng UI sa bàn ảo"); chế độ lái lấy từ tính năng "Chế độ lái" */
const DRIVE_MODES = ["Eco", "Normal", "Sport"] as const
export function DriveView({ carId, onBack, onBook, onChat }: { carId: string; onBack: () => void; onBook: () => void; onChat: () => void }) {
  const [mode, setMode] = React.useState<(typeof DRIVE_MODES)[number]>("Normal")
  const [mute, setMute] = React.useState(false)
  return <div className="vfo-view">
    <div className="vfo-view-status"><StatusBar white /></div>
    <div className="vfo-view-tour"><img className="vfo-try-img" data-on src={`${IMG}/lai-thu-pov.jpg`} alt="" /></div>
    <div className="vfo-view-top">
      <button type="button" className="vfo-glass vfo-round" aria-label="Thoát" onClick={onBack}><Ico icon={Cancel01Icon} size={22} /></button>
      <span className="vfo-glass vfo-pill"><span>Lái thử {carOf(carId).name}</span></span> {/* Huy 07/12: bỏ chữ chế độ và icon */}
      <button type="button" className="vfo-glass vfo-round" aria-label="Thông tin lái thử"><Ico icon={InformationCircleIcon} size={22} /></button>
      <button type="button" className="vfo-glass vfo-round" aria-label={mute ? "Bật âm thanh" : "Tắt âm thanh"} onClick={() => setMute(m => !m)}><Ico icon={mute ? VolumeMute02Icon : VolumeHighIcon} size={22} /></button>
    </div>
    <div className="vfo-view-bar">
      <div className="vfo-view-foot">
        <div className="vfo-view-chips" role="radiogroup" aria-label="Chế độ lái">{DRIVE_MODES.map(m => <Chip key={m} size="md" selected={m === mode} onClick={() => setMode(m)}>{m}</Chip>)}</div>
        <div className="vfo-view-cta">
          <Button variant="secondary" size="48" leftIcon={<Ico icon={MessageMultiple01Icon} size={20} />} onClick={onChat}>Trò chuyện</Button>
          <Button size="48" onClick={onBook}>Lái thử thật</Button>
        </div>
        <div className="vfo-view-home" aria-hidden="true"><HomeIndicatorBar ink="white" /></div>
      </div>
    </div>
  </div>
}
/* Huy 07/12 "Phiên bản, Phụ kiện fix lại, ko cần animation nữa, 1 screen": một màn tĩnh — ảnh xe đúng màu, màu sơn, phiên bản (SelectBox), phụ kiện (SelectBox nhiều lựa chọn) */
/* nguồn phiên bản: vinfastauto.com/vn_vi/dat-coc-xe-vf8 (07/12) · phụ kiện: Tờ trình QHSP PL2 bước 2 */
const VERSIONS: Record<string, { id: string; name: string; price: number }[]> = { vf8: [{ id: "eco", name: "VF 8 Eco", price: 898_000_000 }, { id: "plus", name: "VF 8 Plus", price: 1_079_000_000 }] }
const ACCESSORIES = ["Cánh gió", "Vành xe", "Mặt calang"]
export function ConfigScreen({ carId, color, onColor, onBack, onConsult, onDeposit, slot }: { carId: string; color: ColorId; onColor: (c: ColorId) => void; onBack: () => void; onConsult: () => void; onDeposit: () => void; slot: HTMLDivElement | null }) {
  const car = carOf(carId)
  const vers = VERSIONS[carId] ?? []
  const [ver, setVer] = React.useState(vers[0]?.id)
  const [acc, setAcc] = React.useState<string[]>([])
  return <>
    <TopBar title={car.name} onBack={onBack} />
    <div className="vfo-config vf-top">
      <div className="vfo-config-car"><img src={carImage(car, color)} alt={`${car.name} màu ${paintOf(car, color).name}`} /></div>
      <section className="vfo-config-sec"><span className="vfo-config-h"><Text variant="titleS">Màu sơn</Text><Text variant="bodyS" color="foregroundSecondary">{paintOf(car, color).name}</Text></span>
        <div className="vfo-swatches" role="radiogroup" aria-label="Màu sơn">{car.colors.map(c => <button key={c} type="button" role="radio" aria-checked={c === color} aria-label={COLOR_META[c].name}
          className="vfo-swatch" data-on={c === color || undefined} style={{ ["--sw" as string]: paintOf(car, c).hex }} onClick={() => onColor(c)} />)}</div></section>
      {vers.length > 0 && <section className="vfo-config-sec"><Text variant="titleS">Phiên bản</Text>
        {/* Huy 07/12 "box lỗi, layout lại": danh sách có nút chọn tròn như màn Phương án, tên + giá dưới */}
        <div className="vfo-config-list" role="radiogroup" aria-label="Phiên bản">{vers.map(v => <ItemListItem key={v.id} label={v.name} sublabel={vnd(v.price)}
          suffix={<Radio checked={ver === v.id} onPress={() => setVer(v.id)} aria-label={v.name} />} onPress={() => setVer(v.id)} />)}</div></section>}
      <section className="vfo-config-sec"><span className="vfo-config-h"><Text variant="titleS">Phụ kiện cá nhân hoá</Text><Text variant="bodyS" color="foregroundSecondary">Qua đối tác uy tín</Text></span>
        <div className="vfo-chips" role="group" aria-label="Phụ kiện cá nhân hoá">{ACCESSORIES.map(a => <Chip key={a} size="md" variant="outline" selected={acc.includes(a)}
          onClick={() => setAcc(x => x.includes(a) ? x.filter(y => y !== a) : [...x, a])}>{a}</Chip>)}</div></section>
    </div>
    <Foot slot={slot}><div className="vfo-config-cta"><Button variant="secondary" size="48" onClick={onConsult}>Đăng ký tư vấn</Button><Button size="48" onClick={onDeposit}>Đặt cọc</Button></div></Foot>
  </>
}
const Ico = ({ icon, size = 24 }: { icon: IconSvgElement; size?: number }) => <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} />

/* ───────────── Bước 2 · Cá nhân hoá: màu ngoại thất, nội thất, xem ngay ───────────── */
const INTERIORS = [{ id: "den", name: "Da đen", img: `${IMG}/noi-that-den.jpg` }, { id: "be", name: "Da be", img: `${IMG}/noi-that-be.jpg` }] as const
export function CustomScreen({ carId, color, onColor, onBack, onNext, slot }: { carId: string; color: ColorId; onColor: (c: ColorId) => void; onBack: () => void; onNext: () => void; slot: HTMLDivElement | null }) {
  const car = carOf(carId)
  const [view, setView] = React.useState<"ngoai" | "trong">("ngoai")
  const [inner, setInner] = React.useState<(typeof INTERIORS)[number]["id"]>("den")
  const innerImg = INTERIORS.find(i => i.id === inner)!.img
  return <>
    <TopBar title={`Cá nhân hoá ${car.name}`} onBack={onBack} />
    <div className="vfo-custom vf-top">
      <div className="vfo-stage">{view === "ngoai" ? <img className="vfo-car" src={carImage(car, color)} alt="" /> : <img className="vfo-inner" src={innerImg} alt="" />}</div>
      <div className="vfo-chips vfo-center" role="group" aria-label="Góc xem"><Chip size="sm" variant="outline" selected={view === "ngoai"} onClick={() => setView("ngoai")}>Ngoại thất</Chip><Chip size="sm" variant="outline" selected={view === "trong"} onClick={() => setView("trong")}>Nội thất</Chip></div>
      <div className="vfo-block"><Text variant="titleS">Màu ngoại thất</Text><Text variant="bodyS" color="foregroundSecondary">{paintOf(car, color).name}</Text>
        <div className="vfo-swatches" role="radiogroup" aria-label="Màu ngoại thất">{car.colors.map(c => <button key={c} type="button" role="radio" aria-checked={c === color} aria-label={COLOR_META[c].name}
          className="vfo-swatch" data-on={c === color || undefined} style={{ ["--sw" as string]: paintOf(car, c).hex }} onClick={() => { onColor(c); setView("ngoai") }} />)}</div></div>
      <div className="vfo-block"><Text variant="titleS">Nội thất</Text>
        <div className="vfo-chips" role="radiogroup" aria-label="Nội thất">{INTERIORS.map(i => <Chip key={i.id} size="md" variant="outline" selected={inner === i.id} onClick={() => { setInner(i.id); setView("trong") }}>{i.name}</Chip>)}</div></div>
    </div>
    <Foot slot={slot}><Button size="48" className="w-full" onClick={onNext}>Đặt cọc {vnd(15_000_000)}</Button></Foot>
  </>
}

/* ───────────── Bước 4 · Lái thử: xe đến tận nhà hoặc ra showroom ───────────── */
const DAYS = ["T7, 12/12", "CN, 13/12", "T2, 14/12"], SLOTS = ["09:00", "14:00", "17:00"]
export function TestDriveScreen({ carId, onBack, onDone, slot }: { carId: string; onBack: () => void; onDone: () => void; slot: HTMLDivElement | null }) {
  const [where, setWhere] = React.useState<"nha" | "showroom">("nha")
  const [day, setDay] = React.useState(DAYS[0]), [time, setTime] = React.useState(SLOTS[0])
  return <>
    <TopBar title={`Lái thử ${carOf(carId).name}`} onBack={onBack} />
    <div className="vfo-custom vf-top">
      <img className="vfo-hero" src={`${IMG}/lai-thu.jpg`} alt="" />
      <div className="vfo-block"><Text variant="titleS">Lái thử ở đâu</Text>
        <div role="radiogroup" aria-label="Địa điểm">
          <ItemListItem label="Xe đến tận nhà" sublabel="Số 12 Nguyễn Văn Cừ, Long Biên" suffix={<Radio checked={where === "nha"} onPress={() => setWhere("nha")} aria-label="Xe đến tận nhà" />} onPress={() => setWhere("nha")} />
          <ItemListItem label="Showroom gần nhất" sublabel="VinFast Long Biên · 2,1 km" suffix={<Radio checked={where === "showroom"} onPress={() => setWhere("showroom")} aria-label="Showroom" />} onPress={() => setWhere("showroom")} />
        </div></div>
      <div className="vfo-block"><Text variant="titleS">Ngày</Text>
        <div className="vfo-chips" role="radiogroup" aria-label="Ngày">{DAYS.map(d => <Chip key={d} size="md" variant="outline" selected={day === d} onClick={() => setDay(d)}>{d}</Chip>)}</div></div>
      <div className="vfo-block"><Text variant="titleS">Giờ</Text>
        <div className="vfo-chips" role="radiogroup" aria-label="Giờ">{SLOTS.map(t => <Chip key={t} size="md" variant="outline" selected={time === t} onClick={() => setTime(t)}>{t}</Chip>)}</div></div>
    </div>
    <Foot slot={slot}><Button size="48" className="w-full" onClick={onDone}>Đặt lịch lái thử</Button></Foot>
  </>
}
