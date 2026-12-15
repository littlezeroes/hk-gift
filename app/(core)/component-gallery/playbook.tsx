"use client"
/* Playbook chrome: token pages ordered like Figma Variables + per-component architecture status.
 * Data: packages/design-system/generated/{playbook-tokens,component-status}.json (scripts/playbook-data.mjs). */
import { ImageArtwork } from "@vsp/design-system/components/composite/image-frame/artwork-shape";
import * as React from "react"
import TOKENS from "@vsp/design-system/generated/playbook-tokens.json"
import STATUS from "@vsp/design-system/generated/component-status.json"
import CONTRACT from "@vsp/design-system/generated/playbook-contract.json"
import ONTOLOGY from "@vsp/design-system/generated/playbook-ontology.json"

type Row = { figma: string | null; path: string | null; var: string | null; type?: string; ref?: string | null; refs?: Record<string, string | null> | null; value?: Record<string, unknown>; description?: string; missing?: boolean }
type Collection = { name: string; modes: string[]; modeKeys: string[]; groups: { name: string; rows: Row[] }[]; primitives: Row[]; figmaMissing?: string[] }
type Check = { id: string; label: string; ok: boolean; detail?: string[] }
type Status = { tier: string; dir: string; coreUse: number; pass: number; total: number; checks: Check[] }

export const TOKEN_PAGES = (TOKENS as Collection[]).map(c => ({ name: c.name, slug: "token-" + c.name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "") }))

/* Component groups follow the Figma DLS page order. */
export const GROUPS: [string, string[]][] = [
  ["Actions", ["Button", "Text Button", "Icon Button", "Button Group", "Fixed Bottom", "Glass Bar", "Wallet Actions"] ],
  ["Forms", ["Text Field", "Special Text Field", "Text Area", "Search Bar", "Dropdown", "Date Field", "Calendar", "PIN Input", "OTP Input", "OTP Phone", "Keypad iOS", "Keyboard", "Input"]],
  ["Selections", ["Checkbox", "Radio", "Toggle", "Chip", "Select Box"]],
  ["Navigation", ["Tab", "Segment Tab", "Header", "Stepper"]],
  ["Feedback", ["Feedback State", "Toast Bar", "Inform Message", "Empty Visual"]],
  ["Modals", ["Dialog", "Tooltip", "Bottom Sheet", "Sheet"]],
  ["Indicator", ["Badge", "Label", "Avatar", "Bank Logo"]],
  ["Interface Elements", ["Terms", "Item List", "Section", "Card"]],
  ["Support", ["Skeleton", "Image Frame", "QR Graphic", "Divider", "Clear Icon"]],
]

const swatchable = (r: Row) => r.type === "color"
const fmt = (v: unknown): string => v == null ? "" : typeof v === "object" ? Object.entries(v as Record<string, unknown>).map(([k, x]) => `${k}: ${fmt(x)}`).join(" · ") : String(v)

function Value({ r, mode }: { r: Row; mode: string }) {
  const v = r.value ? (r.value[mode] ?? r.value.value) : undefined
  const ref = r.refs ? r.refs[mode] : r.ref
  return <ImageArtwork kind="palette-value" className="pb-val">{swatchable(r) && typeof v === "string" ? <i style={{ background: v }} /> : null}<span><code>{fmt(v)}</code>{ref ? <small>{ref}</small> : null}</span></ImageArtwork>
}

/* Renders children only once the parent <details> is opened. */
function Lazy({ children }: { children: () => React.ReactNode }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [open, setOpen] = React.useState(false)
  React.useEffect(() => { const d = ref.current?.closest("details"); if (!d) return; const on = () => d.open && setOpen(true); d.addEventListener("toggle", on); return () => d.removeEventListener("toggle", on) }, [])
  return <span ref={ref}>{open ? children() : null}</span>
}

export function TokenPage({ slug }: { slug: string }) {
  const c = (TOKENS as Collection[]).find(x => "token-" + x.name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "") === slug)
  if (!c) return null
  const table = (rows: Row[], modeKeys: string[], modeNames: string[]) => <table className="pb-table"><thead><tr><th>Token (CSS)</th><th>Figma</th>{modeNames.map(m => <th key={m}>{m}</th>)}</tr></thead><tbody>
    {rows.map((r, i) => <tr key={i}>
      <td><code title={r.description}>{r.var}</code></td>
      <td>{r.figma ?? ""}</td>
      {modeKeys.map(m => <td key={m}><Value r={r} mode={r.value && m in r.value ? m : "value"} /></td>)}
    </tr>)}
  </tbody></table>
  const roles = c.groups.reduce((n, g) => n + g.rows.length, 0)
  return <section className="cg-block">
    <div className="cg-head"><h2>{c.name}</h2><code>Semantic {roles} · Primitive {c.primitives.length}</code></div>
    <h3 className="pb-tier">Semantic · tier 2 — theo vai trò, component chỉ dùng phần này</h3>
    {c.figmaMissing?.length ? <div className="pb-status"><strong>Figma có, code chưa có</strong><span>{c.figmaMissing.join(", ")}</span></div> : null}
    {c.groups.map(g => <React.Fragment key={g.name}><h3 className="pb-sub">{g.name} · {g.rows.length}</h3>{table(g.rows, c.modeKeys, c.modes)}</React.Fragment>)}
    {c.primitives.length > 0 && <details className="pb-prim"><summary className="pb-tier">Primitive · tier 1 — giá trị gốc ({c.primitives.length}), chỉ để Semantic trỏ tới · bấm để mở</summary><Lazy>{() => table(c.primitives, ["value"], ["Giá trị"])}</Lazy></details>}
  </section>
}

export function StatusCard({ path }: { path: string }) {
  const m = /(base|composite)\/([\w-]+)/.exec(path)
  const s = m ? (STATUS as Record<string, Status>)[m[2]] : undefined
  if (!s) return null
  const all = s.pass === s.total
  return <div className="pb-status" data-ok={all || undefined}>
    <strong>{all ? "Đúng kiến trúc" : `Kiến trúc ${s.pass}/${s.total}`}</strong>
    <span>{s.coreUse > 0 ? `Core payment dùng ở ${s.coreUse} file` : "Core payment chưa dùng"}</span>
    <ul>{s.checks.map(c => <li key={c.id} data-ok={c.ok || undefined}>{c.ok ? "✓" : "✗"} {c.label}{!c.ok && c.detail?.length ? <small> · {c.detail.join(", ")}</small> : null}</li>)}</ul>
  </div>
}

type Contract = { purpose: string; anatomy: { slot: string; required: boolean; component: string | null }[]; props: { name: string; type: string; default: unknown; description: string }[]; states: string[]; tokens: { slot: string; property: string; state: string; token: string; value: string }[]; spacing: { relation: string; level: number | string; token: string; value: string }[] }

/* The component's contract (spec.json): what a Flutter or other-platform developer builds from. */
export function ContractCard({ path }: { path: string }) {
  const m = /(base|composite)\/([\w-]+)/.exec(path)
  const c = m ? (CONTRACT as unknown as Record<string, Contract>)[m[2]] : undefined
  if (!c) return null
  const slots = [...new Set(c.tokens.map(t => t.slot))]
  return <details className="pb-status pb-onto pb-contract">
    <summary><strong>Hợp đồng (spec.json)</strong> · {c.anatomy.length} phần · {c.props.length} props · {c.states.length} trạng thái · {c.tokens.length} dòng token — nguồn để chuyển sang Flutter</summary>
    <p className="pb-shared">{c.purpose}</p>
    <h4>Các phần (anatomy)</h4>
    <p>{c.anatomy.map(a => a.slot + (a.component ? ` (${a.component})` : "") + (a.required ? "" : "?")).join(" · ") || "—"}</p>
    <h4>Props</h4>
    <table className="pb-table"><thead><tr><th>Prop</th><th>Kiểu / giá trị</th><th>Mặc định</th><th>Đổi cái gì</th></tr></thead><tbody>{c.props.map(p => <tr key={p.name}><td><code>{p.name}</code></td><td>{p.type}</td><td>{p.default == null ? "" : String(p.default)}</td><td>{p.description}</td></tr>)}</tbody></table>
    <h4>Trạng thái / biến thể</h4>
    <p>{c.states.join(" · ") || "—"}</p>
    <h4>Token theo từng phần</h4>
    {slots.map(slot => <table key={slot} className="pb-table"><thead><tr><th style={{ width: "22%" }}>{slot}</th><th style={{ width: "16%" }}>Khi</th><th>Token</th><th>Giá trị</th></tr></thead><tbody>{c.tokens.filter(t => t.slot === slot).map((t, i) => <tr key={i}><td><code>{t.property}</code></td><td>{t.state || "mặc định"}</td><td><code>{t.token}</code></td><td>{t.value}</td></tr>)}</tbody></table>)}
    {c.spacing.length > 0 && <><h4>Khoảng cách</h4><table className="pb-table"><thead><tr><th>Giữa</th><th>Cấp</th><th>Token</th><th>Giá trị</th></tr></thead><tbody>{c.spacing.map((x, i) => <tr key={i}><td>{x.relation}</td><td>{String(x.level)}</td><td><code>{x.token}</code></td><td>{x.value}</td></tr>)}</tbody></table></>}
  </details>
}

type Onto = { rules: Record<string, { rule: string; strength: string | null; related: string[] }[]>; shared: string[]; out: Record<string, string[]>; in: Record<string, string[]> }
const RULE_TYPES: [string, string][] = [["khi-dung", "Khi dùng"], ["thay-bang", "Khi nào thay bằng cái khác"], ["phan-biet", "Phân biệt với"], ["ghep", "Ghép với component khác"], ["trang-thai", "Trạng thái"], ["noi-dung", "Nội dung"], ["truy-cap", "Truy cập"], ["khac", "Khác"]]
const RELATIONS: [string, string, string][] = [["composition", "Ghép cùng", "Được dùng trong"], ["use-instead", "Thay bằng", "Thay cho"], ["confused-with", "Dễ nhầm với", "Dễ nhầm với"], ["related-to", "Liên quan", "Liên quan"]]

/* Ontology of one component: its usage rules by type and its relations to other components (generated/ontology/{id}.json). */
export function OntologyCard({ path }: { path: string }) {
  const m = /(base|composite)\/([\w-]+)/.exec(path)
  const o = m ? (ONTOLOGY as unknown as Record<string, Onto>)[m[2]] : undefined
  if (!o) return null
  const count = Object.values(o.rules).reduce((n, l) => n + l.length, 0)
  const links = (ids: string[]) => ids.map((id, i) => <React.Fragment key={id}>{i ? ", " : ""}<a href={`#${id}`}>{id}</a></React.Fragment>)
  const rels = RELATIONS.flatMap(([k, outLabel, inLabel]) => [[outLabel, o.out[k]] as const, ...(k === "confused-with" || k === "related-to" ? [] : [[inLabel, o.in[k]] as const])]).filter(([, ids]) => ids?.length)
  if (!count && !rels.length) return null
  return <details className="pb-status pb-onto" open>
    <summary><strong>Ontology</strong> · {count} luật · {rels.reduce((n, [, ids]) => n + ids.length, 0)} quan hệ</summary>
    {rels.length > 0 && <dl>{rels.map(([label, ids]) => <React.Fragment key={label}><dt>{label}</dt><dd>{links(ids)}</dd></React.Fragment>)}</dl>}
    {RULE_TYPES.filter(([k]) => o.rules[k]?.length).map(([k, label]) => <div key={k} className="pb-rules"><h4>{label}</h4><ul>{o.rules[k].map((r, i) => <li key={i} data-strong={r.strength === "manh" || undefined}>{r.rule}{r.related.length ? <small> · {links(r.related)}</small> : null}</li>)}</ul></div>)}
    {o.shared.length > 0 && <p className="pb-shared">Luật chung: {o.shared.join(" · ")}</p>}
  </details>
}

export const PB_CSS = `
.pb-status.pb-onto{display:block;border-color:var(--vp-color-component-playbook-edge);background:var(--vp-color-background-contextual-white)}
.pb-onto summary{cursor:pointer}
.pb-onto dl{display:grid;grid-template-columns:max-content 1fr;gap:var(--vp-space-stack-xs) var(--vp-space-item-content-gap);margin:var(--vp-space-item-gap-compact) 0 var(--vp-space-stack-xs)}
.pb-onto dt{color:var(--vp-color-component-playbook-muted-ink)}.pb-onto dd{margin:0}.pb-onto a{color:var(--vp-color-component-playbook-ink)}
.pb-rules h4{margin:var(--vp-space-stack-md) 0 var(--vp-space-stack-xs);font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--vp-color-component-playbook-section-caption)}
.pb-status.pb-onto .pb-rules ul{display:block;margin:0;padding-left:calc(var(--vp-space-card-padding) + var(--vp-space-detail-gap));list-style:disc}
.pb-status.pb-onto .pb-rules li{display:list-item;color:var(--vp-color-component-playbook-ink);margin:var(--vp-space-stack-xs) 0}.pb-status.pb-onto .pb-rules li[data-strong]{font-weight:600}
.pb-contract h4{margin:var(--vp-space-item-content-gap) 0 var(--vp-space-stack-xs);font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--vp-color-component-playbook-section-caption)}.pb-contract p{margin:var(--vp-space-detail-gap) 0}.pb-contract .pb-table{margin:var(--vp-space-stack-xs) 0 var(--vp-space-item-gap-compact);table-layout:fixed}.pb-contract .pb-table th{position:static}.pb-contract .pb-table td{word-break:break-word}
.pb-shared{margin:var(--vp-space-item-gap-compact) 0 0;color:var(--vp-color-component-playbook-section-caption);font-size:12px}
.pb-group{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--vp-color-component-playbook-section-caption);padding:var(--vp-space-item-content-gap) var(--vp-space-item-gap-compact) var(--vp-space-stack-xs)}
.pb-table{width:100%;border-collapse:collapse;font-size:12px;background:var(--vp-color-background-contextual-white)}
.pb-table th{text-align:left;font-weight:600;color:var(--vp-color-component-playbook-muted-ink);padding:var(--vp-space-stack-sm);border-bottom:1px solid var(--vp-color-component-playbook-divider);position:sticky;top:0;background:var(--vp-color-background-contextual-white)}
.pb-table td{padding:var(--vp-space-detail-stack) var(--vp-space-stack-sm);border-bottom:1px solid var(--vp-color-component-playbook-table-divider);vertical-align:middle}
.pb-table tr[data-missing] td{color:var(--vp-color-component-playbook-error-ink);background:var(--vp-color-component-playbook-missing-row)}
.pb-table small{color:var(--vp-color-component-playbook-section-caption)}
.pb-val{display:inline-flex;align-items:center;gap:var(--vp-space-detail-stack)}
.pb-val>span{display:flex;flex-direction:column}.pb-val small{color:var(--vp-color-component-playbook-section-caption);font-size:10px}
.pb-val i{width:18px;height:18px;border:1px solid var(--vp-color-component-playbook-swatch-edge);display:inline-block}
.pb-prim summary{cursor:pointer;list-style:none}
.pb-tier{font-size:15px;margin:var(--vp-space-screen-inset) 0 var(--vp-space-stack-xs);padding-top:var(--vp-space-item-content-gap);border-top:2px solid var(--vp-color-component-playbook-ink)}
.pb-sub{font-size:13px;margin:calc(var(--vp-space-stack-lg) + var(--vp-space-detail-gap)) 0 var(--vp-space-stack-sm);color:var(--vp-color-component-playbook-muted-ink)}
.pb-status{border:1px solid var(--vp-color-component-playbook-audit-incomplete-edge);background:var(--vp-color-component-playbook-audit-incomplete-surface);border-radius:var(--vp-radius-surface-inset);padding:var(--vp-space-stack-md) var(--vp-space-item-content-gap);margin:0 0 var(--vp-space-stack-lg);font-size:13px;display:flex;flex-wrap:wrap;gap:var(--vp-space-stack-xs) var(--vp-space-stack-lg);align-items:baseline}
.pb-status[data-ok]{border-color:var(--vp-color-component-playbook-audit-complete-edge);background:var(--vp-color-component-playbook-audit-complete-surface)}
.pb-status ul{flex-basis:100%;display:flex;flex-wrap:wrap;gap:var(--vp-space-stack-xs) var(--vp-space-item-content-gap);margin:var(--vp-space-stack-xs) 0 0;padding:0;list-style:none}
.pb-status li{color:var(--vp-color-component-playbook-error-ink)}.pb-status li[data-ok]{color:var(--vp-color-component-playbook-audit-complete-ink)}
.pb-status small{color:var(--vp-color-component-playbook-muted-ink)}
`
