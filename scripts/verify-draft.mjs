#!/usr/bin/env node
/* Kiểm Draft theo catalog Design Engine: mở từng state 393×852, ghi HTTP / pageerror / thời gian,
 * chụp màn, rồi đi từng flow theo thứ tự bước. Không sửa gì.
 *
 *   node scripts/verify-draft.mjs --draft draft-vas --origin http://localhost:3317 [--out evidence/verify] [--only VS-home-saved,VS-...] [--batch 4]
 *
 * Đầu ra: <out>/<draft>/<CASE>.png, <out>/<draft>/result.json, <out>/<draft>/sheet-NN.png (ảnh tổng có nhãn).
 * Exit 1 nếu có state lỗi (HTTP ≥ 400, pageerror, goto timeout). align-check chạy riêng:
 *   node scripts/align-check.mjs --catalog "<Design Engine>/public/catalog/bundle.json" --prefix <XX> --origin <origin>
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(new URL('../package.json', import.meta.url))
const { chromium } = require('playwright')
const args = process.argv.slice(2)
const arg = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d }
const DE = process.env.DESIGN_ENGINE || path.join(process.env.HOME, 'orca/workspaces/Design Engine/Canva')
const draft = arg('draft'); const origin = arg('origin', 'http://localhost:3300')
const out = path.resolve(arg('out', 'evidence/verify'), draft || 'x'); const batch = Number(arg('batch', 4))
const only = arg('only') ? new Set(arg('only').split(',')) : null
if (!draft) { console.error('Cần --draft <id> (vd. draft-vas)'); process.exit(2) }
const cat = JSON.parse(fs.readFileSync(path.join(DE, 'public/catalog', draft + '.json'), 'utf8'))
const states = cat.screens.flatMap(s => s.states.map(st => ({ id: `${s.prefix || cat.prefix}-${st.key}`, screen: s.title, title: st.title, url: st.url })))
  .filter(s => s.url && !s.url.includes('need-figma') && (!only || only.has(s.id)))
fs.mkdirSync(out, { recursive: true })
const exe = '/Users/huykieu/Library/Caches/ms-playwright/chromium-1217/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
const browser = await chromium.launch(fs.existsSync(exe) ? { executablePath: exe } : {})
const ctx = await browser.newContext({ viewport: { width: 393, height: 852 } })
const res = []
for (let i = 0; i < states.length; i += batch) {
  await Promise.all(states.slice(i, i + batch).map(async st => {
    const pg = await ctx.newPage(); const errors = []; const t0 = Date.now(); let status = 0
    pg.on('pageerror', e => errors.push(e.message.split('\n')[0].slice(0, 160)))
    try { const r = await pg.goto(origin + st.url, { waitUntil: 'networkidle', timeout: 120000 }); status = r?.status() ?? 0 } catch (e) { errors.push('goto: ' + e.message.split('\n')[0].slice(0, 120)) }
    await pg.waitForTimeout(1500)
    const placeholder = await pg.evaluate(() => /\{\{[^}]+\}\}|\{[A-ZĐ][^}]{2,40}\}/.test(document.body.innerText)).catch(() => false)
    try { await pg.screenshot({ path: path.join(out, st.id + '.png') }) } catch {}
    res.push({ ...st, status, ms: Date.now() - t0, errors, placeholder, ok: status > 0 && status < 400 && !errors.length })
    await pg.close()
  }))
  process.stdout.write(`\r${Math.min(i + batch, states.length)}/${states.length}`)
}
await browser.close()
const order = new Map(states.map((s, i) => [s.id, i])); res.sort((a, b) => order.get(a.id) - order.get(b.id))
/* Flows: each flow's steps in order → which steps have a failing state. */
const byId = new Map(res.map(r => [r.id, r]))
const caseOf = ref => ref.includes(':') ? null : `${cat.screens.find(s => s.states.some(st => st.key === ref))?.prefix || cat.prefix}-${ref}`
const flows = (cat.flows || []).map(fl => ({ id: fl.id, title: fl.title, steps: fl.steps.map(s => ({ title: s.title, cases: s.states.map(caseOf).filter(Boolean) })),
  failing: fl.steps.flatMap(s => s.states.map(caseOf).filter(c => c && byId.get(c) && !byId.get(c).ok)) }))
fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify({ draft, origin, at: new Date().toISOString(), states: res, flows }, null, 1))
const bad = res.filter(r => !r.ok), ph = res.filter(r => r.placeholder)
console.log(`\n${draft}: ${res.length - bad.length}/${res.length} state OK · placeholder ${ph.length} · flow lỗi ${flows.filter(f => f.failing.length).length}/${flows.length}`)
for (const r of bad) console.log(`  ✗ ${r.id} HTTP ${r.status} ${r.errors[0] || ''}`)
for (const r of ph) console.log(`  ! ${r.id} còn chữ giữ chỗ {…}`)
console.log(`Ảnh + result.json: ${out}`)
process.exit(bad.length ? 1 : 0)
