"use client"

import { useEffect, useState } from "react"
import { Award, Check, Copy, Share2, Users } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ImageFrame } from "@vinpay/components/ui/image-frame"
import { ItemList, ItemListItem } from "@vinpay/components/ui/item-list"
import { SearchBar } from "@vinpay/components/ui/search-bar"
import { PaymentTab as Tab } from "@vsp/design-system/components/composite/tab/tab"
import { TextField } from "@vinpay/components/ui/text-field"
import type { ScreenProps } from "./types"

const articles = [
  { id: "pickleball", title: 'Workshop “Nhập môn PickleBall - Easy Pickleball”', image: "news-feature.png" },
  { id: "vinclub-tour", title: 'Hơn 150 thành viên VinClub thích thú với tour “Vì tương…”', image: "news-thumb.png" },
]
const brands = [
  { id: "vinfast", name: "VinFast" }, { id: "vinpearl", name: "Vinpearl" },
  { id: "vinmec", name: "Vinmec" }, { id: "vinhomes", name: "Vinhomes" },
  { id: "vinschool", name: "Vinschool" }, { id: "vincom", name: "Vincom" },
  { id: "gf", name: "GF" }, { id: "xanh-sm", name: "Xanh SM" },
]
const medals = [
  { id: "2", name: "Bằng hữu VinClub", target: 2 },
  { id: "10", name: "Bạn thân VinClub", target: 10 },
  { id: "20", name: "Sứ giả VinClub", target: 20 },
  { id: "50", name: "Đại sứ Vàng", target: 50 },
  { id: "200", name: "Đại sứ Bạch kim", target: 200 },
  { id: "500", name: "Đại sứ Kim cương", target: 500 },
  { id: "1000", name: "Huyền thoại VinClub", target: 1000 },
]
const referralCode = "LICHTRAN123"
const vinpearlIntro = "Vinpearl là thương hiệu du lịch - nghỉ dưỡng - vui chơi giải trí lớn nhất Việt Nam, sở hữu chuỗi khách sạn, resort, spa cùng trung tâm hội nghị, ẩm thực và sân golf đẳng cấp 5 sao và các khu vui chơi giải trí theo tiêu chuẩn quốc tế, toạ lạc tại những danh thắng du lịch nổi tiếng nhất của Việt Nam."

function NewsList({ go }: Pick<ScreenProps, "go">) {
  return <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">{articles.map((article) => <article key={article.id} className="overflow-hidden rounded-28 bg-secondary">
    <ImageFrame src={`/vinclub/dls/${article.image}`} alt={article.title} ratio="2:1" radius="none" />
    <div className="flex flex-col gap-[var(--vp-space-stack-sm)] p-[var(--vp-space-card-padding)]">
      <h3 className="typo-title-s text-foreground">{article.title}</h3>
      <p className="typo-body-xs text-foreground-secondary">VinFast · 03:15 CH · 30/08/2024</p>
      <Button variant="secondary" size="40" className="min-h-[44px]" onClick={() => go("news-detail", { item: article.id })}>Đọc tin</Button>
    </div>
  </article>)}</div>
}

export function ContentScreens({ screen, item, go }: ScreenProps) {
  const [query, setQuery] = useState("")
  const [referralTab, setReferralTab] = useState("success")
  const [notice, setNotice] = useState("")
  const [claimed, setClaimed] = useState(false)
  const [manualCopy, setManualCopy] = useState("")
  useEffect(() => {
    try { setClaimed(localStorage.getItem("vinclub-dls-referral-medal") === "claimed") } catch { /* Local state remains usable without storage. */ }
  }, [])
  useEffect(() => { setQuery(""); setNotice(""); setManualCopy("") }, [screen, item])

  async function copy(value: string) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable")
      await navigator.clipboard.writeText(value)
      setNotice(value === referralCode ? "Đã sao chép mã!" : "Đã sao chép liên kết!")
      setManualCopy("")
    } catch {
      setManualCopy(value)
      setNotice("Trình duyệt chưa cho phép sao chép. Chọn nội dung bên dưới để sao chép thủ công.")
    }
  }
  async function share() {
    const url = new URL(window.location.href)
    url.searchParams.set("screen", "referral")
    url.searchParams.set("ref", referralCode)
    if (navigator.share) {
      try { await navigator.share({ title: "Giới thiệu bạn bè tham gia VinClub", text: `Mã giới thiệu: ${referralCode}`, url: url.toString() }); setNotice("Đã mở bảng chia sẻ.") }
      catch (error) { if (!(error instanceof Error && error.name === "AbortError")) await copy(url.toString()) }
    } else await copy(url.toString())
  }
  function claim() {
    setClaimed(true)
    try { localStorage.setItem("vinclub-dls-referral-medal", "claimed") } catch { /* Claim remains saved for this session. */ }
    setNotice("Chúc mừng bạn đã đạt được danh hiệu Bằng hữu VinClub. Đã lưu trên thiết bị này.")
  }
  const message = notice ? <p role="status" className="typo-body-s text-foreground-secondary">{notice}</p> : null

  if (screen === "news") return <Section variant="page" title="Tin tức" data-source-node="27777:21718"><NewsList go={go} /></Section>
  if (screen === "news-detail") {
    const article = articles.find((entry) => entry.id === item) ?? articles[0]
    return <Section variant="page" data-source-node="27777:21721" contentClassName="gap-[var(--vp-space-item-gap)]">
      <ImageFrame src={`/vinclub/dls/${article.image}`} alt={article.title} ratio="16:9" radius="28" />
      <h1 className="typo-title-l text-foreground">{article.title}</h1>
      <p className="typo-body-s text-foreground-secondary">VinFast · 03:15 CH · 30/08/2024</p>
      <p className="typo-body-m text-foreground">Bản thiết kế chỉ cung cấp tiêu đề và ảnh của tin này. Nội dung bài viết đầy đủ chưa có trong bản demo.</p>
      <Button variant="secondary" leftIcon={<Share2 size={20} />} onClick={() => copy(window.location.href)}>Sao chép liên kết bài viết</Button>{message}{manualCopy && <TextField label="Liên kết để sao chép" value={manualCopy} readOnly onFocus={(event) => event.currentTarget.select()} />}
    </Section>
  }
  if (screen === "brands") return <>
    <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]" data-source-node="27777:21709">
      <SearchBar aria-label="Tìm thương hiệu" placeholder="Tìm thương hiệu" value={query} onChange={setQuery} />
      <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{brands.filter((brand) => brand.name.toLocaleLowerCase("vi").includes(query.toLocaleLowerCase("vi"))).map((brand) => <Section key={brand.id} variant="card" className="flex flex-col items-start gap-[var(--vp-space-stack-md)]">
        <ImageFrame className="max-w-[64px]" src={`/vinclub/dls/brand-${brand.id}.png`} alt={brand.name} radius="14" />
        <h2 className="typo-title-s text-foreground">{brand.name}</h2>
        <Button variant="secondary" size="32" className="min-h-[44px]" onClick={() => go("brand-detail", { item: brand.id })}>Khám phá</Button>
      </Section>)}</div>
      {!brands.some((brand) => brand.name.toLocaleLowerCase("vi").includes(query.toLocaleLowerCase("vi"))) && <p role="status" className="typo-body-m text-foreground-secondary">Không tìm thấy thương hiệu phù hợp.</p>}
    </Section>
    <Section variant="page" title="Kết nối cùng VinClub"><Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><h2 className="typo-title-m text-foreground">Giới thiệu bạn bè tải ứng dụng</h2><p className="typo-body-m text-foreground-secondary">Tham gia giới thiệu khách hàng cho các đối tác của VinClub để nhận những quyền lợi tương ứng.</p><Button variant="secondary" onClick={() => go("referral")}>Giới thiệu bạn bè</Button></Section></Section>
  </>
  if (screen === "brand-detail") {
    const brand = brands.find((entry) => entry.id === item) ?? brands[1]
    return <>
      <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]" data-source-node="24394:78831">
        <ImageFrame className="max-w-[96px]" src={`/vinclub/dls/brand-${brand.id}.png`} alt={brand.name} radius="28" />
        <h1 className="typo-title-l text-foreground">{brand.name}</h1>
        {brand.id === "vinpearl" ? <p className="typo-body-m text-foreground-secondary">{vinpearlIntro}</p> : <p className="typo-body-m text-foreground-secondary">Khám phá {brand.name} trong hệ sinh thái VinClub.</p>}
        <Button variant="primary" onClick={() => go("offers", { partner: brand.id })}>Khám phá ưu đãi</Button>
      </Section>
      <Section variant="page" title="Tin tức"><NewsList go={go} /></Section>
    </>
  }
  if (screen === "referral") return <>
    <Section variant="page" data-source-node="24394:87954" contentClassName="gap-[var(--vp-space-item-gap)]">
      <Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><Users size={32} className="text-foreground-brand" /><h1 className="typo-title-l text-foreground">Giới thiệu bạn bè tham gia VinClub</h1><p className="typo-body-m text-foreground-secondary">Nhận các quyền lợi tương ứng với các danh hiệu đạt được.</p><TextField label="Mã giới thiệu" value={referralCode} readOnly /><Button variant="secondary" leftIcon={<Copy size={20} />} onClick={() => copy(referralCode)}>Sao chép mã</Button><Button variant="primary" leftIcon={<Share2 size={20} />} onClick={share}>Chia sẻ liên kết</Button>{message}{manualCopy && <TextField label="Nội dung để sao chép" value={manualCopy} readOnly onFocus={(event) => event.currentTarget.select()} />}</Section>
    </Section>
    <Section variant="page" title="Giới thiệu của bạn" action="Chi tiết" onAction={() => go("referrals")}><Section variant="card"><ItemListItem label="Giới thiệu thành công" metadata="2" /><ItemListItem label="Đang chờ" metadata="0" /></Section></Section>
    <Section variant="page" title="Danh hiệu" action="Xem tất cả" onAction={() => go("medals")}><ItemList>{medals.slice(0, 3).map((medal) => <ItemListItem key={medal.id} label={medal.name} subtitle={`Mời ${medal.target} bạn bè tải ứng dụng`} prefix={<Award size={24} className="text-foreground-brand" />} metadata={medal.target === 2 ? (claimed ? "Đã nhận" : "Có thể nhận") : `${Math.floor(2 / medal.target * 100)}%`} showChevron onPress={() => go("medal-detail", { item: medal.id })} />)}</ItemList></Section>
    <Section variant="page" title="Cách thức hoạt động"><ItemList>{["Chia sẻ mã giới thiệu hoặc đường dẫn của bạn cho người được giới thiệu.", "Người được giới thiệu tải ứng dụng và nhập mã giới thiệu của bạn khi đăng ký.", "Người được giới thiệu đăng ký tài khoản thành công."].map((text, index) => <div key={text} className="flex items-start gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)]"><span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-secondary typo-title-s text-foreground">{index + 1}</span><p className="typo-body-m text-foreground-secondary">{text}</p></div>)}</ItemList></Section>
  </>
  if (screen === "referrals") return <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]" data-source-node="24394:91244">
    <Tab className="px-0" tabs={[{ label: "Thành công (2)", value: "success" }, { label: "Đang chờ (0)", value: "pending" }]} activeTab={referralTab} onTabChange={setReferralTab} />
    {referralTab === "success" ? <><p className="typo-body-s text-foreground-secondary">2 lượt giới thiệu thành công · dữ liệu minh họa</p><ItemList><ItemListItem label="Trần Thanh Lịch" sublabel="032•••1121" prefix={<span className="typo-title-xs text-foreground">TL</span>} /><ItemListItem label="Phạm Hoài Ân" sublabel="032•••1123" prefix={<span className="typo-title-xs text-foreground">PA</span>} /></ItemList></> : <Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><Users className="text-foreground-secondary" size={32} /><h2 className="typo-title-m text-foreground">Danh sách giới thiệu trống</h2><p className="typo-body-m text-foreground-secondary">Giới thiệu thêm bạn bè tải ứng dụng để nhận các danh hiệu.</p><Button variant="secondary" onClick={() => go("referral")}>Giới thiệu bạn bè</Button></Section>}
  </Section>
  if (screen === "medals") return <Section variant="page" title="Danh hiệu VinClub" data-source-node="24394:88890"><ItemList>{medals.map((medal) => <ItemListItem key={medal.id} prefix={<Award size={24} className="text-foreground-brand" />} label={medal.name} subtitle={`Mời ${medal.target} bạn bè tải ứng dụng`} metadata={medal.target === 2 ? (claimed ? "Đã nhận" : "Có thể nhận") : `${Math.floor(2 / medal.target * 100)}%`} showChevron onPress={() => go("medal-detail", { item: medal.id })} />)}</ItemList></Section>
  if (screen === "medal-detail") {
    const medal = medals.find((entry) => entry.id === item) ?? medals[0]
    return <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]" data-source-node="24394:88964"><Section variant="card" className="flex flex-col items-start gap-[var(--vp-space-stack-lg)]"><Award size={80} strokeWidth={1.25} className="text-foreground-brand" /><h1 className="typo-title-l text-foreground">{medal.name}</h1><p className="typo-body-m text-foreground-secondary">Mời {medal.target} bạn bè tải ứng dụng</p><ItemListItem label="Tiến độ của bạn" metadata={`2 / ${medal.target}`} /><progress aria-label="Tiến độ danh hiệu" className="h-[8px] w-full overflow-hidden rounded-full bg-tertiary [&::-webkit-progress-bar]:bg-tertiary [&::-webkit-progress-value]:bg-brand [&::-moz-progress-bar]:bg-brand" value={Math.min(2, medal.target)} max={medal.target} />{medal.target === 2 ? <Button variant="primary" disabled={claimed} leftIcon={claimed ? <Check size={20} /> : <Award size={20} />} onClick={claim}>{claimed ? "Đã nhận danh hiệu" : "Nhận danh hiệu"}</Button> : <><p className="typo-body-s text-foreground-secondary">Cần thêm {medal.target - 2} lượt giới thiệu thành công để đạt danh hiệu.</p><Button variant="primary" onClick={() => go("referral")}>Giới thiệu bạn bè</Button></>}{message}</Section></Section>
  }
  return null
}
