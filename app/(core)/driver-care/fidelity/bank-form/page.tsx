"use client"

import Image from "next/image"
import { useState } from "react"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronLeft, Info } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { SourceKeyboard } from "../_components/source-keyboard"
import states from "./states.json"
import styles from "./form.module.css"

const assets = "/driver-care/activation/fidelity/"

export default function BankFormFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const key = params.get("state") ?? "40029373:200211"
  const config = states[(Object.hasOwn(states, key) ? key : "40029373:200211") as keyof typeof states]
  const [value, setValue] = useState(config.value)
  const [edited, setEdited] = useState(false)
  const [checked, setChecked] = useState(config.checked)
  const [keyboard, setKeyboard] = useState(config.keyboard)
  const [exit, setExit] = useState(config.kind === "exit")
  const [mismatch, setMismatch] = useState(config.kind === "mismatch")
  const stay = () => config.kind === "exit" ? router.push("/driver-care/fidelity/bank-form?state=40029373:200211&brand=gsm") : setExit(false)
  const invalid = config.error && !edited
  const valid = checked.every(Boolean) && (!config.showAccount || value.length >= 6) && !invalid
  const change = (next: string) => { setValue(next.replace(/\D/g, "").slice(0, 19)); setEdited(true) }
  const banks = () => router.push("/driver-care/activate/banks?brand=gsm")
  const proceed = () => router.push(config.showAccount ? "/driver-care/fidelity/otp?state=sms-empty&brand=gsm" : "/driver-care/fidelity/result?state=success&brand=gsm")

  return <main className={`${styles.screen} ${config.kind === "exit" ? styles.exitOnly : ""}`} data-fidelity-screen="S15" data-state={key} data-source-kind={config.title === "Consent liên kết ngân hàng" ? "consent" : "form"}>
    {config.kind !== "exit" && <>
      <Header title={config.headerTitle} className={styles.header} data-fidelity="header"
        leading={<TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => setExit(true)}><ChevronLeft size={24} /></TextButton>} />
      <section className={styles.body} data-fidelity="body">
        <div className={styles.logos} aria-label="Liên kết VinPay với ngân hàng">
          <span><Image unoptimized src={assets + "link-vsmart-logo.svg"} alt="VinPay" width={31} height={19} /></span>
          <Image unoptimized src={assets + "link-chain.svg"} alt="" width={24} height={24} />
          <span><Image unoptimized src={assets + "link-bank-glyph.svg"} alt="Ngân hàng" width={24} height={24} /></span>
        </div>
        {config.showAccount && <TextField autoFocus={config.keyboard} label={config.label} inputMode="numeric" autoComplete="off" value={value} placeholder={config.placeholder}
          error={invalid ? config.errorText : undefined} onChange={e => change(e.target.value)} onFocus={() => setKeyboard(true)} wrapperClassName={styles.field} />}
        <InformMessage hierarchy="primary" icon={<Info size={20} />} className={styles.notice}
          body={<>Đảm bảo bạn đã mở tài khoản <strong>{"{Tên ngân hàng}"}</strong> với các thông tin bên dưới.</>} />
        <ItemList className={styles.details}>
          <ItemListItem className={styles.infoRow} label="Họ và tên" metadata="Kiều Mạnh Huy" />
          <ItemListItem className={styles.infoRow} label="Số CCCD" metadata="08008828828" />
          <ItemListItem className={styles.infoRow} label="Số điện thoại" metadata="09388377732" />
        </ItemList>
      </section>
      {keyboard ? <div className={styles.keyboardDock}>
        {config.keyboardAction && <div className={styles.keyboardAction}><TextButton size="24" onClick={() => setKeyboard(false)}>Xong</TextButton></div>}
        <SourceKeyboard value={value} onChange={change} maxLength={19} height={config.keyboardHeight as 315 | 337} data-fidelity="keyboard" />
      </div> : <FixedBottom showHomeIndicator className={styles.footer} data-fidelity="fixedBottom">
        <div className={styles.terms}>
          <p className={styles.privacy}>Vui lòng truy cập <span className="text-foreground-brand font-semibold">Chính sách Bảo Vệ Dữ Liệu Cá Nhân của VinPay</span></p>
          {config.terms.map((text, i) => <div className={styles.consent} key={i}>
            <Checkbox id={`link-consent-${i}`} aria-label={`Đồng ý điều khoản liên kết ${i + 1}`} checked={checked[i]} onChange={next => setChecked(items => items.map((v, j) => i === j ? next : v))} />
            <label htmlFor={`link-consent-${i}`}>{text.replace(/\\xa0/g, "\u00a0").split(/(\[Điền tên điều khoản và điều kiện liên kết ngân hàng\]|\[Điều khoản và điều kiện của LPBank\])/g).map((part, index) => part.startsWith("[Điền tên điều khoản") || part.startsWith("[Điều khoản") ? <span key={index} className={styles.linkedTerm}>{part}</span> : part)}</label>
          </div>)}
        </div>
        <Button className="w-full" disabled={!valid} onClick={proceed}>Xác nhận liên kết</Button>
      </FixedBottom>}
    </>}
    <Dialog open={exit} onClose={stay} title="Bạn có muốn thoát?" description="Bạn chưa hoàn tất liên kết tài khoản. Nếu rời khỏi, quá trình này sẽ không được lưu."
      primaryLabel="Thoát" secondaryLabel="Huỷ" footerProps={{ primaryProps: { onClick: banks }, secondaryProps: { onClick: stay } }} />
    <BottomSheet open={mismatch} onClose={() => setMismatch(false)} title="" onBack={() => setMismatch(false)} className={styles.mismatchSheet}>
      <section className={styles.mismatchBody}>
        <div className={styles.mismatchIntro}><h1>Thông tin chưa trùng khớp</h1><p>Thông tin tài khoản ngân hàng chưa trùng với thông tin đăng ký VinPay, hoặc bạn chưa có tài khoản thanh toán. Vui lòng thực hiện theo các cách dưới đây để tiếp tục liên kết:</p></div>
        <div className={styles.options}>
          <ItemListItem className={styles.option} label="Cách 1: Liên hệ với {{TÊN NGÂN HÀNG}}" sublabel="Cập nhật thông tin hoặc mở tài khoản {{TÊN NGÂN HÀNG}}, sau đó quay lại liên kết." />
          <div className={styles.secondOption}><ItemListItem className={styles.option} label="Cách 2: Liên kết ngân hàng khác" sublabel="Chọn ngân hàng khác để liên kết với VinPay." /><TextButton size="20" onClick={banks}>Liên kết ngân hàng khác</TextButton></div>
        </div>
      </section>
      <FixedBottom showHomeIndicator className={styles.mismatchFooter}><Button className="w-full" onClick={() => setMismatch(false)}>Đóng</Button></FixedBottom>
    </BottomSheet>
  </main>
}
