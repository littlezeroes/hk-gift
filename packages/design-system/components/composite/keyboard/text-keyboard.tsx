"use client"

import { useState } from "react"
import Image from "next/image"
import glyphs from "./text-key-glyphs.json"
import "./text-keyboard.css"

export interface TextKeyboardProps {
  onKey: (key: string) => void
  onSubmit: () => void
  onAccessory: () => void
}

const letterRows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"]
const symbolRows = ["1234567890", "-/:;()$&@", ".,?!'\"#"]
const assetPath = "/core-wallet/history/"

function KeyGlyph({ index }: { index: number }) {
  const key = `imgGlyph${index || ""}` as keyof typeof glyphs
  const { file, x, y, width, height } = glyphs[key]
  const src = assetPath + file
  const transform = `translate(${x}px, ${y}px)`
  return <>
    <Image unoptimized loading="eager" data-slot="keyboard-key-glyph" src={src} alt="" width={width} height={height} style={{ transform }} />
    <span aria-hidden="true" data-slot="keyboard-key-mask" style={{ width, height, transform, maskImage: `url(${src})` }} />
  </>
}

/** The text keyboard used by search, payment notes and VAS forms. */
export function TextKeyboard({ onKey, onSubmit, onAccessory }: TextKeyboardProps) {
  const [shift, setShift] = useState(false)
  const [numeric, setNumeric] = useState(false)
  const rows = numeric ? symbolRows : letterRows
  function keys(row: number, start: number) {
    return [...rows[row]].map((letter, i) => (
      <button type="button" key={letter} data-slot="keyboard-text-key" aria-label={`Phím ${letter}`}
        onClick={() => onKey(shift ? letter.toUpperCase() : letter)}>
        {shift || numeric ? letter : <KeyGlyph index={start + i} />}
      </button>
    ))
  }
  return (
    <div data-slot="keyboard" data-variant="text-search" data-history-keyboard aria-label="Bàn phím tìm kiếm"
      data-align-exempt="iOS keyboard mock (system UI, not app layout)">
      <div data-slot="keyboard-key-rows">
        <div data-slot="keyboard-key-row">{keys(0, 0)}</div>
        <div data-slot="keyboard-key-row" data-position="middle">{keys(1, 10)}</div>
        <div data-slot="keyboard-key-row" data-position="third">
          <button type="button" data-slot="keyboard-text-key" aria-label="Viết hoa" aria-pressed={shift} onClick={() => setShift(!shift)}><KeyGlyph index={19} /></button>
          <div data-slot="keyboard-key-row">{keys(2, 20)}</div>
          <button type="button" data-slot="keyboard-text-key" aria-label="Xóa ký tự" onClick={() => onKey("delete")}><KeyGlyph index={27} /></button>
        </div>
        <div data-slot="keyboard-key-row">
          <button type="button" data-slot="keyboard-text-key" data-action="mode" onClick={() => setNumeric(!numeric)}>ABC</button>
          <button type="button" data-slot="keyboard-text-key" aria-label="Dấu cách" onClick={() => onKey(" ")} />
          <button type="button" data-slot="keyboard-text-key" data-action="submit" aria-label="Tìm kiếm" onClick={onSubmit}>
            <Image src={assetPath + "f08e8.svg"} alt="" width={92} height={45} />
          </button>
        </div>
      </div>
      <div data-slot="keyboard-accessories">
        <button type="button" data-slot="keyboard-accessory" aria-label="Biểu tượng cảm xúc" onClick={onAccessory}>
          <Image src={assetPath + "06f56.svg"} alt="" width={26.92} height={26.92} />
        </button>
        <button type="button" data-slot="keyboard-accessory" aria-label="Nhập bằng giọng nói" onClick={onAccessory}>
          <Image src={assetPath + "c78d4.svg"} alt="" width={18.866} height={28.213} />
        </button>
      </div>
      <div data-slot="keyboard-text-home" />
    </div>
  )
}
