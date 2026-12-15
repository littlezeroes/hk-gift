"use client"

/*
 * DLS component sizing variables for the prototype.
 *
 * The React DLS form components (text-field, text-area, special-text-field, search-bar,
 * dropdown, pin-input) size themselves with `--component-<name>-*` variables that the DLS
 * docs load from @vsp/tokens/legacy.css. The prototype does not load that stylesheet (it is a
 * full Tailwind entry), so this renders just those variables once, from the same DLS token
 * source, as a React 19 hoisted <style> (deduped by href). Change the values in the DLS
 * tokens, not here.
 */

/*
 * Stopgap Tailwind source list. app/(core)/globals.css does not `@source` the DLS package
 * (app/(vinclub)/globals.css does: `@source "../../../../packages/design-system/components"`),
 * so DLS utilities that no prototype file mentions are not generated for (core) routes.
 * Today that is only these `[var(--component-*)]` sizes. Delete this block once (core)
 * globals.css gets the same @source line.
 *
 * h-[var(--component-search-bar-h-44)] gap-[var(--component-search-bar-gap-8)] px-[var(--component-search-bar-px-16)]
 * min-h-[var(--component-special-text-field-min-h-58)] gap-[var(--component-special-text-field-gap-16)]
 * px-[var(--component-special-text-field-px-14)] py-[var(--component-special-text-field-py-10)]
 * gap-[var(--component-special-text-field-gap-2)]
 * min-h-[var(--component-dropdown-min-h-58)] gap-[var(--component-dropdown-gap-16)] px-[var(--component-dropdown-px-14)]
 * py-[var(--component-dropdown-py-10)] gap-[var(--component-dropdown-gap-2)] max-h-[var(--component-dropdown-max-h-220)]
 * min-h-[var(--component-dropdown-min-h-44)]
 * gap-[var(--component-pin-input-gap-8)] w-[var(--component-pin-input-w-48)] h-[var(--component-pin-input-h-56)]
 * min-h-[var(--component-text-field-min-h-58)] gap-[var(--component-text-field-gap-16)] px-[var(--component-text-field-px-14)]
 * py-[var(--component-text-field-py-10)] gap-[var(--component-text-field-gap-2)]
 * min-h-[var(--component-text-area-min-h-120)] px-[var(--component-text-area-px-14)] py-[var(--component-text-area-py-10)]
 */

import * as React from "react"
import { tokens } from "@vsp/tokens/legacy"

const COMPONENT_VARS = Object.entries(tokens.components as Record<string, string>)
  .map(([name, value]) => `--${name}:${value};`)
  .join("")

const CSS = `:root{${COMPONENT_VARS}}`

/** Render next to a DLS component that reads `--component-*` variables. */
export function DlsComponentVars() {
  return (
    <style href="vsp-dls-component-vars" precedence="default">
      {CSS}
    </style>
  )
}
