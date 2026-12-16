"use client"
import { useEffect, useState } from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { SegmentTab } from "@vsp/design-system/components/base/segment-tab/segment-tab"
import { EDUCATE_KEY, EDUCATE_MAX } from "@vinpay-app/ui-templates/sumeria/vsp/sdk-loading"
import css from "./animations.module.css"

/* Huy 16/12 "làm cho tao 1 page show 3 animation": ba khung máy chạy app thật brand GSM, mỗi khung một animation, có nút phát lại. */
const HOST = "/vinclub-home/visual-10?visual=V15&layout=2&tier=V%C3%A0ng&bar=labels&walletDesign=noir&entryTab=utilities&brand=gsm&wallet=active&otpReminder=1&rem=autolink"
const MOODS = [
  { value: "welcome", label: "Welcome", streak: "3", note: "Mới bật / chuỗi ngắn: linh vật cười chào." },
  { value: "vui", label: "Vui", streak: "90", note: "Có lãi đều: linh vật vui, xu rơi liên tục." },
  { value: "buon", label: "Buồn", streak: "0", note: "Đứt chuỗi: linh vật khóc, xu không rơi." },
] as const

function readClicks() { try { return Number(localStorage.getItem(EDUCATE_KEY) ?? 0) || 0 } catch { return 0 } }

export function GsmAnimations() {
  const [run, setRun] = useState({ loading: 0, educate: 0, earn: 0 })
  const replay = (k: keyof typeof run) => setRun(r => ({ ...r, [k]: r[k] + 1 }))
  const [clicks, setClicks] = useState(0)
  useEffect(() => { const id = window.setInterval(() => setClicks(readClicks()), 400); return () => window.clearInterval(id) }, [])
  const resetClicks = () => { try { localStorage.removeItem(EDUCATE_KEY) } catch {} setClicks(0); replay("educate") }
  const [mood, setMood] = useState<(typeof MOODS)[number]["value"]>("vui")
  const m = MOODS.find(x => x.value === mood)!
  const done = clicks >= EDUCATE_MAX
  return <main className={css.page}>
    <header className={css.head}>
      <h1 className="vp-type-title-l">Animation ví GSM</h1>
      <p className="vp-type-body-m">Ba animation chạy trên app thật. Bấm Phát lại để xem lại từ đầu.</p>
    </header>
    <div className={css.grid}>
      <section className={css.col}>
        <div className={css.phone} data-dark>
          <iframe key={run.loading} src={HOST} title="Loading vào ví" />
        </div>
        <div className={css.info}>
          <h2 className="vp-type-title-s">1. Loading vào ví</h2>
          <p className="vp-type-body-s">Mở SDK ví: màn chờ nền tối, logo VinPay và thanh chạy teal; ví sẵn sàng thì logo bay vào đúng vị trí trên thẻ Số dư ví.</p>
          <Button size="40" variant="primary" onClick={() => replay("loading")}>Phát lại</Button>
        </div>
      </section>
      <section className={css.col}>
        <div className={css.phone} data-dark>
          <iframe key={run.educate} src={HOST} title="Educate bấm thẻ Sinh lời" />
        </div>
        <div className={css.info}>
          <h2 className="vp-type-title-s">2. Educate bấm thẻ Sinh lời</h2>
          <p className="vp-type-body-s">Sau màn chờ, thẻ Sinh lời nâng lên, hiện “Xem chi tiết” và vệt sáng để người dùng biết thẻ bấm được. Bấm thẻ đủ {EDUCATE_MAX} lần thì không hiện nữa.</p>
          <p className={`vp-type-title-xs ${css.count}`} data-done={done || undefined}>{done ? `Đã bấm thẻ ${clicks} lần · không hiện lại` : `Đã bấm thẻ ${clicks}/${EDUCATE_MAX} lần`}</p>
          <div className={css.actions}>
            <Button size="40" variant="primary" onClick={() => replay("educate")}>Phát lại</Button>
            <Button size="40" variant="surface" onClick={resetClicks}>Đặt lại lượt bấm</Button>
          </div>
        </div>
      </section>
      <section className={css.col}>
        <div className={css.phone}>
          <iframe key={`${run.earn}-${mood}`} src={`${HOST}&sdkLoading=0&view=earn&streak=${m.streak}`} title="Chi tiết Sinh lời" />
        </div>
        <div className={css.info}>
          <h2 className="vp-type-title-s">3. Linh vật và xu rơi · Chi tiết Sinh lời</h2>
          <p className="vp-type-body-s">Ô Chuỗi sinh lời: linh vật đổi cảm xúc theo chuỗi ngày nhận lãi; bấm vào linh vật để đổi cảm xúc.</p>
          <SegmentTab aria-label="Cảm xúc linh vật" items={MOODS.map(x => ({ value: x.value, label: x.label }))} value={mood} onChange={v => setMood(v as typeof mood)} />
          <p className="vp-type-body-s">{m.note}</p>
          <Button size="40" variant="primary" onClick={() => replay("earn")}>Phát lại</Button>
        </div>
      </section>
    </div>
  </main>
}
