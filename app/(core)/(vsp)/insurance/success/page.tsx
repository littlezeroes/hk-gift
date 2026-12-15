import { Suspense } from "react"
import { LegacyRedirect } from "../tnds/redirect"

export default function Page() {
  return <Suspense><LegacyRedirect /></Suspense>
}
