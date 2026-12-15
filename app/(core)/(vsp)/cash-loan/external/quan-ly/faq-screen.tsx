"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — ⑤ Tiện ích · "Câu hỏi thường gặp" 64:314751
 *   294:60724 danh sách FAQ theo nhóm (tab Hỏi đáp) · 314:132651 sheet "Chọn nhóm câu hỏi" · 64:314752 "Chi tiết" câu hỏi
 *   Điểm vào: tab Hỏi đáp / "Xem chi tiết" thẻ FAQ trên Danh sách khoản vay (64:314755).
 * Dựng: DLS Header · ô chọn nhóm = TextField readOnly + arrow-down-01 → BottomSheet (closeIcon x) + Radio ·
 *   hàng câu hỏi = ItemListItem showChevron · bottom nav = LoanNav.
 */

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { LoanNav } from "./_shared"

const GROUPS: { title: string; items: string[] }[] = [
  {
    title: "Thông tin chung, điều kiện & hướng dẫn đăng ký vay",
    items: [
      "Vay nhanh là gì?",
      "Giới thiệu về nhà cung cấp khoản vay và thông tin liên hệ CSKH",
      "Điều kiện đăng ký Vay nhanh là gì? Tại sao tôi không được duyệt khoản vay?",
      "Hướng dẫn đăng ký Vay nhanh trên ứng dụng Green SM Driver",
      "Đăng ký Vay nhanh có được bảo mật thông tin không?",
    ],
  },
  {
    title: "Hạn mức, lãi suất, phí & ưu đãi",
    items: ["Thông tin hạn mức, lãi & phí", "Tôi nhận được ưu đãi gì khi đăng ký Vay nhanh?", "Vay nhanh có phí trả nợ trước hạn không?"],
  },
  { title: "Giải ngân & giải ngân", items: ["Bao lâu thì tôi nhận được tiền giải ngân?", "Tiền giải ngân về tài khoản nào?"] },
  { title: "Thanh toán & tất toán", items: ["Làm sao để trả nợ?", "Có thể tất toán trước hạn không?"] },
  { title: "Quản lý dư nợ, nhắc nợ", items: ["Trả trễ hạn thì sao?", "Tôi xem lịch thanh toán ở đâu?"] },
]

const ALL = "Tất cả"

export function FaqScreen({ sheet = false }: { sheet?: boolean }) {
  const { go } = useFlow()
  const [open, setOpen] = useState(sheet)
  const [group, setGroup] = useState(ALL)
  const shown = group === ALL ? GROUPS : GROUPS.filter((g) => g.title === group)

  return (
    <>
      <Screen header={<FlowHeader title="Câu hỏi thường gặp" />} bodyClassName="pb-[var(--vp-layout-clearance-action-spacious)]">
        <div
          className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]"
          onMouseDown={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            e.stopPropagation()
            setOpen(true)
          }}
        >
          <TextField
            readOnly
            label="Nhóm câu hỏi"
            value={group}
            onFocus={(e) => {
              e.currentTarget.blur()
              setOpen(true)
            }}
            className="cursor-pointer truncate"
            trailingIcon={<HugeiconsIcon icon={ArrowDown01Icon} size={24} className="text-foreground" />}
          />
        </div>

        {shown.map((g) => (
          <section key={g.title} className="flex flex-col px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]">
            <h3 className="pb-[var(--vp-space-stack-xs)] typo-title-s text-foreground">{g.title}</h3>
            {g.items.map((q) => (
              <ItemListItem key={q} label={q} showChevron className="[&_p]:whitespace-normal [&_p]:typo-body-m" onPress={() => go("quan-ly-faq-detail")} />
            ))}
          </section>
        ))}
      </Screen>
      <LoanNav active="faq" />

      <BottomSheet open={open} onClose={() => setOpen(false)} onBack={() => setOpen(false)} title="Chọn nhóm câu hỏi" closeIcon="x">
        <div className="flex flex-col pb-[var(--vp-space-stack-sm)]" role="radiogroup" aria-label="Nhóm câu hỏi">
          {[ALL, ...GROUPS.map((g) => g.title)].map((t) => (
            <div
              key={t}
              className="flex min-h-[48px] cursor-pointer items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]"
              onClick={() => {
                setGroup(t)
                setOpen(false)
              }}
            >
              <p className="min-w-0 flex-1 typo-title-xs text-foreground">{t}</p>
              <Radio checked={group === t} aria-label={t} onPress={() => setGroup(t)} />
            </div>
          ))}
        </div>
      </BottomSheet>
    </>
  )
}

export function FaqGroupSheet() {
  return <FaqScreen sheet />
}

/* ── Chi tiết câu hỏi (64:314752) ───────────────────────────────────────── */
export function FaqDetailScreen() {
  return (
    <Screen header={<FlowHeader title="Chi tiết" />}>
      <article className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]">
        <h3 className="typo-title-m text-foreground">Tôi cần đáp ứng điều kiện gì để đăng ký Vay tiền nhanh?</h3>
        <p className="typo-body-s text-foreground-secondary">
          Bác tài cần là tài xế đang hoạt động trên Green SM Driver, đủ 18 tuổi trở lên, có CCCD gắn chip còn hiệu lực và tài khoản ngân
          hàng chính chủ để nhận giải ngân.
        </p>
        <p className="typo-body-s text-foreground-secondary">
          Hạn mức được xét dựa trên lịch sử chạy xe và thu nhập trên ứng dụng. Hồ sơ chưa đáp ứng điều kiện có thể đăng ký lại sau khi
          bác tài duy trì hoạt động đều đặn thêm một thời gian.
        </p>
        <p className="typo-body-s text-foreground-secondary">
          Toàn bộ thông tin đăng ký được mã hoá và chỉ dùng để thẩm định khoản vay với đối tác cho vay.
        </p>
      </article>
    </Screen>
  )
}
