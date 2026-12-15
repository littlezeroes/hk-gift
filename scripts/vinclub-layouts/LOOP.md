# VinClub Home — layout evolution loop

Một thế hệ = 100 bố cục. Mỗi bố cục chấm /100. Option thắng làm cha của 100 option kế. Dừng khi điểm thắng không tăng ≥ 2 điểm qua 2 thế hệ.

```
gen 0  : 100 genome ngẫu nhiên           node scripts/vinclub-layouts/evolve.cjs --gen 0
critic : agent vsp-layout-critic đọc sheet-*.png → gen-0/critic.json
rank   : node scripts/vinclub-layouts/rank.cjs --gen 0   → leaderboard.html, winner
gen 1  : node scripts/vinclub-layouts/evolve.cjs --gen 1 --parent gen-0/<id>   (hoặc --parents a,b để lai)
… lặp
```

## Genome (DSL)
```json
{ "tier": "big|strip|type|none", "sheet": "tuck|flat", "search": true, "rail": "today|poster",
  "top": [{"type":"tier"},{"type":"balance|game|bill"}],
  "body": [{"type":"rail","title":"Sự kiện dành cho bạn"},{"type":"offers"},{"type":"utilities"},{"type":"benefits"},{"type":"flash"},{"type":"news"},{"type":"vpoint"},{"type":"game","variant":"checkin|scratch"},{"type":"bill"}] }
```
Khối là component thật của Home (`v2/layout-lab.tsx`). IA (header, 4 tab + QR) không đổi. Mở bản sống: `/vinclub-home/v2?…&layout=<JSON url-encoded>`.

## Đột biến (evolve.cjs)
move · swap · add · remove · replaceTier · toggleSheet · toggleSearch · toggleRail · title · topAdd · topRemove · gameVariant. Mỗi con 1–3 op; cha giữ nguyên ở vị trí 000 (elitism); `--parents a,b` thêm 30 % lai ghép.

## Điểm
- **Rubric máy (40 %)**: HOME-USER-NEEDS §3.3/§5 cho Thành viên: có rail/ưu đãi/VPoint-là-gì/lý do hằng ngày/tin (40), đúng thứ tự việc-phải-làm → hằng ngày → khám phá → tin (25), màn đầu ≥ 2 khối, card không bị cắt, trang 1.4–3.2 màn (20), 3–6 khối, không thương mại kép, thẻ hạng không chiếm chỗ (15).
- **Critic (60 %)**: `.claude/agents/vsp-layout-critic.md` (vsp-ui): hierarchy 25 · daily 20 · scan 20 · premium 20 · wow 15, chấm từ ảnh, bắt buộc phân bố rộng.

## Đầu ra mỗi thế hệ
`output/vinclub-layouts/gen-N/`: `opt-NNN.png` (trang đầy đủ ≤ 3 màn), `sheet-K.png` (12/sheet, số = id, số thứ hai = rubric), `genomes.json`, `scores.json`, `critic.json`, `ranking.json`, `leaderboard.html`.
