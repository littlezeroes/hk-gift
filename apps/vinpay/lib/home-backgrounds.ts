/** Shared by the VinPay preview and the embedded VinClub Home. */
export const HOME_BACKGROUNDS = [
  { id: "tet", label: "Tết", image: "tet-vinyl-v2" },
  { id: "tet-village", label: "Tết sum vầy", image: "tet-village" },
  { id: "83", label: "8/3" },
  { id: "noel", label: "Noel" },
  { id: "vinclub-satin", label: "VinClub · Xe vàng", image: "vinclub-satin" },
  { id: "vinclub-champagne", label: "VinClub · Champagne", image: "vinclub-champagne" },
  { id: "vinclub-yellow", label: "VinClub · Vàng Landmark", image: "vinclub-yellow-v2" },
  { id: "vinclub-dao-ngoc", label: "VinClub · Đảo Ngọc hoàng hôn", image: "vinclub-dao-ngoc" },
  { id: "vinclub-ecosystem", label: "VinClub · Một ngày trong hệ sinh thái", image: "vinclub-ecosystem" },
  { id: "vinclub-silk", label: "VinClub · Lụa champagne", image: "vinclub-silk" },
]

export function homeBackgroundImage(id: string, userPhoto = "") {
  if (id === "user") return /^(blob:|data:image\/)/.test(userPhoto) ? userPhoto : ""
  const item = HOME_BACKGROUNDS.find(item => item.id === id)
  return item ? `/ui-templates/sumeria/home/occasions/${item.image ?? item.id}.webp` : ""
}
