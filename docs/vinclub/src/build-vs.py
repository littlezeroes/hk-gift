# Build docs/vinclub/visual-system.html từ visual-system/ (system, modes, registry)
import json, os, subprocess
R = os.path.join(os.path.dirname(__file__), '..', '..', '..'); VS = os.path.join(R, 'visual-system')
sysj = json.load(open(os.path.join(VS, 'system.json'), encoding='utf-8'))
modes = [json.load(open(os.path.join(VS, 'modes', f), encoding='utf-8')) for f in sorted(os.listdir(os.path.join(VS, 'modes'))) if f.endswith('.json') and f != 'schema.json']
reg = json.load(open(os.path.join(VS, 'registry.json'), encoding='utf-8'))
def gate(img, mode, role):
    out = subprocess.run(['python3', os.path.join(VS, 'vs.py'), 'gate', img, '--mode', mode, '--role', role], capture_output=True, text=True).stdout
    return json.loads(out)
GATES = [("G0","Mode","đủ trường, đủ 7 vai trò"),("G1","File","kích thước, tỉ lệ"),("G2","Nền","trong suốt"),("G3","Bố cục","độ phủ, lề"),("G4","Màu","số sắc, màu brand, màu hạng"),("G5","Nhất quán","so với ảnh mốc"),("G6","Hierarchy","H4 không rực hơn H2"),("G7","Duyệt","soi mắt + ghi registry")]
flow = ''.join(f'<li><b>{g}</b><span>{n}</span><small>{d}</small></li>' for g, n, d in GATES)
lv = ''.join(f'<li><b>{h["level"]}</b><span>{h["name"]}</span></li>' for h in sysj['hierarchy'])
cards = []
for m in modes:
    img = f'img/vs/{m["id"]}-electricity.png'
    g = gate(os.path.join(R, 'visual-system', 'staging', m['id'], 'icon-service', 'electricity.cut.png'), m['id'], 'icon-service')
    chips = ''.join(f'<i data-r="{c["result"]}" title="{c["detail"]}">{c["gate"]}</i>' for c in g['checks'])
    sw = ''.join(f'<em style="background:{h}"></em>' for h in m['palette']['neutrals'] + m['palette']['accents'])
    refs = ''.join(f'<img src="../../public{r}" alt="">' for r in m.get('references', [])[:3])
    anchors = ''.join(f'<img src="../../{e["path"]}" alt="">' for e in reg if e['mode'] == m['id'])[:2000]
    cards.append(f'<section><header><b>{m["label"]}</b><code>{m["id"]}</code><span class="sw">{sw}</span></header><p>{m["summary"]}</p><div class="pair"><figure class="hero"><img src="{img}" alt=""><figcaption>icon-service · Hóa đơn điện</figcaption><div class="g">{chips}</div></figure><div class="side">{"<h4>Tham chiếu</h4><div class=th>"+refs+"</div>" if refs else ""}{"<h4>Ảnh mốc</h4><div class=th>"+anchors+"</div>" if anchors else "<h4>Ảnh mốc</h4><p class=muted>chưa có</p>"}</div></div></section>')
from collections import OrderedDict
groups = OrderedDict()
for e in reg: groups.setdefault((e['mode'], e['role']), []).append(e)
gal = ''.join(f'<section class="gal"><header><b>{r}</b><code>{m}</code><em>{len(es)}</em></header><div class="th big">' + ''.join(f'<img src="../../{e["path"]}" alt="" title="{e.get("tier") or e.get("brand") or ""}">' for e in es) + '</div></section>' for (m, r), es in groups.items())
html = f'''<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VinClub — Visual gate system</title><style>
*{{box-sizing:border-box}}body{{margin:0;background:#f6f4f1;color:#1a1714;font:14px/1.45 -apple-system,BlinkMacSystemFont,"SF Pro Text",sans-serif}}.wrap{{max-width:1240px;margin:0 auto;padding:24px 24px 64px}}
nav{{display:flex;gap:8px;margin-bottom:20px}}nav a{{padding:8px 14px;border-radius:999px;background:#fff;color:#1a1714;text-decoration:none;font-size:13px;font-weight:600}}nav a[aria-current]{{background:#1a1714;color:#fff}}
h1{{font-size:28px;margin:0;letter-spacing:-.4px}}h2{{font-size:18px;margin:28px 0 10px}}
.flow{{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;list-style:none;margin:0;padding:0}}.flow li{{background:#fff;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:2px}}.flow b{{font-size:12px;color:#911c2a}}.flow span{{font-weight:700}}.flow small{{color:#6b655e;font-size:11px}}
.lv{{display:flex;gap:6px;list-style:none;margin:0;padding:0}}.lv li{{background:#fff;border-radius:999px;padding:6px 12px;display:flex;gap:6px;font-size:12px}}.lv b{{color:#911c2a}}
.modes{{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}}section{{background:#fff;border-radius:20px;padding:16px}}header{{display:flex;align-items:center;gap:8px}}header b{{font-size:16px}}code{{font-size:11px;background:#f1ede8;padding:2px 6px;border-radius:6px}}
.sw{{margin-left:auto;display:flex;gap:3px}}.sw em{{width:14px;height:14px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}}section p{{color:#6b655e;font-size:12px;margin:8px 0 12px;min-height:52px}}
.hero{{margin:0;background:#f6f4f1;border-radius:16px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:8px}}.hero img{{width:160px;height:160px;object-fit:contain}}figcaption{{font-size:11px;color:#6b655e}}
.g{{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}}.g i{{font-style:normal;font-size:10px;font-weight:700;padding:2px 6px;border-radius:999px;background:#e3f5e8;color:#16632f}}.g i[data-r=warn]{{background:#fbf1dd;color:#7a5316}}.g i[data-r=fail]{{background:#fde2e2;color:#9b1c1c}}
.side h4{{margin:12px 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.4px;color:#8a837c}}.th{{display:flex;gap:6px;flex-wrap:wrap}}.th img{{width:56px;height:56px;object-fit:contain;background:#f6f4f1;border-radius:10px}}.muted{{min-height:0!important;margin:0!important}}
.gals{{display:grid;grid-template-columns:1fr 1fr;gap:10px}}.gal header em{{margin-left:auto;font-style:normal;font-size:12px;color:#8a837c;font-weight:700}}.th.big img{{width:72px;height:72px}}.modes{{grid-template-columns:repeat(4,1fr)!important}}
.cmd{{background:#1a1714;color:#f1ede8;border-radius:16px;padding:14px 16px;font:12px/1.7 "SF Mono",ui-monospace,monospace;white-space:pre;overflow-x:auto}}
</style></head><body><div class="wrap">
<nav><a href="home-user-needs.html">Block × User × Nội dung</a><a href="visual-inventory.html">Visual theo vai trò</a><a href="visual-system.html" aria-current>Gate system</a><a href="choose.html">Chọn</a></nav>
<h1>Visual gate system</h1>
<h2>8 gate</h2><ul class="flow">{flow}</ul>
<h2>Hierarchy</h2><ul class="lv">{lv}</ul>
<h2>{len(modes)} mode · cùng 1 icon, cùng 1 prompt khung</h2><div class="modes">{''.join(cards)}</div>
<h2>Đã duyệt · registry</h2><div class="gals">{gal}</div>
<h2>Lệnh</h2><div class="cmd">visual-system/scripts/define-mode.sh &lt;id&gt; "&lt;hướng&gt;" [ảnh tham chiếu]     # Codex viết mode → G0
visual-system/scripts/generate.sh &lt;mode&gt; &lt;role&gt; &lt;slug&gt; "&lt;subject&gt;" [--brand X]  # Codex sinh → tách nền → G1–G6
python3 visual-system/vs.py approve &lt;ảnh&gt; --mode M --role R --by &lt;tên&gt;          # G7</div>
</div></body></html>'''
open(os.path.join(os.path.dirname(__file__), '..', 'visual-system.html'), 'w', encoding='utf-8').write(html); print('ok')
