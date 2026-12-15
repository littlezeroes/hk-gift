"use client"

import css from "./kbank-home.module.css"

/* Periodic rosettes adapted from Pattern Lab's guilloche study (seed 0017).
   Static paths rotate as one layer, without a JS or canvas frame loop. */
const paths = Array.from({ length: 24 }, (_, index) => {
  const phase = index / 24 * Math.PI * 2
  const points = Array.from({ length: 361 }, (_, step) => {
    const angle = step / 360 * Math.PI * 2
    const radius = 102 + Math.sin(angle * 11 + phase) * 26
    return `${step ? "L" : "M"}${(Math.cos(angle) * radius).toFixed(2)},${(Math.sin(angle) * radius).toFixed(2)}`
  })
  return points.join(" ") + "Z"
})

export function WalletGuilloche() {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className={css.guilloche}>
    <g transform="translate(310 105)"><g className={css.rosette} fill="none" stroke="currentColor" strokeWidth=".45">
      {paths.map((path, index) => <path key={index} d={path} opacity={.2 + Math.sin(index / 24 * Math.PI) * .4} />)}
    </g></g>
  </svg>
}
