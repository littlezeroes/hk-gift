/* Review-hub routes — group gioi-thieu (Onboarding · Offering · UI spec). Figma file mVajVpHwBLc8e54qVQQFkD. */
export const ROUTES: { path: string; title: string; figma: string }[] = [
  { path: "/driver-care/vay-nhanh/gioi-thieu/onboarding", title: "Onboarding · chưa đồng ý điều khoản", figma: "215:46354" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/onboarding?state=checked", title: "Onboarding · đã đồng ý, Khám phá ngay", figma: "135:374439" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/onboarding?state=partner", title: "Sheet · Đối tác giải ngân", figma: "206:63604" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/onboarding?state=warning", title: "Sheet · Cảnh báo lừa đảo", figma: "206:63605" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/onboarding?state=checked&elig=no", title: "Onboarding · không đủ điều kiện → Status (trang-thai)", figma: "191:54589" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/offering?state=no-zero", title: "Offering · không có gói vay 0%", figma: "206:75804" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/offering", title: "Offering · có gói 0%, kéo đến offer 0%", figma: "206:76452" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/offering?state=regular", title: "Offering · có gói 0%, kéo đến offer thường", figma: "206:76852" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/offering?state=no-zero", title: "UI spec · Option3 — không có 0% (slider/kế hoạch trả)", figma: "64:215419" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/offering", title: "UI spec · Option3 — có 0%, vùng 0% (vàng)", figma: "64:215432" },
  { path: "/driver-care/vay-nhanh/gioi-thieu/offering?state=regular", title: "UI spec · Option3 — có 0%, vùng thường", figma: "64:215431" },
]
