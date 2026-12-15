/** 13 hành trình trong IA v1.1 — vẽ bằng Mermaid, đơn sắc. */
export const FLOWS: { id: string; group: string; title: string; chart: string }[] = [
  { id: "JV1", group: "voucher", title: "Nhận và dùng voucher", chart: `flowchart TD
  A[V01 Danh mục ưu đãi] --> B[V02 Chi tiết & điều kiện]
  B --> C[V03 Xác nhận đổi]
  C --> D[V04 Kết quả đổi]
  D --> E[V05 Ví voucher]
  E --> F[V06 Chi tiết voucher]
  F --> G[V07 Xuất trình]
  G --> H[V08 Kết quả chấp nhận]
  C -->|Thiếu VPoint| C
  C -->|Hết quota| A
  H -->|Bị từ chối| I[V10 Hỗ trợ voucher]` },
  { id: "JV2", group: "voucher", title: "Đổi lỗi và hoàn điểm", chart: `flowchart TD
  A[V03 Xác nhận đổi] --> B[V04 Kết quả đổi]
  B -->|Không rõ| C[V09 Lịch sử & chi tiết]
  C --> D[V10 Hỗ trợ voucher]
  D --> E[V05 Ví voucher]` },
  { id: "JE1", group: "tickets", title: "Mua vé và tham dự", chart: `flowchart TD
  A[E01 Danh sách sự kiện] --> B[E02 Chi tiết sự kiện]
  B --> C[E03 Chọn vé / ghế]
  C --> D[E04 Thông tin & xác nhận]
  D --> E[E05 Thanh toán & kết quả]
  E --> F[E06 Vé / đơn của tôi]
  F --> G[E07 Chi tiết vé & check-in]
  C -->|Hết giữ chỗ| C
  E -->|Đã trả chưa có vé| H[E09 Hỗ trợ đơn / vé]` },
  { id: "JE2", group: "tickets", title: "Hủy / hoàn hoặc đổi lịch", chart: `flowchart TD
  A[E06 Vé / đơn của tôi] --> B[E07 Chi tiết vé]
  B --> C[E08 Hủy / hoàn / đổi lịch]
  C --> D[E06 Vé / đơn của tôi]
  D --> E[E09 Hỗ trợ đơn / vé]
  C --> F[S03 VPoint & lịch sử]` },
  { id: "JE3", group: "tickets", title: "Đăng ký sự kiện miễn phí", chart: `flowchart TD
  A[E01 Danh sách sự kiện] --> B[E02 Chi tiết sự kiện]
  B --> C[E10 Đăng ký & xác nhận]
  C --> D[E06 Vé / đơn của tôi]
  D --> E[E07 Chi tiết vé & check-in]` },
  { id: "JG1", group: "game", title: "Hoàn thành và nhận thưởng", chart: `flowchart TD
  A[G01 Trung tâm thử thách] --> B[G02 Chi tiết chương trình]
  B --> C[G03 Danh sách nhiệm vụ]
  C --> D[G04 Chi tiết nhiệm vụ]
  D --> E[G05 Tiến trình]
  E --> F[G06 Xác nhận nhận thưởng]
  F --> G[G07 Kho / lịch sử thưởng]
  D -->|Chờ xác minh| D
  F -->|Lỗi| H[G10 Giải thích / khiếu nại]` },
  { id: "JG2", group: "game", title: "Dùng phần thưởng voucher", chart: `flowchart TD
  A[G06 Nhận thưởng] --> B[G07 Kho phần thưởng]
  B --> C[V05 Ví voucher]
  C --> D[V06 Chi tiết voucher]
  D --> E[V07 Xuất trình]
  E --> F[V08 Kết quả chấp nhận]` },
  { id: "JG4", group: "game", title: "Nhận thưởng VPoint và đối soát", chart: `flowchart TD
  A[G04 Chi tiết nhiệm vụ] --> B[G06 Xác nhận nhận thưởng]
  B --> C[G07 Kho phần thưởng]
  C --> D[S03 VPoint & lịch sử]
  D -->|Chưa ghi có| E[G10 Giải thích / khiếu nại]` },
  { id: "JG3", group: "game", title: "Danh hiệu qua giới thiệu", chart: `flowchart TD
  A[G09 Giới thiệu bạn bè] --> B[G03 Danh sách nhiệm vụ]
  B --> C[G08 Danh hiệu]
  C --> D[G06 Nhận thưởng]
  D --> E[G07 Kho phần thưởng]` },
  { id: "JM1", group: "membership", title: "Xác minh và nhận quyền lợi", chart: `flowchart TD
  A[M01 Liên kết / xác minh] --> B[M02 Hồ sơ hội viên]
  B --> C[M03 Hạng hiện tại]
  C --> D[M05 Quyền lợi theo hạng]
  D --> E[M08 Chi tiết quyền lợi]
  E --> F[V02 Chi tiết ưu đãi]
  F --> G[V03 Xác nhận đổi]
  G --> H[V05 Ví voucher]` },
  { id: "JM2", group: "membership", title: "Ưu tiên mua vé theo hạng", chart: `flowchart TD
  A[M03 Hạng hiện tại] --> B[M05 Quyền lợi theo hạng]
  B --> C[M08 Chi tiết quyền lợi]
  C --> D[E02 Chi tiết sự kiện]
  D --> E[E03 Chọn vé / ghế]
  E --> F[E04 Xác nhận đơn]
  F --> G[E05 Thanh toán]
  G --> H[E07 Chi tiết vé]` },
  { id: "JM4", group: "membership", title: "Mở Hội viên và xuất trình thẻ", chart: `flowchart TD
  A[M03 Hạng hiện tại] -->|Chưa xác minh| B[M01 Liên kết / xác minh]
  B --> C[M02 Hồ sơ hội viên]
  C --> D[M07 Thẻ / mã hội viên]
  D -->|Hết hiệu lực| E[M10 Yêu cầu điều chỉnh]` },
  { id: "JM3", group: "membership", title: "Đối soát hoặc mất tư cách", chart: `flowchart TD
  A[M02 Hồ sơ hội viên] --> B[M04 Điều kiện xét hạng]
  B --> C[M06 So sánh / lịch sử hạng]
  C --> D[M09 Thay đổi tư cách]
  D --> E[M10 Yêu cầu điều chỉnh]` },
  { id: "JQ1", group: "shared", title: "Quét mã ưu đãi", chart: `flowchart TD
  A[S07 Quét QR] --> B[S08 Nhận diện mã]
  B --> C[V02 Chi tiết ưu đãi]
  C --> D[V03 Xác nhận đổi]
  D --> E[V04 Kết quả đổi]
  E --> F[V05 Ví voucher]` },
  { id: "JQ2", group: "shared", title: "Quét mã mở sự kiện", chart: `flowchart TD
  A[S07 Quét QR] --> B[S08 Nhận diện mã]
  B --> C[E02 Chi tiết sự kiện]
  C --> D[E03 Chọn vé]
  D --> E[E04 Xác nhận đơn]
  E --> F[E05 Thanh toán]
  F --> G[E07 Chi tiết vé]` },
  { id: "JQ3", group: "shared", title: "Quét mã nhiệm vụ", chart: `flowchart TD
  A[S07 Quét QR] --> B[S08 Nhận diện mã]
  B --> C[G04 Chi tiết nhiệm vụ]
  C --> D[G05 Tiến trình]
  D --> E[G06 Nhận thưởng]
  E --> F[G07 Kho phần thưởng]` },
  { id: "JQ4", group: "shared", title: "Xuất trình mã thành viên", chart: `flowchart TD
  A[S07 Quét QR] --> B[S09 Mã của tôi]
  B --> C[M07 Thẻ hội viên]
  B --> D[V05 / V07 Voucher]
  B --> E[E06 / E07 Vé]` },
]
