/* Gallery ảnh xe (user 02/12 "thêm tab Gallery trong Thông số sản phẩm"): ảnh ngoại thất / nội thất trên trang từng mẫu của vinfastauto.com,
   đã bỏ ảnh nền đen trùng ảnh chọn màu và banner chữ. File: public/vinclub-car/<id>/gallery/NN.webp (+ .thumb.webp).
   Mỗi ký tự là một ảnh theo thứ tự: e = ngoại thất, i = nội thất. */
export const CAR_GALLERY: Record<string, string> = {
  "vf2": "ei",
  "vf3": "eeeeei",
  "vf5": "eiii",
  "vf5-moi": "eiii",
  "vf6": "eeeeeeiii",
  "vf6-moi": "eeeeeiii",
  "vf7": "eeii",
  "mpv7": "eiii",
  "vf8": "eeeeeii",
  "vf8-moi": "e",
  "vf9": "eiii",
  "wild": "eeeei",
  "minio": "ei",
  "herio": "eiii",
  "vf5-green": "i",
  "limo": "eeeeei",
  "nerio": "e",
}
export type GalleryShot = { src: string; thumb: string; kind: "exterior" | "interior" }
export const galleryOf = (id: string): GalleryShot[] => [...(CAR_GALLERY[id] ?? "")].map((k, i) => {
  const n = String(i).padStart(2, "0")
  return { src: `/vinclub-car/${id}/gallery/${n}.webp`, thumb: `/vinclub-car/${id}/gallery/${n}.thumb.webp`, kind: k === "i" ? "interior" : "exterior" }
})
