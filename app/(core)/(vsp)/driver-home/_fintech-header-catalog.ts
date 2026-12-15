export const FINTECH_HEADERS = [
  { id: "revolut", name: "Revolut", description: "Tìm kiếm phía trên · số dư giữa hero · thao tác tròn", source: "https://mobbin.com/screens/5be4e584-20cf-45a5-aade-d505997121b7", image: "5be4e584-20cf-45a5-aade-d505997121b7" },
  { id: "monzo", name: "Monzo", description: "Thanh công cụ gọn · hai thẻ tài khoản xếp lớp", source: "https://mobbin.com/screens/07263bcf-0be2-4cfc-a105-c0e047a96e90", image: "07263bcf-0be2-4cfc-a105-c0e047a96e90" },
  { id: "cashapp", name: "Cash App", description: "Nền tối · sheet số dư lớn · Nạp và Rút cùng hàng", source: "https://mobbin.com/screens/18b40898-3971-46f3-9604-f1b875183119", image: "18b40898-3971-46f3-9604-f1b875183119" },
  { id: "n26", name: "N26", description: "Thanh tài khoản nhỏ · thẻ số dư · thao tác tách rời", source: "https://mobbin.com/screens/cc7517f5-b31a-4ac2-93be-9db60c2af6d8", image: "cc7517f5-b31a-4ac2-93be-9db60c2af6d8" },
] as const

export type FintechHeaderLayout = typeof FINTECH_HEADERS[number]["id"]
export function findFintechHeader(value: string | null) {
  return FINTECH_HEADERS.find(layout => layout.id === value)
}
