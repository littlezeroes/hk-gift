"""Public catalog routing, not a compatibility or quality score.
Usage: python3 scripts/nativecook-scan/build.py --catalog /tmp/nativecook-api.json --tree /tmp/nativecook-tree.json
Fetch inputs from https://api.nativecook.dev/catalog and GitHub recursive main tree.
"""
import argparse,json,hashlib,collections,pathlib,datetime
p=argparse.ArgumentParser();p.add_argument('--catalog',required=True);p.add_argument('--tree',required=True);a=p.parse_args()
root=pathlib.Path(__file__).resolve().parents[2]; out=root/'public/reports/nativecook-scan'; docs=root/'docs/research/nativecook-scan';out.mkdir(parents=True,exist_ok=True);docs.mkdir(parents=True,exist_ok=True)
raw=pathlib.Path(a.catalog).read_bytes();cat=json.loads(raw);tree=json.load(open(a.tree));paths={x['path'] for x in tree['tree']};prefix='app/(vinclub)/vinclub-home/'
modules={
'Home':(['rethink/page.tsx','rethink/rethink.css'],['atelier','daily']),
'Trải nghiệm':(['events.tsx','december/commerce.tsx'],['editorial','atelier']),
'Hạng':(['december/home-content-tabs.tsx','december/tier-detail.tsx'],['atelier']),
'Ví':(['december/payments.tsx','december/benefits.tsx'],['daily']),
'Tìm kiếm':(['siri-search.tsx'],['atelier','daily','editorial']),
'Đổi quà':(['december/benefits.tsx'],['daily']),
'Thiết lập':(['vinclub-onboarding.tsx','vinclub-activation.tsx'],['daily']),
'Thông báo':(['december/notifications.ts','december/legacy-enhancements.tsx'],['daily']),
'Tương tác':(['december/commerce.tsx','december/legacy-enhancements.tsx'],['atelier','daily','editorial']),
'Không đưa vào Home':([],[])}
# Curated recommendations: [module, layouts, ideas, mechanism, constraint, effort]
curated={
'bento-expand-grid':['Home',['atelier'],['C05','C13','C18'],'Nhóm tài sản và khám phá bằng tile có trọng lượng khác nhau; tile mở thành chi tiết từ đúng vị trí.','Giữ số dư, điểm, hạng và mọi lối vào; không bê nội dung sổ tay hay ép cả Home thành grid.', 'L'],
'folio-feature-library':['Home',['atelier','daily'],['C07','C08','C11'],'Dùng nhịp featured → danh mục → hàng gọn để thay đổi thứ tự đọc và giảm các card cạnh tranh.','Không thêm giả invites, apps hoặc AI tạo nội dung; dùng dữ liệu trải nghiệm thật.','L'],
'paddock-widget-bento':['Home',['atelier','daily'],['C05','C13'],'Mượn cấu trúc widget lớn/nhỏ, phân nhóm theo nhu cầu; kéo sắp xếp chỉ là thử nghiệm tùy chọn.','Không dùng nguyên skin đua xe/sticker; không làm thay đổi vị trí thao tác quan trọng mỗi lần vào.','L'],
'city-event-hero':['Trải nghiệm',['editorial'],['C04','C09','C17','C20'],'Hero sự kiện nhiều lớp, ánh sáng và chiều sâu có chủ đích.','Cần asset tách lớp; ảnh JPEG hiện tại không đủ cho chiều sâu thật. Giữ giá/ngày/địa điểm rõ; giảm motion theo cài đặt.','XL'],
'for-you-insights':['Trải nghiệm',['atelier','daily'],['C08','C11','C16'],'Hàng khám phá gọn, artwork đi cùng người dùng khi mở chi tiết.','Không sao chép nội dung tư vấn sức khỏe hay tự nhận AI cá nhân hóa.','L'],
'escape-poster-cards':['Trải nghiệm',['editorial'],['C04','C09','C15','C20'],'Một trải nghiệm như poster: ảnh chủ đạo, metadata gọn, CTA rõ.','Dùng bộ ảnh premium hiện có; không để poster che giá, lịch và điều kiện.','M'],
'frosted-destination-carousel':['Trải nghiệm',['editorial'],['C02','C15','C17'],'Rail ảnh dọc với chiều sâu nhẹ và lớp nền lấy màu từ ảnh.','Blur nền trang trí; không blur thông tin; list vẫn là lựa chọn khi cần so sánh.','M'],
'expanding-trip-card':['Trải nghiệm',['atelier','daily','editorial'],['C04','C10','C20'],'Ảnh card mở thành ảnh chi tiết, đóng về nguồn và khôi phục vị trí đọc.','Nối CommerceFlow có thật; không dựng itinerary hay trạng thái đặt vé giả.','L'],
'holo-cash-card':['Hạng',['atelier','daily'],['C06','C12'],'Foil, highlight theo con trỏ và spring settle cho thẻ thành viên.','ĐÃ ÁP DỤNG MỘT PHẦN ở use-holo-material.ts; không port cơ chế tự tăng tiền của demo.','M'],
'trophy-fan-case':['Hạng',[],['C06','C12'],'Card vật lý nhấc → bay → lật → trở về; dùng ở chi tiết hạng.','TierDetail đã có flight/flip. Không nhét cả quạt thẻ vào Home hẹp hoặc thay eligibility.','L'],
'season-tier-medals':['Hạng',[],['C06','C12'],'Huy chương hạng có chất liệu và rail tiến trình rõ.','Chỉ hiển thị điều kiện hạng thật; Member/Bạc không được hứa tích điểm chi tiêu.','L'],
'auric-redeem-points':['Đổi quà',[],[],'Coin inspect + quà đủ/chưa đủ điểm; xem eligibility mà giữ nguyên số dư.','Chỉ trừ điểm sau xác nhận và kết quả thật. Màu/coin phải theo VinClub, không bê skin tím.','L'],
'card-balance-wallet':['Ví',['daily'],['C01','C07','C14'],'Số dư → tác vụ → lịch sử: cấu trúc ví dễ đọc và vật liệu tiết chế.','Phân biệt tài sản tài chính với thẻ hạng; không tạo thu nhập/lịch sử giả.','M'],
'liquid-search-morph':['Tìm kiếm',['atelier','daily','editorial'],[],'Search pill mở thành vùng tìm kiếm, giữ nguồn chuyển động và hủy rõ.','SiriSearch đã morph; cải thiện focus/cancel/return, không cần thay toàn bộ.','M'],
'spotlight-tab-bar':['Tương tác',['atelier','daily','editorial'],[],'Một spotlight bám tab đang chọn, chuyển động ngắn.','Giữ nguyên nhãn, đích và hit area; không tạo thêm thanh nav.','S'],
'sheet-card-handoff':['Tương tác',[],[],'Sau thao tác thành công, card trong sheet nối về item mới trong danh sách.','Chỉ chạy khi thực sự có voucher/vé đã nhận; animation không xác nhận thay backend.','M'],
'detent-method-sheet':['Tương tác',[],[],'Sheet chọn phương thức có mức mở rõ và snap hữu hạn.','Không giấu phí/giá/phương thức đã chọn khi thu gọn; không tự thanh toán khi kéo.','M'],
'stacking-toast-feed':['Thông báo',[],[],'Feedback trạng thái gọn, có thứ tự và thời gian tồn tại phù hợp.','Gắn trạng thái thật, aria-live hợp lý; không thả nhiều toast trang trí.','M'],
'setup-checklist-all-set':['Thiết lập',['daily'],[],'Checklist thiết lập xuất hiện đúng lúc cho người chưa hoàn tất.','Lấy trạng thái eKYC/kích hoạt thật; không hiển thị mặc định với mọi người.','M'],
'pinch-density-grid':['Trải nghiệm',[],[],'Thử đổi mật độ khám phá mà giữ item neo dưới ngón tay.','Có nút đổi mật độ tương đương cho keyboard/touch; không bắt người dùng biết gesture ẩn.','L'],
'folding-week-agenda':['Trải nghiệm',['daily'],['C07','C11'],'Nén lịch thành hàng gọn khi cuộn, vẫn giữ ngữ cảnh ngày.','Chỉ dùng nếu lịch sự kiện nguồn đủ dữ liệu; không tự thêm lịch cá nhân.','M'],
'origami-fold-list':['Trải nghiệm',['daily','atelier'],['C08','C11'],'Một item mở, các item còn lại gọn để so sánh nhanh.','Không thu gọn mất metadata bắt buộc; kiểm tra focus sau mở/đóng.','M'],
'chip-morph-menu':['Tương tác',['atelier','daily'],[],'Chip mở menu từ chính hình dạng nguồn.','Dùng primitive menu có focus/escape; không thay bộ button VSP.','M'],
'perforated-coupon-tear':['Đổi quà',[],[],'Vật liệu vé đục lỗ và reveal điều kiện khi người dùng chủ động mở.','Không xé để tự redeem; luôn có nút rõ và xác nhận thật.','M'],
'save-to-collection':['Trải nghiệm',[],[],'Nối hành động lưu đến trạng thái bộ sưu tập nhìn thấy được.','Chỉ áp dụng nếu có flow lưu thật; không invent tính năng để trang trí.','M']}
traps={'cashback-cloud-card','tap-earn-coin','liquid-metal-swap','slingshot-send-money','tap-ride-pass','gold-ticket-reward','chrome-prize-wheel','claw-prize-drop','coin-drop-reward'}
deep=set('holo-cash-card bento-expand-grid folio-feature-library paddock-widget-bento city-event-hero escape-poster-cards frosted-destination-carousel expanding-trip-card for-you-insights trophy-fan-case season-tier-medals auric-redeem-points card-balance-wallet liquid-search-morph spotlight-tab-bar sheet-card-handoff detent-method-sheet stacking-toast-feed setup-checklist-all-set pinch-density-grid'.split())
video=set('bento-expand-grid folio-feature-library paddock-widget-bento city-event-hero for-you-insights escape-poster-cards frosted-destination-carousel expanding-trip-card trophy-fan-case season-tier-medals auric-redeem-points liquid-search-morph'.split())
rows=[]
for b in cat['blocks']:
 i=b['id'];c=b['cat'];s=b['spec'].lower();decision='reference';rationale='Định tuyến sơ bộ theo category; chưa phải đề xuất dùng block cụ thể.'
 if c in ['playground','splash']:m='Không đưa vào Home'
 elif c=='onboarding':m='Thiết lập'
 elif c in ['forms','pickers','sheets','modals']:m='Tương tác'
 elif c=='charts':m='Ví'
 elif c=='inputs':m='Tìm kiếm' if 'search' in i else 'Tương tác'
 elif c=='media':m='Trải nghiệm'
 elif c=='progress':m='Thiết lập'
 elif c in ['lists','cards']:m='Home'
 else:m='Tương tác'
 if i in traps:decision='exclude_behavior';m='Không đưa vào Home';rationale='Loại hành vi demo khỏi Home: gesture hoặc hiệu ứng không được tự sinh tiền/điểm/quà hay xác nhận giao dịch.'
 files,layouts=modules[m];ideas=[];mechanism=rationale;constraint='Chưa xác minh API, asset, accessibility hoặc performance trên web. Chỉ cân nhắc khi gắn một nhu cầu và trạng thái nguồn có thật.';effort='Chưa ước lượng'
 if i in curated:
  m,layouts,ideas,mechanism,constraint,effort=curated[i];files=modules[m][0];decision='already_partial' if i=='holo-cash-card' else 'shortlist';rationale='Mapping biên tập cụ thể, cần prototype và kiểm chứng trước khi nhận vào sản phẩm.'
 if m=='Không đưa vào Home' and decision=='reference':decision='outside_home';constraint='Có thể tham khảo material riêng; không có nhu cầu Home tương ứng đã xác minh.'
 source=f"react-native/src/blocks/{c}/{i}/index.tsx";assert source in paths,i
 targets=[prefix+f for f in files]
 if i=='holo-cash-card':targets=[prefix+'premium/use-holo-material.ts',prefix+'premium/premium.css',prefix+'december/home-content-tabs.tsx']
 for f in targets:assert (root/f).exists(),f
 rows.append(dict(id=i,name=b['name'],category=c,decision=decision,module=m,layouts=layouts,ideas=ideas,mechanism=mechanism,constraint=constraint,effort=effort,targets=targets,url='https://nativecook.dev/blocks/'+i,source='https://github.com/Native-Cook/native-cook/blob/'+tree['sha']+'/'+source,video=b['video'],design=b.get('design'),designAuthor=b.get('designAuthor'),evidence=['catalog-spec','source-path']+(['code-inspected'] if i in deep else [])+(['video-3-frame-sample'] if i in video else []),routing='curated' if i in curated else 'category-heuristic'))
assert len(rows)==len({r['id'] for r in rows})==766
counts=collections.Counter(r['category'] for r in rows)
manifest=dict(scannedAt=datetime.datetime.now(datetime.timezone.utc).isoformat(),catalogUrl='https://api.nativecook.dev/catalog',catalogSha256=hashlib.sha256(raw).hexdigest(),githubTreeSha=tree['sha'],total=len(rows),categories={c['id']:counts[c['id']] for c in cat['categories']},codeInspected=len(deep),videoSampled=len(video),curated=len(set(curated)&{r['id'] for r in rows}),limits='All catalog metadata routed; independent reviewer read all specs. Only20 code samples and12 video frame samples inspected. Category routing is not individualized endorsement or proof of compatibility. No product files modified by this scan.')
review_path=docs/'independent-shortlist.json'
if review_path.exists():
 review=json.loads(review_path.read_text()); independent={v['id']:v for v in review['shortlist']}
 for row in rows:
  if row['id'] in independent: row['independentReview']=independent[row['id']]
 (out/'independent-review.json').write_text(json.dumps(review,ensure_ascii=False,indent=2))
(out/'mapping.json').write_text(json.dumps(dict(manifest=manifest,blocks=rows),ensure_ascii=False,indent=2));(docs/'coverage.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
print(json.dumps(manifest,ensure_ascii=False,indent=2));print(collections.Counter(r['decision'] for r in rows))
