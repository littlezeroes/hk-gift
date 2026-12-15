/** Curated UI theme presets; provenance and review status: design/brand-styles.json. */
export const BRAND_DEFINITIONS = [
  {"id": "vsp", "label": "VSP", "group": "Ví & thanh toán", "status": "dls", "source": "https://www.figma.com/design/KzwbNKTQUkX6xnRSJhx411"},
  {"id": "new-brand-1", "label": "New brand · Option 1", "group": "Ví & thanh toán", "status": "proposal", "source": "local:wallet-new-brand-1"},
  {"id": "gsm", "label": "Green SM · GSM", "group": "Di chuyển", "status": "dls", "source": "https://www.greensm.com/vn-vi"},
  {"id": "vingroup", "label": "Vingroup", "group": "Tập đoàn", "status": "proposal", "source": "https://vingroup.net"},
  {"id": "vinfast", "label": "VinFast", "group": "Di chuyển", "status": "proposal", "source": "https://vinfastauto.com/vn_vi"},
  {"id": "vinhomes", "label": "Vinhomes", "group": "Bất động sản", "status": "proposal", "source": "https://vinhomes.vn/vi"},
  {"id": "vinpearl", "label": "Vinpearl", "group": "Du lịch & giải trí", "status": "proposal", "source": "https://vinpearl.com/vi"},
  {"id": "vinwonders", "label": "VinWonders", "group": "Du lịch & giải trí", "status": "proposal", "source": "https://vinwonders.com/vi/"},
  {"id": "vincom", "label": "Vincom", "group": "Mua sắm", "status": "proposal", "source": "https://vincom.com.vn"},
  {"id": "vinmec", "label": "Vinmec", "group": "Y tế", "status": "proposal", "source": "https://www.vinmec.com/vie/"},
  {"id": "vinschool", "label": "Vinschool", "group": "Giáo dục", "status": "proposal", "source": "https://vinschool.edu.vn"},
  {"id": "vinuni", "label": "VinUni", "group": "Giáo dục", "status": "proposal", "source": "https://vinuni.edu.vn"},
  {"id": "vinbus", "label": "VinBus", "group": "Di chuyển", "status": "website-adaptation", "source": "https://vinbus.vn"},
  {"id": "vinclub", "label": "VinClub", "group": "Khách hàng thân thiết", "status": "proposal", "source": "https://vinclub.vn"},
] as const

export type Brand = typeof BRAND_DEFINITIONS[number]["id"]

export function parseBrand(value: unknown): Brand | null {
  return typeof value === "string" && BRAND_DEFINITIONS.some(brand => brand.id === value)
    ? value as Brand
    : null
}
