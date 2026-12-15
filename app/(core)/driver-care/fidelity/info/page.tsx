"use client"

import { useState } from "react"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronDown, ChevronLeft, ChevronUp } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import styles from "./info.module.css"

const basic = [["Loại giấy tờ", "Căn cước công dân"], ["CCCD", "079079079079"], ["Họ và tên", "Nguyễn Văn A"]]
const extra = [["Ngày sinh", "12/12/2000"], ["Giới tính", "Nam"], ["Ngày hết hạn", "15/6/2029"], ["Ngày cấp", "20/09/2021"], ["Nơi cấp", "CỤC TRƯỞNG CỤC CẢNH SÁT QUẢN LÝ HÀNH CHÍNH VỀ TRẬT TỰ XÃ HỘI"], ["Quốc tịch", "Việt Nam"], ["Địa chỉ thường trú", "Ấp 12, Xã Vĩnh Hi, Phường Nhiêu Lộc,\nTP Hồ Chí Minh"]]

export default function InformationFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const [expanded, setExpanded] = useState(params.get("state") === "expanded")
  const [edit, setEdit] = useState(false)
  const [job, setJob] = useState("Nhân viên văn phòng")
  const [address, setAddress] = useState("Nguyễn Văn A")
  const supplemental = [["Nghề nghiệp", job], ["Chức vụ", "Nhân viên"], ["Mã số thuế", "0912880123801"], ["Nguồn thu nhập", "Tiền lương"], ["Địa chỉ tạm trú", address], ["Thuộc đối tượng", "Người cư trú"]]
  const rows = (items: string[][]) => <div className={styles.rows}>{items.map(([label, metadata]) => <ItemListItem key={label} label={label} metadata={metadata} className={`${styles.row} ${label === "Nơi cấp" ? styles.issuer : ""}`} />)}</div>

  return <main className={styles.screen} data-fidelity-screen="S10" data-state={expanded ? "expanded" : "collapsed"}>
    <Header title="Kiểm tra thông tin" className={styles.header} leading={<TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => router.push("/driver-care/fidelity/alert?state=exit-ekyc&brand=gsm")}><ChevronLeft size={24} /></TextButton>} />
    <section className={styles.body} data-fidelity="body">
      <div className={styles.card}>
        <div className={styles.sectionHeading}><h1>Thông tin cá nhân</h1><TextButton size="24" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? "Thu gọn" : "Xem thêm"}{expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</TextButton></div>
        {rows([...basic, ...(expanded ? extra : [])])}
      </div>
      <div className={styles.card}>
        <div className={styles.sectionHeading}><h2>Thông tin bổ sung</h2><TextButton size="24" onClick={() => setEdit(true)}>Chỉnh sửa</TextButton></div>
        {rows(supplemental)}
      </div>
    </section>
    <FixedBottom showHomeIndicator className={styles.footer}><Button className="w-full" onClick={() => router.push("/driver-care/activate/face?brand=gsm")}>Tiếp tục</Button></FixedBottom>
    <BottomSheet open={edit} onClose={() => setEdit(false)} title="Thông tin bổ sung" onBack={() => setEdit(false)} className="max-w-[390px]">
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-lg)]"><TextField label="Nghề nghiệp" value={job} onChange={e => setJob(e.target.value)} /><TextField label="Địa chỉ tạm trú" value={address} onChange={e => setAddress(e.target.value)} /><Button className="w-full" disabled={!job.trim() || !address.trim()} onClick={() => setEdit(false)}>Lưu thông tin</Button></div>
    </BottomSheet>
  </main>
}
