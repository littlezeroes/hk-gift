"use client";
/* Danh sách sự kiện thật (SHOWS) của tab Mua sắm. Ẩn sự kiện đã diễn ra; lọc theo trạng thái mở bán.
   Redesign 2026-11-12 (cùng hệ với Hub): trang sáng, chip lọc dính, mỗi sự kiện là một thẻ kiểu App Store Today cả bề rộng
   (ảnh tràn thẻ, eyebrow trạng thái + tiêu đề lớn trên, nhãn + meta dưới). Câu chữ và thông tin giữ nguyên văn PO (khue/mua-sam-review). */
import { Badge } from "@vinclub/components/ui/badge";
import { Chip } from "@vinclub/components/ui/chip";
import { FeedbackState , EmptyState } from "@vinclub/components/ui/feedback-state";
import { Button } from "@vinclub/components/ui/button";
import { ImageFrame } from "@vinclub/components/ui/image-frame";
import { Link, Screen, StateArt } from "./ui";
import { HERO_SHOW_ID, showPrice, showStatus, statusLabel, visibleShows, type Show, type ShowStatus } from "./shows";
import "./hub.css";
import "./list.css";

export type ListFilter = "all" | ShowStatus;
const FILTERS: { id: ListFilter; label: string }[] = [
  { id: "all", label: "Tất cả" }, { id: "on-sale", label: "Đang mở bán" }, { id: "upcoming", label: "Sắp mở bán" }, { id: "not-sold", label: "Không bán qua VinClub" },
];

/** Thẻ Today (local; nên gom vào ui.tsx cùng thẻ Sự kiện của Hub): ảnh tràn thẻ + lớp tối trong thẻ, eyebrow 11 caps + tiêu đề 26/30 trên, nhãn + meta dưới.
 *  `hero` = 4:5 (poster nổi bật, chừa chỗ cho thẻ kế ló lên ở màn đầu), mặc định 4:3. Cả thẻ là một vùng bấm. */
function TodayCard({ show, hero = false, onPress }: { show: Show; hero?: boolean; onPress: () => void }) {
  const isHot = show.id === HERO_SHOW_ID;
  /* AC 02: lịch diễn ra · giá thấp nhất / "Giá chưa cập nhật" · minh họa (poster); quy mô và "chưa cập nhật chi tiết" thành nhãn. */
  const meta = [show.happens.label, showPrice(show), isHot ? "minh họa" : ""].filter(Boolean).join(" · ");
  return <Button type="button" variant="secondary" className={`xl-today dark${hero ? " xl-today-hero" : ""}`} onClick={onPress}>
    <ImageFrame src={show.image} alt="" className="xl-today-image rounded-none" />
    <i className="xl-today-scrim" aria-hidden="true" />
    <span className="xl-today-top"><small>{statusLabel(show)}</small><strong>{show.title}</strong></span>
    <span className="xl-today-bottom">
      {(isHot || show.scale || show.detailsPending) && <span className="xl-today-badges">
        {isHot && <Badge variant="danger">HOT</Badge>}
        {show.scale && <Badge variant="default">{show.scale}</Badge>}
        {show.detailsPending && <Badge variant="default">Chưa cập nhật chi tiết</Badge>}
      </span>}
      <em>{meta}</em>
    </span>
  </Button>;
}

export function ShowList({ onBack, onSelect, onOpenOrders, tickets, filter, onFilter, emptyFilter }: {
  onBack: () => void;
  onSelect: (show: Show) => void;
  onOpenOrders: () => void;
  tickets: number;
  filter: ListFilter;
  onFilter: (next: ListFilter) => void;
  /** Draft deep link ?shop=events:empty — bộ lọc này hiện như không có kết quả. */
  emptyFilter?: ListFilter;
}) {
  const shows = visibleShows();
  const hero = shows.find(s => s.id === HERO_SHOW_ID);
  const list = shows.filter(s => filter === "all" || showStatus(s) === filter).filter(s => !(filter === "all" && s.id === HERO_SHOW_ID)).filter(() => filter !== emptyFilter);
  const count = list.length + (filter === "all" && hero ? 1 : 0);

  return <Screen title="Sự kiện" onBack={onBack} inline
    right={<Link onClick={onOpenOrders}>Vé của tôi{tickets > 0 ? ` · ${tickets}` : ""}</Link>}>
    <div className="xh xh-light xl">
      <div className="xl-chips" role="group" aria-label="Trạng thái mở bán">
        {FILTERS.map(f => <Chip key={f.id} size="md" selected={filter === f.id} aria-pressed={filter === f.id} onPress={() => onFilter(f.id)}>{f.label}</Chip>)}
      </div>

      {filter === "all" && hero && <section aria-label="Nổi bật" className="xl-block">
        <TodayCard show={hero} hero onPress={() => onSelect(hero)} />
      </section>}

      <section aria-labelledby="xl-all" className="xl-block">
        <div className="xl-head"><h2 id="xl-all">Tất cả sự kiện</h2>{count > 0 && <span className="xl-count">{count} sự kiện</span>}</div>
        <div aria-live="polite" aria-atomic="true"><p className="sr-only">{count} sự kiện</p></div>
        {list.length > 0
          ? <div className="xl-list">{list.map(show => <TodayCard key={show.id} show={show} onPress={() => onSelect(show)} />)}</div>
          : <EmptyState emptyKind="events-empty" title="Chưa có sự kiện" description="Đổi bộ lọc để xem thêm." actionLabel="Xem tất cả" actionProps={{ onClick: () => onFilter("all") }} />}
        <p className="xl-note">Số vé, giá và địa điểm chỉ hiện khi ban tổ chức đã cập nhật.</p>
      </section>
    </div>
  </Screen>;
}
