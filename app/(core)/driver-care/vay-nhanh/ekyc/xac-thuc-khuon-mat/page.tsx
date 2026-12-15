import { EkycScreen } from "../_screens"

/* "Xác thực khuôn mặt" độc lập (Figma 64:214606) — dùng khi user đã đủ KYC, chỉ cần đối chiếu khuôn mặt. */
export default function Page() {
  return <EkycScreen branch={null} step="xac-thuc-khuon-mat" />
}
