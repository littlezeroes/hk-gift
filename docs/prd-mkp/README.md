# PRD-MKP: product requirements for VinClub tab "Mua sắm"

The requirement documents (PRD) for the tab "Mua sắm" of the VinClub app and for the two portals that run it, workstream VCL-WS3-Marketplace. Product owner of the tab: Khue Tran.

The documents are written in Vietnamese on the Loyalty VX PRD template. This folder is a copy for engineering and system design; the pages on Confluence (site `vin3s.atlassian.net`, space VPay) are where the PRDs are reviewed and approved. All eight are drafts ("BẢN NHÁP") and are not approved yet. This folder holds v0.3 of PRD-MKP-00, 01, 04, 05, 06, 07 and v0.2 of PRD-MKP-02, 03, all dated 11/11/2026. The Confluence pages show the same versions (published 11/11/2026).

## What is here

| Path | Content |
|---|---|
| `prd/PRD-MKP-00.html` | Index and conventions shared by the set: scope boundaries, epic codes, roles, shared statuses, role split between the two portals, open questions |
| `prd/PRD-MKP-01.html` | Tab Mua sắm: hub, gian hàng, gợi ý, thông báo |
| `prd/PRD-MKP-02.html` | Sự kiện và vé sự kiện |
| `prd/PRD-MKP-03.html` | Ưu đãi |
| `prd/PRD-MKP-04.html` | Dự án BĐS: đăng ký xem nhà mẫu qua form (giai đoạn 1), đặt lịch (giai đoạn sau) |
| `prd/PRD-MKP-05.html` | Xe điện: đăng ký lái thử qua form (giai đoạn 1), đặt lịch lái thử (giai đoạn sau) |
| `prd/PRD-MKP-06.html` | Operation Portal (Admin Portal): cấu hình và vận hành tab |
| `prd/PRD-MKP-07.html` | Merchant Portal: chức năng cho Merchant và PnL |
| `text/PRD-MKP-0N.txt` | The same documents as plain text, for reading in a terminal and for search |
| `ID-CONVENTIONS.md` | Every ID the set defines, how to write it, how stable it is, and how a user story is linked to prototype files and design-kit components |
| `traceability.json` | Generated: every epic, user story and acceptance criterion with its prototype files and kit components, plus reverse indexes |
| `tools/build_traceability.py` | Regenerates `traceability.json` |
| `tools/check.py`, `tools/totext.py` | Validates a PRD file against the template; renders it as plain text |

The `.html` files are Confluence page bodies (fragments without `<html>` or `<body>`). Open them in a browser, or read the `.txt` version.

## How to read the set

Start with PRD-MKP-00. It explains the abbreviations (US, AC, Epic, `[TBU]`, `[Giả định]`) and holds the rules that all seven PRDs share. Each of the others follows the same sections: 0 Document Setting, 1 Executive Summary, 2 The Customer Problem, 3 Target Customers, 4 Solution Overview, 5 User Stories & Requirements, 6 Success Metrics, 7 Risks & Assumptions, 8 Timeline, 9 Stakeholders, 10 Checklist, A, B.

Deadlines: Sự kiện and Ưu đãi (PRD-MKP-02, 03, and the parts of 01, 06, 07 that serve them) are due 31/12/2026. For BĐS and xe điện, phase 1 ("giai đoạn 1") is also due 31/12/2026; the later phase has no date.

## What changed in v0.3

Booking for BĐS (xem nhà mẫu) and xe điện (lái thử) is split into two phases:

- **Giai đoạn 1 (MVP, 31/12/2026).** The customer sends a request through a lead form of Loyalty VX (`PRD_Form_thu_lead`, space [FIN] Polaris): one standing form per service, "Đăng ký xem nhà mẫu" and "Đăng ký lái thử". The VinClub operations team handles the requests on Admin Portal and passes them to Vinhomes or VinFast manually. The hub row, the tile and the suggestion cards of each service open the form directly; the form lists the projects, car models and showrooms, typed in by operations. The App shows no time slots, no status and no notification for a request, and the booking button on Sa bàn stays hidden. New epics: `UF_MBDS.EP_BREG`, `UF_MCAR.EP_CREG`, `UF_MOPS.EP_ALED`.
- **Giai đoạn sau (Post-MVP), both together.** Leads are sent to the systems of Vinhomes and VinFast by the Loyalty VX webhook, and the appointment model (slots, confirmation, reschedule, cancel, reminders, Merchant Portal handling) applies. The project, car-model and 3D screens belong to this phase too. These stories moved from section 5.1 to section 5.2 with their v0.2 text unchanged: `EP_BBOK`, `EP_BMNG`, `EP_BSAB`, `EP_BDIS.US02` (PRD-04); `EP_CSHR`, `EP_CBOK`, `EP_CMNG`, `EP_CCAR.US02`, `EP_CCAR.US03` (PRD-05); `EP_ABKG` (PRD-06); `EP_PBKG` (PRD-07).

No story id changed. PRD-MKP-02 and 03 are untouched.

## What these documents are not

- Not approved. Items marked `[TBU]` have no answer yet; items marked `[Giả định]` are assumptions waiting for confirmation. Section 7 of each PRD lists them.
- The prototype on branch `mua-sam-review` is the design reference for behaviour and labels. Its numbers (prices, seat counts, hold time) are sample data, and its payment and booking are simulated.
- Voucher, VPoint and tier mechanics belong to the Loyalty VX PRDs. This set refers to them and does not redefine them.

## Using the IDs

Read `ID-CONVENTIONS.md`. In short: cite a user story as `EP_ESEL.US03`, a criterion as `EP_ESEL.US03.AC04 @ v0.2`, an epic outside the PRDs in its full form `UF_MEVT.EP_ESEL`. `traceability.json` maps each story to the prototype files its Design/Mockup row names and to the design-kit components (`vsp-design-kit/ui/catalog.json` ids) those files import.
