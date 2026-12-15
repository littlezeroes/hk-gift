import type { WireScreen } from "../_wire"
import { shared } from "./shared"
import { voucher } from "./voucher"
import { tickets } from "./tickets"
import { game } from "./game"
import { membership } from "./membership"
import { tet } from "./tet"

export const groups = [
  { id: "shared", title: "Dùng chung & Quét QR", screens: shared },
  { id: "voucher", title: "Voucher", screens: voucher },
  { id: "tickets", title: "Bán vé", screens: tickets },
  { id: "game", title: "Gamification", screens: game },
  { id: "tet", title: "Mở Cửa Tết 2027", screens: tet },
  { id: "membership", title: "Hạng nhân viên", screens: membership },
]

export const allWireScreens: WireScreen[] = groups.flatMap(g => g.screens)
export const byId = (id: string) => allWireScreens.find(s => s.id === id)
