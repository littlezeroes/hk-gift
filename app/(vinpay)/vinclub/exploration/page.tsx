"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import { Bell, Check, ChevronLeft, CircleCheck, Clock3, Compass, Crown, Gift, Headphones, Home, Hotel, Leaf, MapPin, Minus, Plus, Ticket, Wallet } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemList, ItemListItem } from "@vinpay/components/ui/item-list"
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { Chip } from "@vinpay/components/ui/chip"
import { TextField } from "@vinpay/components/ui/text-field"
import { initialState, money, product, restoreDemo, roomRate, voucherCost, type DemoState, type Screen } from "../_product"

const storageKey = "vinclub-product-demo-v1"
const titles: Record<Screen, string> = {
  home: "VINCLUB", discover: "Khám phá", wallet: "Ví & điểm", member: "Hội viên", benefit: "Quyền lợi của bạn", redeem: "Xác nhận đổi quyền lợi", voucher: "Voucher của tôi", activity: "Hoạt động", travel: "Một kỳ nghỉ cho bạn", booking: "Kiểm tra đặt phòng", "booking-result": "Trạng thái đặt phòng", support: "Hỗ trợ", tier: "Hạng thành viên",
}
const mainScreens: Screen[] = ["home", "discover", "wallet", "member"]
const scenarios: { label: string; screen: Screen; note: string }[] = [
  { label: "01 · Trang chủ", screen: "home", note: "Nhận biết quyền lợi và hành động tiếp theo" },
  { label: "02 · Khám phá", screen: "discover", note: "Chọn dịch vụ theo nhu cầu" },
  { label: "03 · Quyền lợi", screen: "benefit", note: "Biết điều kiện trước khi đổi điểm" },
  { label: "04 · Ví & điểm", screen: "wallet", note: "Phân biệt điểm, voucher và tiền" },
  { label: "05 · Hội viên", screen: "member", note: "Quan hệ thành viên và chăm sóc" },
  { label: "06 · Đặt kỳ nghỉ", screen: "travel", note: "Đi tới một kết quả đặt chỗ rõ ràng" },
  { label: "07 · Hoạt động", screen: "activity", note: "Theo dõi đơn và quyền lợi đã sử dụng" },
  { label: "08 · Hỗ trợ", screen: "support", note: "Có đường xử lý khi gặp vấn đề" },
]

function Block({ children }: { children: ReactNode }) {
  return <div className="rounded-28 bg-secondary p-[var(--vp-space-card-padding)]">{children}</div>
}

export default function VinClubProduct() {
  const [screen, setScreen] = useState<Screen>("home")
  const [history, setHistory] = useState<Screen[]>([])
  const [state, setState] = useState<DemoState>({ ...initialState })
  const [hydrated, setHydrated] = useState(false)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("Tất cả")
  const [guestName, setGuestName] = useState("")
  const [phone, setPhone] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [supportTopic, setSupportTopic] = useState("Voucher không được chấp nhận")
  const [supportSent, setSupportSent] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { setState(restoreDemo(localStorage.getItem(storageKey))) } catch { /* Memory-only demo if browser storage is unavailable. */ }
      setHydrated(true)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (hydrated) try { localStorage.setItem(storageKey, JSON.stringify(state)) } catch { /* Demo remains usable without persistence. */ }
  }, [state, hydrated])
  useEffect(() => { contentRef.current?.scrollTo({ top: 0 }) }, [screen])

  function go(next: Screen) {
    if (next === screen) return
    setHistory(old => [...old, screen])
    setScreen(next)
  }
  function back() {
    setScreen(history.at(-1) ?? "home")
    setHistory(old => old.slice(0, -1))
  }
  function tab(next: Screen) { setHistory([]); setScreen(next) }
  function reset() { setState({ ...initialState }); setGuestName(""); setPhone(""); setSubmitted(false); setSupportSent(false); tab("home") }
  function redeem() {
    setState(old => old.voucher === "none" && old.points >= voucherCost ? { ...old, points: old.points - voucherCost, voucher: "ready" } : old)
    go("voucher")
  }
  function book() {
    setSubmitted(true)
    if (!guestName.trim() || !/^0\d{9}$/.test(phone)) return
    setState(old => old.booking === "confirmed" ? old : { ...old, booking: "pending" })
    go("booking-result")
  }
  const total = state.nights * roomRate
  const isMain = mainScreens.includes(screen)
  const showTravel = (category === "Tất cả" || category === "Nghỉ dưỡng") && (!search || "vinpearl nghỉ dưỡng nha trang".includes(search.toLowerCase()))
  const showBenefit = (category === "Tất cả" || category === "Quyền lợi") && (!search || "voucher vinpearl ưu đãi điểm".includes(search.toLowerCase()))

  const pageSection = (title: string, children: ReactNode) => <Section variant="page" title={title} paddingBottom={false} contentClassName="gap-[var(--vp-space-inline-lg)]">{children}</Section>
  const icon = (kind: "gift" | "hotel" | "clock" | "wallet") => kind === "gift" ? <Gift size={22} /> : kind === "hotel" ? <Hotel size={22} /> : kind === "clock" ? <Clock3 size={22} /> : <Wallet size={22} />

  function renderContent() {
    switch (screen) {
      case "home": return <>
        {pageSection("Chào Linh, hôm nay bạn muốn làm gì?", <>
          <div className="rounded-28 bg-foreground p-[var(--vp-space-card-padding)] text-background">
            <div className="flex items-center justify-between"><span className="typo-caption-m-caps">Giá trị dành cho bạn</span><Leaf size={20} /></div>
            <p className="mt-[var(--vp-space-stack-lg)] typo-heading-l">{state.points.toLocaleString("vi-VN")} <span className="typo-body-s">VPoint</span></p>
            <p className="mt-[var(--vp-space-stack-sm)] typo-body-s">Dùng điểm để mở một quyền lợi phù hợp.</p>
            <div className="mt-[var(--vp-space-stack-lg)]"><Badge>Thành viên Gold · minh họa</Badge></div>
          </div>
          <Button variant="primary" onClick={() => go(state.voucher === "none" ? "benefit" : "voucher")}>{state.voucher === "none" ? "Dùng điểm của tôi" : "Xem voucher của tôi"}</Button>
        </>)}
        {pageSection("Đang cần bạn", <ItemList>
          {state.voucher === "ready" && <ItemListItem className="text-foreground" label="Một voucher đang chờ sử dụng" sublabel="Xem mã và cách dùng tại điểm bán" prefix={<Ticket size={22} />} showChevron onPress={() => go("voucher")} />}
          {state.booking !== "none" && <ItemListItem className="text-foreground" label="Kỳ nghỉ Nha Trang của bạn" sublabel={state.booking === "confirmed" ? "Đặt chỗ đã được xác nhận" : state.booking === "failed" ? "Chưa hoàn tất · cần xử lý" : "Đang chờ xác nhận từ đối tác"} prefix={<Hotel size={22} />} showChevron onPress={() => go("booking-result")} />}
          {state.voucher !== "ready" && state.booking === "none" && <Block><p className="typo-body-m">Bạn chưa có việc nào đang chờ.</p><p className="mt-[var(--vp-space-stack-xs)] typo-body-s text-foreground-secondary">Bắt đầu bằng một quyền lợi có thể dùng ngay.</p></Block>}
        </ItemList>)}
        {pageSection("Một khoảng nghỉ cho cả nhà", <>
          <Image src="/driver-care/visuals/gsm-ecosystem/vinpearl-v2.webp" width={358} height={176} alt="Minh họa kỳ nghỉ Vinpearl" className="h-[176px] w-full rounded-28 bg-secondary object-cover" />
          <p className="typo-title-m">Nghỉ dưỡng Nha Trang</p>
          <p className="typo-body-s text-foreground-secondary">Chọn một kỳ nghỉ, xem rõ giá và theo dõi kết quả đặt phòng.</p>
          <Button variant="secondary" onClick={() => go("travel")}>Khám phá kỳ nghỉ</Button>
        </>)}
        {pageSection("VinClub đồng hành", <ItemList><ItemListItem className="text-foreground" label="Quyền lợi theo hạng của bạn" sublabel="Hiểu mình đang có gì" prefix={<Crown size={22} />} showChevron onPress={() => go("member")} /><ItemListItem className="text-foreground" label="Cần giúp đỡ?" sublabel="Voucher, điểm và đặt dịch vụ" prefix={<Headphones size={22} />} showChevron onPress={() => go("support")} /></ItemList>)}
      </>
      case "discover": return <>
        {pageSection("Tìm theo điều bạn cần", <><TextField label="Tìm dịch vụ hoặc quyền lợi" value={search} onChange={e => setSearch(e.target.value)} /><div className="flex flex-wrap gap-[var(--vp-space-inline-md)]">{["Tất cả", "Nghỉ dưỡng", "Quyền lợi"].map(value => <Chip key={value} selected={category === value} className="min-h-[44px]" onPress={() => setCategory(value)}>{value}</Chip>)}</div></>)}
        {pageSection("Lựa chọn dành cho bạn", <>
          {showTravel && <Block><Badge>Đặt dịch vụ</Badge><h2 className="mt-[var(--vp-space-stack-md)] typo-title-m">Nghỉ dưỡng Nha Trang</h2><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Vinpearl · {money(roomRate)} / đêm</p><Button variant="secondary" className="mt-[var(--vp-space-stack-lg)] w-full" onClick={() => go("travel")}>Xem kỳ nghỉ</Button></Block>}
          {showBenefit && <Block><Badge>Đổi bằng VPoint</Badge><h2 className="mt-[var(--vp-space-stack-md)] typo-title-m">Quyền lợi ẩm thực kỳ nghỉ</h2><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">{voucherCost} VPoint · xem điều kiện trước khi đổi</p><Button variant="secondary" className="mt-[var(--vp-space-stack-lg)] w-full" onClick={() => go("benefit")}>Xem quyền lợi</Button></Block>}
          {!showTravel && !showBenefit && <Block><p className="typo-title-s">Chưa có kết quả phù hợp</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Thử “Vinpearl”, “điểm” hoặc xóa bộ lọc để xem lại.</p><Button variant="secondary" className="mt-[var(--vp-space-stack-md)]" onClick={() => { setSearch(""); setCategory("Tất cả") }}>Xóa bộ lọc</Button></Block>}
        </>)}
        {pageSection("Nhu cầu lớn, bắt đầu từ tư vấn", <Block><p className="typo-title-s">Nhà ở, xe điện và chăm sóc sức khỏe</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Danh mục mở rộng theo kết nối từng thương hiệu. Prototype này chưa mở các dịch vụ đó.</p></Block>)}
      </>
      case "wallet": return <>
        {pageSection("VPoint của bạn", <Block><p className="typo-body-s text-foreground-secondary">Điểm khả dụng</p><p className="mt-[var(--vp-space-stack-sm)] typo-heading-l">{state.points.toLocaleString("vi-VN")}</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">VPoint là điểm thưởng, được quản lý riêng với tiền trong ví.</p></Block>)}
        {pageSection("Quyền lợi đã đổi", <ItemList>{state.voucher === "none" ? <ItemListItem className="text-foreground" label="Chưa có voucher" sublabel="Tìm một quyền lợi dùng được bằng điểm" prefix={<Ticket size={22} />} showChevron onPress={() => go("benefit")} /> : <ItemListItem className="text-foreground" label="Quyền lợi ẩm thực kỳ nghỉ" sublabel={state.voucher === "used" ? "Đã sử dụng" : "Sẵn sàng sử dụng"} prefix={<Ticket size={22} />} showChevron onPress={() => go("voucher")} />}</ItemList>)}
        {pageSection("Thanh toán", <Block><p className="typo-title-s">VinPay</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Chưa kết nối trong prototype. Không hiển thị số dư tiền hoặc tạo giao dịch thanh toán giả.</p></Block>)}
        {pageSection("Theo dõi giá trị", <ItemList><ItemListItem className="text-foreground" label="Hoạt động điểm và dịch vụ" prefix={<Clock3 size={22} />} showChevron onPress={() => go("activity")} /><ItemListItem className="text-foreground" label="Hỗ trợ về điểm và voucher" prefix={<Headphones size={22} />} showChevron onPress={() => go("support")} /></ItemList>)}
      </>
      case "member": return <>
        {pageSection("Linh Nguyễn", <Block><div className="flex items-center gap-[var(--vp-space-inline-lg)]"><Crown size={32} /><div><p className="typo-title-l">Gold</p><p className="typo-body-s text-foreground-secondary">Thẻ thành viên minh họa</p></div></div><p className="mt-[var(--vp-space-stack-lg)] typo-body-m">Một quan hệ thành viên, quyền lợi ở nhiều thương hiệu.</p></Block>)}
        {pageSection("Dành cho hội viên", <ItemList><ItemListItem className="text-foreground" label="Quyền lợi có thể dùng" sublabel="Đổi bằng điểm đang có" prefix={<Gift size={22} />} showChevron onPress={() => go("benefit")} /><ItemListItem className="text-foreground" label="Hạng thành viên của tôi" sublabel="Quyền lợi và cách xét hạng" prefix={<Crown size={22} />} showChevron onPress={() => go("tier")} /><ItemListItem className="text-foreground" label="Hoạt động và đặt chỗ" prefix={<Clock3 size={22} />} showChevron onPress={() => go("activity")} /><ItemListItem className="text-foreground" label="VinClub hỗ trợ bạn" prefix={<Headphones size={22} />} showChevron onPress={() => go("support")} /></ItemList>)}
        {pageSection("Thương hiệu trong prototype", <Block><p className="typo-title-s">Vinpearl</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Đang minh họa hành trình nghỉ dưỡng và sử dụng quyền lợi. Không giả định tài khoản đã liên kết với các thương hiệu khác.</p></Block>)}
      </>
      case "benefit": return <>
        {pageSection("Một điều nhỏ cho kỳ nghỉ trọn vẹn", <Block><Gift size={40} /><h2 className="mt-[var(--vp-space-stack-lg)] typo-title-l">Quyền lợi ẩm thực kỳ nghỉ</h2><p className="mt-[var(--vp-space-stack-sm)] typo-body-m">Đổi {voucherCost} VPoint để nhận voucher ẩm thực minh họa tại Vinpearl.</p><div className="mt-[var(--vp-space-stack-md)]"><Badge>{state.voucher === "none" ? "Bạn có đủ điểm" : "Bạn đã đổi quyền lợi này"}</Badge></div></Block>)}
        {pageSection("Biết rõ trước khi đổi", <ItemList><ItemListItem className="text-foreground" label="Điểm cần dùng" metadata={`${voucherCost} VPoint`} /><ItemListItem className="text-foreground" label="Nơi sử dụng" sublabel="Nhà hàng Vinpearl trong kịch bản demo" /><ItemListItem className="text-foreground" label="Cách sử dụng" sublabel="Xuất trình mã cho nhân viên, không quét QR" /><ItemListItem className="text-foreground" label="Điều kiện minh họa" sublabel="Một voucher cho một lần sử dụng" /></ItemList>)}
        {pageSection("Giá trị rõ ràng", <p className="typo-body-s text-foreground-secondary">Điểm chỉ bị trừ khi bạn xác nhận đổi. Sau đó voucher nằm trong Ví & điểm. Các mức điểm và quyền lợi trên màn hình là dữ liệu demo, chưa phải chính sách thương mại.</p>)}
      </>
      case "redeem": return <>
        {pageSection("Bạn sắp đổi", <Block><p className="typo-title-m">Quyền lợi ẩm thực kỳ nghỉ</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Vinpearl · voucher một lần sử dụng</p></Block>)}
        {pageSection("VPoint sau khi đổi", <ItemList><ItemListItem className="text-foreground" label="Điểm hiện có" metadata={`${state.points.toLocaleString("vi-VN")}`} /><ItemListItem className="text-foreground" label="Điểm sử dụng" metadata={`−${voucherCost}`} /><ItemListItem className="text-foreground" label="Còn lại" metadata={`${Math.max(0, state.points - voucherCost).toLocaleString("vi-VN")} VPoint`} /></ItemList>)}
        {pageSection("Nhận voucher ngay sau xác nhận", <p className="typo-body-m">Mở voucher trong Ví & điểm và xuất trình mã cho nhân viên tại địa điểm được áp dụng.</p>)}
      </>
      case "voucher": return <>
        {pageSection(state.voucher === "used" ? "Bạn đã dùng quyền lợi này" : "Xuất trình mã cho nhân viên", <Block><Ticket size={40} /><h2 className="mt-[var(--vp-space-stack-lg)] typo-title-l">Quyền lợi ẩm thực kỳ nghỉ</h2><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Không dùng camera để quét. Đây là mã minh họa, không có giá trị giao dịch.</p><p className="mt-[var(--vp-space-section-gap)] font-mono text-[28px] font-semibold tracking-[4px]">VC DEMO 001</p><div className="mt-[var(--vp-space-stack-lg)]"><Badge variant={state.voucher === "used" ? "success" : "default"}>{state.voucher === "used" ? "Đã được xác nhận sử dụng" : "Sẵn sàng xuất trình"}</Badge></div></Block>)}
        {pageSection("Sử dụng thế nào?", <><ItemList><ItemListItem className="text-foreground" label="1. Kiểm tra nơi áp dụng" sublabel="Nhà hàng trong kịch bản demo Vinpearl" /><ItemListItem className="text-foreground" label="2. Đưa mã cho nhân viên" sublabel="Nhân viên kiểm tra và xác nhận quyền lợi" /><ItemListItem className="text-foreground" label="3. Kiểm tra trạng thái" sublabel="Chỉ hiện Đã sử dụng sau xác nhận" /></ItemList><Button variant="secondary" onClick={() => go("support")}>Địa điểm không chấp nhận voucher?</Button></>)}
      </>
      case "travel": return <>
        {pageSection("Gần biển, gần nhau hơn", <><Image src="/driver-care/visuals/gsm-ecosystem/vinpearl-v2.webp" width={358} height={200} alt="Minh họa nghỉ dưỡng Nha Trang" className="h-[200px] w-full rounded-28 bg-secondary object-cover" /><h2 className="typo-title-l">Nghỉ dưỡng Nha Trang</h2><p className="flex items-center gap-[var(--vp-space-inline-md)] typo-body-s text-foreground-secondary"><MapPin size={16} /> Vinpearl · phòng tiêu chuẩn</p><p className="typo-title-m">{money(roomRate)} <span className="typo-body-s">/ đêm</span></p></>)}
        {pageSection("Kỳ nghỉ của bạn", <><Block><p className="typo-title-s">Ngày nhận phòng</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-m">12/12/2026 · ngày cố định của kịch bản demo</p></Block><Counter label="Số đêm" value={state.nights} max={5} disabled={state.booking === "confirmed" || state.booking === "pending"} onChange={nights => setState(old => ({ ...old, nights }))} /><Counter label="Số khách" value={state.guests} max={4} disabled={state.booking === "confirmed" || state.booking === "pending"} onChange={guests => setState(old => ({ ...old, guests }))} /></>)}
        {pageSection("Xem rõ trước khi đặt", <p className="typo-body-s text-foreground-secondary">Giá và tình trạng phòng là minh họa. Ở sản phẩm thật, giá, khả dụng, chính sách hủy và quyền lợi được xác nhận từ đối tác trước khi tạo đặt chỗ.</p>)}
      </>
      case "booking": return <>
        {pageSection("Thông tin kỳ nghỉ", <Block><p className="typo-title-m">Nghỉ dưỡng Nha Trang</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-m">12/12/2026 · {state.nights} đêm · {state.guests} khách</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Phòng tiêu chuẩn · Vinpearl</p></Block>)}
        {pageSection("Người nhận thông tin", <><TextField label="Họ và tên" autoComplete="name" value={guestName} onChange={e => setGuestName(e.target.value)} error={submitted && !guestName.trim() ? "Nhập họ và tên để tiếp tục" : undefined} /><TextField label="Số điện thoại" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} error={submitted && !/^0\d{9}$/.test(phone) ? "Nhập số điện thoại gồm 10 chữ số, bắt đầu bằng 0" : undefined} /><p className="typo-body-xs text-foreground-secondary">Bạn có thể dùng tên và số điện thoại giả để thử prototype. Dữ liệu này không được gửi đi.</p></>)}
        {pageSection("Tóm tắt chi phí", <ItemList><ItemListItem className="text-foreground" label={`${state.nights} đêm × ${money(roomRate)}`} metadata={money(total)} /><ItemListItem className="text-foreground" label="Số tiền minh họa" metadata={money(total)} /><ItemListItem className="text-foreground" label="Thanh toán" sublabel="Chưa thu tiền trong prototype" /></ItemList>)}
      </>
      case "booking-result": return <>
        {pageSection(state.booking === "confirmed" ? "Kỳ nghỉ đã được xác nhận" : state.booking === "failed" ? "Đặt chỗ chưa hoàn tất" : "Đang chờ đối tác xác nhận", <Block>{state.booking === "confirmed" ? <CircleCheck size={48} /> : <Clock3 size={48} />}<h2 className="mt-[var(--vp-space-stack-lg)] typo-title-l">{state.booking === "confirmed" ? "Hẹn bạn ở Nha Trang" : state.booking === "failed" ? "Chưa có phòng được giữ" : "Yêu cầu đã được ghi nhận"}</h2><p className="mt-[var(--vp-space-stack-md)] typo-body-m">{state.booking === "confirmed" ? "Phòng của bạn đã được giữ trong kịch bản demo. Bạn có thể xem lại ở Hoạt động." : state.booking === "failed" ? "Chưa thu tiền. Bạn có thể kiểm tra lại thông tin hoặc liên hệ hỗ trợ." : "Bạn chưa bị thu tiền. Chỉ hiển thị thành công khi có xác nhận từ hệ thống đặt phòng."}</p><p className="mt-[var(--vp-space-stack-lg)] typo-caption-m">Mã tham chiếu · DEMO-STAY-001</p></Block>)}
        {pageSection("Chi tiết yêu cầu", <ItemList><ItemListItem className="text-foreground" label="Nghỉ dưỡng Nha Trang" sublabel={`12/12/2026 · ${state.nights} đêm · ${state.guests} khách`} /><ItemListItem className="text-foreground" label="Chi phí minh họa" metadata={money(total)} /><ItemListItem className="text-foreground" label="Tiền đã thu" metadata="0đ" /></ItemList>)}
        {state.booking === "pending" && pageSection("Thử phản hồi hệ thống", <><p className="typo-body-s text-foreground-secondary">Hai nút dưới mô phỏng callback của đối tác để duyệt trạng thái; không phải thao tác của khách trong app thật.</p><Button variant="secondary" onClick={() => setState(old => ({ ...old, booking: "confirmed" }))}>Mô phỏng: đối tác xác nhận</Button><Button variant="secondary" onClick={() => setState(old => ({ ...old, booking: "failed" }))}>Mô phỏng: hết phòng</Button></>)}
      </>
      case "activity": return <>
        {pageSection("Đặt dịch vụ", <ItemList>{state.booking === "none" ? <Block><p className="typo-body-m">Bạn chưa có đặt chỗ nào.</p><Button variant="secondary" className="mt-[var(--vp-space-stack-md)]" onClick={() => go("travel")}>Tìm một kỳ nghỉ</Button></Block> : <ItemListItem className="text-foreground" label="Nghỉ dưỡng Nha Trang" sublabel={state.booking === "confirmed" ? "Đã xác nhận · chưa thu tiền" : state.booking === "failed" ? "Không hoàn tất · chưa thu tiền" : "Đang chờ xác nhận · chưa thu tiền"} prefix={icon("hotel")} showChevron onPress={() => go("booking-result")} />}</ItemList>)}
        {pageSection("Điểm và quyền lợi", <ItemList>{state.voucher !== "none" && <><ItemListItem className="text-foreground" label="Đổi quyền lợi ẩm thực" sublabel="Voucher đã được cấp" metadata={`−${voucherCost} VPoint`} prefix={icon("gift")} showChevron onPress={() => go("voucher")} />{state.voucher === "used" && <ItemListItem className="text-foreground" label="Sử dụng voucher ẩm thực" sublabel="Điểm bán đã xác nhận trong demo" prefix={<Check size={22} />} />}</>}<ItemListItem className="text-foreground" label="Số dư ban đầu của kịch bản" metadata="2.480 VPoint" prefix={icon("wallet")} /></ItemList>)}
      </>
      case "tier": return <>
        {pageSection("Giá trị của sự gắn bó", <Block><Crown size={40} /><p className="mt-[var(--vp-space-stack-lg)] typo-title-l">Gold</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-m">Hạng thành viên minh họa giúp bạn xem quyền lợi phù hợp.</p></Block>)}
        {pageSection("Hiểu đúng về hạng", <><p className="typo-body-m">Điểm có thể dùng và điều kiện xét hạng là hai thông tin khác nhau. Dùng điểm không tự đồng nghĩa với tăng hoặc giảm hạng.</p><Block><p className="typo-title-s">Chính sách xét hạng cần xác nhận</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Ngưỡng chi tiêu, cách đồng bộ từ thương hiệu và thời điểm xét chưa được chốt từ tài liệu nguồn. Prototype không đặt một tiến trình phần trăm giả.</p></Block></>)}
      </>
      case "support": return <>
        {pageSection("Mình cùng giải quyết nhé", <><Headphones size={40} /><p className="typo-title-l">Bạn cần hỗ trợ điều gì?</p><div className="flex flex-wrap gap-[var(--vp-space-inline-md)]">{["Voucher không được chấp nhận", "Điểm chưa được ghi nhận", "Đặt phòng đang chờ"].map(topic => <Chip key={topic} selected={supportTopic === topic} className="min-h-[44px] whitespace-normal text-left" onPress={() => { setSupportTopic(topic); setSupportSent(false) }}>{topic}</Chip>)}</div></>)}
        {pageSection("Thông tin đi cùng yêu cầu", <Block><p className="typo-title-s">{supportTopic}</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">{supportTopic.startsWith("Đặt") ? "Tham chiếu: DEMO-STAY-001" : "Tham chiếu: VC-DEMO-001"}</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Trạng thái điểm và quyền lợi được giữ lại để khách không phải mô tả từ đầu.</p></Block>)}
        {supportSent && pageSection("Yêu cầu đã được lưu trong demo", <Block><Badge variant="success">DEMO-HELP-001</Badge><p className="mt-[var(--vp-space-stack-md)] typo-body-m">Ở sản phẩm thật, yêu cầu sẽ được giao cho bộ phận chịu trách nhiệm và có thời gian phản hồi. Prototype chưa gửi yêu cầu tới nhân viên.</p></Block>)}
      </>
    }
  }

  function action() {
    if (screen === "benefit") return <Button variant="primary" className="w-full" onClick={() => go(state.voucher === "none" ? "redeem" : "voucher")}>{state.voucher === "none" ? `Đổi bằng ${voucherCost} VPoint` : "Xem voucher đã đổi"}</Button>
    if (screen === "redeem") return <Button variant="primary" className="w-full" disabled={state.points < voucherCost || state.voucher !== "none"} onClick={redeem}>Xác nhận đổi quyền lợi</Button>
    if (screen === "voucher") return state.voucher === "ready" ? <Button variant="primary" className="w-full" onClick={() => setState(old => ({ ...old, voucher: "used" }))}>Mô phỏng: điểm bán xác nhận</Button> : <Button variant="primary" className="w-full" onClick={() => go("activity")}>Xem lịch sử sử dụng</Button>
    if (screen === "travel") return <Button variant="primary" className="w-full" onClick={() => go(state.booking === "confirmed" ? "booking-result" : "booking")}>{state.booking === "confirmed" ? "Xem đặt chỗ hiện có" : `Tiếp tục · ${money(total)}`}</Button>
    if (screen === "booking") return <Button variant="primary" className="w-full" onClick={book}>Gửi yêu cầu đặt phòng thử</Button>
    if (screen === "booking-result") return <Button variant="primary" className="w-full" onClick={() => go(state.booking === "failed" ? "booking" : "activity")}>{state.booking === "failed" ? "Kiểm tra và thử lại" : "Xem hoạt động"}</Button>
    if (screen === "support") return <Button variant="primary" className="w-full" disabled={supportSent} onClick={() => setSupportSent(true)}>{supportSent ? "Đã lưu yêu cầu trong demo" : "Tạo yêu cầu hỗ trợ thử"}</Button>
    if (screen === "tier") return <Button variant="primary" className="w-full" onClick={() => go("benefit")}>Xem quyền lợi đang có</Button>
    return null
  }

  return <main className="min-h-dvh bg-secondary text-foreground lg:flex lg:items-start lg:justify-center lg:gap-[var(--vp-space-section-group-gap)] lg:p-[var(--vp-space-section-gap)]">
    <aside className="hidden w-[300px] shrink-0 lg:block">
      <Badge>Product prototype · v0.1</Badge><h1 className="mt-[var(--vp-space-section-gap)] typo-heading-m">VinClub bắt đầu từ việc dùng được giá trị.</h1><p className="mt-[var(--vp-space-stack-lg)] typo-body-m text-foreground-secondary">{product.firstRelease}</p>
      <div className="mt-[var(--vp-space-section-gap)] flex flex-col gap-[var(--vp-space-stack-sm)]">{scenarios.map(item => <Button key={item.screen} variant="secondary" className="justify-start min-h-[48px]" onClick={() => tab(item.screen)}>{item.label}</Button>)}</div>
      <p className="mt-[var(--vp-space-section-gap)] typo-body-s text-foreground-secondary">Prototype trung tính để duyệt logic sản phẩm. Chưa chọn phong cách Sơn mài, Lumen hay Paperfold.</p>
      <p className="mt-[var(--vp-space-stack-md)] typo-body-xs text-foreground-secondary">Toàn bộ số liệu, giá, điểm và trạng thái là minh họa. Không có kết nối hay giao dịch thật.</p>
      <Button variant="secondary" className="mt-[var(--vp-space-stack-lg)]" onClick={reset}>Đặt lại dữ liệu demo</Button>
    </aside>
    <div className="relative mx-auto flex h-dvh min-h-[640px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-foreground lg:h-[844px] lg:rounded-28">
      <Header title={titles[screen]} leading={!isMain ? <Button variant="secondary" className="size-[44px] p-0" aria-label="Quay lại" onClick={back}><ChevronLeft size={22} /></Button> : undefined} trailing={<Button variant="secondary" className="size-[44px] p-0" aria-label="Xem hoạt động" onClick={() => go("activity")}><Bell size={20} /></Button>} />
      <div className="shrink-0 px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-xs)] bg-secondary"><p className="typo-body-xs text-foreground-secondary">Bản thử sản phẩm · dữ liệu minh họa</p></div>
      <div ref={contentRef} className="min-h-0 flex-1 overflow-y-auto pb-[var(--vp-space-section-gap)]" data-screen={screen}>
        {renderContent()}
      </div>
      <FixedBottom showHomeIndicator className="static shrink-0">
        {isMain ? <nav aria-label="Điều hướng chính" className="grid grid-cols-4 gap-[var(--vp-space-inline-xs)]">{([{ key: "home", label: "Trang chủ", Icon: Home }, { key: "discover", label: "Khám phá", Icon: Compass }, { key: "wallet", label: "Ví & điểm", Icon: Wallet }, { key: "member", label: "Hội viên", Icon: Crown }] as const).map(({ key, label, Icon }) => <Button key={key} variant="secondary" onClick={() => tab(key)} aria-current={screen === key ? "page" : undefined} className="min-h-[52px] px-0 py-[var(--vp-space-stack-xs)] [&>span:last-child]:flex-col [&>span:last-child]:gap-[var(--vp-space-stack-xs)]"><Icon size={20} strokeWidth={screen === key ? 2.5 : 1.5} /><span className="typo-caption-2xs">{label}</span></Button>)}</nav> : action()}
      </FixedBottom>
    </div>
    <aside className="hidden w-[260px] shrink-0 xl:block"><p className="typo-caption-m-caps">Duyệt sản phẩm qua hành vi</p><h2 className="mt-[var(--vp-space-stack-lg)] typo-title-l">{titles[screen]}</h2><p className="mt-[var(--vp-space-stack-md)] typo-body-m text-foreground-secondary">{scenarios.find(item => item.screen === screen)?.note ?? "Kiểm tra thông tin, kết quả và đường phục hồi của từng hành động."}</p><Section title="Luồng 1"><p className="typo-body-s">Trang chủ → quyền lợi → xác nhận đổi → xuất trình mã → điểm bán xác nhận → lịch sử.</p></Section><div className="mt-[var(--vp-space-stack-lg)]"><Section title="Luồng 2"><p className="typo-body-s">Khám phá → chọn kỳ nghỉ → thông tin khách → yêu cầu → chờ / xác nhận / thất bại.</p></Section></div><p className="mt-[var(--vp-space-section-gap)] typo-body-xs text-foreground-secondary">Mô phỏng callback đặt ở màn kết quả để review, không phải thao tác khách hàng của app thật.</p></aside>
  </main>
}

function Counter({ label, value, max, disabled, onChange }: { label: string; value: number; max: number; disabled?: boolean; onChange: (value: number) => void }) {
  return <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] rounded-28 bg-secondary p-[var(--vp-space-card-padding)]"><span className="typo-title-s">{label}</span><div className="flex items-center gap-[var(--vp-space-inline-lg)]"><Button variant="secondary" aria-label={`Giảm ${label.toLowerCase()}`} disabled={disabled || value <= 1} className="size-[44px] p-0" onClick={() => onChange(value - 1)}><Minus size={18} /></Button><span className="min-w-[20px] typo-title-s">{value}</span><Button variant="secondary" aria-label={`Tăng ${label.toLowerCase()}`} disabled={disabled || value >= max} className="size-[44px] p-0" onClick={() => onChange(value + 1)}><Plus size={18} /></Button></div></div>
}
