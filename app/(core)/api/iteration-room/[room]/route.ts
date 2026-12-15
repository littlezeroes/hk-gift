import { promises as fs } from "fs"
import path from "path"
import { NextResponse } from "next/server"

/* Iteration room store (rounds + region comments). Localhost: iteration-data/<room>.json in the repo, so the AI that
 * fixes the comments reads the same file. Writes are serialised per room so two quick saves never overwrite each other. */
export const dynamic = "force-dynamic"

export type RoomRect = { x: number; y: number; w: number; h: number }
export type RoomComment = { id: string; at: string; author: string; text: string; rect: RoomRect; status: "open" | "done"; reply?: string }
export type RoomRound = { id: string; n: number; at: string; label?: string; config: unknown; comments: RoomComment[] }
export type Room = { room: string; title?: string; rounds: RoomRound[] }

export type RoomOp =
  | { op: "round-add"; round: RoomRound }
  | { op: "round-update"; id: string; patch: Partial<Pick<RoomRound, "label" | "config">> }
  | { op: "round-delete"; id: string }
  | { op: "comment-add"; round: string; comment: RoomComment }
  | { op: "comment-update"; round: string; id: string; patch: Partial<Pick<RoomComment, "text" | "status" | "reply">> }
  | { op: "comment-delete"; round: string; id: string }

const clean = (room: string) => room.replace(/[^a-z0-9-]/gi, "")
const file = (room: string) => path.join(process.cwd(), "iteration-data", `${room}.json`)
const queue = new Map<string, Promise<unknown>>()

async function read(room: string): Promise<Room> {
  try { return JSON.parse(await fs.readFile(file(room), "utf8")) as Room } catch { return { room, rounds: [] } }
}

function apply(data: Room, body: RoomOp): Room {
  const round = (id: string) => data.rounds.find(r => r.id === id)
  switch (body.op) {
    case "round-add": if (!round(body.round.id)) data.rounds.push({ ...body.round, n: Math.max(0, ...data.rounds.map(r => r.n)) + 1 }); break
    case "round-update": { const r = round(body.id); if (r) Object.assign(r, body.patch); break }
    case "round-delete": data.rounds = data.rounds.filter(r => r.id !== body.id); break
    case "comment-add": { const r = round(body.round); if (r && !r.comments.some(c => c.id === body.comment.id)) r.comments.push(body.comment); break }
    case "comment-update": { const c = round(body.round)?.comments.find(c => c.id === body.id); if (c) Object.assign(c, body.patch); break }
    case "comment-delete": { const r = round(body.round); if (r) r.comments = r.comments.filter(c => c.id !== body.id); break }
  }
  return data
}

export async function GET(_: Request, { params }: { params: Promise<{ room: string }> }) {
  const room = clean((await params).room)
  return NextResponse.json(await read(room), { headers: { "cache-control": "no-store" } })
}

export async function POST(req: Request, { params }: { params: Promise<{ room: string }> }) {
  const room = clean((await params).room)
  const body = await req.json() as RoomOp
  const run = (queue.get(room) ?? Promise.resolve()).then(async () => {
    const data = apply(await read(room), body)
    await fs.mkdir(path.dirname(file(room)), { recursive: true })
    await fs.writeFile(file(room), JSON.stringify(data, null, 1) + "\n")
    return data
  })
  queue.set(room, run.catch(() => {}))
  try { return NextResponse.json(await run) } catch (error) { return NextResponse.json({ error: String(error) }, { status: 500 }) }
}
