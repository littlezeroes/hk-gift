/* Hỏi đáp Bảo hiểm — chỉ TNDS (D037: không có Vật chất xe ô tô, bỏ tab phân loại theo sản phẩm).
   Câu hỏi theo bộ Flow 3:22720 / 4:20692 (handoff 61BEI0v00V6pcV0XxcLyvy) → bấm câu hỏi mở /insurance/faq/<id> (4:20692). */

export type FaqItem = { id: string; q: string; a: string }

export const FAQ: FaqItem[] = [
  { id: "bat-buoc", q: "Bảo hiểm này có bắt buộc không?", a: "Bắt buộc: Bảo hiểm trách nhiệm dân sự (TNDS) đối với bên thứ ba." },
  { id: "chi-tra", q: "Bảo hiểm chi trả những trường hợp nào?", a: "Thiệt hại về tính mạng, thân thể và tài sản của người thứ ba và hành khách do xe cơ giới gây ra." },
  { id: "loai-tru", q: "Những trường hợp nào không được bồi thường?", a: "Hành động cố ý gây thiệt hại, lái xe không có giấy phép hợp lệ, sử dụng rượu bia hoặc chất kích thích, chiến tranh, khủng bố." },
  { id: "gia", q: "Giá bảo hiểm xe được tính như thế nào?", a: "Theo biểu phí của Bộ Tài chính, tùy loại xe, mục đích sử dụng, số chỗ ngồi hoặc trọng tải và thời hạn bảo hiểm." },
  { id: "tai-nan", q: "Khi xảy ra tai nạn cần làm gì?", a: "Cấp cứu người bị nạn, giữ nguyên hiện trường, báo công an và gọi tổng đài của công ty bảo hiểm để được hướng dẫn bồi thường." },
]

export const findFaq = (id: string) => FAQ.find(f => f.id === id) ?? null
