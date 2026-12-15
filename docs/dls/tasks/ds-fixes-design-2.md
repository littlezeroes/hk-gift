# Task · Fix Toast against the design (same rules and gates as `ds-fixes-design.md`)

Read `docs/dls/tasks/ds-fixes-design.md` for scope, rules, gates and report format; append to `ds-fixes-design-report.md`. Only page `toast-bar` may change.

## toast-bar — match Figma `[VSP] Toast` (5122:14467)
Figma facts (measured, frame 390): snackbar 346 wide, radius 12, padding 14, gap 12; leading icon column 20 wide with 4 px top offset, icon 20 px **Hugeicons Solid**; text column gap 4: title 14/20 Semi Bold (max 1 line), body 14/20 Regular (max 3 lines), optional text action (TextButton size 20) below; trailing close icon 16 (Hugeicons `cancel`) with 2 px top offset.
Three types (`type`):
| type | fill | leading icon | title colour | body colour | action colour |
|---|---|---|---|---|---|
| `default` (the black toast) | `Foreground/Secondary` (#262626) | `information-circle` Solid, colour `Background/Surface/Primary` (white) | `Foreground/Inverse` | `Foreground/Inverse` | `Foreground/Success` |
| `error` | #fff1f2 (palette value, today's `error` background — keep whichever token already yields the shipped pixel) | `cancel-circle` Solid, `Foreground/Danger` | `Foreground/Primary` | `Foreground/Secondary` | — |
| `success` | #e5fcf6 (same note) | `checkmark-circle-02` Solid, `Foreground/Success` | `Foreground/Primary` | `Foreground/Secondary` | — |

Problems reported by the owner: "Toast thiếu loại màu đen và thiếu icon".
Do: the component renders the type's leading icon itself (Hugeicons solid icons above — verify the exact export names in `@hugeicons/core-free-icons`; if the free set has no solid variant of one, use the component's existing glyph mechanism only if it is a Hugeicons shape, and say so) unless `icon` is passed (`icon={null}` hides it); make sure `type="default"` is the dark toast exactly as measured; contract (`spec.json`) lists the three types as variants with their tokens. Playbook page `toast-bar`: cells for default / error / success, each with title + body, body only, and one default with action; content from core payment where it exists ("Đã thay đổi số tài khoản liên kết", "Không thể đổi tài khoản liên kết. Vui lòng thử lại."), otherwise the Figma placeholder text is NOT allowed — reuse the core strings.
