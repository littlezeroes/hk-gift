/* Tiến độ tham quan từng phân khu, lưu localStorage theo projectId + zoneId.
 * Tour gốc (public/sa-ban/daongoc) gửi tiến độ qua cầu nối (sync-daongoc.py → postMessage "progress"),
 * TourFrame nhận rồi gọi saveZoneProgress. Sheet chọn khu đọc để hiện "Đã xem" / "Đang xem n/total" và chọn khu mặc định.
 * TODO: khi có app thật, thay localStorage bằng storage của app / API đồng bộ theo tài khoản. */

export interface ZoneProgress {
  /** Điểm đã qua: chỉ số chặng (tour ngoài trời) hoặc id phòng (căn mẫu). */
  seen: (number | string)[];
  /** Tổng số điểm của tour khu này. */
  total: number;
  /** Chỗ đang đứng lần cuối, để "Tiếp tục tham quan" vào đúng chỗ. */
  step?: number;
  room?: string;
  /** Thời điểm cập nhật (ms). */
  at: number;
}

const key = (projectId: string, zoneId: string) => `sb-progress:${projectId}:${zoneId}`;

export function getZoneProgress(projectId: string, zoneId: string): ZoneProgress | null {
  try {
    const raw = localStorage.getItem(key(projectId, zoneId));
    const v = raw ? JSON.parse(raw) as ZoneProgress : null;
    return v && Array.isArray(v.seen) && v.total > 0 ? v : null;
  } catch { return null; }
}

export function saveZoneProgress(projectId: string, zoneId: string, p: ZoneProgress) {
  try { localStorage.setItem(key(projectId, zoneId), JSON.stringify(p)); } catch { /* storage đầy / bị chặn: bỏ qua */ }
}

export const doneCount = (p: ZoneProgress) => Math.min(p.seen.length, p.total);
export const isFinished = (p: ZoneProgress | null) => !!p && doneCount(p) >= p.total;
export const isInProgress = (p: ZoneProgress | null) => !!p && doneCount(p) > 0 && doneCount(p) < p.total;

/* Dữ liệu mẫu cho review (Design Engine / catalog): ?progress=demo. Không chạy ở luồng thật. */
export function seedDemoProgress() {
  const now = Date.now();
  saveZoneProgress("ocean-park-3", "dao-ngoc", { seen: [0, 1, 2], total: 6, step: 2, at: now });
  saveZoneProgress("ocean-park-3", "vinh-tay", { seen: Array.from({ length: 30 }, (_, i) => i), total: 30, at: now - 60_000 });
}
