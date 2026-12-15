"use client"

import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/** Desktop phone preview; touch devices use their native numeric keyboard. */
export function NumericKeyboard({ value, onChange, onDone }: { value: string; onChange: (value: string) => void; onDone: () => void }) {
  return <div aria-label="Bàn phím số" className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-[390px] h-[264px] bg-secondary px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xs)] hidden [@media(pointer:fine)]:block">
    <div className="flex justify-end"><TextButton size="20" onClick={onDone}>Xong</TextButton></div>
    <KeypadIOS onPress={key => onChange((value + key).slice(0, 19))} onDel={() => onChange(value.slice(0, -1))} />
    <HomeIndicatorBar className="mx-auto mt-[var(--vp-space-stack-xs)]" />
  </div>
}
