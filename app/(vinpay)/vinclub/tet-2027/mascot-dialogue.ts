/** Short, contextual NPC lines; the dialogue never changes rewards or player progress. */
export function mascotDialogue(done: number, resumable: boolean, hasChest: boolean): readonly string[] {
  if (resumable) return [
    "Bạn đang chơi dở một màn.\nBấm “Chơi tiếp” ở dưới nhé!",
    "Các món bạn đã lấy vẫn còn.\nKhông cần chơi lại từ đầu.",
    "Lấy đủ 2 loại món ở đầu màn\ntrước khi hết lượt nhé!",
  ]
  if (done === 0) return [
    "Giúp Lộc lấy đồ ăn bày mâm Tết!\nBấm “Chơi màn 1” ở dưới.",
    "Tìm 2 món giống nhau sát nhau.\nChạm 1 món để lấy cả nhóm.",
    "Chơi lần lượt 3 màn.\nThắng mỗi màn, bạn nhận 40 Lộc.",
  ]
  if (done === 1) return [
    "Bạn đã xong màn 1!\nBấm “Chơi màn 2” để chơi tiếp.",
    "Màn 2 cần trà và hạt dưa.\nLấy đủ số lượng ghi ở đầu màn.",
    "Mỗi lần lấy một nhóm tốn 1 lượt.\nƯu tiên nhóm có nhiều món nhé!",
  ]
  if (done === 2) return [
    "Còn 1 màn nữa là xong!\nBấm “Chơi màn 3” ở dưới nhé.",
    "Màn 3 cần bánh chưng và giò lụa.\nLấy đủ số lượng ghi ở đầu màn.",
    "Không biết chọn nhóm nào?\nBấm “Gợi ý” khi đang chơi nhé.",
  ]
  return hasChest ? [
    "Bạn đã thắng cả 3 màn!\nBấm “Mở quà Tết” để xem quà.",
    "Đạt 100 Lộc sẽ mở được hộp quà.\nQuà ở bản chơi thử là quà mẫu.",
  ] : [
    "Bạn đã chơi xong cả 3 màn!\nBấm “Túi quà” bên phải để xem quà.",
    "Muốn chơi lại? Bấm nút ở dưới.\nChơi lại miễn phí, không thêm quà.",
  ]
}
