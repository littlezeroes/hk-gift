import "./device-preview.css"

export interface DevicePreviewProps {
  src: string
  title: string
  className?: string
}

/** Desktop phone frame. The host controls scaling and placement in its preview canvas. */
export function DevicePreview({ src, title, className }: DevicePreviewProps) {
  return <div data-slot="screen-preview-bezel" className={className}>
    <iframe data-slot="screen-preview-display" src={src} title={title} />
    <span data-slot="screen-preview-island" aria-hidden="true" />
  </div>
}
