# Phạm vi màn (chốt 25/11/2026)

**Chỉ sửa các màn hiển thị trong Design Engine: http://localhost:3312/ (bản online https://vcl-design.vercel.app/).**

- Nguồn danh sách: `~/Documents/vsp-ui/vcl-design/handoff/apps/prototype/registry/registry.json`.
- Bản chép trong repo này: `docs/ui/scope-registry-paths.txt` (mọi đường dẫn registry nhắc tới) và
  `docs/ui/scope-routes.txt` (29 route của app này khớp với registry — đây là danh sách màn để đo, sửa, so ảnh).
- Nhóm hiện có: core-wallet, vas, insurance, shopping, `/vinclub-home/visual-10`, `/ui-templates/sumeria/vsp`.
- **Không thuộc phạm vi** (không sửa, không đo, không so ảnh): driver-care, sinhloi, cash-loan (user 25/11), và mọi màn không có trong registry —
  ví dụ `app/(vinpay)/vinclub/{concept,exploration,tet-2027,layout-study,dls}`, `ui-templates/{revolut,design-system}`,
  các nhánh `vinclub-home/*` khác, component-gallery / component-standards / spacing pages.
- Component bản sao chỉ phục vụ màn ngoài phạm vi: để nguyên, không gộp.
- Registry đổi (Design Engine thêm/bớt màn) → chạy lại lệnh dưới để cập nhật danh sách, rồi mới làm.

```sh
# cập nhật danh sách màn trong phạm vi từ registry
node -e 'const s=JSON.stringify(require(process.env.HOME+"/Documents/vsp-ui/vcl-design/handoff/apps/prototype/registry/registry.json"));const m=new Set([...s.matchAll(/"(\/[a-z0-9][a-z0-9\-\/]*)/g)].map(x=>x[1]).filter(p=>!/\.(png|svg|webp|jpg|json|js)$/.test(p)&&!/^\/(driver-care|sinhloi|cash-loan|dls-docs)/.test(p)));require("fs").writeFileSync("docs/ui/scope-registry-paths.txt",[...m].join("\n")+"\n")'
```

**Ưu tiên (user 25/11): đúng token và đúng icon (Hugeicons theo Figma) hơn giống pixel.** Lệch nhỏ do dùng đúng token/icon được chấp nhận; ảnh lệch được lưu để người xem. Không được vỡ layout (cấu trúc, thứ tự, nội dung giữ nguyên).
