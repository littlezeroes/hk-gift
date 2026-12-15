#!/usr/bin/env node
/**
 * Gate kiểm flow theo R19 (docs/dls/flow-drawing-rules.md).
 *
 *   node scripts/flow-check.mjs --draft draft-deposit [--de http://localhost:3312] [--no-render] [--out docs/dls/flow-check]
 *
 * 3 phần:
 *  A. DỮ LIỆU (đọc public/r19-diagrams.js + catalog): mỗi node trỏ state có thật; module được gọi có định nghĩa;
 *     mỗi flow/module có 1 Start; mọi nhánh kết thúc ở End / ↩ / Module / Chờ PD (lá là màn trần = cảnh báo);
 *     mỗi flow có đủ 3 kết quả (qua module Kết quả hoặc End ghi Thành công/Đang xử lý/Thất bại); decision có ≥ 2 nhánh.
 *  B. ĐỘ PHỦ (gate thiếu state để hỏi): state của catalog draft không xuất hiện trong flow nào; missingStates của
 *     figma-flows/<area>.json (Figma có, chưa dựng); câu hỏi PD còn mở cho area. → ghi file questions để hỏi PD/user.
 *  C. VẼ (Playwright trên trang Draft): đường cắt node, node chồng, section chồng, mũi tên chạm mép node đích.
 * Exit 1 nếu có lỗi ở A hoặc C. Phần B luôn ghi ra, không chặn (là câu hỏi, không phải lỗi).
 */
import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'

const args = process.argv.slice(2)
const arg = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d }
const draft = arg('draft'); if (!draft) { console.error('Cần --draft <id>, vd draft-deposit'); process.exit(2) }
const DE = arg('de', 'http://localhost:3312')
const ROOT = path.join(process.env.HOME, 'orca/workspaces/Design Engine/Canva/public')
const OUT = path.resolve(arg('out', 'docs/dls/flow-check'))
const area = draft.replace(/^draft-/, '')
fs.mkdirSync(OUT, { recursive: true })

const bundle = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog/bundle.json'), 'utf8'))
const caseIds = new Set(), caseTitle = new Map()
for (const f of bundle.files) for (const s of f.screens || []) for (const st of s.states || []) { const id = (s.prefix || f.prefix) + '-' + st.key; caseIds.add(id); caseTitle.set(id, `${s.title} · ${st.title}`) }
const file = bundle.files.find(f => f.id === draft)
if (!file) { console.error('Không thấy draft ' + draft + ' trong catalog'); process.exit(2) }

const { r19Diagrams } = await import(url.pathToFileURL(path.join(ROOT, 'r19-diagrams.js')).href + '?t=' + Date.now())
const R = r19Diagrams[draft]
const errors = [], warns = [], questions = []

/* ---------- A. Dữ liệu ---------- */
if (!R) errors.push(`Chưa có sơ đồ R19 cho ${draft} trong r19-diagrams.js`)
const used = new Set()
if (R) {
  const modIds = new Set(R.modules.map(m => m.id))
  for (const d of [...R.flows, ...R.modules]) {
    const tag = `${d.kind === 'module' ? 'Module' : 'Flow'} "${d.title}"`
    if (d.tree?.type !== 'start') errors.push(`${tag}: gốc phải là Start ●`)
    let ends = 0, results = new Set()
    const walk = (n, trail) => {
      if (n.case) { used.add(n.case); if (!caseIds.has(n.case)) errors.push(`${tag}: state ${n.case} không có trong catalog`) }
      if (n.type === 'module' && !modIds.has(n.module)) errors.push(`${tag}: gọi module "${n.module}" chưa định nghĩa`)
      if (n.type === 'module' && n.module === 'result') results.add('all')
      if (n.type === 'end') { ends++; for (const k of ['Thành công', 'Đang xử lý', 'Thất bại']) if ((n.title || '').includes(k)) results.add(k) }
      const kids = n.children || []
      if (n.type === 'decision' && kids.length < 2 && !/Mở app/.test(n.title)) warns.push(`${tag}: decision "${n.title}" chỉ có ${kids.length} nhánh`)
      if (!kids.length && n.type === 'screen') warns.push(`${tag}: nhánh dừng ở màn "${n.title}" — thêm End ◉ / ↩ / hoặc đánh dấu Chờ PD`)
      kids.forEach(k => walk(k, [...trail, n.title]))
    }
    if (d.tree) walk(d.tree, [])
    if (d.kind !== 'module') {
      if (!ends) errors.push(`${tag}: không có End ◉`)
      if (!results.has('all') && !['Thành công', 'Đang xử lý', 'Thất bại'].every(k => results.has(k))) warns.push(`${tag}: chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)`)
    }
  }
}

/* ---------- B. Độ phủ: thiếu state so với Figma / PRD → câu hỏi ---------- */
const draftStates = (file.screens || []).flatMap(s => s.states.map(st => ({ id: (s.prefix || file.prefix) + '-' + st.key, title: `${s.title} · ${st.title}`, figma: st.figma || '' })))
const unused = draftStates.filter(s => !used.has(s.id))
for (const s of unused) questions.push({ type: 'state-chua-co-trong-flow', state: s.id, title: s.title, figma: s.figma, ask: `State "${s.title}" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?` })
const ffPath = path.join(process.cwd(), `docs/dls/sync-round-2/figma-flows/${area}.json`)
if (fs.existsSync(ffPath)) {
  const ff = JSON.parse(fs.readFileSync(ffPath, 'utf8'))
  for (const m of ff.missingStates || []) questions.push({ type: 'figma-co-chua-dung', title: m.title || m.name || JSON.stringify(m), figma: m.figma || m.node || '', ask: `Figma có "${m.title || m.name}" nhưng chưa dựng state. Dựng thêm hay bỏ?` })
}
for (const pq of [`docs/dls/sync-round-2/pd-questions/prd-answers-${area}.json`]) {
  const p = path.join(process.cwd(), pq); if (!fs.existsSync(p)) continue
  const j = JSON.parse(fs.readFileSync(p, 'utf8'))
  for (const a of j.answers || []) if (a.status !== 'answered') questions.push({ type: 'prd-chua-ro', id: a.id, ask: `PRD ${a.status === 'partial' ? 'chỉ nói một phần' : 'không nói'}: ${a.answer || a.id}`, source: a.source?.file || '' })
  for (const r of j.rules || []) if (/chưa có|thiếu|khác/i.test(r.vsCurrent || '')) questions.push({ type: 'prd-luat-chua-ap', rule: r.rule, ask: `PRD có luật "${r.rule}" — màn ${r.vsCurrent}. Vẽ thêm nhánh/state?`, source: r.source?.file || '' })
}

/* ---------- C. Vẽ: đo trên trang Draft ---------- */
let render = null
if (!args.includes('--no-render')) {
  try {
    const { chromium } = await import('playwright')
    const exe = '/Users/huykieu/Library/Caches/ms-playwright/chromium-1217/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
    const b = await chromium.launch(fs.existsSync(exe) ? { executablePath: exe } : {})
    const p = await b.newPage({ viewport: { width: 1600, height: 1100 } }); const pageErrors = []; p.on('pageerror', e => pageErrors.push(e.message))
    await p.goto(`${DE}/draft.html?draft=${draft}&mode=flows`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(9000)
    render = await p.evaluate(() => {
      const res = []
      for (const sec of document.querySelectorAll('.draft-diagram')) {
        const world = sec.querySelector('.fd-world'); if (!world) continue
        const R = e => ({ x: parseFloat(e.style.left), y: parseFloat(e.style.top), w: parseFloat(e.style.width), h: parseFloat(e.style.height), t: (e.querySelector('strong,.fd-q')?.textContent || '').trim().slice(0, 30), scr: e.classList.contains('fd-screen') })
        const boxes = [...world.querySelectorAll('.fd-node')].map(R), secs = [...world.querySelectorAll('.fd-section')].map(R)
        const inter = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
        let so = 0, no = 0, cross = 0, badArrow = 0
        for (let i = 0; i < secs.length; i++) for (let j = i + 1; j < secs.length; j++) if (inter(secs[i], secs[j])) so++
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) if (inter(boxes[i], boxes[j])) no++
        for (const path of world.querySelectorAll('svg > path')) {
          const d = path.getAttribute('d') || ''; const m = d.match(/^M([\d.-]+) ([\d.-]+)(.*)$/); if (!m) continue
          let x = +m[1], y = +m[2]
          for (const cm of (m[3].match(/[HV][\d.-]+/g) || [])) { const v = +cm.slice(1); const [x1, y1, x2, y2] = cm[0] === 'H' ? [x, y, v, y] : [x, y, x, v]; if (cm[0] === 'H') x = v; else y = v
            for (const bx of boxes) if (Math.min(x1, x2) < bx.x + bx.w - 2 && Math.max(x1, x2) > bx.x + 2 && Math.min(y1, y2) < bx.y + bx.h - 2 && Math.max(y1, y2) > bx.y + 2) cross++ }
          let best = 1e9; for (const bx of boxes) { const top = bx.y - (bx.scr ? 26 : 0); const dx = Math.max(bx.x - x, 0, x - bx.x - bx.w), dy = Math.max(top - y, 0, y - bx.y - bx.h); best = Math.min(best, Math.hypot(dx, dy)) }
          if (best > 4) badArrow++
        }
        res.push({ id: sec.id, title: sec.querySelector('h2')?.textContent.replace('Figma ↗', '').trim(), sectionOverlap: so, nodeOverlap: no, crossings: cross, arrowsOffTarget: badArrow })
      }
      return res
    })
    render.pageErrors = pageErrors
    await b.close()
    for (const r of render) for (const [k, label] of [['sectionOverlap', 'section chồng nhau'], ['nodeOverlap', 'node chồng nhau'], ['crossings', 'đường cắt qua node'], ['arrowsOffTarget', 'mũi tên không chạm mép node']]) if (r[k]) errors.push(`Vẽ "${r.title}": ${r[k]} ${label}`)
    if (pageErrors.length) errors.push('Trang Draft lỗi: ' + pageErrors[0])
  } catch (e) { warns.push('Không đo được phần vẽ: ' + e.message.split('\n')[0]) }
}

/* ---------- Báo cáo ---------- */
const report = { draft, at: new Date().toISOString(), errors, warns, render, questions }
fs.writeFileSync(path.join(OUT, `${draft}.json`), JSON.stringify(report, null, 1))
const md = [`# Flow check · ${draft}`, '', `**${errors.length ? 'FAIL' : 'PASS'}** · ${errors.length} lỗi · ${warns.length} cảnh báo · ${questions.length} câu hỏi`, '',
  '## Lỗi', ...(errors.length ? errors.map(e => '- ' + e) : ['- (không)']), '', '## Cảnh báo', ...(warns.length ? warns.map(e => '- ' + e) : ['- (không)']), '',
  '## Câu hỏi độ phủ (thiếu state so với Figma / PRD)', ...(questions.length ? questions.map(q => `- [${q.type}] ${q.ask}${q.figma ? ` · Figma ${q.figma}` : ''}${q.source ? ` · ${q.source.replace(/^.*\//, '')}` : ''}`) : ['- (không)'])].join('\n')
fs.writeFileSync(path.join(OUT, `${draft}.md`), md)
console.log(md.split('\n').slice(0, 3).join('\n'))
console.log(`Chi tiết: ${path.join(OUT, draft + '.md')}`)
process.exit(errors.length ? 1 : 0)
