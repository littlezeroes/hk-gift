"use client";
/* 2 · Kích hoạt VinPay thành công. The card arrives through speed lines, makes two lateral flights through benefit objects, glides back. Loops once per mount. */
const OBJ = [
  { src: "/vinclub-visual/vinclub/icon-service/points.webp", x: 40, y: 40, d: 0 }, { src: "/vinclub-visual/vinclub/icon-service/saving.webp", x: 250, y: 20, d: .15 },
  { src: "/vinclub-visual/vinclub/icon-service/scan.webp", x: 300, y: 150, d: .3 }, { src: "/vinclub-visual/vinclub/icon-service/bill.webp", x: 20, y: 190, d: .45 },
  { src: "/vinclub-duo/tier/vang@2x.png", x: 150, y: 250, d: .6 }, { src: "/vinclub-visual/vinclub/icon-service/insurance.webp", x: 280, y: 290, d: .75 },
];
export function CardFlight() {
  return <div className="cf">
    <div className="nb-status"><span>9:41</span><span>●●● ᯤ ▮</span></div>
    <div className="cf-brand"><b>V</b> Chào mừng đến VinPay</div>
    <h1 className="cf-h1">Ví của bạn đã sẵn sàng</h1>
    <div className="cf-stage">
      <div className="cf-lines" />
      {OBJ.map((o, i) => <img key={i} className="cf-obj" src={o.src} alt="" style={{ left: o.x, top: o.y, animationDelay: `${o.d}s` }} />)}
      <div className="cf-card"><b>VinPay</b><i /><small>•••• 9123</small></div>
    </div>
    <div className="cf-btns"><button type="button" className="nb-pill nb-pill-primary">Vào ví VinPay</button><button type="button" className="nb-pill nb-pill-secondary">Nạp tiền lần đầu</button></div>
  </div>;
}
