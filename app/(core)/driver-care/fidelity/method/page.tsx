"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronLeft, LoaderCircle } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import styles from "./method.module.css"

const assets = "/driver-care/activation/fidelity/"

export default function MethodFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const vneid = params.get("state") === "vneid"
  const legacy = params.get("legacy") === "true"
  const waiting = params.get("waiting") === "true"
  const back = <TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => router.push("/driver-care/activate/verification?brand=gsm&storyStep=2")}><ChevronLeft size={24} /></TextButton>

  return <main className={`${styles.screen} ${legacy ? styles.legacy : ""}`} data-fidelity-screen="S06" data-state={vneid ? "vneid" : "nfc"}>
    {vneid && !legacy ? <div className={styles.vneidHeader} data-fidelity="header">
      <Header background={false} className={styles.navigation} leading={back} />
      <Image unoptimized src={assets + "vneid-render.png"} alt="" width={72} height={72} className={styles.logo} />
      <h1>Bổ sung thông tin CCCD<br />bằng VNEID</h1>
    </div> : <>
      <Header variant="large-title-28" largeTitle="Bổ sung thông tin CCCD" background={false} leading={back} className={styles.header} data-fidelity="header" />
      <section className={styles.choices} aria-label="Phương thức xác thực" data-fidelity="choices">
        <SelectBox selected={!vneid} className={styles.choice} onSelectedChange={() => {}}>
          <Image unoptimized src={assets + "nfc-method.png"} alt="" width={72} height={72} />
          <span>Quét NFC bằng điện thoại</span>
        </SelectBox>
        <SelectBox disabled={!legacy} selected={vneid} className={styles.choice}>
          <Image unoptimized src={assets + "vneid-render.png"} alt="" width={72} height={72} />
          <span>Xác thực qua ứng dụng VNeID</span>
          {!legacy && <small>Dịch vụ đang bảo trì</small>}
        </SelectBox>
      </section>
    </>}
    {vneid ? <section className={styles.vneidBody} data-fidelity="body">
      <h2>Yêu cầu tài khoản đã định danh mức 2</h2>
      <div className={styles.steps}>
        <div className={styles.step}>
          <div><h3>Bước 1</h3><p>{legacy ? "Đặng nhập" : "Đăng nhập"} VNEID và chọn <strong>Tôi đã đọc và hiểu rõ nội dung mục đích</strong></p></div>
          <div className={styles.consentArt}><Image unoptimized src={assets + "vneid-consent-source.png"} alt="Minh hoạ mục đồng ý chia sẻ dữ liệu trong VNeID" width={138} height={458} /></div>
        </div>
        <div className={styles.step}>
          <div><h3>Bước 2</h3><p>Chọn <strong>Xác nhận chia sẻ</strong> để chia sẻ dữ liệu </p></div>
          <div className={styles.shareArt}><Image unoptimized src={assets + "vneid-share-source.png"} alt="Minh hoạ nút xác nhận chia sẻ trong VNeID" width={136} height={450} /></div>
        </div>
      </div>
    </section> : <section className={styles.nfcBody} data-fidelity="body">
      <video className={styles.video} src="/driver-care/activation/nfc-gsm.mp4" autoPlay muted loop playsInline aria-label="Vị trí đọc NFC" />
      <div className={styles.device}>
        <div><h2>iPhone 15 Pro Max</h2><p>Vị trí đọc NFC nằm ở mặt lưng điện thoại (vùng được đánh dấu trên hình minh họa).</p></div>
        <Image unoptimized src="/driver-care/activation/612ef.png" alt="" width={67} height={131} />
      </div>
    </section>}
    <FixedBottom showHomeIndicator className={styles.footer} data-fidelity="fixedBottom">
      <Button className="w-full" onClick={() => router.push(vneid ? "/driver-care/fidelity/method?brand=gsm&state=vneid&legacy=true&waiting=true" : "/driver-care/fidelity/nfc?brand=gsm&state=waiting")}>{vneid ? "Mở ứng dụng VNeID" : "Bắt đầu quét"}</Button>
    </FixedBottom>
    {waiting && <div className={styles.redirect} role="status"><div><LoaderCircle size={48} /><p>Bạn được chuyển đến VNEID<br />để thực hiện chia sẻ dữ liệu</p></div></div>}
  </main>
}
