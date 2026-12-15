"use client"

import type { HTMLAttributes } from "react"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { cn } from "@core/lib/utils"
import styles from "./keyboard.module.css"

interface SourceKeyboardProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  value: string
  onChange: (value: string) => void
  maxLength?: number
  height?: 315 | 337
}

export function SourceKeyboard({ value, onChange, maxLength = 12, height = 315, className, ...props }: SourceKeyboardProps) {
  return <div className={cn(styles.keyboard, className)} data-height={height} {...props}>
    <KeypadIOS onPress={digit => onChange((value + digit).slice(0, maxLength))} onDel={() => onChange(value.slice(0, -1))} />
    <div className={styles.indicator}><div className="rounded-full" /></div>
  </div>
}
