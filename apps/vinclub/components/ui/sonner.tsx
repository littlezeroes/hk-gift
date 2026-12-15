"use client"

import { Loader2Icon } from "lucide-react"
import type { ToasterProps } from "sonner"
import { Toaster as DlsToaster } from "@vsp/design-system/components/composite/sonner/sonner"

export function Toaster(props: ToasterProps) {
  return <DlsToaster profile="vinclub" loadingIcon={<Loader2Icon className="size-4 animate-spin" />} {...props} />
}
