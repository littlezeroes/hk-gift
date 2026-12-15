import type { ComponentType } from "react"

export type AppKey = "cashapp" | "family" | "phantom" | "revolut"
export type TemplateFlow = { id: string; name: string; position?: number }
export type UITemplate = {
  id: string
  name: string
  category: string
  sourceId: string
  flows: TemplateFlow[]
  component: ComponentType
  description?: string
}
export type Snapshot = {
  date: string
  versionId: string
  sourceUrl: string
  verified: boolean
  note?: string
}
export type TemplateBrowserProps = {
  app: AppKey
  appName: string
  templates: UITemplate[]
  snapshot: Snapshot
}
