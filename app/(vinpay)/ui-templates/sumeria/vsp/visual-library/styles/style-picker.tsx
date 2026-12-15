"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, Moon, Sun, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";

const styles = [
  { id: "clear-rim", label: "A · Glass trong", detail: "Glass trong + viền titanium màu + resin brand." },
  { id: "frost-enamel", label: "B · Glass mờ", detail: "Glass mờ + kim loại champagne xước + enamel brand." },
  { id: "smoke-ceramic", label: "C · Glass khói", detail: "Glass khói nhẹ + titanium + gốm ngà." },
]
const subjects = [{ id: "identity", label: "Xác thực CCCD" }, { id: "saving", label: "Sinh lời" }, { id: "ride", label: "Di chuyển" }]
type Sample = { id: string; style: string; subject: string; src: string }

export default function StylePicker() {
  const [samples, setSamples] = useState<Sample[]>([])
  const [dark, setDark] = useState(true)
  const [choice, setChoice] = useState("smoke-ceramic")
  const [active, setActive] = useState<Sample | null>(null)
  const [copied, setCopied] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const theme = localStorage.getItem("vsp-visual-library-theme")
    if (theme) setDark(theme === "dark")
    const previous = localStorage.getItem("vsp-illustration-style-choice")
    if (previous === "smoke-ceramic") setChoice(previous)
    let cancelled = false
    let timer: ReturnType<typeof setTimeout>
    async function refresh() {
      try {
        const response = await fetch("/vsp-visual-library/style-pick/manifest.json", { cache: "no-store" })
        if (response.ok) {
          const rows: Sample[] = await response.json()
          if (cancelled) return
          setSamples(rows)
          if (rows.length === 9) return
        }
      } catch { /* Samples appear as their generation finishes. */ }
      if (!cancelled) timer = setTimeout(refresh, 5000)
    }
    void refresh()
    return () => { cancelled = true; clearTimeout(timer) }
  }, [])
  useEffect(() => { localStorage.setItem("vsp-visual-library-theme", dark ? "dark" : "light") }, [dark])
  useEffect(() => {
    const node = dialog.current
    if (!node) return
    if (active && !node.open) node.showModal()
    if (!active && node.open) node.close()
    if (!active) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = previous }
  }, [active])
  function choose(id: string) { setChoice(id); setCopied(false); localStorage.setItem("vsp-illustration-style-choice", id) }
  async function copy() {
    const style = styles.find(s => s.id === choice)
    if (!style) return
    await navigator.clipboard.writeText(`${style.label}: ${style.detail} Tổng thể đơn giản, glass chính; element phụ theo brand, decor hạn chế. Chỉ refine 3 mẫu trước khi làm hàng loạt.`)
    setCopied(true)
  }
  return <main className={`visual-library ${dark ? "dark" : ""}`}>
    <header className="vl-header px-[var(--vp-space-screen-inset)]"><div><a className="sp-back" href="/ui-templates/sumeria/vsp/visual-library?type=brand"><ChevronLeft size={14} />Icon brand & reminder</a><h1>Chọn style illustration</h1></div><Button variant="secondary" size="32" aria-label="Đổi sáng tối cả trang" onClick={() => setDark(!dark)}>{dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? "Light" : "Dark"}</Button></header>
    <div className="vl-content px-[var(--vp-space-screen-inset)]"><p className="sp-intro">Cùng 3 hình, thử 3 cách phối vật liệu. Glass là chính, viền kim loại có màu; element phụ theo brand, decor hạn chế.</p><p className="sp-note">Đã chốt C · Glass khói, xanh lá là màu brand. Đã có đủ 25 illustration và Rive trong Visual Library.</p>
      <section className="sp-styles" aria-label="So sánh 3 style">{styles.map(style => <article className="sp-column" key={style.id}><div className="sp-title pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]"><h2>{style.label}</h2><p>{style.detail}</p></div><div className="sp-samples">{subjects.map(subject => {
        const sample = samples.find(s => s.style === style.id && s.subject === subject.id)
        return <Button key={subject.id} className="sp-sample" variant="secondary" disabled={!sample} aria-label={`Xem ${style.label} · ${subject.label}`} onClick={() => sample && setActive(sample)}><span className="sp-art">{sample ? <img src={sample.src} alt="" /> : <span className="text-foreground-secondary">Đang chuẩn bị mẫu…</span>}</span><span className="sp-label">{subject.label}</span></Button>
      })}</div><Button className="sp-pick" variant="secondary" aria-pressed={choice === style.id} onClick={() => choose(style.id)}>{choice === style.id ? "Đã chọn hướng này" : `Chọn ${style.label[0]}`}</Button></article>)}</section>
      <footer className="sp-footer"><span>{choice ? `Hướng đang chọn: ${styles.find(s => s.id === choice)?.label}` : "Chọn một hướng để refine 3 hình trước."}</span><Button variant="primary" size="32" disabled={!choice} onClick={copy}>{copied ? "Đã copy" : "Copy lựa chọn"}</Button></footer><div className="vl-home-indicator sp-home" aria-hidden />
    </div>
    <dialog ref={dialog} className={`vl-viewer ${dark ? "dark" : ""}`} aria-label="Xem mẫu style" onCancel={() => setActive(null)} onClose={() => setActive(null)}>{active && <><header className="vl-viewer-header px-[var(--vp-space-screen-inset)]"><Button variant="secondary" size="32" aria-label="Đóng preview" onClick={() => setActive(null)}><X size={20} /></Button><div><strong>{styles.find(s => s.id === active.style)?.label}</strong><span>{subjects.find(s => s.id === active.subject)?.label}</span></div><Button variant="secondary" size="32" aria-label="Đổi sáng tối cả trang" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</Button></header><div className="vl-full-art"><img src={active.src} alt={subjects.find(s => s.id === active.subject)?.label} /></div><div className="vl-viewer-controls px-[var(--vp-space-screen-inset)]"><a href={active.src} download>Tải mẫu ↓</a><Button variant="secondary" size="32" onClick={() => { choose(active.style); setActive(null) }}>Chọn hướng này</Button></div></>}</dialog>
  </main>
}
