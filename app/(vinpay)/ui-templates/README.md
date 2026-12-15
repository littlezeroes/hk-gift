# Thư viện UI — mốc R9

Tài liệu tổng hợp ở repo Stealuxe bên cạnh: [mục lục docs](../../../Stealuxe/docs/README.md), [design system](../../../Stealuxe/docs/DESIGN-SYSTEM.vi.md), [workflow](../../../Stealuxe/docs/WORKFLOW.vi.md), [báo cáo R9](../../../Stealuxe/docs/RELEASE-R9.vi.md).

Thư viện có 62 template: Cash App17, Family12, Phantom18, Revolut15. `mode=native` / Original UI dùng `data-ui-system="product"`, dựng theo ảnh nguồn; `light` và `dark` dùng `data-ui-system="vsp"`, là bản thích ứng dùng chung VSP. Native vẫn chưa pixel-perfect: R9 có0/62 màn exact.

| Phần | Source |
| --- | --- |
| Mode và token chung | `_tokens/theme.tsx`, `foundations.css`, `product-themes.css`, `quality.css`, `system.css` |
| Primitive chung | `_components/primitives.tsx`, `registry.json` |
| Màn và catalog/flow | Thư mục của từng app |
| Lớp native theo nguồn | `cashapp/fidelity.css`, `family/fidelity.css`, `phantom/native-original.css`, `revolut/native/fidelity.css` |
| DS panel và overlay | `app/_template-browser/` từ root repo |
| Sinh manifest panel | `scripts/ui-templates/build-panel-manifest.cjs` từ root repo |

Sửa source rồi sinh lại manifest; không chỉnh JSON sinh để che giá trị computed bị sai. Giữ ảnh reference bất biến. Khi sửa native cần kiểm tra light/dark; khi đổi provider hoặc shared token phải kiểm tra cả bốn app.

Build bằng dist riêng, không build lại dist đang live. R9 đã đo dùng `.next-ui-release-r9`; các báo cáo lịch sử DLS/migration theo từng app là ngữ cảnh cũ, không thay thế báo cáo nghiệm thu R9. Bản đã kiểm tra chưa chứng minh trích xuất đầy đủ DS gốc hoặc snapshot mới nhất.
