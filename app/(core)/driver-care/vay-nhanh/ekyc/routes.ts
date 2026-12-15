/* Review-hub route list — eKYC (Figma mVajVpHwBLc8e54qVQQFkD), flow order. */
const B = "/driver-care/vay-nhanh/ekyc"

export const ROUTES: { path: string; title: string; figma: string }[] = [
  // eKYC — Full (KYC level khác 2 & 3)
  { path: `${B}/full`, title: "Full · Chụp mặt trước CCCD", figma: "64:214540" },
  { path: `${B}/full/xem-lai-mat-truoc`, title: "Full · Xem lại ảnh mặt trước", figma: "64:214542" },
  { path: `${B}/full/chup-mat-sau`, title: "Full · Chụp mặt sau CCCD", figma: "64:214541" },
  { path: `${B}/full/xem-lai-mat-sau`, title: "Full · Xem lại ảnh mặt sau", figma: "64:214547" },
  { path: `${B}/full/dang-xac-thuc`, title: "Full · Đang xác thực", figma: "64:214546" },
  { path: `${B}/full/nfc`, title: "Full · Đọc NFC căn cước gắn chíp", figma: "64:214604" },
  { path: `${B}/full/kiem-tra-thong-tin`, title: "Full · Kiểm tra thông tin", figma: "239:68718" },
  { path: `${B}/full/kiem-tra-thong-tin?state=expanded`, title: "Full · Kiểm tra thông tin (Xem thêm)", figma: "239:68718" },
  { path: `${B}/full/xac-thuc-khuon-mat`, title: "Full · Xác thực khuôn mặt", figma: "64:214599" },
  // eKYC — OCR riêng (Thiếu CCCD hai mặt)
  { path: `${B}/ocr`, title: "OCR · Chụp mặt trước CCCD", figma: "64:214611" },
  { path: `${B}/ocr/xem-lai-mat-truoc`, title: "OCR · Xem lại ảnh mặt trước", figma: "64:214615" },
  { path: `${B}/ocr/chup-mat-sau`, title: "OCR · Chụp mặt sau CCCD", figma: "64:214612" },
  { path: `${B}/ocr/xem-lai-mat-sau`, title: "OCR · Xem lại ảnh mặt sau", figma: "64:214619" },
  { path: `${B}/ocr/dang-xac-thuc`, title: "OCR · Đang xác thực", figma: "64:214613" },
  { path: `${B}/ocr/kiem-tra-thong-tin`, title: "OCR · Kiểm tra thông tin", figma: "239:69067" },
  { path: `${B}/ocr/xac-thuc-khuon-mat`, title: "OCR · Xác thực khuôn mặt", figma: "88:68162" },
  // eKYC — NFC riêng (Thiếu dữ liệu NFC)
  { path: `${B}/nfc`, title: "NFC · Đọc NFC căn cước gắn chíp", figma: "88:68173" },
  { path: `${B}/nfc/kiem-tra-thong-tin`, title: "NFC · Kiểm tra thông tin", figma: "239:69891" },
  { path: `${B}/nfc/xac-thuc-khuon-mat`, title: "NFC · Xác thực khuôn mặt", figma: "88:68227" },
  // Xác thực khuôn mặt (độc lập)
  { path: `${B}/xac-thuc-khuon-mat`, title: "Xác thực khuôn mặt", figma: "64:214606" },
]
