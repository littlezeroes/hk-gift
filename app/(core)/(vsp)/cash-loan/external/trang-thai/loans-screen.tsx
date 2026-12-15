"use client"

// Figma B59vkwL2oTi5tjhBfNij3p — 314:131182 "Danh sách khoản vay" (390×968; bản trong section: 156:48523)
//   Header background · driver 2.5D (390×257) → [VSP] Header Large Title "Quản lý khoản vay"
//   → Sheet rounded-t-28 (top 235): sheetHeader 22 → Section v2 (card dư nợ "Chưa đến hạn thanh toán")
//   → Section v2 "Câu hỏi thường gặp" (FAQ carousel 5 thẻ [Local] FAQ card) → disclaimer
//   → [VSP] Bottom navigation bar (Khoản vay / Lịch sử / Hỏi đáp).
// Trạng thái card dư nợ (section 64:314623): ① 64:314681 chờ hoàn tất · 64:314682 đang phê duyệt · 247:47051 không thành công ·
//   247:47676 bị từ chối; ② 64:314643 chưa đến hạn · 64:314683 đến hạn · 64:314680 thanh toán một phần · 285:41927 đã thanh toán ·
//   64:314684 / 64:314685 quá hạn; ③ 64:314736 noti in-app khi nhận tiền. Card + bottom nav = quan-ly/_shared.
// Tham khảo cách dựng của cash-loan/manage/page.tsx (file Figma khác).
import Image from "next/image"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { FlowHeader } from "../_kit/ui"
import { useFlow } from "../_kit/nav"
import { DebtCard, LoanNav, PaymentNoti, type DebtState } from "../quan-ly/_shared"
import { ASSET } from "./status-result"

const faqs = [
  { src: "faq-1.png", title: "Làm sao để trả nợ?", body: "Vào Khoản vay, chọn Thanh toán ngay rồi trả bằng ví VinPay hoặc chuyển khoản." },
  { src: "faq-2.png", title: "Có thể tất toán trước hạn không?", body: "Được. Bác tài trả hết dư nợ bất cứ lúc nào, không cần chờ tới kỳ thanh toán." },
  { src: "faq-3.png", title: "Trả trễ hạn thì sao?", body: "Khoản vay phát sinh phí trễ hạn theo hợp đồng. Trả đúng hạn để giữ hạn mức tốt." },
  { src: "faq-4.png", title: "Khi nào được vay khoản mới?", body: "Ngay sau khi tất toán khoản hiện tại, bác tài gửi yêu cầu vay mới trên ứng dụng." },
  { src: "faq-5.png", title: "Làm sao để tăng hạn mức?", body: "Trả đúng hạn và chạy xe đều đặn trên GreenSM giúp hạn mức được xét tăng lần sau." },
]

/** Danh sách khoản vay theo trạng thái card dư nợ. `noti` = noti in-app khi nhận tiền (64:314736). */
export function LoansView({ state, noti = false }: { state: DebtState; noti?: boolean }) {
  const { go } = useFlow()

  return (
    <>
      <main className="absolute inset-0 overflow-y-auto overscroll-contain bg-background text-foreground">
        <div className="relative">
          {/* Header background · driver 2.5D — 390×257 */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[257px]">
            <Image src={`${ASSET}/loans-header.png`} alt="" fill sizes="390px" className="object-cover" priority />
          </div>

          {/* Large title block: Figma px 22 (Header mặc định px 16) */}
          <FlowHeader
            variant="large-title"
            background={false}
            className="relative [&_p]:whitespace-pre-line"
            largeTitle="Quản lý khoản vay"
            description={"Gói vay dành riêng cho\ntài xế GreenSM"}
          />

          {/* Sheet — Figma top 235; VSP Header cao 206 → mt 29 */}
          <div className="relative mt-[var(--vp-space-section-heading-inset)] min-h-[733px] rounded-t-28 bg-background pt-[var(--vp-space-card-padding-spacious)] pb-[calc(var(--vp-layout-clearance-action)_+_var(--vp-space-section-break))]">
            {/* Section v2 — card dư nợ theo trạng thái (lề màn 22) — [Component] Thanh toán dư nợ 217:46761 */}
            <div className="px-[var(--vp-space-screen-inset)]">
              <DebtCard state={state} />
            </div>

            {/* Section v2 "Câu hỏi thường gặp" — title px 22, slot px 12, carousel lướt ngang */}
            <Section
              variant="page"
              title="Câu hỏi thường gặp"
              paddingBottom={false}
              contentClassName="px-0"
            >
              <div className="flex snap-x snap-mandatory gap-[var(--vp-space-inline-lg)] overflow-x-auto px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-section-gap)] [scrollbar-width:none]">
                {faqs.map((f) => (
                  <article
                    key={f.title}
                    className="flex w-[264px] shrink-0 snap-start scroll-ml-[var(--vp-space-screen-inset)] flex-col items-start gap-[var(--vp-space-stack-sm)] rounded-16 bg-background p-[var(--vp-space-card-padding-compact)] shadow-soft"
                  >
                    <Image src={`${ASSET}/${f.src}`} alt="" width={60} height={60} className="size-[60px] object-contain" />
                    <p className="typo-title-s w-full truncate">{f.title}</p>
                    <p className="typo-body-s line-clamp-2 text-foreground-secondary">{f.body}</p>
                    <TextButton size="20" onClick={() => go("quan-ly-faq-detail")}>Xem chi tiết</TextButton>
                  </article>
                ))}
              </div>
            </Section>

            {/* Disclaimer — giữ nguyên câu chữ Figma */}
            <p className="typo-body-xs px-[var(--vp-space-screen-inset)] text-foreground-tertiary">
              Khoảng vay nhanh được cung cấp và chi trách nhiệm bởi
              <br />
              VietCredit. GSM là giải pháp nền trảng
            </p>
          </div>
        </div>
      </main>

      {/* [VSP] Bottom navigation bar — LoanNav dùng chung (quan-ly/_shared) */}
      <LoanNav active="loan" />
      {noti && <PaymentNoti onClose={() => go("trang-thai-loans")} />}
    </>
  )
}

export function LoansScreen() {
  return <LoansView state="upcoming" />
}

export const loansState = (state: DebtState, noti = false) =>
  function LoansState() {
    return <LoansView state={state} noti={noti} />
  }
