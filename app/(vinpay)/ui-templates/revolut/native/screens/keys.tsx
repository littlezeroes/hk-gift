"use client"

/* Bàn phím iOS — dùng chung cho nhóm payment/form. Bố cục bàn phím là của hệ điều hành. */

import * as React from "react"
import { Delete, Globe, Mic } from "lucide-react"

const digits: [string, string][] = [
  ["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"],
  ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
]

/** bàn phím số kiểu điện thoại: có chữ dưới số, hàng cuối + * # / 0 / xoá */
export function NumPad() {
  return <div className="rev-pad">
    {digits.map(([d, s]) => <span className="rev-key" key={d}>{d}{s && <small>{s}</small>}</span>)}
    <span className="rev-key">+ ✱ #</span>
    <span className="rev-key">0</span>
    <span className="rev-key" data-plain="true"><Delete size={23} strokeWidth={1.6} /></span>
  </div>
}

/** bàn phím máy tính: thêm hàng toán tử + − × ÷ = ở trên, hàng cuối dấu chấm */
export function CalcPad({onKey}:{onKey?:(key:string)=>void}) {
  return <div className="rev-calc-keyboard">
    <div className="rev-ops">{["+", "−", "×", "÷", "="].map(o => <span key={o}>{o}</span>)}</div>
    <div className="rev-pad">
      {digits.map(([d, s]) => <button type="button" className="rev-key" key={d} aria-label={d} onClick={()=>onKey?.(d)}>{d}{s && <small>{s}</small>}</button>)}
      <button type="button" className="rev-key" data-plain="true" aria-label="Decimal point" onClick={()=>onKey?.(".")}>.</button>
      <button type="button" className="rev-key" aria-label="0" onClick={()=>onKey?.("0")}>0</button>
      <button type="button" className="rev-key" data-plain="true" aria-label="Delete last digit" onClick={()=>onKey?.("⌫")}><Delete size={23} strokeWidth={1.6} /></button>
    </div>
  </div>
}

/** hàng số tiền gợi ý nằm ngay trên bàn phím */
export function QuickAmounts({ values }: { values: string[] }) {
  return <div className="rev-quickamt">{values.map(v => <span key={v}>{v}</span>)}</div>
}

const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"]

/** bàn phím chữ */
export function Qwerty({ numeric }: { numeric?: boolean }) {
  if (numeric) return <div className="rev-kb">
    <div className="rev-kb-row">{"1234567890".split("").map(k => <span className="rev-kb-key" key={k}>{k}</span>)}</div>
    <div className="rev-kb-row">{["-", "/", ":", ";", "(", ")", "$", "&", "”"].map(k => <span className="rev-kb-key" key={k}>{k}</span>)}</div>
    <div className="rev-kb-row">
      <span className="rev-kb-key" data-wide="true">#+=</span>
      {[".", ",", "?", "!", "’"].map(k => <span className="rev-kb-key" key={k}>{k}</span>)}
      <span className="rev-kb-key" data-wide="true"><Delete size={19} strokeWidth={1.6} /></span>
    </div>
    <div className="rev-kb-row">
      <span className="rev-kb-key" data-wide="true">ABC</span>
      <span className="rev-kb-key" data-space="true">space</span>
      <span className="rev-kb-key" data-wide="true">return</span>
    </div>
    <div className="rev-kb-bottom"><Globe size={18} /><Mic size={18} /></div>
  </div>

  return <div className="rev-kb">
    {rows.map((r, i) => <div className="rev-kb-row" key={i}>
      {i === 2 && <span className="rev-kb-key" data-wide="true">⇧</span>}
      {r.split("").map(k => <span className="rev-kb-key" key={k}>{k}</span>)}
      {i === 2 && <span className="rev-kb-key" data-wide="true"><Delete size={19} strokeWidth={1.6} /></span>}
    </div>)}
    <div className="rev-kb-row">
      <span className="rev-kb-key" data-wide="true">123</span>
      <span className="rev-kb-key">☺</span>
      <span className="rev-kb-key" data-space="true">space</span>
      <span className="rev-kb-key" data-wide="true">return</span>
    </div>
    <div className="rev-kb-bottom"><Globe size={18} /><Mic size={18} /></div>
  </div>
}
