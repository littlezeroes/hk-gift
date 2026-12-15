import { cn } from "@core/lib/utils"
import styles from "./solid-icons.module.css"

// Original Solid Rounded vectors from the Figma Iconography library.
// Masks inherit the surrounding semantic text token, including selected chips.
function make(name: string) {
  return function SolidIcon({ size = 24, className }: { size?: number; className?: string }) {
    return <span aria-hidden="true" className={cn("relative inline-block shrink-0", className)} style={{ width: size, height: size }}>
      <span className={cn(styles.vector, styles[name])} />
    </span>
  }
}

export const Ticket = make("ticket")
export const Car = make("car")
export const HeartPulse = make("health")
export const UtensilsCrossed = make("food")
export const ShoppingBag = make("shopping")
export const Palmtree = make("beach")
export const CalendarClock = make("calendar")
