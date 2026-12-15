import { MembershipCardFace } from "../../visual-10/membership-card-face";
import "../../visual-10/gold-home.css";
import "../../visual-10/red-shader.css";
import "./cards.css";

const tiers = [
  { tier: "Thành viên", label: "Thành viên" },
  { tier: "Vàng", label: "Gold" },
  { tier: "Bạch Kim", label: "Platinum" },
  { tier: "Kim Cương", label: "Diamond" },
];
export default function MembershipCardsPage() {
  return <main className="gold-stage gold-red-shader tier-gallery">
    <div className="tier-gallery-grid">
      {tiers.map(({tier,label}) => <article key={tier}>
        <h1 className="mb-[12px] text-base text-foreground">{label}</h1>
        <MembershipCardFace tier={tier}/>
      </article>)}
    </div>
  </main>;
}
