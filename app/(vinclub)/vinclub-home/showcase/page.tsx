"use client";
/* Showcase board (user 2026-11-12): black, no text. Home + Tiện ích (dark wallet) live, the 4 tier cards, and the app icons.
   App icons: VinClub + VinPay 3D glass (locked option 2). */
/* eslint-disable @next/next/no-img-element -- local poster artwork */
import { MembershipCardFace } from "../visual-10/membership-card-face";
import "../visual-10/gold-home.css";
import "../visual-10/red-shader.css";
import "./showcase.css";

const ICONS = ["/showcase/vinclub-app.png", "/showcase/vinpay-app.png"];
const TIERS = ["Thành viên", "Vàng", "Bạch Kim", "Kim Cương"];
const HOME = "/vinclub-home/visual-10?visual=V15&layout=2&tier=V%C3%A0ng&bar=labels&wallet=active&reminders=0";
const UTIL = HOME + "&entryTab=utilities";

export default function Showcase() {
  return <main className="sc gold-stage gold-red-shader">
    <section className="sc-row">
      <div className="sc-phone"><iframe src={HOME} title="Home" /></div>
      <div className="sc-icons">{ICONS.map(src => <img key={src} className="sc-icon" src={src} alt="" />)}</div>
      <div className="sc-phone"><iframe src={UTIL} title="Tiện ích" /></div>
    </section>
    <section className="sc-cards">{TIERS.map(t => <div key={t} className="sc-card"><MembershipCardFace tier={t} showPoints={false} /></div>)}</section>
  </main>;
}
