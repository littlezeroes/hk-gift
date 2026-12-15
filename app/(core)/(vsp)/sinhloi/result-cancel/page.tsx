// DEPRECATED: This screen has been merged into /sinhloi/result/[type]
// Redirect to the new unified result screen
"use client"
import { redirect } from "@registry/lib/preview-navigation"
export default function DeprecatedResultCancel() {
  redirect("/sinhloi/result/cancel")
}
