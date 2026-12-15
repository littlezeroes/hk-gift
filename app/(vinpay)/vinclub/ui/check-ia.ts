/* Soát nhánh UI với IA. Chạy: npx tsx app/vinclub/ui/check-ia.ts */
import { ia, iaCount, COVERAGE } from "./registry"

const n = (s: string) => s.normalize("NFC").trim()
let err = 0
const ids = Object.keys(COVERAGE)

for (const id of ids) {
  let spec
  try { spec = ia(id) } catch { console.log(`✗ ${id} không có trong IA`); err++; continue }
  for (const st of COVERAGE[id]) {
    if (!spec.states.some(x => n(x) === n(st))) {
      console.log(`✗ ${id} · state "${st}" không có trong IA. IA có: ${spec.states.join(" | ")}`)
      err++
    }
  }
}

const doneStates = ids.reduce((a, id) => a + COVERAGE[id].length, 0)
const allStates = ids.reduce((a, id) => a + ia(id).states.length, 0)
console.log(`\nMàn  ${ids.length}/${iaCount} (${Math.round(ids.length / iaCount * 100)}%)`)
console.log(`State ${doneStates}/${allStates} của các màn đã dựng`)
console.log(err ? `\nLỖI ${err}` : `\nLỖI 0 — mọi mã và state đều khớp IA`)
process.exit(err ? 1 : 0)
