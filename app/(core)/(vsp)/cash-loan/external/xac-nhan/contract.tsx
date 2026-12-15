"use client"

/*
 * Ký hợp đồng — Figma B59vkwL2oTi5tjhBfNij3p node 64:216176 "Contract Form"
 * (3 trạng thái trong section 64:214740: 64:214742 có FAB → 64:214741 tới cuối, chưa tick → 64:214743 đã tick).
 * Nội dung hợp đồng: Figma để vùng "HTML" (2 Paper) → hiển thị ảnh trang hợp đồng 64:216227 / 64:216228.
 * Luật Figma: bấm FAB → cuộn tới cuối; cuộn tới cuối → hiện bottom bar; tick consent → bật CTA.
 * Figma không có bước OTP ký → CTA đi thẳng trang-thai-processing.
 * State dựng sẵn: "unscrolled" (64:214742, có FAB, chưa có bottom bar) · "unchecked" (64:214741, đã cuộn hết, chưa tick, CTA tắt).
 */

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader, LoanStepper } from "./_shared"

const PAGES = ["/cash-loan/external/xac-nhan/contract-page.png", "/cash-loan/external/xac-nhan/contract-page.png"]

export type ContractState = "unscrolled" | "unchecked"

export default function XacNhanContract({ initial = "unscrolled" }: { initial?: ContractState }) {
  const { go } = useFlow()
  const anchor = useRef<HTMLDivElement>(null)
  const startAtEnd = initial === "unchecked"
  const [reachedEnd, setReachedEnd] = useState(startAtEnd)
  const [agreed, setAgreed] = useState(false)

  const scroller = useCallback(() => anchor.current?.parentElement ?? null, [])

  useEffect(() => {
    const el = scroller()
    if (!el) return
    const onScroll = () => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) setReachedEnd(true)
    }
    onScroll()
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [scroller])

  const scrollToEnd = (behavior: ScrollBehavior = "smooth") => {
    const el = scroller()
    el?.scrollTo({ top: el.scrollHeight, behavior })
  }
  // State "đã cuộn hết": nhảy tới cuối ngay khi ảnh hợp đồng đã có chiều cao
  const onPageLoad = () => startAtEnd && scrollToEnd("instant")

  return (
    <Screen
      className="bg-background-muted"
      bodyClassName={reachedEnd ? "pb-[calc(var(--vp-layout-clearance-loan-contract)-var(--vp-space-item-gap-compact))]" : "pb-[var(--vp-space-section-group-gap)]"}
      header={
        <FlowHeader title="Đăng ký khoản vay">
          <LoanStepper current={3} />
        </FlowHeader>
      }
      bottom={
        reachedEnd ? (
          <FixedBottom showHomeIndicator className="pt-[var(--vp-space-stack-sm)]">
            <label className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]">
              <Checkbox checked={agreed} onChange={setAgreed} aria-label="Đồng ý hợp đồng" />
              <span className="flex-1 typo-body-xs text-foreground-secondary">
                Tôi đã đọc, hiểu rõ và đồng ý với nội dung Hợp đồng vay với VietCredit. Tôi cam kết các thông tin
                cung cấp là chính xác và đồng ý cho phép VinPay chia sẻ dữ liệu cá nhân cho VietCredit nhằm mục
                đích ký kết hợp đồng.
              </span>
            </label>
            <Button className="mt-[var(--vp-space-stack-md)] w-full" disabled={!agreed} onClick={() => go("trang-thai-processing")}>
              Xác nhận và ký hợp đồng
            </Button>
          </FixedBottom>
        ) : undefined
      }
    >
      <div ref={anchor} className="flex flex-col gap-[var(--vp-space-stack-lg)] p-[var(--vp-space-card-padding-spacious)]">
        {PAGES.map((src, i) => (
          // Trang hợp đồng = ảnh giấy phủ kín khung (không phải card có padding)
          <div key={i} className="overflow-hidden rounded-12">
            <Image
              src={src}
              alt={`Hợp đồng vay — trang ${i + 1}`}
              width={522}
              height={733}
              className="h-auto w-full"
              priority={i === 0}
              onLoad={onPageLoad}
            />
          </div>
        ))}
      </div>

      {!reachedEnd && (
        <Button
          size="40"
          motion="none"
          onClick={() => scrollToEnd()}
          leftIcon={<HugeiconsIcon icon={ArrowDown02Icon} size={16} strokeWidth={1.5} />}
          className="absolute bottom-[53px] left-1/2 z-20 -translate-x-1/2 shadow-soft"
        >
          Cuộn xuống cuối để đăng ký
        </Button>
      )}
    </Screen>
  )
}
