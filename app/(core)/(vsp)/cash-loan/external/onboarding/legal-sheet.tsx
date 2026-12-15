"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — section 1481:48670 "Mini flow · Hyperlink → Bottom sheet"
 *   1481:48674 [Sheet] Chính sách quyền riêng tư (webview https://v-smartpay.vn/chinh-sach-quyen-rieng-tu)
 *   1481:49008 [Sheet] Điều khoản và điều kiện  (webview https://v-smartpay.vn/dieu-kien-dieu-khoan)
 * Hai sheet là một biến thể: header full (nút X) · HTML cuộn độc lập · link chéo sang sheet kia · CTA "Đã hiểu" đóng sheet.
 */

import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"

export type LegalDoc = "privacy" | "terms"

const DOCS: Record<LegalDoc, { title: string; heading: string; paragraphs: string[]; link: { label: string; to: LegalDoc } }> = {
  privacy: {
    title: "Chính sách quyền riêng tư",
    heading: "CHÍNH SÁCH QUYỀN RIÊNG TƯ",
    paragraphs: [
      "Chính sách Quyền riêng tư này (“Chính sách”) là một phần của các Điều khoản và Điều kiện về Dịch vụ dành cho người dùng sử dụng ứng dụng VinPay của chúng tôi, cho biết cách chúng tôi thu thập, tiếp nhận, lưu trữ, tổng hợp, xử lý, sử dụng, tiết lộ và chia sẻ thông tin của các cá nhân và tổ chức (“Người dùng”) khi truy cập, sử dụng các sản phẩm và dịch vụ của chúng tôi được cung cấp qua website, ứng dụng VinPay và các kênh tương tác khả dụng khác.",
      "Chính sách Quyền riêng tư này có thể được điều chỉnh và sửa đổi, Người dùng nên truy cập và kiểm tra thường xuyên để cập nhật những thay đổi gần nhất.",
    ],
    link: { label: "Điều khoản và điều kiện", to: "terms" },
  },
  terms: {
    title: "Điều khoản và điều kiện",
    heading: "CÁC ĐIỀU KHOẢN VÀ ĐIỀU KIỆN CHUNG VỀ DỊCH VỤ",
    paragraphs: [
      "Các Điều Khoản và Điều Kiện Chung về Dịch Vụ (gọi tắt là “Điều Khoản Chung”) quy định các điều khoản, điều kiện, quyền và nghĩa vụ của Khách Hàng và Công ty TNHH Công nghệ và Dịch vụ V-Smart khi Khách Hàng sử dụng các Dịch Vụ VinPay trên Ứng Dụng.",
      "Chính Sách Bảo Vệ Dữ Liệu và Quyền Riêng Tư là một phần không thể tách rời của bản Điều Khoản Chung này.",
      "Khách Hàng cần đọc và đồng ý với Điều Khoản Chung này trước khi sử dụng Dịch Vụ VinPay.",
    ],
    link: { label: "Chính sách quyền riêng tư", to: "privacy" },
  },
}

export function LegalSheet({
  doc,
  onClose,
  onSwitch,
}: {
  doc: LegalDoc | null
  onClose: () => void
  onSwitch: (to: LegalDoc) => void
}) {
  const d = doc ? DOCS[doc] : null
  return (
    // dls-allow: sheet-max-height — webview điều khoản / chính sách dài, cuộn độc lập (Figma 1481:48674 / 1481:49008 cao max)
    <BottomSheet open={!!d} onClose={onClose} title={d?.title} onBack={onClose} closeIcon="x" height="max">
      {d ? (
        <div className="flex min-h-full flex-col">
          {/* Webview HTML — cuộn độc lập */}
          <article className="flex flex-1 flex-col items-start gap-[var(--vp-space-section-gap)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-section-gap)]">
            <p className="typo-body-s text-foreground-secondary">v-smartpay.vn</p>
            <p className="typo-title-xl text-foreground">VinPay</p>
            <h3 className="typo-title-m text-foreground">{d.heading}</h3>
            {d.paragraphs.map((p) => (
              <p key={p} className="typo-body-s text-foreground">{p}</p>
            ))}
            <TextButton size="20" className="text-foreground-brand-secondary" onClick={() => onSwitch(d.link.to)}>
              {d.link.label}
            </TextButton>
          </article>
          <div className="sticky bottom-0 -mx-[var(--vp-space-screen-inset)] bg-background-muted px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)]">
            <Button className="w-full" onClick={onClose}>Đã hiểu</Button>
          </div>
        </div>
      ) : null}
    </BottomSheet>
  )
}
