"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Bell, Eye, EyeOff, ArrowDownUp, ShieldCheck, ScanLine } from "lucide-react"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { NAV_H4 } from "@core-app/driver-care/_v2"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import styles from "./home.module.css"

const root = "/driver-care/activation/fidelity/"
const finance = [["Vay nhanh", "3e802.png"], ["Nhà ở xã hội", "54761.png"], ["Ứng lương", "c82ff.png"]]
const offers = [["Giảm 50% tối đa 10.000đ", "Ưu đãi sạc và đổi pin cùng VinFast", "ad4be.png"], ["Ghé Vincom, chọn món bạn thích", "Một món quà nhỏ để cùng bạn bắt đầu", "9e0e1.png"]]
const walletOffers = [["Quét QR, thanh toán mọi nơi", "91720.png"], ["Sinh lời mỗi ngày Chi tiêu linh hoạt", "d782a.png"], ["Nạp tiền ngay, vừa sinh lời vừa chi tiêu", "4824b.png"]]

export default function HomeFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const wallet = params.get("state") === "wallet"
  const [tab, setTab] = useState("Tất cả")
  const [shown, setShown] = useState(true)
  const go = (path: string) => router.push("/driver-care/fidelity/" + path + (path.includes("?") ? "&" : "?") + "brand=gsm&embedded=1")
  return <main className={styles.screen} data-fidelity-screen="home" data-state={wallet ? "wallet" : "resume"}>
    {wallet ? <>
      <div className={styles.walletBackground} />
      <Header title="VinPay" background={false} textTheme="white" className={styles.header}
        leading={<TextButton size="24" className="size-[44px] text-foreground-white" aria-label="Quay lại" onClick={() => go("home?state=resume")}><ChevronLeft size={24} /></TextButton>}
        trailing={<TextButton size="24" className="size-[44px] text-foreground-white" aria-label="Thông báo"><Bell size={24} /></TextButton>} />
      <section className={styles.balance}><div>Số dư VinPay <TextButton size="20" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} onClick={() => setShown(!shown)}>{shown ? <Eye size={20} /> : <EyeOff size={20} />}</TextButton></div><h1>{shown ? "5.000.000đ" : "••••••đ"}</h1><Button variant="secondary" onClick={() => go("banks?state=list")}><ArrowDownUp size={20} />Nạp / Rút tiền</Button></section>
      <section className={styles.walletBody}>
        <div className={styles.services}>{[["Sinh lời VinPay", "Sinh lời lên đến\n5.7% / năm"], ["Trả sau VinPay", "Hạn mức lên đến 5.000.000đ"]].map(([title, description]) => <article key={title}><h2>{title}</h2><p>{description}</p><TextButton onClick={() => go("policy?state=none")}>Kích hoạt ngay<ChevronRight size={16} /></TextButton></article>)}</div>
        <ItemListItem prefixType="avatar" className={styles.otp} label="Kích hoạt Smart OTP" subtitle="Để xác thực giao dịch" prefix={<ShieldCheck size={28} />} suffix={<TextButton size="20" onClick={() => go("otp?state=sms-empty")}>Kích hoạt ngay</TextButton>} />
        <h2 className={styles.walletSectionTitle}>Dành cho bạn</h2>
        <div className={styles.walletOffers}>{walletOffers.map(([title, image]) => <article key={title}><h3>{title}</h3><Image unoptimized src={root + image} width={121} height={95} alt="" /></article>)}</div>
        <h2 className={styles.walletSectionTitle}>Khám phá thêm cùng VinPay</h2>
        <ItemListItem label="Tài khoản LPBank" subtitle="Liên kết ngay, mở khóa đặc quyền phía trước." showChevron />
        <ItemListItem label="Liên hệ hỗ trợ" showChevron />
      </section>
    </> : <>
      <Header showNavigationBar={false} background={false} />
      <div className={styles.rankBackground}><Image unoptimized src={root + "055a5.png"} width={390} height={693} alt="" /></div>
      <section className={styles.rank}><span>Hạng hiện tại</span><h1>Tốt</h1><TextButton size="20" onClick={() => router.push("/driver-care/hang?brand=gsm")}>Xem đặc quyền của bạn<ChevronRight size={16} /></TextButton><Image unoptimized src={root + "35b7f.png"} width={104} height={104} alt="Hạng Tốt" /><strong>91</strong></section>
      <Section variant="page" title="Đặc quyền tài chính" paddingBottom={false} className={styles.finance}>
        <div className={styles.resume}><Image unoptimized src={root + "4b6b8.png"} width={56} height={56} alt="" /><div><h3>Ví VinPay</h3><p>Đăng ký đang dở, làm tiếp nhé</p></div><Button onClick={() => router.push("/driver-care/activate/verification?storyStep=1&consent=false&brand=gsm&embedded=1")}>Tiếp tục</Button></div>
        <div className={styles.financeTiles}>{finance.map(([title,image]) => <div key={title}><Image unoptimized src={root + image} width={40} height={40} alt="" /><p>{title}</p></div>)}</div>
        <div className={styles.banner}><Image unoptimized src={root + "64b63.png"} width={304} height={109} alt="" /><div><h3>Mua nhà ở xã hội</h3><p>Giảm 1,5–3,5% · vay đến 90%</p><Button variant="secondary" size="32">Khám phá</Button></div></div>
      </Section>
      <Section variant="page" title="Ưu đãi độc quyền Vingroup" action="Xem thêm" paddingBottom={false} className={styles.offers}><Tab className={styles.tabs} variant="secondary" size="40" tabs={["Tất cả","Di chuyển","Vận hành xe","Sức khỏe"].map(label => ({label,value:label}))} activeTab={tab} onTabChange={setTab} /><div className={styles.offerCards}>{offers.map(([title,description,image]) => <article key={title}><Image unoptimized src={root + image} width={157} height={155} alt="" /><h3>{title}</h3><p>{description}</p><small>HSD 15/12/2026</small></article>)}</div></Section>
      <section className={styles.other}><h2>Ưu đãi đối tác</h2>{["Rửa xe, chăm sóc xe","Bảo dưỡng, phụ tùng, lốp","Mua sắm, ăn uống"].map(label => <ItemListItem key={label} label={label} showChevron />)}<h2>Thưởng & phúc lợi</h2></section>
    </>}
    <FixedBottom showHomeIndicator className={`${styles.footer} ${wallet ? styles.walletFooter : ""}`}>
      {wallet ? <Button aria-label="Quét QR" variant="secondary" className={styles.scan} onClick={() => go("camera?state=qr-ready")}><ScanLine size={32} /></Button> : <GlassBar className={styles.navigation} items={NAV_H4} activeItem="home" onItemChange={value => router.push((NAV_H4.find(n => n.value === value)?.path ?? "/driver-care/opt/h4") + "?brand=gsm")} />}
    </FixedBottom>
  </main>
}
