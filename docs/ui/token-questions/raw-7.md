# Raw-7 — phần tử giữ lại

- _app.tsx:248 — header của workspace desktop — Header DLS dành cho màn hình điện thoại, không chứa được chrome và bộ chọn này.
- _app.tsx:259 — điều hướng danh sách flow desktop — Tab/GlassBar không hỗ trợ danh sách nhóm và chiều dọc này.
- _app.tsx:263 — bước trong danh sách có thứ tự — ItemListItem không hỗ trợ số thứ tự và cấu trúc danh sách này mà vẫn giữ bố cục.
- _app.tsx:271 — liên kết Figma — TextButton chỉ render button, không hỗ trợ href, target và hành vi liên kết.
- _auth-screens.tsx:232 — danh sách lợi ích và dòng lợi ích — ItemList có kích thước và cấu trúc khác danh sách ngắn này.
- _recipient-screens.tsx:330 — label của Toggle — Label DLS là nhãn trạng thái dạng badge, không liên kết được với điều khiển như HTML label.
