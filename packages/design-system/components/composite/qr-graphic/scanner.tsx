import type { ReactNode } from "react"
import "./qr-graphic.css"

export function ScannerFinder({ corners }: { corners: string }) {
  return <>
    <div data-slot="qr-graphic-window" aria-hidden="true" />
    <img data-slot="qr-graphic-corners" src={corners} width={280} height={280} alt="" />
  </>
}

export interface ScannerControlsProps {
  infoLabel: string
  infoGlyph: ReactNode
  description: string
  uploadLabel: string
  uploadGlyph: ReactNode
  onShowInfo: () => void
  onUpload?: () => void
}

export function ScannerControls({ infoLabel, infoGlyph, description, uploadLabel, uploadGlyph, onShowInfo, onUpload }: ScannerControlsProps) {
  return <div data-slot="qr-graphic-controls">
    <button type="button" data-slot="qr-graphic-info" onClick={onShowInfo}><span className="typo-title-xs">{infoLabel}</span>{infoGlyph}</button>
    <div data-slot="qr-graphic-instructions">
      <p className="typo-body-s">{description}</p>
      <button type="button" data-slot="qr-graphic-upload" onClick={onUpload}>{uploadGlyph}<span className="typo-title-s">{uploadLabel}</span></button>
    </div>
  </div>
}
