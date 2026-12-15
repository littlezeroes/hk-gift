"use client"
import { color as dlsColors } from "../../../../packages/tokens/generated/color"

import { Button } from "@vsp/design-system/components/base/button/button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"

export type WalletStyle = { primary: string; secondary: string; opacity: string; radius: string }
export const validWalletStyle = (value: WalletStyle) =>
  [value.primary, value.secondary].every(color => /^#[0-9a-f]{6}$/i.test(color)) &&
  value.opacity.trim() !== "" && Number.isFinite(Number(value.opacity)) && Number(value.opacity) >= 0 && Number(value.opacity) <= 100 &&
  value.radius.trim() !== "" && Number.isFinite(Number(value.radius)) && Number(value.radius) >= 0 && Number(value.radius) <= 10000

/* editableColor moved to registry/lib/preview/style.ts (Phase 2 · step 0); re-exported here for existing callers. */
export { editableColor } from "@registry/lib/preview/style"

export function WalletStyleEditor({ label, value, onChange, onReset, onClose }: {
  label: string
  value: WalletStyle
  onChange: (value: WalletStyle) => void
  onReset: () => void
  onClose: () => void
}) {
  return (
    <section aria-label="Chỉnh style thương hiệu" className="rounded-28 bg-background p-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-lg)]">
      <h2 className="typo-title-s">Sửa style · {label}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--vp-space-inline-lg)]">
        {([['primary', 'Primary color'], ['secondary', 'Secondary color']] as const).map(([key, title]) => (
          <TextField key={key} label={title} value={value[key]}
            onChange={event => onChange({ ...value, [key]: event.target.value })}
            error={/^#[0-9a-f]{6}$/i.test(value[key]) ? undefined : "Nhập mã màu dạng #RRGGBB"}
            trailingIcon={<input type="color" aria-label={`Chọn ${title.toLowerCase()}`}
              value={/^#[0-9a-f]{6}$/i.test(value[key]) ? value[key] : dlsColors["vp-light"]["color-background-absolute-black"]}
              onChange={event => onChange({ ...value, [key]: event.target.value })}
              className="size-[28px] cursor-pointer border-0 bg-transparent p-0" />} />
        ))}
        <TextField label="Opacity background (%)" type="number" min={0} max={100} value={value.opacity}
          onChange={event => onChange({ ...value, opacity: event.target.value })}
          error={value.opacity.trim() !== "" && Number(value.opacity) >= 0 && Number(value.opacity) <= 100 ? undefined : "Nhập từ 0 đến 100"} />
        <TextField label="Bo góc nút (px)" type="number" min={0} max={10000} value={value.radius}
          onChange={event => onChange({ ...value, radius: event.target.value })}
          error={value.radius.trim() !== "" && Number(value.radius) >= 0 && Number(value.radius) <= 10000 ? undefined : "Nhập từ 0 đến 10000"} />
      </div>
      <p className="typo-body-s text-foreground-secondary">Primary cho nút chính. Secondary dùng cho background phía trên với opacity riêng, có thể trùng primary (như GSM). Thay đổi áp dụng ngay trên cả hai màn, giữ riêng cho từng brand trong phiên này.</p>
      <div className="flex flex-wrap gap-[var(--vp-space-inline-lg)]">
        <Button variant="secondary" size="32" onClick={onReset}>Khôi phục preset</Button>
        <Button variant="secondary" size="32" onClick={onClose}>Xong</Button>
      </div>
    </section>
  )
}
