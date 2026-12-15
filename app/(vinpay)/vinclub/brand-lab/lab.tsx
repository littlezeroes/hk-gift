"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronLeft, Search, X, Layers2, Play, Check } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { directions } from "./directions"
import styles from "./lab.module.css"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


type Reference = { id: string; title: string; url: string }
export default function BrandLab({ references }: { references: Reference[] }) {
  const [query, setQuery] = useState("")
  const [all, setAll] = useState(false)
  const [compare, setCompare] = useState(false)
  const [pair, setPair] = useState<string[]>(["gusto", "machinex"])
  const filtered = references.filter(item => item.title.toLocaleLowerCase().includes(query.toLocaleLowerCase()))
  function select(route: string) {setPair(previous => previous.includes(route) ? previous.filter(value => value !== route) : previous.length < 2 ? [...previous, route] : [previous[1],route])}

  return <div className={styles.lab} lang="vi">
    <header className={styles.header}>
      <Link href="/vinclub" className={styles.back}><ChevronLeft size={17} /> VinClub</Link>
      <img src="/vinclub/brand-lab/logo/vinclub-official.png" alt="VinClub" width={92} height={63} className={styles.logo} />
      <a href="https://60fps.design/motion" target="_blank" rel="noreferrer" className={styles.source}>60fps / Motion <ArrowUpRight size={15} /></a>
    </header>

    <main className={styles.main}>
      <section className={styles.intro}>
        <div className={styles.eyebrow}><span /> VINCLUB — SIX CREATIVE DIRECTIONS / 2026</div>
        <h1>Một VinClub.<br />Sáu hướng <em>thể hiện.</em></h1>
        <div className={styles.introBottom}>
          <p>Sáu ngôn ngữ hình ảnh và chuyển động, chọn từ sáu brand khác biệt.<br />Mỗi hướng được dựng lại thành một trải nghiệm VinClub.</p>
          <div className={styles.counts}><div><strong>06</strong><span>hướng thể hiện</span></div><div><strong>04</strong><span>màn UI mỗi hướng</span></div><div><strong>01</strong><span>logo nguyên bản</span></div></div>
        </div>
      </section>

      <section className={styles.concepts} aria-labelledby="concepts-title">
        <div className={styles.sectionHeading}>
          <div><span className={styles.eyebrow}>CHỌN MỘT NGÔN NGỮ CHO VINCLUB</span><h2 id="concepts-title">Khác biệt từ hình ảnh đến chuyển động.</h2></div>
          <Button variant="secondary" size="40" onClick={() => setCompare(!compare)} leftIcon={compare ? <X size={16} /> : <Layers2 size={16} />} aria-expanded={compare}>{compare ? "Đóng so sánh" : "So sánh các hướng"}</Button>
        </div>
        {compare && <div className={styles.compareArea}>
          <p>Chọn hai hướng để xem cạnh nhau.</p>
          <div className={styles.compareChoices}>{directions.map(direction => <Button variant="secondary" size="32" aria-pressed={pair.includes(direction.route)} key={direction.id} onClick={() => select(direction.route)} leftIcon={pair.includes(direction.route) ? <Check size={14} /> : undefined}>{direction.source.split(" / ")[0]}</Button>)}</div>
          <div className={styles.comparison}>{directions.filter(direction => pair.includes(direction.route)).map(direction => <div key={direction.id}><div className={styles.compareLabel}><strong>{direction.source.split(" / ")[0]} — {direction.name}</strong><Link href={`/vinclub/brand-lab/${direction.route}`} target="_blank" rel="noreferrer">Mở rộng <ArrowUpRight size={14} /></Link></div><iframe title={`So sánh ${direction.name}`} src={`/vinclub/brand-lab/${direction.route}`} loading="lazy" /></div>)}</div>
        </div>}
        <div className={styles.cards}>
          {directions.map(direction => <article className={styles.card} key={direction.id}>
            <Link href={`/vinclub/brand-lab/${direction.route}`} className={styles.visual} aria-label={`Xem hướng ${direction.source.split(" / ")[0]}`}>
              <img className={styles.preview} src={`/vinclub/brand-lab/${direction.route}/preview.jpg`} alt={`VinClub theo ngôn ngữ hình ảnh ${direction.source.split(" / ")[0]}`} width={1440} height={900} />
              <span className={styles.openCircle}><ArrowUpRight size={24} /></span>
            </Link>
            <div className={styles.cardInfo}><span className={styles.kind}>{direction.number} / {direction.kind}</span><h3><Link href={`/vinclub/brand-lab/${direction.route}`}>{direction.name}</Link></h3><p>{direction.summary}</p><div className={styles.credit}><span>Theo style {direction.source}</span><Link href={`/vinclub/brand-lab/${direction.route}`}>Xem concept <ArrowUpRight size={16} /></Link></div></div>
          </article>)}
        </div>
        <p className={styles.note}>Cùng một thương hiệu VinClub, giữ nguyên logo và primary vàng theo logo. Typography, bố cục, màu phụ, hình ảnh và motion được khám phá theo từng reference. Nội dung quyền lợi dùng minh họa.</p>
      </section>

      <section className={styles.principles}><span className={styles.eyebrow}>SÁU HƯỚNG ĐƯỢC CHỌN CÓ CHỦ ĐÍCH</span><h2>Tìm đúng cảm giác,<br />cho cùng một VinClub.</h2><div className={styles.principleList}>{["Gần gũi hay mạnh mẽ. Tiết chế hay giàu năng lượng.","Mỗi hướng có UI, ứng dụng thương hiệu và motion riêng.","Cùng bộ nội dung để xem và so sánh công bằng."].map(text => <p key={text}><Check size={18} />{text}</p>)}</div></section>

      <section className={styles.library} aria-labelledby="library-title">
        <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>NGUỒN THAM KHẢO</span><h2 id="library-title">Từ thư viện motion 60fps.</h2></div><Button variant="secondary" size="40" onClick={() => setAll(!all)} aria-expanded={all}>{all ? "Thu gọn thư viện" : "Xem nguồn tham khảo"}</Button></div>
        <p className={styles.libraryDescription}>Sáu hướng phía trên là bộ được chọn để phát triển VinClub. Thư viện nguồn được giữ lại để đối chiếu.</p>
        {all && <><label className={styles.search}><Search size={19} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm brand hoặc studio…" aria-label="Tìm reference" /><span>{filtered.length}/{references.length}</span></label><div className={styles.referenceGrid}>{filtered.map((item, index) => {
          const direction = directions.find(value => value.id === item.id)
          return <div key={item.id} className={styles.reference}><span className={styles.referenceNumber}>{String(index + 1).padStart(2,"0")}</span><div><a href={item.url} target="_blank" rel="noreferrer">{item.title} <ArrowUpRight size={13} /></a><span>{direction ? "Được chọn cho VinClub" : "Thư viện tham khảo"}</span></div>{direction && <Link href={`/vinclub/brand-lab/${direction.route}`} aria-label={`Mở hướng ${direction.name}`}><Play size={16} /></Link>}</div>
        })}</div>{!filtered.length && <p className={styles.empty}>Chưa có reference khớp với “{query}”.</p>}</>}
      </section>
    </main>
    <footer className={styles.footer}><span>VINCLUB / SIX CREATIVE DIRECTIONS</span><a href="/vinclub">Trở về trải nghiệm VinClub <ArrowUpRight size={15} /></a><HomeIndicatorBar className="mx-auto mt-[var(--vp-space-section-gap)]" /></footer>
  </div>
}
