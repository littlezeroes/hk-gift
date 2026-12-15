"use client";
/* QA sheet: every tier, front and back, at the Home card size (349 × 220) and at 2×, under the same stage classes as V15. */
import {MembershipCardFace} from "../membership-card-face";
import "../gold-home.css";
import "../red-shader.css";
const TIERS=["Thành viên","Vàng","Bạch Kim","Kim Cương"];
export default function CardLab(){
 return <main className="gold-stage gold-red-shader gold-classic-balance" style={{minHeight:"100dvh",padding:"24px 22px 40px",background:"var(--color-grey-950)",color:"var(--color-grey-00)"}}>
  <p style={{margin:"0 0 12px",fontSize:12,letterSpacing:1.5,opacity:.7}}>VINCLUB · CARD LAB · 4 HẠNG × MẶT TRƯỚC / SAU</p>
  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(349px,1fr))",gap:"32px 24px"}}>
   {TIERS.map(tier=>["front","back"].map(face=><section key={tier+face}><p style={{margin:"0 0 8px",fontSize:13,opacity:.8}}>{tier} · {face==="front"?"mặt trước":"mặt sau"}</p><div className="card-lab-slot" style={{position:"relative",width:349,height:220,borderRadius:16,overflow:"hidden"}}><MembershipCardFace tier={tier} face={face as "front"|"back"} points="12.450"/></div></section>))}
  </div>
  <style>{`.card-lab-slot>.gold-member-face{position:absolute;inset:0}`}</style>
 </main>;
}
