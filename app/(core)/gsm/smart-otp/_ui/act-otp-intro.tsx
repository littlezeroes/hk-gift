/* GSM kit (nhóm kích hoạt) · ActOtpIntro — màn giới thiệu "Kích hoạt Smart OTP" (Header status-only 54 + ảnh khoá 1234
   + tiêu đề/mô tả + thẻ 3 lợi ích + [VSP] fixedBottom "Kích hoạt ngay"). Dùng chung cho a-entry (40026645:251679) và
   a-sotp-home (40049625:174571): hai frame Figma giống hệt nhau về hình.
   Khung màn = DS Screen (header = status bar 54, footer = DS FixedBottom qua GsmFixedBottom).
   Khối giữa căn giữa dọc giữa status bar và fixedBottom: vùng nội dung của Screen đã chừa stack-lg ở đáy,
   phần còn lại của fixedBottom = stack-md + control-lg + home-indicator-frame (12 + 48 + 21), toàn token.
   Ảnh 120 = --vp-size-120; ảnh → chữ 32 (--vp-space-32); chữ → thẻ 24 (section-gap). DS FeedbackState lệch → ds-gaps.md.
   import { ActOtpIntro } from "../_ui/act-otp-intro"
   <ActOtpIntro onActivate={…} />
   Props: onActivate?: () => void. */
import { Screen } from "@vsp/design-system/components/composite/screen/screen"
import { GsmStatusBar } from "./status-bar"
import { GsmFixedBottom } from "./fixed-bottom"
import { TitleBlock, BenefitCard } from "./hero"

export function ActOtpIntro({ onActivate }: { onActivate?: () => void }) {
  return (
    <Screen
      scroll={false}
      header={<GsmStatusBar size="54" />}
      footer={<GsmFixedBottom label="Kích hoạt ngay" onPress={onActivate} />}
    >
      <div style={{
        height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: "var(--vp-space-32)", paddingInline: "var(--vp-space-screen-inset)",
        paddingBottom: "calc(var(--vp-space-stack-md) + var(--vp-size-control-lg) + var(--vp-size-home-indicator-frame))",
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src="/gsm/smart-otp/otp-glass-1234.webp" style={{ display: "block", flexShrink: 0, width: "var(--vp-size-120)", height: "var(--vp-size-120)" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-section-gap)", width: "100%", flexShrink: 0 }}>
          {/* Figma là một chuỗi, tự xuống dòng ở 346px với Inter; font GSM của DS (Google Sans Flex, gap đã ghi) hẹp hơn
              nên giữ đúng chỗ ngắt dòng của Figma bằng <br/>; chữ không đổi. */}
          <TitleBlock title="Kích hoạt Smart OTP" desc={<>Cài đặt mã PIN 6 số để tạo mã Smart OTP<br />xác thực giao dịch.</>} />
          <BenefitCard items={["Hoàn toàn miễn phí", "Hạn chế tin nhắn lừa đảo, an toàn tối đa", "Dễ dàng thanh toán khi ở nước ngoài"]} />
        </div>
      </div>
    </Screen>
  )
}
