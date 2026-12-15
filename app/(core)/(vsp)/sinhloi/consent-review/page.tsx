import Link from "next/link"
import { ChevronRight } from "lucide-react"

/*
 * Review: consent "Nhận tiền vào Số dư sinh lời".
 * Màn trong iframe là clone theo Figma V-Smart Earn (IjKFkmh6cvBQCwsCeD0iiz): Hợp đồng gom consent thành 1 (40021441:39145)
 * và Thông tin (40019216:17446). Chỗ tô vàng = vị trí thêm mới.
 */

const research = [
  {
    wallet: "ZaloPay",
    points: ["Onboard: lấy consent chung khi ký hợp đồng.", "Bật/tắt thủ công: không yêu cầu xác thực."],
    imgs: [
      { src: "/sinhloi/consent-research/zlp-onboard.png", alt: "ZaloPay: onboard Số dư sinh lời", caption: "Onboard" },
      { src: "/sinhloi/consent-research/zlp-toggle.png", alt: "ZaloPay: toggle nhận tiền vào Số dư sinh lời", caption: "Bật/tắt thủ công" },
    ],
  },
  {
    wallet: "Ví hồng",
    points: ["Onboard: không hiển thị nội dung lấy consent.", "Bật/tắt thủ công: xác thực sinh trắc học thiết bị."],
    imgs: [{ src: "/sinhloi/consent-research/vihong-toggle.png", alt: "Ví hồng: bật tự động nhận tiền có Face ID", caption: "Bật/tắt thủ công (Face ID)" }],
  },
]

type Shot = { label: string; src: string; note?: string }
const spots: { n: string; title: string; why: string; shots: Shot[] }[] = [
  {
    n: "1",
    title: "Onboard — cuối Hợp đồng Hợp tác kinh doanh",
    why: "Theo hướng “Gom gọn consent thành 1” của Figma: không thêm checkbox, nối vế nhận tiền vào chính câu consent ở thanh Đăng ký (cách ZaloPay lấy consent khi ký hợp đồng).",
    shots: [
      { label: "Hiện tại", src: "/sinhloi/activate/hop-dong?state=single-checked" },
      { label: "Đề xuất", src: "/sinhloi/activate/hop-dong?state=single-auto-checked&mark=1", note: "Thêm: “bao gồm việc tiền chuyển đến Ví được tự động nhận vào Số dư sinh lời”." },
    ],
  },
  {
    n: "2",
    title: "Bật/tắt thủ công — tab Thông tin",
    why: "Thêm dòng toggle ở đầu danh sách Thông tin. Bật → Face ID (như Ví hồng, vì đổi nơi tiền chuyển đến sẽ vào). Tắt → không xác thực (tiền về lại Ví).",
    shots: [
      { label: "Hiện tại", src: "/sinhloi/thong-tin" },
      { label: "Đề xuất", src: "/sinhloi/thong-tin?proposal=1&mark=1", note: "Dòng “Nhận tiền vào Số dư sinh lời” + toggle." },
      { label: "Đề xuất — khi bật", src: "/sinhloi/thong-tin?proposal=1&state=faceid", note: "Xác thực Face ID trước khi bật." },
    ],
  },
  {
    n: "3",
    title: "Nạp tiền vào Sinh lời — màn Nạp tiền (từ ngân hàng)",
    why: "Dùng UI Nạp tiền của Ví, thêm toggle như ZaloPay ngay dưới dòng số dư. Mặc định tắt = nạp vào số dư ví; bật = nạp thẳng vào Số dư sinh lời (dòng số dư đổi theo, kết quả ghi “VinPay • Số dư sinh lời”).",
    shots: [
      { label: "Mặc định — vào Ví", src: "/core-wallet/flows?flow=F01&state=F01-S02&embedded=1" },
      { label: "Bật — vào Sinh lời", src: "/core-wallet/flows?flow=F01&state=F01-S02&embedded=1&earn=1", note: "Bấm Xác thực giao dịch → Smart OTP → kết quả để xem trọn luồng." },
    ],
  },
  {
    n: "4",
    title: "Chuyển tiền từ Sinh lời về TKNH — màn Rút tiền",
    why: "Cùng UI Rút tiền của Ví. Dòng số dư thành dropdown: mặc định “Số dư ví”, chọn “Số dư sinh lời” để rút thẳng về tài khoản ngân hàng (tổng trừ và xác nhận ghi rõ nguồn).",
    shots: [
      { label: "Mặc định — từ Ví", src: "/core-wallet/flows?flow=F05&state=F05-S02&embedded=1", note: "Bấm “Số dư ví ▾” để chọn nguồn rút." },
      { label: "Chọn Số dư sinh lời", src: "/core-wallet/flows?flow=F05&state=F05-S02&embedded=1&earn=1" },
      { label: "Xác nhận rút", src: "/core-wallet/flows?flow=F05&state=F05-S05&embedded=1&earn=1", note: "Thêm dòng “Rút từ: Số dư sinh lời”." },
    ],
  },
]

export default function ConsentReview() {
  return <main className="min-h-dvh bg-secondary text-foreground pb-[var(--vp-space-section-break-spacious)]">
    <header className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-section-gap)]">
      <div className="mx-auto max-w-[1320px]">
        <p className="typo-caption-m-caps text-foreground-secondary">VINPAY · SINH LỜI</p>
        <h1 className="typo-heading-m mt-[var(--vp-space-stack-sm)]">Nhận tiền vào Số dư sinh lời</h1>
        <p className="typo-body-m text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Consent (vị trí 1–2, màn clone theo Figma V-Smart Earn; chỗ tô vàng là phần thêm mới) và luồng Nạp / Rút qua Số dư sinh lời (3–4).</p>
      </div>
    </header>

    <div className="mx-auto flex max-w-[1320px] flex-col gap-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)]">
      {spots.map((spot) => <section key={spot.n} aria-label={spot.title}>
        <div className="pb-[var(--vp-space-stack-md)]">
          <h2 className="typo-title-l">Vị trí {spot.n} · {spot.title}</h2>
          <p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-xs)] max-w-[880px]">{spot.why}</p>
        </div>
        <div className="flex flex-wrap gap-[var(--vp-space-section-gap)]">
          {spot.shots.map((shot) => <figure key={shot.src} className="m-0 w-[390px] max-w-full">
            <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)] pb-[var(--vp-space-stack-sm)]">
              <figcaption className="typo-title-s">{shot.label}</figcaption>
              <Link href={shot.src} target="_blank" className="inline-flex min-h-[44px] items-center gap-[var(--vp-space-inline-xs)] typo-title-xs">Mở riêng<ChevronRight size={16} /></Link>
            </div>
            <iframe title={`${spot.title} — ${shot.label}`} src={shot.src} className="block h-[844px] w-full rounded-28 bg-background shadow-[var(--shadow-soft)]" />
            {shot.note && <p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-sm)]">{shot.note}</p>}
          </figure>)}
        </div>
      </section>)}

      <section aria-label="Research">
        <h2 className="typo-title-l pb-[var(--vp-space-stack-md)]">Research</h2>
        <div className="grid grid-cols-1 gap-[var(--vp-space-section-gap)] lg:grid-cols-2">
          {research.map((r) => <article key={r.wallet} className="rounded-28 bg-background p-[var(--vp-space-card-padding)]">
            <h3 className="typo-title-m">{r.wallet}</h3>
            <ul className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-sm)] flex flex-col gap-[var(--vp-space-stack-xs)]">
              {r.points.map((p) => <li key={p}>• {p}</li>)}
            </ul>
            <div className="mt-[var(--vp-space-stack-md)] flex flex-wrap gap-[var(--vp-space-inline-lg)]">
              {r.imgs.map((im) => <figure key={im.src} className="m-0">
                <img src={im.src} alt={im.alt} className="block h-auto max-w-full rounded-14" />
                <figcaption className="typo-caption-m text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{im.caption}</figcaption>
              </figure>)}
            </div>
          </article>)}
        </div>
      </section>
    </div>
  </main>
}
