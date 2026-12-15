"use client";
import { useState } from "react";
import { OPTIONS, liveUrl } from "./options";
import "./options-20.css";

export default function Options20() {
  const [open, setOpen] = useState<number | null>(null);
  const current = OPTIONS.find(o => o.n === open);
  return <main className="o20" lang="vi">
    <header className="o20-head"><p className="o20-kicker">VINCLUB · HOME · 20 OPTION</p><h1>Một Home. Hai mươi cách xếp.</h1><p>Khóa: header (hồ sơ · số dư/VPoint · chuông) và bottom bar. Số dư và điểm để nhỏ. Mỗi option trả lời một câu hỏi của người dùng bằng một ý bố cục. Mọi bản chạy trên source thật, dữ liệu mẫu.</p></header>
    <div className="o20-grid">
      {OPTIONS.map(o => <article key={o.n} className="o20-card">
        <button type="button" className="o20-frame" onClick={() => setOpen(o.n)} aria-label={`Mở lớn option ${o.n} ${o.name}`}><iframe src={liveUrl(o, true)} title={`Option ${o.n} · ${o.name}`} loading="lazy" /></button>
        <div className="o20-meta"><p className="o20-n">{String(o.n).padStart(2, "0")}</p><h2>{o.name}</h2><p className="o20-job">“{o.job}”</p><p>{o.idea}</p><p className="o20-trade">Đổi lại: {o.tradeoff}</p><a href={liveUrl(o)} target="_blank" rel="noreferrer">Mở bản sống ↗</a></div>
      </article>)}
    </div>
    {current && <div className="o20-modal" role="dialog" aria-modal="true" aria-label={`Option ${current.n} ${current.name}`} onClick={() => setOpen(null)}>
      <div className="o20-modal-body" onClick={e => e.stopPropagation()}><iframe src={liveUrl(current, true)} title={`Option ${current.n}`} /><div><p className="o20-n">{String(current.n).padStart(2, "0")}</p><h2>{current.name}</h2><p className="o20-job">“{current.job}”</p><p>{current.idea}</p><p className="o20-trade">Đổi lại: {current.tradeoff}</p><a href={liveUrl(current)} target="_blank" rel="noreferrer">Mở bản sống ↗</a><button type="button" onClick={() => setOpen(null)}>Đóng</button></div></div>
    </div>}
  </main>;
}
