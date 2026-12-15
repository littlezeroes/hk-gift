const HOME_LAYOUT_CONCEPTS = [
  { id: "uglycash", name: "UGLYCASH", label: "16 · Sinh lời & một dịch vụ", description: "Thẻ Sinh lời phía sau · số dư lớn · một dịch vụ ngang", reference: "user-provided 4e2b00a6-0f70-41be-af2e-e80a3206c7da.jpg" },
  { id: "revolut-center", name: "Revolut · Center", label: "00 · Revolut cũ", description: "Số dư căn giữa · 4 thao tác tròn · reminder glass", reference: "saved original VinPay centered Home" },
  { id: "kbank", name: "Kbank", label: "15 · Ví & sinh lời", description: "Thẻ sinh lời màu xanh nằm sau thẻ ví trắng", reference: "user-provided ad7763cb65ef91213c27bebc1070c8e0.jpg" },
  { id: "n26", name: "N26", label: "01 · Account", description: "Thẻ tài khoản · rõ ràng, cân bằng", reference: "https://mobbin.com/screens/c13cf3fd-f558-45f6-a093-38c3a80af173" },
  { id: "cashapp", name: "Cash App", label: "02 · Money", description: "Khối ví lớn · tương phản mạnh", reference: "https://mobbin.com/screens/fad7dfb6-293e-44ed-805c-0078f8dd4afd" },
  { id: "wealthsimple", name: "Wealthsimple", label: "03 · Quiet", description: "Typography · khoảng trắng · artwork", reference: "https://mobbin.com/screens/81133f9c-73dd-4ec2-ae10-db0b9e840fc3" },
  { id: "wise", name: "Wise", label: "04 · Essential", description: "Số dư gọn · thao tác nhanh", reference: "https://mobbin.com/screens/47d57013-eb4e-4b53-bda0-f1d83c5dd280" },
  { id: "monzo", name: "Monzo", label: "05 · Modular", description: "Thẻ xếp lớp · hệ sinh thái", reference: "https://mobbin.com/screens/9b6aa3f1-75f4-40e2-8d65-d24c2ec0a0b6" },
  { id: "mercury", name: "Mercury", label: "06 · Overview", description: "Tổng quan · phân cấp tinh gọn", reference: "https://mobbin.com/screens/7a717e40-6b9a-4dbc-a81c-b7da99d784cb" },
] as const

export const HOME_MOTION_CONCEPTS = [
  { id: "motion-glow", name: "Glow", label: "07 · Glow", description: "Ví 3D · neon hướng đến hành động", reference: "https://60fps.design/shots/mirror-invite-friends-button-gradient-background-animation" },
  { id: "motion-unfold", name: "Unfold", label: "08 · Unfold", description: "Khối ví mở thành sheet nạp tiền", reference: "https://60fps.design/shots/family-wallet-card-morph-to-screen-transition" },
  { id: "motion-magnetic", name: "Magnetic", label: "09 · Magnetic", description: "Illustration phản hồi theo điểm chạm", reference: "https://60fps.design/shots/apple-wallet-autofill-intro-animation" },
] as const

export const HOME_HEADER_CONCEPTS = [
  { id: "header-cashapp", name: "Cash App", label: "14 · Ví & tài chính", description: "Số dư ví · 2 card sinh lời và hạn mức", reference: "https://mobbin.com/screens/fad7dfb6-293e-44ed-805c-0078f8dd4afd" },
  { id: "header-one", name: "One", label: "10 · Tổng tài sản", description: "Tổng tiền · ví · sinh lời · tín dụng riêng", reference: "https://mobbin.com/screens/fa8a716b-ea97-4d10-9332-04831f744886" },
  { id: "header-monzo", name: "Monzo", label: "12 · Thẻ xếp lớp", description: "Chuyển giữa ví, sinh lời và hạn mức", reference: "https://mobbin.com/screens/750ec826-fb1c-462d-84bc-cb11091086c2" },
  { id: "header-sber", name: "Sber", label: "13 · Nguồn tiền", description: "Số dư căn trái · thẻ tài sản cuộn ngang", reference: "user-provided Sber screenshot" },
] as const
export const HOME_CONCEPTS = [...HOME_LAYOUT_CONCEPTS, ...HOME_MOTION_CONCEPTS, ...HOME_HEADER_CONCEPTS] as const
export type HomeMotionConcept = typeof HOME_MOTION_CONCEPTS[number]["id"]
export type HomeHeaderConcept = typeof HOME_HEADER_CONCEPTS[number]["id"]

export type HomeConcept = typeof HOME_CONCEPTS[number]["id"]
export function findHomeConcept(value: string | null) {
  return HOME_CONCEPTS.find(item => item.id === value)
}

/** Only the two retained Home versions are exposed in the prototype controls. */
export const HOME_VISIBLE_CONCEPTS = HOME_CONCEPTS.filter(item => item.id === "revolut-center" || item.id === "uglycash")
