"use client";

/* Sa bàn ảo (Tiện ích → entry point do PO làm; màn này là nội dung sau entry point).
 *
 * Luồng: Danh sách dự án → bấm dự án → sheet chọn khu → Tham quan → tour 3D (Đảo Ngọc) → Đặt lịch → form đăng ký xem nhà mẫu.
 * Trạng thái mở thẳng (Design Engine / catalog), qua query:
 *   ?view=projects[&project=<id>][&progress=demo]  danh sách, hoặc mở sẵn sheet khu; progress=demo nạp tiến độ mẫu (Đang xem / Đã xem)
 *   ?view=tour[&start=villa]                 tour Đảo Ngọc (bản gốc sabanao-daongoc), hoặc vào thẳng căn biệt thự
 *   ?view=book[&preset=invalid|sending|sent]
 *   ?view=buy[&step=pick|view|chat|booking|booked|deposit|deposited|journey][&lot=<mã căn>][&funds=low][&outcome=processing|failed][&calc=best]
 *     mua căn (Huy 07/12, bản chốt): chọn căn trên sa bàn → xem căn → chat chuyên viên / đặt chỗ (sinh lời theo hạng) → đặt cọc (máy tính vay) → hành trình.
 *     Lối vào: tab Mua sắm → Sa bàn ảo (from=shopping, khu Đảo Ngọc mở chọn căn) hoặc link chuyên viên trong chat (step=chat).
 */

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@vsp/design-system/components/composite/header/header";
import { RegisterForm, type RegisterPreset } from "../vinclub-home/experience/register";
import { PROJECTS, type Project } from "./data";
import { ProjectList } from "./projects";
import { TourFrame, type TourTarget } from "./tour-frame";
import { saveZoneProgress, seedDemoProgress } from "./progress";
import { Purchase, type PurchaseStep } from "./purchase";
import "./sa-ban.css";

type View = "projects" | "tour" | "book" | "buy";
const BUY_STEPS = ["list", "pick", "view", "agent", "chat", "booking", "booked", "loan", "deposit", "deposited", "sign", "journey"] as const;
const DAO_NGOC = "Vinhomes Ocean Park 3 · Đảo Ngọc";
const BOOK_CHOICES = [DAO_NGOC, ...PROJECTS.filter(p => p.id !== "ocean-park-3").map(p => p.name)];

export default function SaBanPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>("projects");
  const [from, setFrom] = useState<View>("projects");
  const [project, setProject] = useState<string | undefined>();
  const [direct, setDirect] = useState(false);
  const [bookFor, setBookFor] = useState(DAO_NGOC);
  const [tour, setTour] = useState<TourTarget>({ projectId: "ocean-park-3", zoneId: "dao-ngoc" });
  const [preset, setPreset] = useState<RegisterPreset | undefined>();
  const [buyStep, setBuyStep] = useState<PurchaseStep>("chat");
  const [buyQuery, setBuyQuery] = useState<{ funds?: "low"; outcome?: "processing" | "failed"; lot?: string; calc?: "best"; via?: "sale"; at?: string; signed?: boolean }>({});

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const v = q.get("view");
    if (v === "tour") {
      setTour({ projectId: "ocean-park-3", zoneId: q.get("start") === "villa" ? "vinh-tay" : "dao-ngoc", start: q.get("start") === "villa" ? "villa" : undefined });
      setView("tour");
    } else if (v === "buy") {
      const s = q.get("step");
      if (s && (BUY_STEPS as readonly string[]).includes(s)) setBuyStep(s as PurchaseStep);
      const o = q.get("outcome");
      setBuyQuery({ funds: q.get("funds") === "low" ? "low" : undefined, outcome: o === "processing" || o === "failed" ? o : undefined, lot: q.get("lot") ?? undefined, calc: q.get("calc") === "best" ? "best" : undefined, via: q.get("via") === "sale" ? "sale" : undefined, at: q.get("at") ?? undefined, signed: q.get("signed") === "1" });
      setView("buy");
    } else if (v === "book") {
      const p = q.get("preset");
      if (p === "invalid" || p === "sending" || p === "sent") setPreset(p);
      setView("book");
    }
    if (q.get("progress") === "demo") seedDemoProgress();
    setProject(q.get("project") ?? undefined);
    setDirect(q.get("from") === "shopping");
    setReady(true);
  }, []);

  const exit = () => { if (window.history.length > 1) router.back(); };
  const book = (origin: View, p?: Project) => {
    setBookFor(!p || p.id === "ocean-park-3" ? DAO_NGOC : p.name);
    setFrom(origin); setPreset(undefined); setView("book");
  };

  /* Thoát tour: về trang chính Sa bàn ảo (danh sách dự án), không mở lại sheet. */
  /* Tour mở từ chat chuyên viên: thoát thì về lại chat. */
  const exitTour = useCallback(() => { setProject(undefined); setView("projects"); }, []);
  const saveProgress = useCallback((p: Parameters<typeof saveZoneProgress>[2]) => { if (tour.track !== false) saveZoneProgress(tour.projectId, tour.zoneId, p); }, [tour]);
  const bookTour = useCallback(() => { setBookFor(DAO_NGOC); setFrom("tour"); setPreset(undefined); setView("book"); }, []);

  if (!ready) return <div className="sb-root" />;

  return (
    <main className="sb-root" lang="vi">
      {view === "projects" && <ProjectList initialProject={project} closeToBack={direct} onBack={exit}
        onTour={(proj, zone, opts) => {
          /* Huy 07/12: vào từ tab Mua sắm → khu Đảo Ngọc mở thẳng chọn căn trên sa bàn */
          if (direct && proj.id === "ocean-park-3" && zone.id === "dao-ngoc" && !opts?.overview) { setBuyStep("list"); setView("buy"); return; }
          setTour({ projectId: proj.id, zoneId: zone.id, start: opts?.overview ? undefined : zone.demo, resume: opts?.overview ? undefined : opts?.resume, track: !opts?.overview && !!zone.tour, sample: !zone.tour });
          setView("tour");
        }}
        onBook={p => book("projects", p)} />}
      {view === "buy" && <Purchase step={buyStep} setStep={setBuyStep} funds={buyQuery.funds} initialOutcome={buyQuery.outcome} initialLot={buyQuery.lot} initialCalc={buyQuery.calc} via={buyQuery.via} initialAt={buyQuery.at} initialSigned={buyQuery.signed} onExit={() => setView("projects")} />}
      {/* Đặt lịch từ tour: giữ tour (chặng, phòng đang xem) để nút "Tiếp tục tham quan" quay về đúng chỗ. */}
      {(view === "tour" || (view === "book" && from === "tour")) && <div className="sb-layer" hidden={view !== "tour"}>
        <TourFrame target={tour} onExit={exitTour} onBook={bookTour} onProgress={saveProgress} />
      </div>}
      {view === "book" && <div className="sb-register">
        <Header hostTypography showNavigationBar={false} background className="shrink-0" />
        <div className="vk-scroll sb-register-scroll">
          <RegisterForm kind="home" preset={preset} defaultChoice={bookFor} choices={BOOK_CHOICES}
            doneLabel={from === "tour" ? "Tiếp tục tham quan" : "Về Dự án Vinhomes"}
            onBack={() => setView(from)} />
        </div>
      </div>}
    </main>
  );
}
