import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

const options = [
  { id: "1", name: "Ưu đãi dẫn dắt", note: "0% là điểm nhấn. Quyền lợi gọn, quy trình ngay bên dưới.", source: "GoPay", url: "https://mobbin.com/screens/7e08e56a-2fb4-4964-b7d7-fe93dd7f3ffa" },
  { id: "2", name: "Hành trình rõ ràng", note: "Đưa 4 bước lên trước để bác tài hiểu cách đăng ký.", source: "Neo Financial", url: "https://mobbin.com/screens/70b3ed88-07e6-47b7-949f-91b2b6b61b16" },
  { id: "3", name: "Đọc nhanh, quyết định nhanh", note: "Tiêu đề lớn, quyền lợi dạng ô và quy trình thu gọn.", source: "Zopa Bank", url: "https://mobbin.com/screens/5c791208-3edd-45e6-8ad6-92e2acdd325d" },
]

export default function IntroOptions() {
  return <main className="min-h-dvh bg-secondary text-foreground pb-[var(--vp-space-section-break-spacious)]">
    <header className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-section-gap)]">
      <div className="mx-auto max-w-[1320px]">
        <p className="typo-caption-m-caps text-foreground-secondary">VINPAY · VAY NHANH</p>
        {/* dls-allow: raw-heading-header — tiêu đề board review so sánh phương án (trang tài liệu), không phải màn app */}
        <h1 className="typo-heading-m mt-[var(--vp-space-stack-sm)]">3 hướng cho màn giới thiệu</h1>
        <p className="typo-body-m text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Cùng nội dung, khác thứ tự ưu tiên. Cuộn từng màn và bấm câu hỏi để xem thử.</p>
      </div>
    </header>
    <section aria-label="Các phương án giao diện" className="mx-auto grid max-w-[1320px] grid-cols-1 gap-[var(--vp-space-section-gap)] px-[var(--vp-space-card-padding)] md:grid-cols-2 xl:grid-cols-3">
      {options.map(option => <article key={option.id} className="min-w-0">
        <div className="pb-[var(--vp-space-stack-md)]">
          {/* dls-allow: raw-heading-header — nhãn từng phương án trên board review, không phải tiêu đề màn app */}
          <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]"><h2 className="typo-title-m">0{option.id} · {option.name}</h2><Link href={`/cash-loan/intro-options/preview?option=${option.id}&brand=gsm`} target="_blank" className="inline-flex min-h-[44px] items-center gap-[var(--vp-space-inline-xs)] typo-title-xs">Mở riêng<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.5} color="currentColor"/></Link></div>
          <p className="typo-body-s min-h-[40px] text-foreground-secondary">{option.note}</p>
        </div>
        <iframe title={`Option ${option.id}: ${option.name}`} src={`/cash-loan/intro-options/preview?option=${option.id}&brand=gsm`} className="mx-auto block h-[844px] w-full max-w-[390px] rounded-28 bg-background shadow-[var(--shadow-soft)]" />
        <p className="typo-body-xs mt-[var(--vp-space-stack-md)] text-foreground-secondary">Tham khảo bố cục: <a href={option.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">{option.source} trên Mobbin</a></p>
      </article>)}
    </section>
  </main>
}
