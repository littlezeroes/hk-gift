import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/* VSP radius tokens (rounded-8/14/28…) are generated from @theme --radius-*. tailwind-merge does not know them,
   so `cn("rounded-xl", "rounded-28")` used to keep both and `rounded-xl` won (cards rendered 12px instead of 28px).
   Registering the tokens makes the explicit token replace the component default, like any other rounded-* class. */
const RADIUS_TOKENS = ["3", "8", "10", "12", "14", "16", "28", "36"]
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: RADIUS_TOKENS }],
      "rounded-t": [{ "rounded-t": RADIUS_TOKENS }], "rounded-b": [{ "rounded-b": RADIUS_TOKENS }],
      "rounded-l": [{ "rounded-l": RADIUS_TOKENS }], "rounded-r": [{ "rounded-r": RADIUS_TOKENS }],
      "rounded-tl": [{ "rounded-tl": RADIUS_TOKENS }], "rounded-tr": [{ "rounded-tr": RADIUS_TOKENS }],
      "rounded-br": [{ "rounded-br": RADIUS_TOKENS }], "rounded-bl": [{ "rounded-bl": RADIUS_TOKENS }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
