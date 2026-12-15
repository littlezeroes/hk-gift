/**
 * Mở Cửa Tết 2027.
 * Campaign names, P&Ls and dates: Chiến dịch Tết_30102026.xlsx, B3!C49:E56.
 * Playable stages and all values in `assumed` are prototype design, not approved rewards.
 */

export type DoorId = "du-day" | "lan-banh" | "an-cu" | "vui-hoi" | "du-xuan"

export type Screen =
  | "hub" | "door" | "stage" | "reward" | "pass" | "bag" | "codes" | "rules" | "draw"

/** Một màn chơi trong cửa. `pick` = chọn từ mẫu có sẵn, `find` = tìm điểm trên cảnh. */
export interface Stage {
  id: string
  title: string
  /** Việc người chơi làm, viết ở ngôi người chơi. */
  task: string
  kind: "pick" | "find"
  /** pick: các lựa chọn · find: nhãn các điểm cần tìm. */
  options: readonly string[]
  /** Số lựa chọn/điểm phải hoàn thành để tính là xong màn. */
  need: number
  /** Vật phẩm trang trí nhận được khi xong màn. */
  item: string
}

export interface Door {
  id: DoorId
  index: number
  name: string
  /** Một dòng trên poster. */
  tagline: string
  /** Thương hiệu theo poster. */
  brand: string
  /** Ngày mở theo poster. */
  opensOn: string
  /** Ngày thứ mấy của chiến dịch (15/01 = ngày 1). */
  opensDay: number
  /** Hành động thật ở cuối cửa — mục tiêu chuyển đổi của PnL. */
  realAction: string
  stages: readonly Stage[]
}

/* ── Giả định để chạy được bản demo. Chờ số thật từ vận hành. ─────────── */
export const assumed = {
  turnsPerDay: 3,
  locPerStage: 40,
  locPerLevel: 100,
  maxLevel: 30,
  /** Tuần được tính là hợp lệ khi chơi đủ số ngày này. */
  daysForValidWeek: 4,
  campaignDays: 42,
} as const

export const doors: readonly Door[] = [
  {
    id: "du-day",
    index: 1,
    name: "Đủ Đầy",
    tagline: "Khám phá ưu đãi sắm Tết",
    brand: "VinClub & VinPay",
    opensOn: "15/01",
    opensDay: 1,
    realAction: "Dùng VPoint hoặc thanh toán một đơn trong hệ sinh thái",
    stages: [
      {
        id: "du-day-1",
        title: "Quyền lợi của bạn",
        task: "Mở ba quyền lợi hội viên bạn đang có",
        kind: "find",
        options: ["Ưu đãi sắm Tết", "Hoàn VPoint", "Giao hàng Tết", "Đổi quà hạng"],
        need: 3,
        item: "Phong bao Đủ Đầy",
      },
      {
        id: "du-day-2",
        title: "Giỏ Tết nhà bạn",
        task: "Chọn ba món cho giỏ Tết",
        kind: "pick",
        options: ["Bánh chưng", "Mứt gừng", "Trà sen", "Hạt dưa", "Giò lụa", "Rượu nếp"],
        need: 3,
        item: "Giỏ Tết sơn mài",
      },
      {
        id: "du-day-3",
        title: "Trả bằng VPoint",
        task: "Chọn cách thanh toán cho giỏ Tết",
        kind: "pick",
        options: ["Toàn bộ VPoint", "Nửa VPoint nửa thẻ", "Thẻ VinPay"],
        need: 1,
        item: "Thẻ lộc VinPay",
      },
    ],
  },
  {
    id: "lan-banh",
    index: 2,
    name: "Lăn Bánh",
    tagline: "Khám phá xe VinFast",
    brand: "VinFast",
    opensOn: "22/01",
    opensDay: 8,
    realAction: "Để lại nhu cầu lái thử, nhận lịch hẹn tại showroom",
    stages: [
      {
        id: "lan-banh-1",
        title: "Chọn mẫu xe",
        task: "Chọn một mẫu xe để trang trí Tết",
        kind: "pick",
        options: ["VF 3", "VF 5", "VF 6", "VF 7", "VF 8", "VF 9"],
        need: 1,
        item: "Mô hình xe mini",
      },
      {
        id: "lan-banh-2",
        title: "Trang trí xe",
        task: "Chọn ba mẫu trang trí có sẵn",
        kind: "pick",
        options: ["Cành mai", "Dây đèn", "Chữ Lộc", "Nơ đỏ", "Quất cảnh", "Phong bao"],
        need: 3,
        item: "Bộ trang trí Lăn Bánh",
      },
      {
        id: "lan-banh-3",
        title: "Lưu và chia sẻ",
        task: "Chọn nơi lưu tấm ảnh xe Tết của bạn",
        kind: "pick",
        options: ["Lưu về máy", "Chia sẻ cho bạn bè", "Đặt làm ảnh bìa VinClub"],
        need: 1,
        item: "Khung ảnh xe Tết",
      },
    ],
  },
  {
    id: "an-cu",
    index: 3,
    name: "An Cư",
    tagline: "Khám phá sa bàn Đảo Ngọc",
    brand: "Vinhomes",
    opensOn: "29/01",
    opensDay: 15,
    realAction: "Đăng ký tham quan nhà mẫu, nhận lịch hẹn từ Vinhomes",
    stages: [
      {
        id: "an-cu-1",
        title: "Đi quanh sa bàn",
        task: "Tìm bốn khu trên sa bàn Đảo Ngọc",
        kind: "find",
        options: ["Bến thuyền", "Vườn trung tâm", "Nhà phố ven hồ", "Trường học", "Bệnh viện"],
        need: 4,
        item: "Mảnh sa bàn Đảo Ngọc",
      },
      {
        id: "an-cu-2",
        title: "Căn nhà bạn thích",
        task: "Chọn một loại hình nhà ở",
        kind: "pick",
        options: ["Căn hộ", "Nhà phố", "Biệt thự song lập", "Shophouse"],
        need: 1,
        item: "Chìa khoá An Cư",
      },
      {
        id: "an-cu-3",
        title: "Tết ở nhà mới",
        task: "Chọn ba thứ bày cho Tết đầu tiên ở nhà mới",
        kind: "pick",
        options: ["Mâm ngũ quả", "Cây quất", "Câu đối", "Bàn thờ gia tiên", "Chậu mai"],
        need: 3,
        item: "Mâm ngũ quả",
      },
    ],
  },
  {
    id: "vui-hoi",
    index: 4,
    name: "Vui Hội",
    tagline: "Tìm trải nghiệm vui chơi",
    brand: "Vincom Retail",
    opensOn: "05/02",
    opensDay: 22,
    realAction: "Nhận voucher gian hàng, dùng tại trung tâm thương mại hoặc công viên",
    stages: [
      {
        id: "vui-hoi-1",
        title: "Tìm điểm đến",
        task: "Tìm ba điểm vui chơi đang mở hội Tết",
        kind: "find",
        options: ["Vòng quay mặt trời", "Thuỷ cung", "Phố hội Tết", "Sân khấu lân", "Khu trò chơi"],
        need: 3,
        item: "Vé hội xuân",
      },
      {
        id: "vui-hoi-2",
        title: "Giải câu đố",
        task: "Chọn câu trả lời đúng: cái gì càng chia càng nhiều?",
        kind: "pick",
        options: ["Lộc", "Bánh chưng", "Tiền mừng tuổi", "Niềm vui"],
        need: 1,
        item: "Câu đối đỏ",
      },
      {
        id: "vui-hoi-3",
        title: "Nhiệm vụ tại điểm",
        task: "Chọn hai nhiệm vụ để làm khi tới nơi",
        kind: "pick",
        options: ["Chụp ảnh cùng lân", "Xin chữ đầu năm", "Thử trò mới", "Ghé gian hàng ẩm thực"],
        need: 2,
        item: "Huy hiệu Vui Hội",
      },
    ],
  },
  {
    id: "du-xuan",
    index: 5,
    name: "Du Xuân",
    tagline: "Lên ý tưởng kỳ nghỉ",
    brand: "Vinpearl & VinWonders",
    opensOn: "12/02",
    opensDay: 29,
    realAction: "Gửi yêu cầu tư vấn, đặt phòng hoặc vé cho kỳ nghỉ",
    stages: [
      {
        id: "du-xuan-1",
        title: "Chọn điểm đến",
        task: "Chọn một điểm đến cho kỳ nghỉ đầu năm",
        kind: "pick",
        options: ["Nha Trang", "Phú Quốc", "Hội An", "Hạ Long", "Đà Nẵng"],
        need: 1,
        item: "Tấm vé Du Xuân",
      },
      {
        id: "du-xuan-2",
        title: "Lịch trình ba ngày",
        task: "Xếp ba hoạt động vào lịch trình",
        kind: "pick",
        options: ["Tắm biển sáng", "Chợ đêm", "Lặn ngắm san hô", "Chèo kayak", "Ăn hải sản", "Xem pháo hoa"],
        need: 3,
        item: "Sổ lịch trình",
      },
      {
        id: "du-xuan-3",
        title: "Tấm postcard",
        task: "Chọn mặt sau tấm postcard gửi về nhà",
        kind: "pick",
        options: ["Biển sớm", "Phố cổ đèn lồng", "Vịnh mù sương"],
        need: 1,
        item: "Postcard kỳ nghỉ",
      },
    ],
  },
]

export const doorById = Object.fromEntries(doors.map(door => [door.id, door])) as Record<DoorId, Door>

/* ── Mã dự thưởng: 4 nguồn, tối đa 8 mã (poster khối 04) ─────────────── */
export type CodeId =
  | "five-doors"
  | "level-10" | "level-20" | "level-30"
  | "week-2" | "week-4" | "week-6"
  | "both-months"

export interface CodeSlot {
  id: CodeId
  group: string
  condition: string
}

export const codeSlots: readonly CodeSlot[] = [
  { id: "five-doors", group: "Hoàn thành 5 cửa", condition: "Xong hết màn của cả 5 cửa" },
  { id: "level-10", group: "Mốc cấp", condition: "Đạt cấp 10" },
  { id: "level-20", group: "Mốc cấp", condition: "Đạt cấp 20" },
  { id: "level-30", group: "Mốc cấp", condition: "Đạt cấp 30" },
  { id: "week-2", group: "Tuần hợp lệ", condition: "Tuần thứ 2 hợp lệ" },
  { id: "week-4", group: "Tuần hợp lệ", condition: "Tuần thứ 4 hợp lệ" },
  { id: "week-6", group: "Tuần hợp lệ", condition: "Tuần thứ 6 hợp lệ" },
  { id: "both-months", group: "Cả hai tháng", condition: "Có hoạt động trong cả tháng 1 và tháng 2" },
]

export const prizes = [
  { count: 1, name: "Nhà Vinhomes", value: "5 tỷ đồng" },
  { count: 6, name: "Xe VinFast", value: "500 triệu đồng/xe" },
  { count: 20, name: "Kỳ nghỉ Vinpearl", value: "25 triệu đồng/gói" },
] as const

/* ── Trạng thái người chơi ───────────────────────────────────────────── */
export interface GameState {
  /** Ngày thứ mấy của chiến dịch, 1…42. Bản demo cho tua ngày để xem cửa mở dần. */
  day: number
  turns: number
  loc: number
  /** Ngày đã chơi, để tính chuỗi và tuần hợp lệ. */
  playedDays: readonly number[]
  /** Tuần đã dùng thẻ Băng Lộc (tuần 1…6), mỗi tuần một lần. */
  frozenWeeks: readonly number[]
  /** id các màn đã xong. */
  doneStages: readonly string[]
  /** Vật phẩm trang trí đã nhận. */
  items: readonly string[]
  /** Cửa đã làm hành động thật. */
  realActions: readonly DoorId[]
  /** Cấp đã mở Hộp Lộc — để biết còn hộp nào chưa mở. */
  openedBoxes: readonly number[]
}

export const initialState: GameState = {
  day: 1,
  turns: assumed.turnsPerDay,
  loc: 0,
  playedDays: [],
  frozenWeeks: [],
  doneStages: [],
  items: [],
  realActions: [],
  openedBoxes: [],
}

/* ── Luật, viết thành hàm thuần để test được ─────────────────────────── */

export const weekOf = (day: number) => Math.floor((day - 1) / 7) + 1

export const levelOf = (loc: number) =>
  Math.min(assumed.maxLevel, Math.floor(loc / assumed.locPerLevel) + 1)

export const locIntoLevel = (loc: number) => loc % assumed.locPerLevel

export const isDoorOpen = (door: Door, day: number) => day >= door.opensDay

export function doorProgress(state: GameState, door: Door) {
  const done = door.stages.filter(stage => state.doneStages.includes(stage.id)).length
  return { done, total: door.stages.length, complete: done === door.stages.length }
}

/** Chuỗi ngày liên tiếp tính tới `day`; tuần đã đóng băng không làm đứt chuỗi. */
export function streakOf(state: GameState): number {
  let streak = 0
  for (let day = state.day; day >= 1; day--) {
    if (state.playedDays.includes(day)) { streak += 1; continue }
    if (day === state.day) continue // hôm nay chưa chơi thì chưa tính, cũng chưa đứt
    if (state.frozenWeeks.includes(weekOf(day))) continue
    break
  }
  return streak
}

export function playedInWeek(state: GameState, week: number) {
  return state.playedDays.filter(day => weekOf(day) === week).length
}

export const isWeekValid = (state: GameState, week: number) =>
  playedInWeek(state, week) >= assumed.daysForValidWeek

/** Mã nào đã lấp — suy ra từ trạng thái, không lưu riêng. */
export function earnedCodes(state: GameState): Record<CodeId, boolean> {
  const level = levelOf(state.loc)
  const allDoors = doors.every(door => doorProgress(state, door).complete)
  const played = state.playedDays
  return {
    "five-doors": allDoors,
    "level-10": level >= 10,
    "level-20": level >= 20,
    "level-30": level >= 30,
    "week-2": isWeekValid(state, 2),
    "week-4": isWeekValid(state, 4),
    "week-6": isWeekValid(state, 6),
    // 15/01 là ngày 1 → tháng 1 là ngày 1…17, tháng 2 là ngày 18 trở đi.
    "both-months": played.some(day => day <= 17) && played.some(day => day >= 18),
  }
}

export const codeCount = (state: GameState) =>
  Object.values(earnedCodes(state)).filter(Boolean).length

/** Hộp Lộc đã mở được nhưng người chơi chưa mở. */
export function pendingBoxes(state: GameState): number[] {
  const level = levelOf(state.loc)
  const boxes: number[] = []
  for (let n = 2; n <= level; n++) if (!state.openedBoxes.includes(n)) boxes.push(n)
  return boxes
}

/** Cửa nên vào hôm nay: cửa mới mở gần nhất mà chưa xong. */
export function suggestedDoor(state: GameState): Door | undefined {
  const open = doors.filter(door => isDoorOpen(door, state.day))
  return [...open].reverse().find(door => !doorProgress(state, door).complete) ?? open.at(-1)
}

/* ── Chuyển trạng thái ───────────────────────────────────────────────── */

export function finishStage(state: GameState, stageId: string, item: string): GameState {
  const door = doors.find(d => d.stages.some(stage => stage.id === stageId))
  const stage = door?.stages.find(stage => stage.id === stageId)
  if (!door || !stage || item !== stage.item || !isDoorOpen(door, state.day)) return state
  const index = door.stages.indexOf(stage)
  if (door.stages.slice(0, index).some(previous => !state.doneStages.includes(previous.id))) return state
  if (state.doneStages.includes(stageId) || state.turns < 1) return state
  return {
    ...state,
    turns: state.turns - 1,
    loc: state.loc + assumed.locPerStage,
    doneStages: [...state.doneStages, stageId],
    items: state.items.includes(item) ? state.items : [...state.items, item],
    playedDays: state.playedDays.includes(state.day) ? state.playedDays : [...state.playedDays, state.day],
  }
}

export function openBox(state: GameState, level: number): GameState {
  if (!pendingBoxes(state).includes(level)) return state
  return { ...state, openedBoxes: [...state.openedBoxes, level] }
}

/** Nội dung Hộp Lộc — tỷ lệ thật chưa có, demo xen kẽ voucher và vật phẩm. */
export function boxReward(level: number): { kind: "voucher" | "item"; label: string } {
  const vouchers = [
    "Voucher Vincom 100.000đ", "Voucher VinWonders 20%", "Voucher Vinpearl 500.000đ",
    "Hoàn 50.000 VPoint", "Voucher sạc VinFast 100.000đ",
  ]
  const items = [
    "Đèn lồng sơn mài", "Cành mai vàng", "Trống hội", "Lân đỏ", "Phong bao vàng", "Câu đối sơn mài",
  ]
  return level % 2 === 0
    ? { kind: "voucher", label: vouchers[(level / 2 - 1) % vouchers.length] }
    : { kind: "item", label: items[((level - 3) / 2) % items.length] }
}

export function nextDay(state: GameState): GameState {
  if (state.day >= assumed.campaignDays) return state
  return { ...state, day: state.day + 1, turns: assumed.turnsPerDay }
}

export function freezeWeek(state: GameState): GameState {
  const week = weekOf(state.day)
  if (state.frozenWeeks.includes(week)) return state
  return { ...state, frozenWeeks: [...state.frozenWeeks, week] }
}

export function doRealAction(state: GameState, door: DoorId): GameState {
  if (state.realActions.includes(door)) return state
  return { ...state, realActions: [...state.realActions, door] }
}

/* ── Lưu trạng thái ──────────────────────────────────────────────────── */

const KEY = "vinclub-tet-2027"

export function loadState(): GameState {
  if (typeof window === "undefined") return initialState
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return initialState
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return initialState
    const saved = parsed as Partial<GameState>
    const day = Number(saved.day)
    if (!Number.isInteger(day) || day < 1 || day > assumed.campaignDays) return initialState
    const integer = (value: unknown, max: number) => typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.min(max, Math.floor(value))) : 0
    const unique = <T,>(value: unknown, valid: (item: unknown) => item is T): T[] => Array.isArray(value) ? [...new Set(value.filter(valid))] : []
    const stages = doors.flatMap(door => door.stages)
    const stageIds = new Set(stages.map(stage => stage.id))
    const itemNames = new Set(stages.map(stage => stage.item))
    const positiveDay = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= day
    return {
      day,
      turns: integer(saved.turns, assumed.turnsPerDay),
      loc: integer(saved.loc, assumed.maxLevel * assumed.locPerLevel),
      playedDays: unique(saved.playedDays, positiveDay),
      frozenWeeks: unique(saved.frozenWeeks, (v): v is number => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= weekOf(day)),
      doneStages: unique(saved.doneStages, (v): v is string => typeof v === "string" && stageIds.has(v)),
      items: unique(saved.items, (v): v is string => typeof v === "string" && itemNames.has(v)),
      realActions: unique(saved.realActions, (v): v is DoorId => doors.some(door => door.id === v)),
      openedBoxes: unique(saved.openedBoxes, (v): v is number => typeof v === "number" && Number.isInteger(v) && v >= 2 && v <= levelOf(integer(saved.loc, assumed.maxLevel * assumed.locPerLevel))),
    }
  } catch {
    return initialState
  }
}

export function saveState(state: GameState) {
  try { window.localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* chế độ riêng tư */ }
}

/** Ngày thứ n của chiến dịch → ngày tháng thật (15/01/2027 = ngày 1). */
export function dateOfDay(day: number): string {
  const start = new Date(2027, 0, 15)
  start.setDate(start.getDate() + day - 1)
  return `${String(start.getDate()).padStart(2, "0")}/${String(start.getMonth() + 1).padStart(2, "0")}`
}

/* ── Kho trạng thái ngoài React ──────────────────────────────────────────
 * Trạng thái game sống ở localStorage, tức là chỉ có ở client. Đọc nó trong
 * useEffect rồi setState sẽ dựng lại cây một lần thừa, nên dùng một store nhỏ
 * cùng useSyncExternalStore: server trả trạng thái khởi đầu, client trả bản đã lưu.
 */

let current: GameState | null = null
const listeners = new Set<() => void>()

export function getGameState(): GameState {
  if (current === null) current = loadState()
  return current
}

export const getServerGameState = (): GameState => initialState

export function setGameState(next: GameState | ((previous: GameState) => GameState)) {
  const value = typeof next === "function" ? next(getGameState()) : next
  if (value === current) return
  current = value
  saveState(value)
  for (const listener of listeners) listener()
}

export function subscribeGame(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}
