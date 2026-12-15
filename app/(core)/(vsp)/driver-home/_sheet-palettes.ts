export const SHEET_PALETTES = [
  { id: "graphite", label: "Graphite", note: "Liền mạch với phần nền đen" },
  { id: "fog", label: "Xám sương", note: "Trung tính, tách card rõ" },
  { id: "ivory", label: "Trắng ấm", note: "Dịu và bớt lạnh" },
  { id: "sage", label: "Sage", note: "Xám xanh nhẹ, đồng điệu Sinh lời" },
  { id: "ice", label: "Xanh lạnh", note: "Xám xanh dương nhạt" },
] as const
export function sheetPalette(value: string | null) {
  return SHEET_PALETTES.find(item => item.id === value) ?? SHEET_PALETTES[0]
}
