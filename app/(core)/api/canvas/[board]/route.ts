import { promises as fs } from "fs"
import path from "path"
import { NextResponse } from "next/server"
import { get, put, BlobPreconditionFailedError } from "@vercel/blob"

/* Lưu review của canvas (trạng thái, link Figma, comment) dùng chung cho mọi người xem.
 * - Vercel (có BLOB_READ_WRITE_TOKEN): file JSON trong Vercel Blob private, ghi có kiểm tra ETag để 2 người comment cùng lúc không đè nhau.
 * - Localhost: canvas-data/<board>.json trong repo (đọc/commit được). */
export const dynamic = "force-dynamic"

export type Comment = { id: string; author: string; text: string; at: string; x?: number; y?: number; resolved?: boolean; replies?: { id: string; author: string; text: string; at: string }[] }
export type FrameNote = { status?: string; figma?: string; comments?: Comment[] }
export type Board = { pages: Record<string, { figma?: string }>; frames: Record<string, FrameNote> }

export type Op =
  | { op: "page"; page: string; patch: { figma?: string } }
  | { op: "frame"; key: string; patch: { status?: string; figma?: string } }
  | { op: "comment"; key: string; comment: Comment }
  | { op: "comment-update"; key: string; id: string; patch: Partial<Pick<Comment, "text" | "resolved">> }
  | { op: "comment-delete"; key: string; id: string }
  | { op: "reply"; key: string; id: string; reply: { id: string; author: string; text: string; at: string } }

const empty = (): Board => ({ pages: {}, frames: {} })
const clean = (board: string) => board.replace(/[^a-z0-9-]/gi, "")

function apply(data: Board, body: Op): Board {
  const frame = (k: string) => (data.frames[k] ??= {})
  const list = (k: string) => (frame(k).comments ??= [])
  switch (body.op) {
    case "page": data.pages[body.page] = { ...data.pages[body.page], ...body.patch }; break
    case "frame": Object.assign(frame(body.key), body.patch); break
    // Bỏ qua comment trùng id (client gửi lại khi mạng chập chờn / migrate từ localStorage)
    case "comment": if (!list(body.key).some(c => c.id === body.comment.id)) list(body.key).push(body.comment); break
    case "comment-update": { const c = list(body.key).find(c => c.id === body.id); if (c) Object.assign(c, body.patch); break }
    case "comment-delete": frame(body.key).comments = list(body.key).filter(c => c.id !== body.id); break
    case "reply": { const c = list(body.key).find(c => c.id === body.id); if (c && !(c.replies ?? []).some(r => r.id === body.reply.id)) (c.replies ??= []).push(body.reply); break }
  }
  return data
}

/* ── Vercel Blob ── */
const BLOB = !!process.env.BLOB_READ_WRITE_TOKEN
const blobPath = (board: string) => `canvas-data/${clean(board)}.json`

async function blobRead(board: string): Promise<{ data: Board; etag?: string }> {
  const r = await get(blobPath(board), { access: "private", useCache: false })
  if (!r || r.statusCode !== 200) return { data: empty() }
  return { data: JSON.parse(await new Response(r.stream).text()) as Board, etag: r.blob.etag }
}

async function blobWrite(board: string, body: Op): Promise<Board> {
  for (let i = 0; i < 6; i++) {
    const { data, etag } = await blobRead(board)
    const next = apply(data, body)
    try {
      await put(blobPath(board), JSON.stringify(next), {
        access: "private", addRandomSuffix: false, contentType: "application/json",
        ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
      })
      return next
    } catch (e) {
      // Người khác vừa ghi (ETag lệch) hoặc file vừa được tạo → đọc lại rồi ghi tiếp
      if (e instanceof BlobPreconditionFailedError || (!etag && /already exists/i.test(String(e)))) continue
      throw e
    }
  }
  throw new Error("Không ghi được, thử lại sau")
}

/* ── File local ── */
const DIR = path.join(process.cwd(), "canvas-data")
const fileOf = (board: string) => path.join(DIR, `${clean(board)}.json`)

async function fileRead(board: string): Promise<Board> {
  try { return JSON.parse(await fs.readFile(fileOf(board), "utf8")) as Board }
  catch { return empty() }
}

// Ghi tuần tự để 2 request cùng lúc không đè nhau
let queue = Promise.resolve()
const serial = <T,>(fn: () => Promise<T>) => { const p = queue.then(fn); queue = p.then(() => {}, () => {}); return p }

export async function GET(_: Request, { params }: { params: Promise<{ board: string }> }) {
  const { board } = await params
  return NextResponse.json(BLOB ? (await blobRead(board)).data : await fileRead(board))
}

export async function POST(req: Request, { params }: { params: Promise<{ board: string }> }) {
  const { board } = await params
  const body = await req.json() as Op
  try {
    const next = BLOB ? await blobWrite(board, body) : await serial(async () => {
      const data = apply(await fileRead(board), body)
      await fs.mkdir(DIR, { recursive: true })
      await fs.writeFile(fileOf(board), JSON.stringify(data, null, 2))
      return data
    })
    return NextResponse.json(next)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
