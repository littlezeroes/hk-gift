import type { ScreenDef } from "../_kit/types"
import OfferingMain from "./offering-main"
import OfferingZero from "./offering-zero"
import OfferingZeroRegular from "./offering-zero-regular"
import { OfferingSchedule12, OfferingSchedule6 } from "./offering-schedule"

export const screens: ScreenDef[] = [
  { id: "offering-main", title: "Vay nhanh — không có gói 0%", figmaNode: "206:75804", Component: OfferingMain },
  { id: "offering-zero", title: "Vay nhanh — có gói 0% (vùng 0%)", figmaNode: "206:76452", Component: OfferingZero },
  { id: "offering-zero-regular", title: "Vay nhanh — có gói 0%, kéo sang offer thường", figmaNode: "206:76852", Component: OfferingZeroRegular },
  { id: "offering-schedule-6", title: "Sheet · Lịch thanh toán dự kiến (6 kỳ)", figmaNode: "1058:49416", Component: OfferingSchedule6 },
  { id: "offering-schedule-12", title: "Sheet · Lịch thanh toán dự kiến (12 kỳ)", figmaNode: "1058:49535", Component: OfferingSchedule12 },
]
