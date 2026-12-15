"use client"

/*
 * eKYC — phần dùng chung cho các màn trong section (Figma B59vkwL2oTi5tjhBfNij3p).
 * Biến thể luồng (Figma có 3 section trùng màn):
 *   full → "eKYC — Full" 64:214537   : OCR → Đang xác thực → NFC → Kiểm tra thông tin
 *   ocr  → "eKYC — OCR riêng" 64:214608: OCR → Đang xác thực → Kiểm tra thông tin
 *   nfc  → "eKYC — NFC riêng" 88:68170 : NFC → Kiểm tra thông tin
 * Màn đầu mỗi biến thể ghi mode vào sessionStorage; các màn dùng chung đọc mode để chọn bước tiếp.
 * Header back/close: FlowHeader (_kit/ui) = DLS Header + IconButton.
 */

import { useEffect, useState } from "react"

export type EkycMode = "full" | "ocr" | "nfc"

export const ASSET = "/cash-loan/external/ekyc"
const KEY = "cash-loan-external:ekyc-mode"

function readMode(): EkycMode {
  try {
    const v = window.sessionStorage.getItem(KEY)
    if (v === "full" || v === "ocr" || v === "nfc") return v
  } catch {}
  return "full"
}

/** Đọc biến thể luồng hiện tại; truyền `entry` ở màn đầu để đặt lại biến thể. */
export function useEkycMode(entry?: EkycMode): EkycMode {
  const [mode, setMode] = useState<EkycMode>(entry ?? "full")
  useEffect(() => {
    if (entry) {
      try {
        window.sessionStorage.setItem(KEY, entry)
      } catch {}
      setMode(entry)
    } else {
      setMode(readMode())
    }
  }, [entry])
  return mode
}

/** Bước sau màn "Đang xác thực" (OCR xong). */
export function nextAfterOcr(mode: EkycMode) {
  return mode === "ocr" ? "ekyc-check-info" : "ekyc-nfc"
}
