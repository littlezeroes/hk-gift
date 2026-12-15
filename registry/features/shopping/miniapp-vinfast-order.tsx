"use client"
/* Mini app Ô tô VinFast — mua xe trong mini app (Huy 07/12, đề xuất O2O xe điện; sửa: bám đúng thứ tự file Excel và ghi âm).
   Thứ tự theo file "Đề xuất luồng O2O BĐS & Xe điện" sheet VINFAST:
     3 Tư vấn, lái thử (lái thử bắt buộc offline, giữ nút Đăng ký tư vấn / lái thử)
     4 Đặt cọc ........ chọn mẫu xe và màu, thông tin cá nhân, thanh toán, nhận xác nhận từ VinFast; chưa gắn xe cụ thể
     5 Ghép xe ........ VinFast ghép theo số khung; ghi âm 09:33–10:51: xe có thể điều từ nhà máy về showroom, hành trình gắn theo xe
     6 Thanh toán ..... trả toàn bộ, hoặc vay VPBank với lãi ưu đãi theo hạng (flow VPBank đã online)
     7 Ký HĐ mua bán .. ký điện tử
     8 Nhận xe ........ đặt lịch, theo dõi chuẩn bị xe; ghi âm 20:03–20:30: giao xe tận nhà
     9 Đăng kiểm ...... theo dõi tiến độ đăng kiểm và biển số
   Giá theo vinfast-car-data; ưu đãi hạng, tiền cọc, số khung, lịch giao là dữ liệu minh hoạ. Chỉ DLS (component + token). */
import * as React from "react"
import { createPortal } from "react-dom"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  SquareLock02Icon, Wallet01Icon, Shield01Icon, Tick02Icon, DeliveryTruck01Icon, File01Icon,
  IdentityCardIcon, Home01Icon, Location01Icon, Calendar03Icon, Clock01Icon, Car01Icon, UserIcon, Factory01Icon, BankIcon, PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { Section } from "@vsp/design-system/components/composite/section/section"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { HomeIndicator } from "@vsp/design-system/components/composite/screen/screen"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { carOf, carImage, paintOf, type ColorId } from "./vinfast-car-data"
import { TopBar } from "./vinfast-car-chrome"
import { LOW_BALANCE, PayResult, WALLET_BALANCE, useWalletAuth, vnd, type PayOutcome } from "./o2o-pay"
import { ab, AbAmount, AbParties, AbSteps, GlassRange } from "./o2o-ab"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { WalletLogo } from "@core-app/(vsp)/core-wallet/_wallet-logo"
import { cn } from "@vsp/design-system/lib/utils"

export type CarOrder = { carId: string; color: ColorId; plan: "loan" | "cash" | null; down?: number; years?: number; paid?: boolean; delivery?: { day: string; slot: string } }
export type { PayOutcome }

/* Minh hoạ: tiền cọc, ưu đãi hạng, lãi suất, số khung, showroom, ngày về. */
export const DEPOSIT = 15_000_000
const TIER = "Vàng"
const priceOf = (carId: string) => (carOf(carId).price ?? 0) * 1_000_000
const tierOff = (carId: string) => Math.round(priceOf(carId) * 0.02 / 1_000_000) * 1_000_000
const DOWN_PICKS = [30, 50, 80]
const VPB_RATE = 7.5 /* minh hoạ, ưu đãi hạng */
const pctTxt = (n: number) => `${n.toLocaleString("vi-VN")}%`
const loanOf = (total: number, down: number) => Math.round(total * (100 - down) / 100 / 1_000_000) * 1_000_000
const monthlyOf = (loan: number, years: number) => { const r = VPB_RATE / 100 / 12, n = years * 12; return Math.round(loan * r / (1 - Math.pow(1 + r, -n)) / 1000) * 1000 }
const monthly = (total: number, down = 30, years = 7) => monthlyOf(loanOf(total, down), years)
/* Ngày giao: cùng cách ghi ngày với lịch hẹn của mini app (dateLabel: "CN, 13/12/2026") */
const WEEKDAY = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]
const dateLabel = (d: Date) => `${WEEKDAY[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`
const DAYS = [13, 14, 15].map(n => dateLabel(new Date(2026, 11, n)))
const SLOTS = ["09:00 – 11:00", "14:00 – 16:00"]

function Ico({ icon, size = 20 }: { icon: typeof Car01Icon; size?: number }) { return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} aria-hidden /> }
function Foot({ slot, children }: { slot: HTMLDivElement | null; children: React.ReactNode }) {
  return slot ? createPortal(<FixedBottom placement="payment" className="vf-foot">{children}<HomeIndicator placement="payment" /></FixedBottom>, slot) /* Huy 07/12 "thiếu spacing bottom bar" */ : null
}
function CarPanel({ order }: { order: CarOrder }) {
  const car = carOf(order.carId)
  return <div className="vf-panel vf-ticket">
    <img src={carImage(car, order.color)} alt="" />
    <span className="vf-order-head"><Text variant="titleM">{car.name}</Text><Text variant="bodyS" color="foregroundSecondary">{paintOf(car, order.color).name}</Text></span>
  </div>
}

function Buyer() {
  return <Section title="Thông tin người mua" paddingTop={false} paddingBottom={false}><div className="vf-panel vf-list-panel">
    <ItemListItem prefix={<Ico icon={UserIcon} size={24} />} prefixType="icon" label="Họ và tên" sublabel="Nguyễn Văn An" divider />
    <ItemListItem prefix={<Ico icon={IdentityCardIcon} size={24} />} prefixType="icon" label="Căn cước" sublabel="•••• •••• 4821" suffix={<Badge variant="info">Từ VNeID</Badge>} />
  </div></Section>
}
function WalletRow({ balance, enough }: { balance: number; enough: boolean }) {
  return <ItemListItem prefix={<Ico icon={Wallet01Icon} size={24} />} prefixType="icon" label="Ví VinPay" sublabel={`Số dư ${vnd(balance)}`} subtitle={enough ? undefined : "Không đủ số dư"} subtitleTone="warning"
    suffix={enough ? undefined : <Button variant="secondary" size="32">Nạp thêm</Button>} />
}
function PayFoot({ slot, label, amount, cta, authing, disabled, onPress }: { slot: HTMLDivElement | null; label: string; amount: number; cta: string; authing: boolean; disabled?: boolean; onPress: () => void }) {
  return <Foot slot={slot}><div className="vf-order-foot">
    <span className="vf-order-total"><Text variant="bodyXs" color="foregroundSecondary">{label}</Text><Text variant="titleS">{vnd(amount)}</Text></span>
    <Button size="48" leftIcon={<Ico icon={SquareLock02Icon} />} isLoading={authing} disabled={disabled} onClick={onPress}>{cta}</Button>
  </div></Foot>
}

/* Huy 07/12 "adapt UI cho flow xe tương tự": cùng bố cục A → B và thanh bước của mua nhà; không có màn kết quả */
/* Huy 07/12 "mua xe lấy theo template mua nhà": Đặt cọc → Phương án → Thanh toán → Nhận xe, nhãn một dòng */
const CAR_FLOW = ["Đặt cọc", "Phương án", "Thanh toán", "Nhận xe"] as const
function CarCard({ order }: { order: CarOrder }) {
  const car = carOf(order.carId)
  return <div className={ab.unit}><span className={ab.unitPhoto}><img src={carImage(car, order.color)} alt="" /></span>
    <span className={ab.unitText}><Text variant="titleS">{car.name}</Text><Text variant="bodyS" color="foregroundSecondary">{paintOf(car, order.color).name}</Text><Text variant="titleXs">{vnd(priceOf(order.carId))}</Text></span></div>
}
function AbFoot({ slot, cta, authing, disabled, onPress }: { slot: HTMLDivElement | null; cta: string; authing: boolean; disabled?: boolean; onPress: () => void }) {
  return <Foot slot={slot}><Button size="48" className="w-full" isLoading={authing} disabled={disabled} onClick={onPress}>{cta}</Button></Foot>
}

/* ───────────── Bước 4 · Đặt cọc (theo mẫu xe và màu) ───────────── */
export function DepositScreen({ order, funds, onBack, onDone, slot }: { order: CarOrder; funds?: "low"; onBack: () => void; onDone: (o: PayOutcome) => void; slot: HTMLDivElement | null }) {
  const auth = useWalletAuth(onDone)
  const balance = funds === "low" ? LOW_BALANCE : WALLET_BALANCE, enough = balance >= DEPOSIT
  const car = carOf(order.carId)
  return <>
    <TopBar title="Đặt cọc xe" onBack={onBack} />
    <div className={cn(ab.screen, "vf-top")}>
      <AbSteps steps={CAR_FLOW} at={0} label="Các bước mua xe" />
      <AbParties balance={vnd(balance)} action={enough ? undefined : <Button variant="secondary" size="32">Nạp thêm</Button>} to={{ logo: "/vinclub/dls/brand-vinfast.png", name: "VinFast", note: `Cọc ${car.name}` }} />
      <AbAmount amount={vnd(DEPOSIT)} subline={enough ? "Miễn phí giao dịch" : "Số dư không đủ"} />
      <CarCard order={order} />
    </div>
    <AbFoot slot={slot} cta="Xác nhận giao dịch" authing={auth.authing} disabled={!enough} onPress={auth.start} />
    {auth.overlay}
  </>
}

/* ───────────── Kết quả đặt cọc (khung kết quả giao dịch chung) ───────────── */
export function DepositResult({ order, outcome, onOrder, onRetry, onClose }: { order: CarOrder; outcome: PayOutcome; onOrder: () => void; onRetry: () => void; onClose: () => void }) {
  const car = carOf(order.carId)
  return <PayResult outcome={outcome} amount={DEPOSIT} title="Đặt cọc xe" service={`Đặt cọc ${car.name}`} payee="VinFast" payeeNote={`${car.name} · ${paintOf(car, order.color).name}`}
    id="VF2612070008" primary="Xem xe của tôi" onPrimary={onOrder} onRetry={onRetry} onClose={onClose} />
}

/* ───────────── Bước 6–7 · Thanh toán (trả hết hoặc vay) và ký hợp đồng điện tử ───────────── */
const amounts = (order: CarOrder) => {
  const total = priceOf(order.carId) - tierOff(order.carId)
  const now = order.plan === "loan" ? total - loanOf(total, order.down ?? 30) - DEPOSIT : total - DEPOSIT
  return { total, now }
}
/* ───────────── Phương án: vay VPBank hoặc trả hết, kéo trả trước và số năm (theo khuôn màn Phương án mua nhà) ───────────── */
export function PlanScreen({ order, onOrder, onBack, onNext, slot }: { order: CarOrder; onOrder: (o: Partial<CarOrder>) => void; onBack: () => void; onNext: () => void; slot: HTMLDivElement | null }) {
  const plan = order.plan ?? "loan", down = order.down ?? 30, years = order.years ?? 7
  const total = priceOf(order.carId) - tierOff(order.carId), loan = loanOf(total, down)
  const opts = [
    { id: "loan" as const, label: "Vay VPBank", note: `Lãi ${pctTxt(VPB_RATE)} · VinClub`, logo: <BankLogo variant="recipient" name="VPBank" /> },
    { id: "cash" as const, label: "Trả hết", note: "Qua VinPay, không cần QR", logo: <span className={ab.partyLogo}><WalletLogo mono width={24} height={15} /></span> },
  ]
  return <>
    <TopBar title="Phương án thanh toán" onBack={onBack} />
    <div className={cn(ab.screen, "vf-top")}>
      <AbSteps steps={CAR_FLOW} at={1} label="Các bước mua xe" />
      <div className={ab.calcHero}>
        <Text variant="bodyS" color="foregroundSecondary">{plan === "cash" ? "Còn phải trả" : "Trả mỗi tháng"}</Text>
        <Text variant="titleXl">{vnd(plan === "cash" ? total - DEPOSIT : monthlyOf(loan, years))}</Text>
        <Text variant="bodyS" color="foregroundSecondary">Đã cọc {vnd(DEPOSIT)} · ưu đãi hạng {TIER} {vnd(priceOf(order.carId) - total)}</Text>
      </div>
      <div className={ab.opts}>
        <div className={ab.plain} role="radiogroup" aria-label="Phương án thanh toán">{opts.map(o => <ItemListItem key={o.id} label={o.label} sublabel={o.note} prefix={o.logo}
          suffix={<Radio checked={plan === o.id} onPress={() => onOrder({ plan: o.id })} aria-label={o.label} />} onPress={() => onOrder({ plan: o.id })} />)}</div>
        {plan === "loan" && <div className={ab.sliders}>
          <div className={ab.opt}><span className={ab.optHead}><Text variant="bodyS" color="foregroundSecondary">Trả trước</Text><Text variant="titleS">{vnd(total - loan)}</Text></span></div>
          {/* Huy 07/12 "trả trước không dùng slider": chỉ chọn mức gợi ý bên dưới */}
          {/* Huy 07/12: kéo slider hoặc chọn nhanh mức trả trước gợi ý (SelectBox) */}
          <div className={ab.downPicks} role="group" aria-label="Mức trả trước gợi ý">{DOWN_PICKS.map(p => <SelectBox key={p} density="compact" selected={down === p} onSelectedChange={() => onOrder({ down: p })}>
            <span className={ab.downPick}><Text variant="titleS">{p}%</Text><Text variant="bodyXs" color="foregroundSecondary">{vnd(total - loanOf(total, p))}</Text></span></SelectBox>)}</div>
          <label className={ab.opt}><span className={ab.optHead}><Text variant="bodyS" color="foregroundSecondary">Trả trong</Text><Text variant="titleS">{years} năm</Text></span>
            <GlassRange min={3} max={8} step={1} value={years} onChange={v => onOrder({ years: v })} label="Thời hạn vay" /></label>
        </div>}
      </div>
    </div>
    <AbFoot slot={slot} cta="Tiếp tục" authing={false} onPress={() => { if (!order.plan) onOrder({ plan }); onNext() }} />
  </>
}

/* ───────────── Thanh toán: chỉ trả phần cần trả bây giờ, xác nhận là ký hợp đồng ───────────── */
export function PayScreen({ order, funds, onBack, onDone, slot }: { order: CarOrder; funds?: "low"; onPlan?: (p: NonNullable<CarOrder["plan"]>) => void; onBack: () => void; onDone: (o: PayOutcome) => void; slot: HTMLDivElement | null }) {
  const auth = useWalletAuth(onDone)
  const plan = order.plan ?? "loan"
  const { total, now } = amounts({ ...order, plan })
  const balance = funds === "low" ? LOW_BALANCE : WALLET_BALANCE, enough = balance >= now
  const car = carOf(order.carId), loan = loanOf(total, order.down ?? 30)
  return <>
    <TopBar title="Thanh toán xe" onBack={onBack} />
    <div className={cn(ab.screen, "vf-top")}>
      <AbSteps steps={CAR_FLOW} at={2} label="Các bước mua xe" />
      <AbParties balance={vnd(balance)} action={enough ? undefined : <Button variant="secondary" size="32">Nạp thêm</Button>} to={{ logo: "/vinclub/dls/brand-vinfast.png", name: "VinFast", note: `${car.name} · số khung •••12345` }} />
      <AbAmount amount={vnd(now)} subline={plan === "loan" ? `Trả trước, đã trừ ${vnd(DEPOSIT)} cọc` : `Đã trừ ${vnd(DEPOSIT)} cọc`} />
      <CarCard order={order} />
      <div className={ab.info}><InformMessage presentation="club" hierarchy="secondary" body={plan === "loan" ? `Vay VPBank ${vnd(loan)}, ${order.years ?? 7} năm: trả ${vnd(monthlyOf(loan, order.years ?? 7))} mỗi tháng. Xác nhận là ký hợp đồng mua bán.` : "Xác nhận là ký điện tử hợp đồng mua bán."} /></div>
    </div>
    <AbFoot slot={slot} cta="Ký và thanh toán" authing={auth.authing} disabled={!enough} onPress={auth.start} />
    {auth.overlay}
  </>
}
export function PayCarResult({ order, outcome, onOrder, onRetry, onClose }: { order: CarOrder; outcome: PayOutcome; onOrder: () => void; onRetry: () => void; onClose: () => void }) {
  const car = carOf(order.carId)
  return <PayResult outcome={outcome} amount={amounts(order).now} title="Thanh toán xe" service={`${order.plan === "loan" ? "Trả trước" : "Thanh toán"} ${car.name}`} payee="VinFast" payeeNote={`${car.name} · hợp đồng đã ký điện tử`}
    id="VF2612100031" primary="Xem xe của tôi" onPrimary={onOrder} onRetry={onRetry} onClose={onClose} />
}

/* ───────────── Xe của tôi (hành trình chiếc xe, theo số khung) ───────────── */
type Step = { icon: typeof Car01Icon; label: string; note: string; state: "done" | "now" | "next" }
export function OrderScreen({ order, onBack, onPay, onDeliver, slot }: { order: CarOrder; onBack: () => void; onPay: () => void; onDeliver: () => void; slot: HTMLDivElement | null }) {
  const paid = !!order.paid
  const steps: Step[] = [
    { icon: Wallet01Icon, label: "Đã đặt cọc", note: `${vnd(DEPOSIT)} đã vào VinFast`, state: "done" },
    { icon: Car01Icon, label: "Đã ghép xe", note: "Số khung RLLV•••••12345", state: "done" },
    { icon: Factory01Icon, label: paid ? "Xe đã về showroom" : "Xe đang về từ nhà máy", note: paid ? "Đã về 12/12/2026" : "Dự kiến 12/12/2026", state: paid ? "done" : "now" },
    { icon: File01Icon, label: "Thanh toán, ký hợp đồng", note: paid ? "Đã ký điện tử" : "Trả hết hoặc vay VPBank", state: paid ? "done" : "next" },
    { icon: Home01Icon, label: "Nhận xe", note: order.delivery ? order.delivery.day : "Tận nhà hoặc showroom", state: paid ? "now" : "next" },
    { icon: IdentityCardIcon, label: "Đăng ký biển số", note: paid ? "VinFast đang nộp hồ sơ" : "VinFast làm, báo tiến độ ở đây", state: paid ? "now" : "next" },
  ]
  /* Huy 07/12 theo khuôn Hành trình mua căn: thẻ xe, dòng thời gian chấm + vạch */
  return <>
    <TopBar title="Xe của tôi" onBack={onBack} />
    <div className={cn(ab.screen, "vf-top")}>
      <CarCard order={order} />
      <ol className={ab.timeline}>{steps.map(st => <li key={st.label} data-state={st.state}>
        <span className={ab.dot}>{st.state === "done" && <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.5} aria-hidden />}</span>
        <span className={ab.tlText}><Text variant={st.state === "now" ? "titleS" : "bodyM"} color={st.state === "next" ? "foregroundSecondary" : undefined}>{st.label}</Text>
          <Text variant="bodyS" color="foregroundSecondary">{st.note}</Text></span>
      </li>)}</ol>
    </div>
    <Foot slot={slot}>{!paid
      ? <Button size="48" className="w-full" onClick={onPay}>Thanh toán xe</Button>
      : order.delivery
        ? <Button variant="secondary" size="48" className="w-full" onClick={onDeliver}>Đổi lịch giao xe</Button>
        : <Button size="48" className="w-full" onClick={onDeliver}>Giao xe tận nhà</Button>}</Foot>
  </>
}

/* ───────────── Giao xe tận nhà ───────────── */
export function DeliverScreen({ order, onBack, onConfirm, slot }: { order: CarOrder; onBack: () => void; onConfirm: (d: NonNullable<CarOrder["delivery"]>) => void; slot: HTMLDivElement | null }) {
  /* Huy 07/12 "phải thể hiện rõ xe được ship tận nơi": ảnh xe giao đến cửa nhà, địa chỉ nhận, ngày giờ; khuôn mua nhà */
  const [day, setDay] = React.useState(order.delivery?.day ?? DAYS[0])
  const [time, setTime] = React.useState(order.delivery?.slot ?? SLOTS[0])
  return <>
    <TopBar title="Giao xe tận nhà" onBack={onBack} />
    <div className={cn(ab.screen, "vf-top")}>
      <AbSteps steps={CAR_FLOW} at={3} label="Các bước mua xe" />
      <div className="vf-ship">
        <img src="/vinclub-car/o2o/giao-xe.jpg" alt="" />
      </div>
      <div className={cn(ab.plain, "vf-ship-opt")}><ItemListItem prefix={<Ico icon={Location01Icon} size={24} />} prefixType="icon" label="Số 12 Nguyễn Văn Cừ, Long Biên" sublabel="Miễn phí giao" suffix={<IconButton icon={PencilEdit02Icon} label="Sửa địa chỉ giao xe" />}/></div>
      <div className={cn(ab.opt, "vf-ship-opt")}><Text variant="titleS">Ngày giao</Text>
        <span className="vf-order-chips" role="radiogroup" aria-label="Ngày giao">{DAYS.map(d => <Chip key={d} size="md" variant="outline" selected={day === d} onClick={() => setDay(d)}>{d}</Chip>)}</span></div>
      <div className={cn(ab.opt, "vf-ship-opt")}><Text variant="titleS">Khung giờ</Text>
        <span className="vf-order-chips" role="radiogroup" aria-label="Khung giờ">{SLOTS.map(t => <Chip key={t} size="md" variant="outline" selected={time === t} onClick={() => setTime(t)}>{t}</Chip>)}</span></div>
    </div>
    <Foot slot={slot}><Button size="48" className="w-full" onClick={() => onConfirm({ day, slot: time })}>Giao xe ngày {day.split(", ").pop()}</Button></Foot>
  </>
}
