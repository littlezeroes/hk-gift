"use client"

import { useId } from "react"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"

export function SaveRecipient({ initiallySaved }: { initiallySaved: boolean }) {
  const id = useId()
  return (
    <div className="flex items-center justify-between py-[var(--vp-space-stack-md)]">
      <label htmlFor={id} className="typo-body-s font-medium text-foreground">Lưu người nhận</label>
      <Toggle key={String(initiallySaved)} id={id} variant="recipient" defaultChecked={initiallySaved} />
    </div>
  )
}
