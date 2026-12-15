import { Suspense } from "react"
import IntroPreview from "../preview"

export default function Page() {
  return <Suspense fallback={null}><IntroPreview /></Suspense>
}
