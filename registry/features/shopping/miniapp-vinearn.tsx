"use client"
/* Mini app VinEarn — quản lý tiền booking mua nhà đang sinh lời.
   Nguồn chính: Tờ trình QHSP PL1 bước 4 "Trong thời gian chờ, tiền booking tự động sinh lời. Mua tiếp thì khách nhận phần lời,
   đổi ý thì tiền gốc hoàn về ví ngay"; khoảnh khắc: "số tiền booking và phần lời đang tăng lên mỗi ngày". (Huy 07/12: "Số tiền mà đang đặt chỗ sẽ được sinh lời.
   Fee Smart Earn. User có thể quản lý số tiền đó trong miniapp của vin earn").
   Nguồn: file "Đề xuất luồng O2O BĐS & Xe điện" sheet VINHOMES bước 4 Booking (cọc thiện chí, hoàn lại được) và 4.3 Hoàn booking
   (hoàn tự động về nguồn gửi), bước 7 (tiền booking chuyển thành tiền cọc); ghi âm Vincom Center 4 đoạn 05:43–06:36.
   Gốc, lãi, lãi suất là dữ liệu minh hoạ. Chỉ DLS (component + token). */
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Building03Icon, Calendar03Icon, PercentCircleIcon, PiggyBankIcon } from "@hugeicons/core-free-icons"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Section } from "@vsp/design-system/components/composite/section/section"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { PayResult, useWalletAuth, vnd, type PayOutcome } from "./o2o-pay"

/* Đặt chỗ 07/12/2026, hạng Vàng 5,7%/năm tính theo ngày: 100.000.000đ × 5,7% / 365 ≈ 15.600đ mỗi ngày; xem sau một ngày (minh hoạ, khớp màn đặt chỗ) */
const PRINCIPAL = 100_000_000, DAILY = 15_600, INTEREST = DAILY

function Ico({ icon }: { icon: typeof PiggyBankIcon }) { return <HugeiconsIcon icon={icon} size={24} strokeWidth={1.5} aria-hidden /> }

/* Excel VINHOMES bước 4.3 Hoàn booking: hoàn tự động về nguồn gửi (Ví VinPay); xác thực Face ID → kết quả giao dịch chung. */
export function VinEarnMiniApp({ onPick, start }: { onPick: () => void; start?: string }) {
  const [done, setDone] = React.useState<PayOutcome | null>(start === "refunded" ? "success" : start === "refund-failed" ? "failed" : null)
  const [refunded, setRefunded] = React.useState(start === "empty")
  const auth = useWalletAuth(setDone)
  const back = () => { if (done === "success") setRefunded(true); setDone(null) }
  if (done) return <div className="sm-mini-page ve-result"><PayResult refund outcome={done} amount={PRINCIPAL} title="Hoàn tiền đăng ký mua" service="Hoàn tiền đăng ký mua căn ĐN4-124"
    payee="VinEarn" payeeNote="Hoàn gốc về ví" id="VE2612070021" primary="Về VinEarn" onPrimary={back} onRetry={() => setDone(null)} onClose={back} /></div>
  if (refunded) return <div className="sm-mini-page">
    <Header hostTypography showNavigationBar={false} background className="shrink-0" />
    <div className="ve-body">
      <div className="ve-hero">
        <Text variant="bodyS" color="foregroundSecondary">VinEarn · Tổng tiền đang sinh lời</Text>
        <Text variant="titleL">{vnd(0)}</Text>
      </div>
      <Section title="Tiền đăng ký mua nhà" paddingTop={false} paddingBottom={false}><div className="ve-panel">
        <ItemListItem prefix={<Ico icon={Building03Icon} />} prefixType="icon" label="Vinhomes Ocean Park 3" sublabel={`Đã hoàn ${vnd(PRINCIPAL)} về ví`} suffix={<Badge variant="default">Đã hoàn</Badge>} />
      </div></Section>
    </div>
  </div>
  return <div className="sm-mini-page">
    <Header hostTypography showNavigationBar={false} background className="shrink-0" />
    <div className="ve-body">
      <div className="ve-hero">
        <Text variant="bodyS" color="foregroundSecondary">VinEarn · Tổng tiền đang sinh lời</Text>
        <Text variant="titleL">{vnd(PRINCIPAL + INTEREST)}</Text>
        <Text variant="bodyS" color="foregroundSuccess">Hôm nay +{vnd(DAILY)}</Text>
      </div>
      <Section title="Tiền đăng ký mua nhà" paddingTop={false} paddingBottom={false}><div className="ve-panel">
        <ItemListItem prefix={<Ico icon={Building03Icon} />} prefixType="icon" label="Vinhomes Ocean Park 3" sublabel="Căn ĐN4-124" suffix={<Badge variant="success">Đang sinh lời</Badge>} divider />
        <ItemListItem prefix={<Ico icon={PiggyBankIcon} />} prefixType="icon" label="Tiền gốc" suffix={<Text variant="bodyM">{vnd(PRINCIPAL)}</Text>} divider />
        <ItemListItem prefix={<Ico icon={PercentCircleIcon} />} prefixType="icon" label="Lợi suất" sublabel="Hạng Vàng" suffix={<Text variant="bodyM">5,7%/năm</Text>} divider />
        <ItemListItem prefix={<Ico icon={Calendar03Icon} />} prefixType="icon" label="Ngày đăng ký mua" suffix={<Text variant="bodyM">07/12/2026</Text>} />
      </div></Section>
    </div>
    <div className="sm-mini-footer ve-foot">
      <Button variant="secondary" size="48" isLoading={auth.authing} onClick={auth.start}>Hoàn về ví</Button>
      <Button size="48" onClick={onPick}>Đặt cọc</Button>
    </div>
    {auth.overlay}
  </div>
}
