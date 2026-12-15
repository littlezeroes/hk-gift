"use client"

import { Fragment, useState } from "react"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import styles from "./policy.module.css"

const consentCopy = [
  ["Tôi đã đọc, hiểu và đồng ý với ", "Điều khoản và Điều kiện sử dụng của VinPay", ", và cho VinPay\u00a0thu thập,\u00a0xử lý dữ liệu cá nhân của tôi để cung cấp \u2028dịch vụ VinPay."],
  ["Tôi đã đọc, hiểu và đồng ý với ", "Điều khoản & Điều kiện sử dụng của VinPay", ", đồng thời cho phép GSM chia sẻ thông tin cơ bản để hỗ trợ mở tài khoản."],
  ["Tôi đồng ý cho GSM chia sẻ ", "số điện thoại và mã khách hàng Green SM", "\u00a0của tôi choVinPay\u00a0để mở tài khoản, sử dụng dịch vụ VinPay."],
  ["Tôi đã đọc, hiểu rõ và đồng ý nội dung các \u2028", "Điều khoản và điều kiện liên kết tài khoản VinPay", " với nền tảng của đơn vị chấp nhận thanh toán"],
]

function Lines({ text }: { text: string }) {
  return text.split("\u2028").map((line, i) => <Fragment key={i}>{i > 0 && <br />}{line}</Fragment>)
}

export default function PolicyFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const state = params.get("state") ?? "none"
  const single = state.startsWith("single")
  const scroll = state === "scroll"
  const count = scroll ? 6 : 4
  const [checked, setChecked] = useState<boolean[]>(single ? [state === "single-checked"] : state === "all" ? [true, true, true, true] : state === "partial" ? [true, false, true, true] : Array(count).fill(false))
  const all = checked.every(Boolean)
  const close = () => router.push("/driver-care/home?brand=gsm")
  const cta = <Button className="w-full" disabled={!all} onClick={close}>Đồng ý và tiếp tục</Button>
  const row = (index: number) => <div className={styles.row} key={index} data-fidelity={`consent-${index + 1}`}>
    <Checkbox id={`consent-${index}`} aria-label={`Đồng ý điều khoản ${index + 1}`} checked={checked[index]} onChange={next => setChecked(items => items.map((value, i) => i === index ? next : value))} />
    <label htmlFor={`consent-${index}`}><Lines text={consentCopy[Math.min(index, 3)][0]} /><span className="text-foreground-brand font-semibold"><Lines text={consentCopy[Math.min(index, 3)][1]} /></span><Lines text={consentCopy[Math.min(index, 3)][2]} /></label>
  </div>

  return <main className={single ? styles.singleScreen : styles.screen} data-fidelity-screen="S12" data-state={state}>
    {single ? <BottomSheet open title="" onBack={close} onClose={close} className={styles.sheet}>
      <section className={styles.singleBody} data-fidelity="body">
        <h1>Điều khoản và chính sách</h1>
        <p>Vui lòng đồng ý điều khoản, chính sách trước khi <br />tiếp tục.</p>
        <div className={styles.singleConsent}>{row(0)}</div>
      </section>
      <FixedBottom showHomeIndicator className={styles.singleFooter} data-fidelity="fixedBottom">{cta}</FixedBottom>
    </BottomSheet> : <>
      <Header variant="large-title" largeTitle="Điều khoản và chính sách" description="Vui lòng đồng ý điều khoản, chính sách trước khi tiếp tục."
        leading={<TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={close}><ChevronLeft size={24} /></TextButton>}
        className={styles.header} data-fidelity="header" />
      <section className={`${styles.body} ${scroll ? styles.scrollBody : ""}`} data-fidelity="body">
        <div className={styles.selectAll}>{scroll ? <div className={styles.selectAllCheckbox}><Checkbox id="select-all" checked={all} onChange={next => setChecked(checked.map(() => next))} /><label htmlFor="select-all">Đồng ý tất cả</label></div> : <Button variant="secondary" className="w-full" onClick={() => setChecked(checked.map(() => !all))}>Chọn tất cả</Button>}</div>
        <div className={styles.rows}>{Array.from({ length: count }, (_, index) => row(index))}</div>
      </section>
      <FixedBottom showHomeIndicator className={styles.footer} data-fidelity="fixedBottom">{cta}</FixedBottom>
    </>}
  </main>
}
