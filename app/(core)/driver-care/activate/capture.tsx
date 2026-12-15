"use client"

import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import "@vsp-dls/tokens.css";
import { ClubButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import styles from "./flow.module.css"
import { isFlowPreview } from "@registry/lib/flow-preview"

export function CapturedPhoto({ side }: { side: string }) {
  return <img decoding="async" src={driverAsset(`/driver-care/activation/${side === "front" ? "driver-cccd-front.png" : "driver-cccd-back.png"}`)} alt={`Ảnh mẫu mặt ${side === "front" ? "trước" : "sau"} CCCD`} className={styles.reviewImage} />
}

/** Visual capture simulation only. Does not access camera, microphone or identity services. */
export function LiveCapture({ side, paused, onComplete }: { side: "front" | "back" | "face"; paused: boolean; onComplete: () => void }) {
  const [capturing, setCapturing] = React.useState(side === "face")
  const [visible, setVisible] = React.useState(true)
  React.useEffect(() => {
    const update = () => setVisible(!document.hidden)
    update(); document.addEventListener("visibilitychange", update)
    return () => document.removeEventListener("visibilitychange", update)
  }, [])
  const complete = React.useRef(onComplete)
  React.useEffect(() => { complete.current = onComplete }, [onComplete])
  React.useEffect(() => {
    if (paused || side === "face" || !capturing) return
    const timer = setTimeout(() => {
      complete.current()
    }, 420)
    return () => clearTimeout(timer)
  }, [capturing, paused, side])
  React.useEffect(() => {
    if (side !== "face" || paused || !visible || !capturing) return
    const timer = setTimeout(() => complete.current(), 3400)
    return () => clearTimeout(timer)
  }, [side, paused, visible, capturing])
  const face = side === "face"
  return <div className={face ? styles.faceCapture : styles.documentCapture}>
    <div className={face ? styles.faceViewport : styles.documentViewport}>
      <img decoding="async" src={driverAsset(`/driver-care/activation/${face ? "driver-portrait.png" : side === "front" ? "driver-cccd-front.png" : "driver-cccd-back.png"}`)} alt="Ảnh mẫu minh họa" className={styles.liveVideo} />
      {capturing && !face && <div className={styles.captureFlash} />}
      {!face && <img decoding="async" src={driverAsset("/driver-care/activation/7d3e2.svg")} alt="" className={styles.captureCorners} />}
      {face && capturing && !paused && visible && <span className={styles.faceScanLine} aria-hidden />}
    </div>
    <div className={styles.captureControls}>
      <p role="status" className="vp-type-body-s">{capturing ? (face ? "Đang xác thực khuôn mặt…" : "Đang xử lý ảnh…") : ""}</p>

      {!face && !capturing && <Button variant="primary" aria-label={face ? "Chụp ảnh khuôn mặt" : "Chụp ảnh CCCD"} className={styles.liveShutter} disabled={paused} onClick={() => setCapturing(true)}><span aria-hidden="true" className={styles.shutterDisc} /></Button>}
    </div>
  </div>
}

/** Quét QR CCCD — Figma "VSP x GSM _ User 30/9" 40030197:46685 (Scan QR): khung vuông zoom vào mã QR, 4 góc, vạch quét chạy lên xuống.
 *  Lỗi → dialog "Mã QR không hợp lệ" (xử lý ở flow.tsx); dưới QR_MAX_FAILS lần quét lại, quá thì sang luồng chụp CCCD 2 mặt.
 *  `failures` = số lần đã lỗi (chart mở thẳng bằng ?qrFail=N). Không truy cập camera thật. */
export const QR_MAX_FAILS = 3
export function QrScan({ paused, scanning, willFail, onSuccess, onFail }: { paused: boolean; scanning: boolean; willFail: boolean; onSuccess: () => void; onFail: () => void }) {
  const done = React.useRef({ onSuccess, onFail })
  React.useEffect(() => { done.current = { onSuccess, onFail } }, [onSuccess, onFail])
  React.useEffect(() => {
    if (paused || !scanning || isFlowPreview()) return /* chart flow: đứng yên ở trạng thái đang quét */
    const timer = setTimeout(() => (willFail ? done.current.onFail : done.current.onSuccess)(), 2200)
    return () => clearTimeout(timer)
  }, [paused, scanning, willFail])
  return <div className={styles.qrViewport}>
    {/* user 03/12 "gen cái hình khác để scan vào hình QR của căn cước": ảnh mẫu CCCD có QR (Codex, docs/imagegen/onboarding-qr-v1.md), cắt vào vùng mã QR */}
    <img decoding="async" src="/driver-care/activation/cccd-qr-zoom.webp" alt="Ảnh mẫu minh họa mã QR trên CCCD" className={styles.qrImage} />
    <img decoding="async" src={driverAsset("/driver-care/activation/7d3e2.svg")} alt="" className={styles.qrCorners} />
    {scanning && !paused && <span className={styles.qrScanLine} aria-hidden />}
  </div>
}
