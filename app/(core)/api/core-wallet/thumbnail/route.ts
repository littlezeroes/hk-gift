import { GET as capture } from "@core-app/api/canvas/shot/route"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

/** Public thumbnails for the public wallet library, using the shared capture queue. */
export async function GET(request: Request) {
  const url = new URL(request.url)
  url.searchParams.set("viewport", "1")
  return capture(new Request(url, { headers: request.headers }))
}
