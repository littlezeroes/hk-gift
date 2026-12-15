# ID conventions and traceability: PRD-MKP set (VinClub tab Mua sắm)

This file says which IDs the PRD-MKP set defines, how each is written, how stable it is, and how a user story is linked to prototype files and to design-kit components. It is meant for system design, engineering and agents that need one ID to point at the same thing in a PRD, a screen spec, a component and a ticket.

The machine-readable version of everything below is `traceability.json` in this folder. It is generated from the PRDs by `tools/build_traceability.py`; do not edit it by hand.

## 1. IDs the set defines

| Object | Canonical form | Pattern | Example | Defined in |
|---|---|---|---|---|
| PRD document | `PRD-MKP-NN` | `PRD-MKP-0[0-7]` | `PRD-MKP-02` | PRD-MKP-00 §1 |
| Journey | `UF_XXXX` | `UF_[A-Z]{4}` | `UF_MEVT` | PRD-MKP-00 §1, one per PRD |
| Epic | `UF_XXXX.EP_XXXX` | `UF_[A-Z]{4}\.EP_[A-Z]{4}` | `UF_MEVT.EP_ESEL` | PRD-MKP-00 §3 |
| User story | `EP_XXXX.USnn` | `EP_[A-Z]{4}\.US\d{2}` | `EP_ESEL.US03` | §5 of each PRD |
| Acceptance criterion | `EP_XXXX.USnn.ACnn` | `EP_[A-Z]{4}\.US\d{2}\.AC\d{2}` | `EP_ESEL.US03.AC04` | row "Acceptance Criteria" of the story |
| Role | `RL_XXX` | `RL_[A-Z]{3,5}` | `RL_OPS` | PRD-MKP-00 §3 |
| Open question | `PRD-MKP-NN.Qn` | `PRD-MKP-0[0-7]\.Q\d+` | `PRD-MKP-00.Q11` | §7 of each PRD |

Notes on the forms:

- **Acceptance criteria.** The PRD text writes "`EP_ESEL.US03` AC 04" (with a space). The dotted form `EP_ESEL.US03.AC04` is the same criterion written as one token, for use in code, tickets and JSON. Convert by removing the space and joining with a dot.
- **Open questions.** Inside a PRD the text writes "Q11"; the number is only unique within that PRD, so always prefix it with the PRD when citing from outside.
- **Epic.** The short form `EP_ESEL` is used in running text. Use the full form `UF_MEVT.EP_ESEL` anywhere outside the PRD set (see §3).

The first letter after `EP_` tells which PRD an epic belongs to:

| Letter | PRD | Journey | Channel |
|---|---|---|---|
| `M` | PRD-MKP-01 | `UF_MHUB` | App: hub of the tab |
| `E` | PRD-MKP-02 | `UF_MEVT` | App: sự kiện và vé |
| `O` | PRD-MKP-03 | `UF_MOFR` | App: ưu đãi |
| `B` | PRD-MKP-04 | `UF_MBDS` | App: đặt lịch xem nhà mẫu |
| `C` | PRD-MKP-05 | `UF_MCAR` | App: lái thử |
| `A` | PRD-MKP-06 | `UF_MOPS` | Admin Portal |
| `P` | PRD-MKP-07 | `UF_MMER` | Merchant Portal |

Roles: `RL_CUS` khách hàng · `RL_OPS` nhân sự vận hành VinClub (người soạn) · `RL_ADMIN` người duyệt trên Admin Portal · `RL_MER` nhân sự Merchant/PnL · `RL_SUP` CSKH.

## 2. Names that are fixed but are not IDs

These are quoted labels. They must be spelled exactly as in the PRDs wherever they appear in UI, data or code enums; they have no code of their own.

- Order status: Đang giữ chỗ, Chờ thanh toán, Thành công, Thanh toán thất bại, Hết giờ giữ chỗ, Đã hủy.
- Ticket status: Chưa lấy QR, Đã lấy QR, Đã soát vé, Hết hiệu lực.
- Event status shown to the customer: Đang mở bán, Sắp mở bán, Tạm dừng bán, Không bán qua VinClub, Đã hủy, Đã diễn ra.
- Portal lifecycle: Nháp, Chờ phê duyệt, Chờ kích hoạt, Đang hoạt động, Tạm dừng, Đã hoàn thành, Đã hủy.
- Appointment status: Chờ xác nhận, Đã xác nhận, Hoàn tất, Khách không đến, Đã hủy.
- Tile status: Hoạt động, Sắp có, Ẩn.
- Loại ưu đãi: Ăn uống, Mua sắm, Nghỉ dưỡng, Vui chơi, Xe cộ, Sức khỏe.
- Notification names: the first column of the §5.4 table in PRD-MKP-02, 03, 04, 05.

The source of each list is PRD-MKP-00 §4. If system design needs stable codes for these (for example an enum key per status), that is a new ID type and should be added to PRD-MKP-00 first; this set does not define one.

## 3. IDs that come from elsewhere

| ID | Owner | How the PRDs cite it |
|---|---|---|
| Loyalty VX epics and stories, for example `EP_VGET`, `EP_VDIS.US03`, `EP_ACNS` | Loyalty VX PRD01 to PRD07 (space [FIN] Polaris) | Always with "Loyalty VX" and the PRD number: "Loyalty VX PRD01 `EP_VGET`" |
| Lead-form stories `US_FRM_01` to `US_FRM_10` | Loyalty VX `PRD_Form_thu_lead` (space [FIN] Polaris) | "Loyalty VX PRD_Form_thu_lead `US_FRM_05`". These codes have a different shape (`US_FRM_nn`, no epic prefix) and are not PRD-MKP ids |
| Design-kit component, for example `bottom-sheet` | `vsp-design-kit/ui/catalog.json`, field `id` | Not cited in the PRD text; linked through `traceability.json` (§5) |
| Design-kit screen spec, for example `vinclub-home-v15` | `vsp-design-kit/examples/*/screen.spec.json`, field `id` | Not cited yet; no screen spec exists for the Mua sắm tab |
| Confluence page id | Confluence, space VPay | One per PRD, in `traceability.json` (`confluencePageId`) |

**Namespace warning.** PRD-MKP and Loyalty VX use the same shape for epic codes (`EP_` plus letters). PRD-MKP-06 epics start with `EP_A` and PRD-MKP-07 epics with `EP_P`; Loyalty VX also has admin epics starting with `EP_A` (`EP_ACNS`, `EP_AAPV`) and merchant epics starting with `EP_P` (`EP_PMLOG`, `EP_PMOPS`). No duplicate code is known, but nothing enforces it. Outside the PRD text, write a PRD-MKP epic in its full form (`UF_MOPS.EP_ABKG`) or with the document (`PRD-MKP-06 EP_ABKG`), and a Loyalty VX one with its PRD.

## 4. Stability

- **Journey and epic codes are fixed.** They are not renamed or reused. A new epic gets a new code.
- **User story numbers are stable from v0.2 on.** One number changed between v0.1 and v0.2: `EP_PBKG.US06` became `EP_PBKG.US05` (the number 05 had been skipped). A story that is removed later keeps its number retired; the number is not given to another story.
- **Acceptance criteria numbers are stable only within one PRD version.** Between v0.1 and v0.2 some criteria were added at the end of a story, one was deleted (`EP_CCAR.US03` AC 05) and one moved to another story (`EP_BSAB.US01` AC 08 to `EP_BSAB.US02`). When citing a criterion from outside the PRDs, give the version of that PRD: `EP_ESEL.US03.AC04 @ v0.2`, `EP_BREG.US01.AC03 @ v0.3`.
- **Open question numbers are stable.** A closed question keeps its row and number, with "Đã chốt" and the date.
- **Phase is not part of the ID.** In v0.3 the appointment model of BĐS and xe điện moved from MVP to Post-MVP (eight whole epics, plus `EP_BDIS.US02`, `EP_CCAR.US02` and `EP_CCAR.US03`, so `EP_BDIS` and `EP_CCAR` now have stories in both phases) and three epics were added (`EP_BREG`, `EP_CREG`, `EP_ALED`). No code changed; read the phase of an epic or story from `traceability.json` (`phase`), not from its code.
- **The version** of a PRD is in its §0 (Document Setting). This folder holds v0.3 of PRD-MKP-00, 01, 04, 05, 06, 07 and v0.2 of PRD-MKP-02, 03.

## 5. How a user story is linked to prototype files and kit components

The link is derived, not typed by hand:

1. Every user story has a row **Design/Mockup** in its detail table. For stories shown on the prototype, the row names the prototype screen and the source file, for example "Prototype tab Mua sắm › Giỏ hàng (`tickets.tsx`)".
2. `tools/build_traceability.py` reads that row, resolves each file name to a path under `app/(vinclub)/vinclub-home/`, and stores the paths as `prototypeFiles`.
3. For each file it reads the imports of the form `@vinclub/components/ui/<id>`. The last path segment is the component `id` of `vsp-design-kit/ui/catalog.json`. The union over the story's files is stored as `kitComponents`.

So the chain is: `EP_XXXX.USnn` → prototype file(s) → kit component id(s).

What this link does and does not say:

- It is **file-level**. `kitComponents` lists every kit component the cited files import, not only the ones that render that story. `experience/tickets.tsx` holds the whole ticket flow, so every story that cites it gets the same component list.
- It covers **only stories whose Design/Mockup row names a prototype file**. `designStatus` says which case a story is in:

| `designStatus` | Meaning |
|---|---|
| `on-prototype` | The row names prototype files and asks for nothing new |
| `partial-on-prototype` | The row names prototype files and also says part of the story needs new design |
| `new-design-needed` | No prototype file; the row says "cần wireframe" or "cần thiết kế mới" (all portal stories, and app screens not built yet) |
| `reference-only` | No prototype file and no request for new design (for example a story that relies on a Loyalty VX screen) |

- The prototype is a demo. A link to a prototype file means "this is the design reference", not "this is built".
- Components local to the tab (`experience/ui.tsx`: `Screen`, `Section`, `Row`, `Poster`, `Tile`, `Offer`) are not in the kit catalog and so have no kit id. They appear as a file in `prototypeFiles`.

## 6. `traceability.json`

| Key | Content |
|---|---|
| `counts` | Number of user stories, acceptance criteria and epics |
| `epics[]` | `id` (full form), `name`, `prd`, `phase` (MVP or Post-MVP) |
| `userStories[]` | `id`, `name`, `epic`, `journey`, `prd`, `channel`, `confluencePageId`, `phase`, `priority`, `effort`, `roles[]`, `acceptanceCriteria[]` (`id` in dotted form, `label` when the PRD gives one), `designReference` (the Design/Mockup row as text), `designStatus`, `prototypeFiles[]`, `kitComponents[]` |
| `byKitComponent` | Reverse index: kit component id → user story ids |
| `byPrototypeFile` | Reverse index: prototype file → user story ids |

The file in this folder was generated on 11/11/2026 from the v0.3 set, against `main` of this repository (commit `06b69553`). The prototype of the tab is still being reworked on branch `mua-sam-review` of the fork `khuetran89/vinclub-prototype`; on that branch the same 12 files and 15 components are found.

To regenerate after the PRDs or the prototype change, from the repository root:

```sh
python3 docs/prd-mkp/tools/build_traceability.py docs/prd-mkp/prd . docs/prd-mkp
```

## 7. Proposal: carrying the story ID on the design side

Today the link exists only in this folder. To make it two-way, system design could carry the user story ID in its own files. This is a proposal for the owners of the design kit and the prototype; nothing below has been added to their files.

- **Screen specs.** Add a field to `screen.spec.json`: `"userStories": ["EP_ESEL.US01", "EP_ESEL.US02"]`, and optionally `"prdVersion": "v0.2"`.
- **Source files.** Add a JSDoc tag on the exported screen or flow component: `/** @us EP_ESEL.US03 */`. One tag per story; a file may carry several. The generator can then read the tag instead of the Design/Mockup row and the link becomes component-level.
- **Tickets and commits.** Cite the story as `EP_ESEL.US03`, and a criterion as `EP_ESEL.US03.AC04 @ v0.2`.
- **New kit components made for this tab.** Keep the catalog's kebab-case `id`; do not put a story ID inside a component id. A component can serve many stories, and the mapping belongs in `traceability.json`.
