# Design Engine → huykieu-design

Tích hợp các luồng sản phẩm từ source prototype mà Design Engine sử dụng vào project Vercel `vinpay-all` (alias `huykieu-design.vercel.app`).

Đầu vào: snapshot source local, bao gồm các thay đổi chưa commit; commit nền và repo shared nằm trong `source.json`. Không sửa source hoặc bộ shared gốc. Bộ component/token được copy nguyên trạng vào `packages/`, giữ toàn bộ provenance.

Giữ Home V15 tại `/home?menus=1&launch=0`. Các route chức năng chạy cùng origin: `/shopping`, `/core-wallet/*`, `/vas/*`, `/insurance/*`, `/sinhloi/*`, `/cash-loan/external/*`, xác thực và các màn Home. Hai tile Quỹ dự phòng/Bảo hiểm được nối tới handler có sẵn. Vé tàu, VinCare và những dịch vụ Sắp có giữ phạm vi như source.

Đây là prototype tương tác với fixture/local storage hiện có. Không bổ sung backend giao dịch thật hoặc tự chuyển trạng thái duyệt thiết kế. Review shell, tài khoản, comment và dữ liệu review của Design Engine không được công khai vào app sản phẩm.

## Chạy

```sh
npm ci --legacy-peer-deps
npm run build
npm run start
# http://localhost:3355/home?menus=1&launch=0
```

Dependency link local chỉ phục vụ máy author; bản Vercel cài dependencies từ package-lock.json.

## Kiểm tra

- Production build webpack: PASS.
- 142 route catalog: HTTP 200; HTTP không được dùng thay cho kiểm hydrate.
- 12 journeys thực tế từ Home: PASS. `node scripts/integration/app-journeys.mjs`.
- Mua sắm: 92 state render; flow vé, voucher, lead và edge cases; tab retention và layout 360/393/430 px: PASS.
- Runtime gate: 48 sample × 2 brand, open/pageerror/hydrate: PASS. Không suy ra full token/layout/native certification.
- Shared-source parity: 601 file, không thay đổi.
- TypeScript: 22 diagnostics app có sẵn; không có diagnostics mới so với source. Không khai báo typecheck sạch.

Chi tiết: `verification.json`; ảnh và report thực thi trong `output/integration/` (không deploy). Bộ `scripts/verify/flows.mjs` lịch sử dùng nhãn/hành vi cũ nên không dùng nó chứng nhận bản hiện tại; giữ kết quả thử cũ để truy vết và dùng journey hiện hành.


## Mobile QA · 21/11/2026

Bản sửa mobile dùng cùng nguồn component; không scale toàn bộ màn để vừa điện thoại. App phân biệt viewport điện thoại thật với khung preview trong trình duyệt desktop. Thanh giờ giả được bỏ trên mobile và chỉ chừa safe area cần thiết; iframe cùng origin lấy vùng an toàn từ cửa sổ ngoài. Core routes có viewport device-width/initial-scale=1/viewport-fit=cover.

Header ví bỏ chiều cao dành cho status bar giả. Màn nhỏ có phím số 48px để vùng nhập tiền không bị co về 0. Icon VPoint giữ tỉ lệ bằng object-fit:contain. Mask QR giữ tỉ lệ gốc; màn thấp dùng khung quét vuông thích ứng, phần nội dung cuộn để còn truy cập hướng dẫn, tải ảnh và quốc gia hỗ trợ.

Kiểm tra bằng `scripts/integration/mobile-audit.mjs` trên 14 màn/luồng, có mobile/touch/deviceScaleFactor đúng theo device profile. Bộ kiểm đi qua các iframe đang hiển thị, kiểm tra đồng hồ giả, tràn ngang, shell bị scale, ảnh hỏng/méo và vùng nhập tiền. Màn QR còn thử bấm Tải ảnh lên và xác nhận sheet mở. Ảnh được chụp để kiểm tra trực quan; kết quả cuối nằm ở `mobile-verification.json`.

Các bài test chạy bằng Chromium/Chrome và WebKit giả lập điện thoại; chưa kiểm tra trực tiếp thiết bị vật lý hoặc safe-area notch thực. Các chẩn đoán TypeScript có sẵn trong snapshot vẫn còn (22); build giữ cấu hình ignoreBuildErrors của nguồn. Không có chẩn đoán mới ở phần mobile viewport.
