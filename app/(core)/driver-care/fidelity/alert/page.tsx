"use client"

import { useState } from "react"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import styles from "./alert.module.css"

const alerts = {
  "exit-ekyc": { title: "Thoát quá trình xác thực?", description: "Nếu thoát bây giờ, tiến trình hiện tại sẽ chưa được hoàn tất.", primary: "Thoát", secondary: "Ở lại", href: "/driver-care/home", vertical: false },
  "nfc-off": { title: "Bật NFC để tiếp tục", description: "Vui lòng bật NFC trong Cài đặt thiết bị để tiếp tục xác thực tài khoản.", primary: "Label", secondary: "Label", href: "/driver-care/fidelity/method?state=nfc", vertical: true },
  "qr-invalid": { title: "", description: "Mã QR không hợp lệ. Vui lòng kiểm tra lại", primary: "Label", secondary: "Label", href: "/driver-care/fidelity/cccd?state=empty", vertical: true },
}

export default function AlertFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const key = params.get("state") ?? "exit-ekyc"
  const config = alerts[(Object.hasOwn(alerts, key) ? key : "exit-ekyc") as keyof typeof alerts]
  const [open, setOpen] = useState(true)
  const stay = () => { setOpen(false); router.push("/driver-care/activate/verification?brand=gsm&storyStep=1") }
  return <main className={styles.screen} data-fidelity-screen="alert" data-state={key}>
    <Dialog open={open} onClose={stay} type={config.vertical ? "icon" : "default"} iconType="warning" title={config.title || undefined} description={config.description}
      primaryLabel={config.primary} secondaryLabel={config.secondary} className={config.vertical ? styles.vertical : undefined}
      footerProps={{ primaryProps: { onClick: () => router.push(config.href + (config.href.includes("?") ? "&" : "?") + "brand=gsm") }, secondaryProps: { onClick: stay } }} />
  </main>
}
