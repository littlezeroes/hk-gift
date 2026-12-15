"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@vsp/design-system/components/base/button/button";
import css from "./preview.module.css";
import { CTA_OPTIONS, CTA_COLOR_OPTIONS, CTA_COLOR_BASELINE, LOGO_PALETTE, isCtaMaterial } from "../../cta-options";

const screens = [
  { id: "deposit", title: "Nạp tiền", note: "CTA trên giao diện ví, bên dưới nguồn tiền và bên trên bàn phím.", path: "/core-wallet/flows?flow=F01&state=F01-S02&embedded=1&fit=viewport&brand=vsp", cta: "Nạp tiền" },
  { id: "event", title: "Vé sự kiện", note: "CTA cạnh giá vé, trên nền nội dung và hình ảnh sự kiện.", path: "/shopping?embedded=1&screen=detail&state=default", cta: "Chọn vé" },
  { id: "voucher", title: "Đổi ưu đãi", note: "CTA đổi VPoint trong màn xác nhận ưu đãi.", path: "/core-wallet/voucher?embedded=1&voucher=cww&reviewState=confirm&brand=vsp&fit=viewport", cta: "Đổi ưu đãi" },
  { id: "insurance", title: "Bảo hiểm", note: "CTA trong hành trình đăng ký bảo hiểm xe máy.", path: "/insurance/register?embedded=1&product=xe_may&state=confirm-checked&brand=vsp", cta: "Tiếp tục" },
  { id: "earn", title: "Sinh lời", note: "CTA dưới nội dung giới thiệu tính năng sinh lời.", path: "/sinhloi/intro?embedded=1&brand=vsp", cta: "Kích hoạt" },
  { id: "loan", title: "Khoản vay", note: "CTA cùng minh họa vàng, kiểm tra sự hài hòa về màu và chất liệu.", path: "/cash-loan/external/onboarding-intro?embedded=1&brand=vsp", cta: "Khám phá ngay" },
];

function Demo() {
  const query = useSearchParams();
  const initial = query.get("ctaMaterial");
  const initialStudy = query.get("study") === "color" || (!query.get("study") && [...CTA_COLOR_OPTIONS, CTA_COLOR_BASELINE].some(option => option.id === initial)) ? "color" : "material";
  const [study, setStudy] = useState(initialStudy);
  const [material, setMaterial] = useState(initial === "original" || isCtaMaterial(initial) ? initial! : initialStudy === "color" ? "logo-black" : "bevel");
  const [selected, setSelected] = useState("all");
  const [ground, setGround] = useState("light");
  const [layout, setLayout] = useState("full");
  const [message, setMessage] = useState("");
  const chooseMaterial = (value: string) => {
    setMaterial(value);
    const url = new URL(window.location.href);
    url.searchParams.set("ctaMaterial", value);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event("cta-material-change"));
  };
  const chooseStudy = (next: string) => {
    setStudy(next);
    chooseMaterial(next === "color" ? "logo-black" : "bevel");
    const url = new URL(window.location.href);
    url.searchParams.set("study", next);
    window.history.replaceState(null, "", url);
  };
  useEffect(() => { if (!query.get("ctaMaterial")) chooseMaterial(initialStudy === "color" ? "logo-black" : "bevel"); }, []);
  const options = study === "color" ? CTA_COLOR_OPTIONS : CTA_OPTIONS;
  const shown = selected === "all" ? screens : screens.filter(screen => screen.id === selected);
  const active = [...CTA_OPTIONS, ...CTA_COLOR_OPTIONS, CTA_COLOR_BASELINE].find(option => option.id === material);
  const tryLayout = (id: string, title: string) => { setLayout(id); setMessage(`Đang xem bố cục ${title}`); };
  return <main className={css.page}>
    <header className={css.header}>
      <div className={css.brand}><img src="/cta-demo/logo-reference.png" width="63" height="34" alt="Logo tham chiếu chất liệu champagne" /><span>VinClub <span className={css.muted}>/ Colour study</span></span></div>
      <div className={css.switch}>
        <Button size="32" variant="secondary" aria-pressed={study === "color"} onClick={() => chooseStudy("color")}>Thử màu</Button>
        <Button size="32" variant="secondary" aria-pressed={study === "material"} onClick={() => chooseStudy("material")}>Chất liệu</Button>
        <Button size="40" variant="secondary" aria-pressed={material === "original"} onClick={() => chooseMaterial("original")}>Hiện tại</Button>
        <select className={css.materialSelect} aria-label="Chọn option CTA" value={material} onChange={event => chooseMaterial(event.target.value)}>
          <option value="original">Hiện tại</option>
          {study === "color" && <option value="beige-control">Đối chiếu · Vàng be trước</option>}
          {options.map((option, i) => <option key={option.id} value={option.id}>{String(i + 1).padStart(2, "0")} · {option.name}</option>)}
        </select>
      </div>
    </header>
    <section className={css.intro}>
      <p className={css.eyebrow}>{study === "color" ? "MÀU LẤY TỪ LOGO" : "GOLD BEVEL · CẠNH VÁT MẢNH"}</p>
      <h1>{study === "color" ? <>Thử màu trước.<br />Cùng một dáng nút.</> : <>10 hướng button.<br />Thử ngay trong sản phẩm.</>}</h1>
      <p>{study === "color" ? "4 bảng màu trên cùng dáng nút và bề mặt phẳng. Xem cạnh logo, so nền sáng/tối rồi thử trong các màn thật." : "Chọn một option, so trên nền sáng và tối, rồi xem trong 4 bố cục CTA và 6 màn thật bên dưới."}</p>
    </section>
    {study === "material" && <aside className={css.references} aria-label="Reference từ internet"><div><strong>Gold Bevel đã giảm độ nổi</strong><p>Giữ tông vàng, viền bắt sáng mảnh và bóng sát bề mặt.</p></div><div><a href="https://coyoteconcept.com/lab/metal" target="_blank" rel="noreferrer">Coyote Lab · Metal</a><a href="https://dribbble.com/shots/26133563-Get-in-touch-button" target="_blank" rel="noreferrer">Beby Kurniawan · Get in touch</a></div></aside>}
    {study === "color" && <section className={css.paletteSection} aria-label="Màu trích từ logo">
      <div className={css.logoSource}><img src="/cta-demo/logo-reference.png" width="62" height="34" alt="Logo gốc" /><span>Logo tham chiếu</span></div>
      <div className={css.palette}>{LOGO_PALETTE.map((swatch, i) => <div key={swatch.color} className={css.swatch} data-swatch={i}><span aria-hidden="true" /><div><strong>{swatch.name}</strong><code>{swatch.color.toUpperCase()}</code></div></div>)}</div>
    </section>}
    <section className={css.optionSection} aria-label={study === "color" ? "4 bảng màu CTA" : "10 option button"}>
      <div className={css.sectionHead}><div><h2>{study === "color" ? "So màu trên cùng một nút" : "Chọn chất liệu"}</h2><p>Bấm vào button để áp dụng cho các phần demo bên dưới.</p></div><div className={css.switch} role="group" aria-label="Nền so sánh"><Button size="32" variant="secondary" aria-pressed={ground === "light"} onClick={() => setGround("light")}>Nền sáng</Button><Button size="32" variant="secondary" aria-pressed={ground === "dark"} onClick={() => setGround("dark")}>Nền tối</Button></div></div>
      <div className={`${css.options} ${study === "color" ? css.colorOptions : ""}`} data-ground={ground}>
        {options.map((option, i) => <article key={option.id} className={css.option} data-cta-material={option.id} data-selected={material === option.id}>
          <div className={css.optionName}><span>{String(i + 1).padStart(2, "0")}</span><h3>{option.name}</h3></div>
          <div className={css.optionButton}><Button aria-label={`Dùng option ${i + 1}: ${option.name}`} aria-pressed={material === option.id} onClick={() => chooseMaterial(option.id)}>Tiếp tục</Button></div>
          <p>{option.description}</p>
        </article>)}
      </div>
      {study === "color" && <div className={css.baseline} data-cta-material="beige-control"><div><h3>Đối chiếu với vàng be trước</h3><p>Cùng dáng nút, cùng bề mặt phẳng để tập trung so màu.</p></div><Button aria-label="Đối chiếu vàng be trước" aria-pressed={material === "beige-control"} onClick={() => chooseMaterial("beige-control")}>Tiếp tục</Button></div>}
    </section>
    <section className={css.layoutSection} aria-label="4 bố cục CTA">
      <div className={css.sectionHead}><div><h2>Thử cách đặt CTA</h2><p>Cùng nội dung thanh toán, thay cách chia không gian và thứ bậc.</p></div><span className={css.activeName}>{active?.name ?? "Hiện tại"}</span></div>
      <div className={css.layouts}>
        <article className={css.layoutCard} data-active={layout === "full"}><h3>A · Toàn chiều ngang</h3><div className={css.layoutCanvas}><div className={css.total}><span>Tổng thanh toán</span><strong>66.000đ</strong></div><Button className="w-full" onClick={() => tryLayout("full", "toàn chiều ngang")}>Thanh toán</Button></div><p>Một hành động chính, vùng bấm rộng.</p></article>
        <article className={css.layoutCard} data-active={layout === "dual"}><h3>B · Hai nút cạnh nhau</h3><div className={css.layoutCanvas}><div className={css.total}><span>Tổng thanh toán</span><strong>66.000đ</strong></div><div className={css.dual}><Button variant="secondary" onClick={() => tryLayout("dual", "hai nút cạnh nhau")}>Quay lại</Button><Button onClick={() => tryLayout("dual", "hai nút cạnh nhau")}>Tiếp tục</Button></div></div><p>Có bước trước và bước tiếp theo.</p></article>
        <article className={css.layoutCard} data-active={layout === "stack"}><h3>C · Chính–phụ xếp dọc</h3><div className={css.layoutCanvas}><Button className="w-full" onClick={() => tryLayout("stack", "chính–phụ xếp dọc")}>Thanh toán</Button><Button variant="secondary" className="w-full" onClick={() => tryLayout("stack", "chính–phụ xếp dọc")}>Để sau</Button></div><p>Ưu tiên nút chính, hành động phụ ở dưới.</p></article>
        <article className={css.layoutCard} data-active={layout === "split"}><h3>D · Giá cạnh CTA</h3><div className={`${css.layoutCanvas} ${css.priceLayout}`}><div className={css.total}><span>Tổng tiền</span><strong>66.000đ</strong></div><Button onClick={() => tryLayout("split", "giá cạnh CTA")}>Đặt mua</Button></div><p>Số tiền luôn nằm cạnh hành động.</p></article>
      </div>
      <p className={css.demoMessage} role="status">{message || "Bấm thử các nút để xem trạng thái nhấn và chọn bố cục."}</p>
    </section>
    <section className={css.stateSection} aria-label="Các trạng thái button">
      <div className={css.sectionHead}><div><h2>Trạng thái tương tác</h2><p>{active?.name ?? "Hiện tại"}</p></div></div>
      <div className={css.states}>
        <div><span>Mặc định</span><Button onClick={() => setMessage("Đã bấm thử button mặc định")}>Tiếp tục</Button></div>
        <div><span>Đang nhấn</span><Button pressed>Tiếp tục</Button></div>
        <div><span>Đang xử lý</span><Button isLoading>Đang xử lý</Button></div>
        <div><span>Chưa đủ điều kiện</span><Button disabled>Tiếp tục</Button></div>
        <div><span>Hành động phụ</span><Button variant="secondary">Quay lại</Button></div>
      </div>
    </section>
    <section className={css.screenSection} aria-label="CTA trên 6 màn thật">
      <div className={css.sectionHead}><div><h2>Xem trong sản phẩm</h2><p>Chất liệu được áp dụng lên button thật trong từng màn. Có thể cuộn và thao tác.</p></div><span className={css.activeName}>{active?.name ?? "Hiện tại"}</span></div>
      <nav className={css.filters} aria-label="Chọn màn demo">{[{ id: "all", title: "Tất cả 6 màn" }, ...screens].map(screen => <Button key={screen.id} size="32" variant="secondary" aria-pressed={selected === screen.id} onClick={() => setSelected(screen.id)}>{screen.title}</Button>)}</nav>
      <section className={`${css.gallery} ${selected !== "all" ? css.single : ""}`} aria-label="Demo CTA trong sản phẩm">
        {shown.map(screen => <article className={css.screen} key={screen.id}>
          <div className={css.screenTitle}><h3>{screen.title}</h3><a href={`${screen.path}&ctaMaterial=${material}`} target="_blank" rel="noreferrer">Mở màn này</a></div>
          <p className={css.note}>{screen.note}</p>
          <div className={css.phone}><iframe key={`${screen.id}-${material}`} title={`Demo ${screen.title}`} src={`${screen.path}&ctaMaterial=${material}`} loading="lazy" /></div>
        </article>)}
      </section>
    </section>
    <footer className={css.footer}>{study === "color" ? "4 bảng màu · Cùng hình dáng và bề mặt · 6 màn sản phẩm." : "10 option · 4 bố cục · 6 màn sản phẩm."} Chọn “Hiện tại” để so sánh với giao diện gốc.</footer>
  </main>;
}

export default function Page() { return <Suspense><Demo /></Suspense>; }
