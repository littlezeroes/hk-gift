import Image from "next/image"
import type { Metadata } from "next"
import { ChevronRight } from "lucide-react"
import { HomeIndicator } from "@vinpay/components/ui/device"
import { visualOptions } from "../visual-options"
import "../festival.css"
import "../options.css"
import "./review.css"

export const metadata: Metadata = { title: "3 hướng visual · Mở Cửa Tết 2027", description: "So sánh ba bản chơi được: Lộc mỗi ngày, Đường Lộc và Đảo Tết." }

export default function TetVisualOptions() {
  return <div className="ov-review" data-festival="2027" data-tet-family="friendly" data-tet-visual="kakao">
    <header className="ov-header px-[var(--vp-space-card-padding)]"><span className="ov-eyebrow">MỞ CỬA TẾT 2027</span><h1>Ba cách mang Tết về.</h1><p>A và B dựng lại cấu trúc màn gốc từ Mobbin.<br/>B dùng bộ component Lingo (MIT); C giữ hướng đảo 2.5D trước đó.</p><div className="ov-jump">{visualOptions.map(o => <a key={o.id} href={`#${o.id}`}>{o.letter} · {o.name}<ChevronRight size={14}/></a>)}</div></header>
    <main className="ov-grid px-[var(--vp-space-card-padding)]">{visualOptions.map(o => <section key={o.id} id={o.id} className={`ov-option ov-option-${o.id} rounded-28`}>
      <div className="ov-option-heading"><div><span className="ov-letter">{o.letter}</span><span className="ov-reference">{o.reference}</span></div><h2><a href={`/vinclub/tet-2027?visual=${o.id}`}>{o.name}<ChevronRight size={22}/></a></h2><p>{o.description}</p></div>
      <div className="ov-preview rounded-28"><iframe title={`Chơi thử ${o.name}`} src={`/vinclub/tet-2027?visual=${o.id}&embed=1`} loading="lazy"/></div>
      <div className="ov-motion">{'source' in o && <details className="ov-original"><summary>Xem màn gốc trên Mobbin</summary><a href={o.source.url} target="_blank" rel="noreferrer"><Image unoptimized src={o.source.image} alt={`Màn gốc ${o.reference} từ Mobbin`} width={390} height={860}/><span>Mở trên Mobbin ↗</span></a></details>}<span>CHUYỂN ĐỘNG</span><p>{o.motion}</p><a href={`/vinclub/tet-2027?visual=${o.id}`}>Mở bản chơi toàn màn hình<ChevronRight size={15}/></a></div>
    </section>)}</main>
    <footer className="ov-footer px-[var(--vp-space-card-padding)]"><p>Cùng cơ chế ghép nhóm · 5 cửa Tết · Tiến trình lưu trên thiết bị</p><div className="ov-sources"><a href="https://mobbin.com/screens/f27fdf76-b682-4eca-8d1f-7981e16880bd">Màn gốc KakaoBank</a><a href="https://mobbin.com/screens/a13f2a69-17ab-48d1-b6bd-9b64b5cd426e">Màn gốc Duolingo</a><a href="https://github.com/sanidhyy/duolingo-clone">Kit Lingo · MIT</a><a href="/vinclub/tet-2027?visual=friendly">Xem bản 2D trước</a></div><HomeIndicator transparent/></footer>
  </div>
}
