"use client"

/*
 * VinPay Earn · [Screen] Hợp đồng — shared body (Figma k8O71GbRiiWsL0xG0f1qSh)
 *   40027140:64759  mở tài liệu — FAB "Bấm để đến cuối trang" (note 40027140:64594: FAB hiện khi mở, ẩn khi đã xuống cuối)
 *   40027159:103392 cuộn tới cuối — bottom bar ký consent "Đăng ký" (note 40027140:64593)
 *   40039592:96752 / 96820 case tách riêng consent (note 40039592:97019) — 2 checkbox, CTA disabled tới khi tick đủ
 * The Figma "HTML" placeholder is rendered as a scrollable contract text.
 */

import * as React from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { cn } from "@core/lib/utils"
import { EarnNav, HomeIndicator } from "../_nav"
import { IcArrowDown } from "../_icons"
import { useBrandWalletText as useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"

export const CONTRACT_TITLE = "Hợp đồng Hợp tác kinh doanh"

const CLAUSES: [string, string[]][] = [
  ["Điều 1. Các bên tham gia", [
    "Bên A: Công ty Cổ phần WealthNet — đơn vị cung cấp sản phẩm VinPay Earn, có trụ sở và giấy phép theo quy định của pháp luật Việt Nam.",
    "Bên B: Khách hàng là cá nhân đã đăng ký tài khoản VinPay, đã định danh điện tử (eKYC) và đồng ý với các điều khoản của Hợp đồng này.",
  ]],
  ["Điều 2. Mục đích hợp tác", [
    "Bên B góp vốn bằng số dư trong Ví VinPay Earn để Bên A sử dụng vào hoạt động kinh doanh hợp pháp. Lợi nhuận được phân chia cho Bên B theo tỷ lệ công bố tại từng thời điểm trên ứng dụng.",
  ]],
  ["Điều 3. Lợi nhuận và thời điểm chi trả", [
    "Lợi nhuận được tính theo ngày trên số dư cuối ngày của Bên B và được tổng hợp theo chu kỳ tháng.",
    "Lợi nhuận được chi trả trong vòng 5 ngày làm việc đầu tiên của tháng tiếp theo (không bao gồm Thứ Bảy, Chủ Nhật, ngày lễ, Tết theo quy định của pháp luật).",
  ]],
  ["Điều 4. Nạp và rút tiền", [
    "Bên B được nạp thêm hoặc rút một phần hay toàn bộ số dư bất kỳ lúc nào. Giao dịch rút được xử lý tức thì và miễn phí, trừ trường hợp hệ thống bảo trì hoặc theo yêu cầu của cơ quan nhà nước có thẩm quyền.",
    "Số dư tối đa của Ví VinPay Earn tuân theo hạn mức được công bố trên ứng dụng.",
  ]],
  ["Điều 5. Quyền và nghĩa vụ của Bên A", [
    "Quản lý, sử dụng vốn góp đúng mục đích; công bố minh bạch tỷ lệ lợi nhuận; bảo mật thông tin của Bên B; chi trả lợi nhuận đúng hạn theo Điều 3.",
  ]],
  ["Điều 6. Quyền và nghĩa vụ của Bên B", [
    "Cung cấp thông tin chính xác, trung thực; tự chịu trách nhiệm về nguồn tiền góp vốn; không sử dụng sản phẩm cho mục đích rửa tiền, tài trợ khủng bố hoặc vi phạm pháp luật.",
  ]],
  ["Điều 7. Bảo vệ dữ liệu cá nhân", [
    "Các bên cam kết xử lý dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP và Chính sách Bảo vệ Dữ liệu Cá nhân của VinPay và WealthNet.",
  ]],
  ["Điều 8. Chấm dứt Hợp đồng", [
    "Bên B có thể chấm dứt Hợp đồng bằng cách huỷ sử dụng VinPay Earn trên ứng dụng sau khi đã rút toàn bộ số dư. Lợi nhuận phát sinh đến thời điểm chấm dứt vẫn được chi trả theo Điều 3.",
  ]],
  ["Điều 9. Giải quyết tranh chấp", [
    "Mọi tranh chấp được ưu tiên giải quyết thông qua thương lượng. Trường hợp không thương lượng được, tranh chấp sẽ được giải quyết tại Toà án có thẩm quyền theo quy định của pháp luật Việt Nam.",
  ]],
  ["Điều 10. Hiệu lực", [
    "Hợp đồng có hiệu lực kể từ thời điểm Bên B xác nhận đăng ký điện tử trên ứng dụng VinPay và có giá trị pháp lý như hợp đồng bằng văn bản.",
  ]],
]

export function ContractText({ className }: { className?: string }) {
  const bt = useBrandText()
  return (
    <article className={cn("px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)] font-body text-[14px] leading-[20px] text-foreground", className)}>
      <h1 className="mb-[var(--vp-space-stack-xs)] text-center font-title text-[16px] font-semibold leading-[24px]">HỢP ĐỒNG HỢP TÁC KINH DOANH</h1>
      <p className="mb-[var(--vp-space-stack-lg)] text-center text-foreground-secondary">Số: VSE-2026/WN</p>
      {CLAUSES.map(([h, ps]) => (
        <section key={h} className="mb-[var(--vp-space-stack-lg)]">
          <h2 className="mb-[var(--vp-space-stack-xs)] font-title font-semibold">{h}</h2>
          {ps.map((p) => (
            <p key={p.slice(0, 24)} className="mb-[var(--vp-space-stack-xs)]">{bt(p)}</p>
          ))}
        </section>
      ))}
    </article>
  )
}

/** "Bằng việc bấm đăng ký…" T&C block (Body/XS) */
export function ConsentNote() {
  return (
    <p className="font-body text-[12px] leading-[20px] text-foreground-secondary">
      Bằng việc bấm đăng ký, tôi xác nhận:
      <br />
      1. Dữ liệu cá nhân của tôi trong Hợp đồng Hợp tác kinh doanh là chính xác.
      <br />
      2. Đã đọc, hiểu rõ và chấp nhận các điều khoản trong <span className="text-foreground">{CONTRACT_TITLE}</span>
    </p>
  )
}

export type ContractMode = "plain" | "consent" | "single"

export function ContractScreen({
  mode = "plain",
  initialAtEnd = false,
  initialChecked = false,
  titleSize = 18,
  onSubmit,
  overlay,
  autoReceive = false,
  mark = false,
}: {
  /** single: V-Smart Earn IjKFkmh6cvBQCwsCeD0iiz 40021441:39145 — "Gom gọn consent thành 1" */
  autoReceive?: boolean
  /** highlight the proposed clause (review page only) */
  mark?: boolean
  mode?: ContractMode
  initialAtEnd?: boolean
  initialChecked?: boolean
  titleSize?: 16 | 18
  onSubmit?: () => void
  overlay?: React.ReactNode
}) {
  const scroller = React.useRef<HTMLDivElement>(null)
  const [atEnd, setAtEnd] = React.useState(initialAtEnd)
  const [c1, setC1] = React.useState(initialChecked)
  const [c2, setC2] = React.useState(initialChecked)
  React.useLayoutEffect(() => { if(initialAtEnd && scroller.current)scroller.current.scrollTop=scroller.current.scrollHeight }, [initialAtEnd])

  const onScroll = () => {
    const el = scroller.current
    if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 8) setAtEnd(true)
  }
  const toEnd = () => {
    const el = scroller.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }

  const canSubmit = mode === "plain" || (mode === "single" ? c1 : c1 && c2)
  const link = "text-foreground-brand no-underline"

  return (
    <div className="relative flex h-[100dvh] w-full max-w-[390px] flex-col overflow-hidden bg-sub-primary text-foreground">
      <EarnNav
        title={CONTRACT_TITLE}
        align={mode === "plain" ? "center" : "left"}
        titleClassName={titleSize === 16 ? "text-[16px] leading-[24px] top-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-stack-md))]" : undefined}
      />

      <div ref={scroller} onScroll={onScroll} className="min-h-0 flex-1 overflow-y-auto">
        <ContractText />
      </div>

      {!atEnd && (
        <>
          <div className="absolute bottom-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-detail-stack))] inset-x-[var(--vp-space-screen-inset)] flex justify-center">{/* user 2026-11-27: nút nổi nền đen chữ trắng (Button DLS secondary, tô token foreground/background + đổ bóng dialog). */}<Button variant="secondary" onClick={toEnd} leftIcon={<IcArrowDown />} className="max-w-full whitespace-nowrap !bg-foreground !text-background [&_svg]:!text-background shadow-[var(--vp-elevation-dialog)]">Bấm để đến cuối trang</Button></div>
          <HomeIndicator className="absolute bottom-0 left-0" />
        </>
      )}

      {atEnd && (
        <div className="shrink-0 bg-background">
          {mode === "plain" ? (
            <div className="px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-sm)]">
              <ConsentNote />
            </div>
          ) : mode === "single" ? (
            <label className="flex items-start gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-sm)]">
              <Checkbox checked={c1} onChange={setC1} aria-label="Xác nhận và đồng ý điều khoản" className={`mt-[var(--vp-space-2)] ${c1 ? "" : "border-border-bold"}`} />
              <span className="flex-1 font-body text-[12px] leading-[20px] text-foreground-secondary">
                Tôi xác nhận các thông tin cá nhân cung cấp là chính xác, đồng thời đã đọc, hiểu rõ và chấp nhận các điều khoản trong {CONTRACT_TITLE}
                {autoReceive ? (
                  <>, <span className={mark ? "rounded-[var(--vp-radius-surface-corner-small)] bg-warning-subtle px-[var(--vp-space-detail-gap)] text-foreground shadow-[inset_0_0_0_1px_var(--warning)]" : undefined}>bao gồm việc tiền chuyển đến Ví được tự động nhận vào Số dư sinh lời</span>.</>
                ) : "."}
              </span>
            </label>
          ) : (
            <>
              <label className="flex items-start gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-sm)]">
                <Checkbox checked={c1} onChange={setC1} aria-label="Xác nhận dữ liệu cá nhân" className={`mt-[var(--vp-space-2)] ${c1 ? "" : "border-border-bold"}`} />
                <span className="flex-1 font-body text-[12px] leading-[20px] text-foreground-secondary">
                  Tôi xác nhận rằng dữ liệu cá nhân của tôi trong <a href="#" onClick={(e) => { e.preventDefault(); scroller.current?.scrollTo({ top: 0, behavior: "smooth" }) }} className={link}>{CONTRACT_TITLE}</a> là chính xác.
                </span>
              </label>
              <label className="flex items-start gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-sm)]">
                <Checkbox checked={c2} onChange={setC2} aria-label="Đồng ý điều khoản hợp đồng" className={`mt-[var(--vp-space-2)] ${c2 ? "" : "border-border-bold"}`} />
                <span className="flex-1 font-body text-[12px] leading-[20px] text-foreground-secondary">
                  Tôi xác nhận đã đọc, hiểu rõ và chấp nhận các điều khoản trong <a href="#" onClick={(e) => { e.preventDefault(); scroller.current?.scrollTo({ top: 0, behavior: "smooth" }) }} className={link}>{CONTRACT_TITLE}</a>
                </span>
              </label>
            </>
          )}
          <div className="px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-md)]">
            <Button variant="primary" className="w-full" disabled={!canSubmit} onClick={onSubmit}>
              Đăng ký
            </Button>
          </div>
          <HomeIndicator />
        </div>
      )}

      {overlay}
    </div>
  )
}
