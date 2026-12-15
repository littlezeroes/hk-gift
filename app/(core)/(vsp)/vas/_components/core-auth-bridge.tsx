"use client"

/**
 * VAS → shared Core Payment auth screens (D031), imported as they are (no copy, no restyle):
 *   <VasSmartOtpActivation onBack onActivated />   core-wallet HelpScreen (variant "activation"): Kích hoạt ngay → SMS OTP →
 *                                                  PIN → nhập lại PIN → "Kích hoạt … thành công" → Tiếp tục giao dịch
 *   <VasBankOtp source onBack onComplete />        core-wallet OtpScreen: bank OTP of the linked bank, AFTER Smart OTP (D031)
 * The Core screens take ScreenProps of the Core flow runner; this adapter supplies the few callbacks they use
 * (back / show / update / complete / toast) and maps their exits back to the VAS payment steps.
 */

import { HelpScreen, OtpScreen } from "../../core-wallet/flows/_auth-screens"
import type { ScreenProps } from "../../core-wallet/flows/_types"
import { showVasToast } from "./vas-toast"

type Exit = { onBack: () => void; onDone: () => void }

function screenProps(id: string, view: string, variant: string, draft: Record<string, unknown>, { onBack, onDone }: Exit): ScreenProps {
  const noop = () => undefined
  return {
    scenario: { id, flowId: "VAS", label: id, view, variant, evidence: [] },
    draft,
    update: noop,
    go: noop,
    /* Activation ends with show("amount", …) = back to the transaction; anything else stays on the Core screen. */
    show: (next: string) => { if (next === "amount") onDone() },
    back: onBack,
    complete: () => onDone(),
    transactions: [], transaction: null, inspect: noop,
    filters: {}, setFilters: noop,
    toast: (message: string) => showVasToast({ type: "success", title: message }),
    fund: noop, resume: noop, home: noop, canResume: false, service: "vas",
  } as unknown as ScreenProps
}

/** Same frame as the Smart OTP step: covers the VAS screen. */
const frame = "absolute inset-0 z-[70] [&>[data-core-phone]]:h-full!"

export function VasSmartOtpActivation({ onBack, onActivated }: { onBack: () => void; onActivated: () => void }) {
  return <div data-payment-activation className={frame}><HelpScreen {...screenProps("vas-sotp-activation", "activation", "activation", { purpose: "payment" }, { onBack, onDone: onActivated })} /></div>
}

export function VasBankOtp({ source, onBack, onComplete }: { /** core-wallet SOURCES id of a bank (bank · vietinbank). */ source: string; onBack: () => void; onComplete: () => void }) {
  return <div data-payment-bank-otp className={frame}><OtpScreen {...screenProps("vas-bank-otp", "otp", "empty", { purpose: "payment", source }, { onBack, onDone: onComplete })} /></div>
}
