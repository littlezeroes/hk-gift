"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowRight01Icon, BankIcon, Calendar03Icon, Clock03Icon, File01Icon, HelpCircleIcon, MoneyBag01Icon, SecurityCheckIcon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { cn } from "@core/lib/utils"

const options = [
  { name: "Gần bản gốc", description: "Giữ cấu trúc Figma, làm rõ khoản đến hạn và hành động chính." },
  { name: "Ưu tiên thanh toán", description: "Số tiền và hạn trả nổi bật; nút thanh toán luôn trong tầm tay." },
  { name: "Dạng hóa đơn", description: "Gom thông tin thành một phiếu thanh toán dễ kiểm tra." },
  { name: "Tối giản", description: "Ít khối nền, ưu tiên chữ và các hàng thông tin rõ ràng." },
  { name: "Dashboard", description: "Tách khoản cần trả, hợp đồng và tiện ích thành các khối riêng." },
]
type Sheet = "payment" | "contract" | "partner" | null
type View = "loan" | "history" | "faq"
const Icon = ({ icon, size = 24, className }: { icon: IconSvgElement; size?: number; className?: string }) => <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} color="currentColor" className={className} />
/* Khối large title của Header DLS dưới nav (không lặp status bar / nav) — tiêu đề khối nội dung trong màn thử. */
const LargeTitle = ({ children }: { children: string }) => <Header hostTypography variant="large-title" showStatusBar={false} showNavigationBar={false} background={false} className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-xs)]" largeTitle={children} />

export default function LoanOptions() {
  const [option, setOption] = useState(1)
  const [view, setView] = useState<View>("loan")
  const [expanded, setExpanded] = useState(false)
  const [sheet, setSheet] = useState<Sheet>(null)
  const [question, setQuestion] = useState<number | null>(0)
  useEffect(() => {
    const number = Number(new URLSearchParams(window.location.search).get("option"))
    if (number >= 1 && number <= 5) setOption(number)
  }, [])
  useEffect(() => {
    if (!sheet) return
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSheet(null) }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [sheet])
  function select(number: number) {
    setOption(number); setView("loan"); setExpanded(false)
    window.history.replaceState(null, "", `?option=${number}`)
  }
  const floatingPayment = option === 2 || option === 4
  const payment = <Button variant="primary" className="w-full" onClick={() => setSheet("payment")}>Thanh toán ngay</Button>
  const contract = <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]"><TextButton className="text-foreground min-h-11" size="20" onClick={() => setSheet("contract")}>Hợp đồng *2334 <Icon icon={ArrowRight01Icon} size={16} /></TextButton><Badge variant="info" className="rounded-8">Đang trả</Badge></div>
  const details = <div className="mt-[var(--vp-space-stack-md)]"><TextButton size="20" className="w-full min-h-11 justify-between text-foreground-secondary" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>Chi tiết dư nợ <Icon icon={ArrowDown01Icon} size={18} className={cn("transition-transform", expanded && "rotate-180")} /></TextButton>{expanded && <div className="rounded-8 bg-secondary p-[var(--vp-space-card-padding-compact)] typo-body-s"><dl className="grid grid-cols-2 gap-[var(--vp-space-inline-md)]"><dt>Khoản vay ban đầu</dt><dd className="text-right font-semibold">12.000.000đ</dd><dt>Thời hạn vay</dt><dd className="text-right">6 tháng</dd><dt>Dư nợ đến hạn</dt><dd className="text-right font-semibold">2.355.300đ</dd><dt>Hạn thanh toán</dt><dd className="text-right">12/11/2026</dd></dl></div>}</div>
  const amount = <><p className="typo-body-s text-foreground-secondary">Dư nợ đến hạn</p><p className="typo-heading-m mt-[var(--vp-space-stack-xs)] tabular-nums tracking-tight">2.355.300 <span className="typo-title-l">₫</span></p></>
  const due = <div className="flex items-center gap-[var(--vp-space-inline-md)] typo-body-s"><Icon icon={Calendar03Icon} size={18} className="text-foreground-brand" /><span>Hạn thanh toán <strong>12/11/2026</strong></span></div>
  const services = (rows = false) => <div className={cn("grid gap-[var(--vp-space-inline-lg)]", !rows && "grid-cols-2")}>
    {[{ title: "Lịch sử khoản vay", src: "history", action: () => setView("history") }, { title: "Đối tác giải ngân", src: "partner", action: () => setSheet("partner") }].map(item => <Button key={item.src} variant="secondary" onClick={item.action} className="h-auto justify-start whitespace-normal text-left px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding-compact)]"><span className={cn("relative flex w-full gap-[var(--vp-space-inline-md)]", rows ? "items-center" : "min-h-[88px] flex-col items-start")}><Image src={`/cash-loan/dashboard/${item.src}.png`} alt="" width={40} height={40} className="size-10 shrink-0 object-contain" /><span className="typo-title-xs flex-1">{item.title}</span>{rows && <Icon icon={ArrowRight01Icon} size={18} />}</span></Button>)}
  </div>
  const faqs = [
    ["Tôi cần thanh toán khi nào?", "Hạn thanh toán của khoản đang hiển thị là 12/11/2026. Bạn có thể kiểm tra số tiền đến hạn trước khi thanh toán."],
    ["Xem thông tin hợp đồng ở đâu?", "Bấm Hợp đồng *2334 để xem số tiền vay và thời hạn của hợp đồng."],
    ["Ai cung cấp khoản vay?", "Khoản vay được cung cấp bởi tổ chức tài chính. Thông tin đối tác cụ thể cần được xác nhận trong hợp đồng."],
  ]
  return <div data-brand="gsm" className="min-h-dvh bg-secondary text-foreground">
    <div className="mx-auto max-w-[1120px] px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)] lg:grid lg:grid-cols-[280px_1fr] lg:gap-[var(--vp-space-section-break-spacious)]">
      <aside className="mb-[var(--vp-space-stack-xl)] lg:sticky lg:top-[var(--vp-space-section-gap)] lg:self-start">
        <p className="typo-caption-m text-foreground-brand">UI REVIEW · 5 PHƯƠNG ÁN</p>
        {/* dls-allow: raw-heading-header — tiêu đề board review (trang tài liệu so sánh phương án), không phải màn app */}
        <h1 className="typo-title-l mt-[var(--vp-space-stack-sm)]">Vay nhanh</h1>{/* dls-allow: hand-made-large-title — tiêu đề board review, không phải màn app */}<p className="typo-body-s mt-[var(--vp-space-stack-sm)] text-foreground-secondary">Chọn phương án để thử giao diện và thao tác.</p>
        <div className="mt-[var(--vp-space-stack-lg)] flex gap-[var(--vp-space-stack-sm)] overflow-x-auto pb-[var(--vp-space-stack-sm)] lg:flex-col" aria-label="Chọn phương án UI">{options.map((item, index) => <Button variant="secondary" key={item.name} size="32" aria-pressed={option === index + 1} onClick={() => select(index + 1)} className={cn("shrink-0 justify-start min-h-11", option === index + 1 && "ring-2 ring-brand")}>{index + 1}. {item.name}</Button>)}</div>
        <p className="typo-body-s mt-[var(--vp-space-stack-md)] text-foreground-secondary">{options[option - 1].description}</p>
        <p className="typo-caption-m-subtle mt-[var(--vp-space-stack-lg)] text-foreground-tertiary">Dữ liệu từ Figma · Chưa kết nối giao dịch thực</p>
      </aside>
      <main key={option} data-testid="phone" className="relative mx-auto h-[min(844px,calc(100dvh-24px))] min-h-[660px] w-full max-w-[430px] overflow-hidden rounded-28 bg-background shadow-[var(--shadow-soft)]">
        <div className={cn("h-full overflow-y-auto", floatingPayment && view === "loan" ? "pb-[var(--vp-layout-clearance-loan-payment)]" : "pb-[calc(var(--vp-layout-clearance-action)_+_var(--vp-space-stack-lg))]")}>
          <Header hostTypography title={view === "loan" ? "Vay nhanh" : view === "history" ? "Lịch sử khoản vay" : "Hỏi đáp"} className={cn(option === 1 ? "bg-brand-subtle pb-[var(--vp-space-card-padding-spacious)]" : "bg-background")} leading={<IconButton icon="back" label="Quay lại" onClick={() => view === "loan" ? window.location.assign("/cash-loan") : setView("loan")} />} trailing={<IconButton icon={HelpCircleIcon} label="Hỗ trợ" onClick={() => setView("faq")} />} />
          {view === "loan" ? <>
            <LargeTitle>{option === 2 ? "Khoản cần thanh toán" : option === 4 ? "Khoản vay đang trả" : "Khoản vay của tôi"}</LargeTitle>
            <section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
              {option === 1 && <div className="overflow-hidden rounded-14 bg-brand-subtle"><div className="px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">{contract}</div><div className="rounded-14 bg-background p-[var(--vp-space-card-padding)] shadow-[var(--shadow-soft)]"><div className="flex justify-between gap-[var(--vp-space-inline-md)]"><div>{amount}</div><div className="pt-[var(--vp-space-stack-xs)] text-right"><p className="typo-body-xs text-foreground-secondary">Hạn thanh toán</p><p className="typo-title-xs mt-[var(--vp-space-stack-sm)]">12/11/2026</p></div></div>{details}<div className="mt-[var(--vp-space-stack-md)]">{payment}</div><p className="typo-body-xs mt-[var(--vp-space-stack-md)] text-foreground-secondary">Khoản vay 12.000.000đ · 6 tháng</p></div></div>}
              {option === 2 && <><div className="rounded-14 bg-brand-subtle p-[var(--vp-space-card-padding)]"><div className="mb-[var(--vp-space-stack-xl)]">{contract}</div>{amount}<div className="mt-[var(--vp-space-stack-lg)]">{due}</div></div><div className="mt-[var(--vp-space-stack-md)] rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding-compact)]"><p className="typo-title-s">Thông tin khoản vay</p><p className="typo-body-s mt-[var(--vp-space-stack-xs)] text-foreground-secondary">12.000.000đ · Thời hạn 6 tháng</p>{details}</div></>}
              {option === 3 && <div className="rounded-14 border border-border-bold overflow-hidden"><div className="bg-brand-subtle px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding-compact)]"><div className="flex items-center gap-[var(--vp-space-inline-md)] typo-title-s"><Icon icon={File01Icon} size={20} className="text-foreground-brand" />Phiếu thanh toán</div></div><div className="p-[var(--vp-space-card-padding)]">{contract}<div className="mt-[var(--vp-space-stack-lg)]">{amount}</div><div className="mt-[var(--vp-space-stack-lg)] rounded-8 bg-secondary p-[var(--vp-space-card-padding-compact)]">{due}</div><dl className="mt-[var(--vp-space-stack-xl)] grid grid-cols-2 gap-[var(--vp-space-inline-lg)] typo-body-s"><dt className="text-foreground-secondary">Số tiền vay</dt><dd className="text-right font-semibold">12.000.000đ</dd><dt className="text-foreground-secondary">Thời hạn</dt><dd className="text-right">6 tháng</dd></dl>{details}<div className="mt-[var(--vp-space-stack-lg)]">{payment}</div></div></div>}
              {option === 4 && <><div>{contract}</div><div className="mt-[var(--vp-space-section-gap)]">{amount}</div><div className="mt-[var(--vp-space-stack-lg)]">{due}</div><dl className="mt-[var(--vp-space-section-gap)] grid grid-cols-2 gap-[var(--vp-space-inline-lg)] typo-body-s"><dt className="text-foreground-secondary">Khoản vay ban đầu</dt><dd className="text-right font-semibold">12.000.000đ</dd><dt className="text-foreground-secondary">Thời hạn vay</dt><dd className="text-right">6 tháng</dd></dl>{details}</>}
              {option === 5 && <><div className="rounded-14 bg-brand-subtle p-[var(--vp-space-card-padding)]"><div className="flex items-center justify-between"><p className="typo-caption-m text-foreground-secondary">THANH TOÁN SẮP TỚI</p><Icon icon={Calendar03Icon} size={22} className="text-foreground-brand" /></div><div className="mt-[var(--vp-space-stack-lg)]">{amount}</div><div className="mt-[var(--vp-space-stack-md)]">{due}</div><div className="mt-[var(--vp-space-stack-xl)]">{payment}</div></div><div className="mt-[var(--vp-space-stack-md)] rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">{contract}<div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-card-padding-compact)]"><div><p className="typo-body-xs text-foreground-secondary">Khoản vay</p><p className="typo-title-s">12.000.000đ</p></div><div><p className="typo-body-xs text-foreground-secondary">Thời hạn</p><p className="typo-title-s">6 tháng</p></div></div>{details}</div></>}
            </section>
            <section className="px-[var(--vp-space-screen-inset)]"><h2 className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">Tiện ích khoản vay</h2>{services(option === 3 || option === 4)}</section>
            <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-card-padding-spacious)] pb-[var(--vp-space-card-padding-compact)] flex items-start gap-[var(--vp-space-inline-md)] text-foreground-tertiary"><Icon icon={SecurityCheckIcon} size={16} className="mt-[var(--vp-space-stack-xs)] shrink-0" /><p className="typo-body-xs">Khoản vay nhanh được cung cấp và chịu trách nhiệm bởi tổ chức tài chính. GSM là giải pháp nền tảng.</p></div>
          </> : view === "history" ? <><LargeTitle>Hợp đồng hiện tại</LargeTitle><section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]"><div className="rounded-14 bg-secondary p-[var(--vp-space-card-padding)]">{contract}<p className="typo-title-l mt-[var(--vp-space-stack-lg)]">12.000.000đ</p><p className="typo-body-s mt-[var(--vp-space-stack-sm)]">Thời hạn 6 tháng</p><p className="typo-body-s mt-[var(--vp-space-stack-xl)] text-foreground-secondary">Chưa có dữ liệu giao dịch thanh toán trong bản xem thử.</p><Button variant="secondary" className="w-full mt-[var(--vp-space-stack-lg)]" onClick={() => setView("loan")}>Xem khoản đến hạn</Button></div></section></> : <><LargeTitle>Bạn cần hỗ trợ gì?</LargeTitle><section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]"><div className="flex flex-col gap-[var(--vp-space-stack-md)]">{faqs.map(([title, answer], index) => <div className="rounded-14 bg-secondary p-[var(--vp-space-card-padding)]" key={title}><TextButton className="text-foreground w-full h-auto min-h-11 whitespace-normal text-left justify-between gap-[var(--vp-space-inline-lg)]" size="20" aria-expanded={question === index} onClick={() => setQuestion(question === index ? null : index)}>{title}<Icon icon={ArrowDown01Icon} size={18} className="shrink-0" /></TextButton>{question === index && <p className="typo-body-s mt-[var(--vp-space-stack-sm)] text-foreground-secondary">{answer}</p>}</div>)}</div></section></>}
        </div>
        <FixedBottom showHomeIndicator className="absolute bg-background">
          {floatingPayment && view === "loan" && <div className="pb-[var(--vp-space-card-padding-compact)]">{payment}</div>}
          <GlassBar className="static translate-x-0 mx-auto w-fit shadow-none rounded-14 bg-secondary" items={[{ value: "loan", label: "Vay nhanh", icon: <Icon icon={MoneyBag01Icon} /> }, { value: "history", label: "Lịch sử", icon: <Icon icon={Clock03Icon} /> }, { value: "faq", label: "Hỏi đáp", icon: <Icon icon={HelpCircleIcon} /> }]} activeItem={view} onItemChange={value => setView(value as View)} />
        </FixedBottom>
      </main>
    </div>
    <BottomSheet open={sheet !== null} onClose={() => setSheet(null)} title={sheet === "payment" ? "Kiểm tra thanh toán" : sheet === "partner" ? "Đối tác giải ngân" : "Hợp đồng *2334"} className="max-w-[430px]" headerRight={<IconButton icon="close" label="Đóng" size="24" tone="default" onClick={() => setSheet(null)} />}>
      {sheet === "payment" ? <div className="py-[var(--vp-space-card-padding-compact)]"><p className="typo-body-s text-foreground-secondary">Số tiền đến hạn</p><p className="typo-heading-m mt-[var(--vp-space-stack-xs)]">2.355.300đ</p><dl className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)] mt-[var(--vp-space-stack-xl)] typo-body-s"><dt>Hợp đồng</dt><dd className="text-right">*2334</dd><dt>Hạn thanh toán</dt><dd className="text-right">12/11/2026</dd></dl><p className="typo-body-s mt-[var(--vp-space-stack-xl)] text-foreground-secondary">Đây là bản xem thử UI. Chưa kết nối phương thức thanh toán.</p><Button variant="secondary" className="w-full mt-[var(--vp-space-stack-xl)]" onClick={() => setSheet(null)}>Đã kiểm tra</Button></div> : sheet === "partner" ? <div className="py-[var(--vp-space-card-padding)]"><Icon icon={BankIcon} size={32} className="text-foreground-brand" /><p className="typo-title-s mt-[var(--vp-space-stack-lg)]">Tổ chức tài chính cung cấp khoản vay</p><p className="typo-body-s mt-[var(--vp-space-stack-sm)] text-foreground-secondary">Tên và thông tin liên hệ của đối tác chưa có trong màn Figma này. Vui lòng xem thông tin chính thức trong hợp đồng.</p></div> : <dl className="grid grid-cols-2 gap-[var(--vp-space-item-gap)] py-[var(--vp-space-card-padding-spacious)] typo-body-m"><dt>Số hợp đồng</dt><dd className="text-right">*2334</dd><dt>Số tiền vay</dt><dd className="text-right">12.000.000đ</dd><dt>Thời hạn</dt><dd className="text-right">6 tháng</dd><dt>Trạng thái</dt><dd className="text-right">Đang trả</dd></dl>}
    </BottomSheet>
  </div>
}
