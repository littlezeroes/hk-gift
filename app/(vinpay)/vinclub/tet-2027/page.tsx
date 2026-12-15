import type { Metadata, Viewport } from "next"
import MoCuaTet from "./client"
import CourtyardGame from "./courtyard"
import "./courtyard.css"
import "./courtyard-home.css"
import "./alipay.css"
import "./piggy-home.css"
import "./tet.css"
import "./festival.css"
import "./game3d.css"
import "./game2d.css"
import "./puzzle.css"
import "./night.css"
import "./friendly.css"
import "./options.css"
import "./reference-clone.css"
import "./experience.css"
import "./toy-garden.css"
import "./game-styles.css"
import "./reference-layout.css"
import "./readable-game.css"
import "./sheet-fidelity.css"
import "./mobile-game.css"
import "./vinclub-premium.css"
import "./lan-banh.css"
import "./lan-banh-v2.css"
import type { TetVisual } from "./visual-options"

export const viewport:Viewport={width:"device-width",initialScale:1,viewportFit:"cover"}
export const metadata: Metadata = {
  title: "Mở Cửa Tết 2027",
  description: "Đổi chỗ hai món cạnh nhau, ghép hàng từ ba món. Hoàn thành ba màn gom món Tết. Bản trải nghiệm, không có giao dịch thật.",
}

export default async function MoCuaTetPage({ searchParams }: { searchParams: Promise<{ visual?: string; embed?: string; style?: string; appearance?: string; graphic?: string }> }) {
  const { visual, embed, style, appearance } = await searchParams
  if (visual === "toy-garden") return <CourtyardGame homeVisual="toy-garden" />
  if (!visual || visual === "courtyard") return <CourtyardGame appearance={appearance === "vinclub" ? "vinclub" : undefined} initialStyle={style==="jelly"||style==="wireframe"?style:"vinyl"} />
  const allowed: TetVisual[] = ["kakao", "path", "island", "friendly", "paper", "night"]
  const selected = allowed.includes(visual as TetVisual) ? visual as TetVisual : "kakao"
  return <MoCuaTet visual={selected} embed={embed === "1"} />
}
