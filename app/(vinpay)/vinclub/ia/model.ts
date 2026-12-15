export type IAScreen = {
  id: string
  title: string
  purpose: string
  states: string[]
  preview?: string
  gap: string
}
export type IAFlow = { id: string; title: string; steps: string[]; recovery: string }
export type IAModule = {
  id: string; title: string; nav: string; goal: string
  groups: { title: string; screens: IAScreen[] }[]
  flows: IAFlow[]; acceptance: string[]; policies: string[]
}
const screen = (id: string, title: string, purpose: string, states: string[], gap: string, preview?: string): IAScreen => ({ id, title, purpose, states, gap, preview })
export const modules: IAModule[] = [
  {
    id: 'vouchers', title: 'Voucher', nav: 'Ưu đãi', goal: 'Tìm ưu đãi phù hợp, nhận voucher và sử dụng được tại đối tác; theo dõi toàn bộ vòng đời.',
    groups: [
      { title: 'Khám phá', screens: [
        screen('V01','Danh mục ưu đãi','Tìm kiếm và lọc theo đối tác, địa điểm, điều kiện và quyền lợi được hưởng.',['Có kết quả','Không có kết quả','Lỗi tải','Không đủ điều kiện'],'Có danh sách mẫu; thiếu bộ lọc và eligibility đầy đủ.','offers'),
        screen('V02','Chi tiết & điều kiện','Hiểu giá trị, giá đổi, hạn dùng, nơi dùng, điều kiện nhân viên/hạng và số lượng.',['Còn lượt','Hết lượt','Chưa mở','Đã kết thúc','Bị giới hạn'],'Có thẻ chi tiết mẫu; thiếu điều kiện và nguồn policy.','offer-detail'),
      ]},
      { title: 'Nhận / đổi voucher', screens: [
        screen('V03','Xác nhận nhận / đổi','Kiểm tra VPoint, quota và điều kiện trước khi xác nhận.',['Đủ điều kiện','Thiếu VPoint','Hết quota','Giá thay đổi','Chờ xử lý'],'Chưa có luồng xác nhận và giao dịch đổi.'),
        screen('V04','Kết quả nhận / đổi','Biết voucher đã được cấp hay đang xử lý, không nhận lặp khi bấm lại.',['Thành công','Đang xử lý','Thất bại','Đã nhận trước đó'],'Chưa có kết quả và xử lý chống trùng.'),
      ]},
      { title: 'Voucher của tôi', screens: [
        screen('V05','Ví voucher','Quản lý voucher khả dụng, đã dùng, hết hạn và đã hoàn/hủy.',['Khả dụng','Đã dùng','Hết hạn','Đã hoàn/hủy','Danh sách trống'],'Có tab khả dụng/đã dùng/hết hạn; chưa có giao dịch thật.','vouchers'),
        screen('V06','Chi tiết voucher sở hữu','Xem mã, hạn dùng, quyền sở hữu, điều kiện và các điểm chấp nhận.',['Sẵn sàng dùng','Sắp hết hạn','Hết hạn','Đã dùng','Đã bị thu hồi'],'Chưa phân biệt rõ offer catalog và voucher đã sở hữu.'),
        screen('V07','Xuất trình / dùng voucher','Chỉ hiển thị mã sử dụng từ voucher sở hữu; cảnh báo trước hành động không đảo ngược.',['Mã còn hiệu lực','Mã hết hạn','Offline','Đang xác nhận','Cần xác thực lại'],'Chưa có luồng sử dụng voucher; QR thành viên không thay QR voucher.'),
        screen('V08','Kết quả chấp nhận','Xác nhận từ merchant; người dùng biết đã dùng, bị từ chối hay cần chờ.',['Đã chấp nhận','Bị từ chối','Đã dùng trước đó','Merchant timeout'],'Chưa có contract xác nhận dùng với merchant.'),
      ]},
      { title: 'Hậu mãi', screens: [
        screen('V09','Lịch sử & chi tiết đổi','Truy vết VPoint đã trừ/hoàn, voucher đã cấp và trạng thái giao dịch.',['Đã cấp','Chờ cấp','Chờ hoàn','Đã hoàn'],'Chưa có lịch sử voucher/ledger liên kết.'),
        screen('V10','Hỗ trợ voucher','Gửi yêu cầu theo đúng voucher và giao dịch gặp lỗi.',['Có thể yêu cầu','Đã gửi','Đang xử lý','Đã giải quyết'],'Có hỗ trợ chung, chưa gắn đối tượng voucher.','support-request'),
      ]},
    ],
    flows: [
      { id:'JV1',title:'Nhận và dùng voucher',steps:['V01','V02','V03','V04','V05','V06','V07','V08'],recovery:'Thiếu điểm quay xác nhận; hết quota quay danh mục; merchant từ chối hiển thị lý do: chỉ retry nếu server xác nhận còn khả dụng; đã dùng/hết hạn/thu hồi không giữ khả năng dùng; mở V10 khi cần đối soát.' },
      { id:'JV2',title:'Đổi lỗi và hoàn điểm',steps:['V03','V04','V09','V10','V05'],recovery:'Trạng thái không rõ đi vào đang xử lý; đối soát trước retry; cấp voucher hoặc hoàn điểm theo cùng transaction ID.' },
    ],
    acceptance:['Offer và voucher sở hữu là hai đối tượng khác nhau.','Đổi voucher kiểm điều kiện và quota ở thời điểm xác nhận.','Merchant xác nhận sử dụng; không tự tiêu voucher bằng nút ở client.','Voucher từ gamification/hạng vẫn xuất hiện trong cùng ví voucher.'],
    policies:['Điều kiện nhân viên/hạng áp dụng từng ưu đãi.','Giá đổi, quota, cộng dồn, hoàn/hủy và offline redemption.'],
  },
  {
    id:'tickets',title:'Bán vé',nav:'Sự kiện',goal:'Từ chọn sự kiện đến nhận vé, check-in và xử lý đơn chờ, hủy hoặc hoàn.',
    groups:[
      {title:'Khám phá',screens:[
        screen('E01','Danh sách sự kiện','Tìm theo thời gian, địa điểm và quyền mua.',['Đang bán','Sắp bán','Hết vé','Đã kết thúc','Không kết quả'],'Có danh sách, tìm kiếm và bộ lọc cơ bản.','events'),
        screen('E02','Chi tiết sự kiện','Xem thông tin, lịch, địa điểm, sơ đồ, giá và điều kiện mua.',['Đang bán','Chưa đến giờ','Hết vé','Đã hủy','Giới hạn nhân viên/hạng'],'Có chi tiết và sơ đồ mẫu; thiếu eligibility và lịch bán thật.','event-detail'),
      ]},
      {title:'Đặt và thanh toán',screens:[
        screen('E03','Chọn vé / ghế','Chọn loại vé, số lượng hoặc vị trí; biết thời gian giữ chỗ.',['Còn vé','Ghế đã bán','Vượt quota','Hết thời gian giữ','Ghế vừa có người mua'],'Có chọn ghế và giới hạn mẫu; chưa giữ ghế server.','ticket-select'),
        screen('E04','Thông tin & xác nhận đơn','Xác nhận người nhận, giá/phí, VPoint hoặc phương thức tiền và điều khoản.',['Hợp lệ','Thông tin sai','Thiếu điểm','Giá đổi','Đơn đã tạo'],'Có form và kiểm tra số dư mẫu; chưa chuẩn hóa tiền so với điểm.','checkout'),
        screen('E05','Thanh toán & kết quả','Theo dõi một đơn xuyên redirect, timeout và mở lại ứng dụng.',['Đang xử lý','Thành công','Thất bại','Người dùng hủy','Đã thanh toán trước đó'],'Có mô phỏng chờ/thành công/hủy, không có payment gateway.','payment-waiting'),
      ]},
      {title:'Vé và hậu mãi',screens:[
        screen('E06','Vé / đơn của tôi','Phân biệt vé đã cấp với đơn đang chờ, hết hạn, hủy và hoàn.',['Đã cấp','Chờ thanh toán','Chờ cấp vé','Đã hủy','Đã hoàn','Trống'],'Có danh sách đơn mẫu theo trạng thái.','my-events'),
        screen('E07','Chi tiết vé & check-in','Xuất trình mã vé; xem người sở hữu, ghế và trạng thái check-in.',['Chưa dùng','Đã check-in','Vé hết hiệu lực','Mã đang làm mới','Không có mạng'],'Có thông tin ghế; chưa có mã vé và contract check-in.','ticket-detail'),
        screen('E08','Hủy / hoàn / đổi lịch','Biết điều kiện, số tiền/điểm hoàn và xử lý sự kiện thay đổi.',['Đủ điều kiện','Không được hoàn','Yêu cầu bị từ chối','Chờ hoàn','Hoàn một phần','Hoàn thất bại/chờ đối soát','Đã hoàn'],'Mới có hủy đơn mô phỏng; chưa hậu mãi.'),
        screen('E09','Hỗ trợ đơn / vé','Theo dõi khi đã thanh toán chưa nhận vé hoặc mã bị từ chối.',['Đã gửi','Chờ đối soát','Đã giải quyết'],'Hỗ trợ chung chưa gắn mã đơn/vé.','support-request'),
      ]},
      {title:'Đăng ký không thu phí',screens:[
        screen('E10','Đăng ký & xác nhận','Đăng ký sự kiện không thu phí theo eligibility; vẫn có mã đăng ký riêng.',['Đủ điều kiện','Đã đăng ký','Hết chỗ','Đăng ký thành công','Hủy đăng ký'],'Có form và xác nhận mẫu; chưa quota/check-in.','event-register'),
      ]},
    ],
    flows:[
      {id:'JE1',title:'Mua vé và tham dự',steps:['E01','E02','E03','E04','E05','E06','E07'],recovery:'Hết giữ chỗ quay E03; callback chậm giữ đơn chờ; đã trả tiền chưa có vé mở E09; chỉ checker xác nhận check-in.'},
      {id:'JE2',title:'Hủy / hoàn hoặc sự kiện đổi lịch',steps:['E06','E07','E08','E06','E09'],recovery:'Không hủy vé hợp lệ trước khi policy cho phép; giữ liên kết order/payment/ticket/refund và thông báo trạng thái. Refund lifecycle ở E08; S03 đối soát khoản hoàn VPoint, không dùng trạng thái payment thay refund.'},
      {id:'JE3',title:'Đăng ký sự kiện miễn phí',steps:['E01','E02','E10','E06','E07'],recovery:'Chống đăng ký trùng; hết chỗ không hiện thành công; tách registration ID với payment ID.'},
    ],
    acceptance:['Giữ ghế và khóa quota trước thanh toán.','Không suy ra thanh toán thành công từ URL.','Tách trạng thái order, payment, ticket và check-in.','Số tiền và VPoint được hiển thị đúng đơn vị; không ngầm quy đổi.'],
    policies:['Suất mua nhân viên, ưu tiên theo hạng và quota theo sự kiện.','Thời gian giữ ghế, phương thức thanh toán, refund, đổi lịch và check-in/offline.'],
  },
  {
    id:'game',title:'Gamification',nav:'Thử thách',goal:'Hiểu nhiệm vụ, hoàn thành hành động có thể xác minh, nhận phần thưởng và dùng được phần thưởng đó.',
    groups:[
      {title:'Chương trình & tiến trình',screens:[
        screen('G01','Trung tâm thử thách','Xem chương trình đang mở, nhiệm vụ tiếp theo và phần thưởng còn chờ.',['Có chương trình','Chưa có','Chưa đủ điều kiện','Chương trình kết thúc'],'Chưa có trung tâm gamification trong bản DLS.'),
        screen('G02','Chi tiết chương trình','Hiểu thời gian, điều kiện, cơ chế tham gia, giới hạn và phần thưởng.',['Chưa bắt đầu','Đang mở','Đã kết thúc','Hết ngân sách thưởng'],'Chưa có campaign/rule model.'),
        screen('G03','Danh sách nhiệm vụ','Phân nhóm nhiệm vụ chưa làm, đang làm, chờ duyệt và đã xong.',['Chưa làm','Đang làm','Chờ xác minh','Hoàn thành','Hết hạn'],'Chưa có nhiệm vụ và tiến trình.'),
      ]},
      {title:'Thực hiện & xác minh',screens:[
        screen('G04','Chi tiết nhiệm vụ','Nêu hành động, bằng chứng cần thiết và nơi bắt đầu hoặc tiếp tục.',['Sẵn sàng','Đang làm','Chờ duyệt','Bị từ chối','Hết hạn'],'Hệ thống nghiệp vụ/đơn vị duyệt xác minh; người dùng chỉ thực hiện hoặc gửi bằng chứng.'),
        screen('G05','Tiến trình / hoạt động định kỳ','Theo dõi cột mốc; điểm danh/challenge định kỳ chỉ bật nếu có rule được chốt.',['Chưa ghi nhận','Đã ghi nhận','Chờ đồng bộ','Bỏ lỡ','Cần giải thích'],'Đề xuất khung tiến trình; không mặc định có streak/điểm danh.'),
      ]},
      {title:'Nhận và sử dụng thưởng',screens:[
        screen('G06','Xác nhận nhận thưởng','Xác nhận entitlement, loại thưởng và nơi nhận; không trả thưởng lại khi bấm trùng.',['Có thể nhận','Đã nhận','Đang cấp','Hết quota','Cần kiểm tra lại'],'Hệ thống reward service kiểm entitlement và cấp thưởng; client không tự duyệt/cấp.'),
        screen('G07','Kho / lịch sử phần thưởng','Xem thưởng đã cấp, đang cấp, hết hạn và liên kết tới voucher/VPoint thực.',['Chờ nhận','Đang cấp','Đã cấp','Hết hạn','Thu hồi'],'Chưa có reward ledger và deep link tới ví voucher.'),
        screen('G08','Danh hiệu / bộ sưu tập','Xem điều kiện, tiến trình và danh hiệu đã đạt.',['Chưa đạt','Có thể nhận','Đã nhận'],'Có danh hiệu giới thiệu mẫu; chưa phải hệ gamification đầy đủ.','medals'),
      ]},
      {title:'Giới thiệu & hỗ trợ',screens:[
        screen('G09','Giới thiệu bạn bè','Theo dõi mã, lượt giới thiệu hợp lệ và kết quả trong chương trình cho phép.',['Có mã','Đang chờ','Hợp lệ','Không hợp lệ','Đã đạt mốc'],'Có mã, chia sẻ và danh hiệu mẫu; cần xác nhận nhân viên có được áp dụng.','referral'),
        screen('G10','Giải thích / khiếu nại tiến trình','Hiểu vì sao chưa ghi nhận hoặc bị thu hồi; gắn nhiệm vụ/claim cụ thể.',['Chờ xác minh','Bị từ chối','Có thể khiếu nại','Đã xử lý'],'Đơn vị vận hành chương trình giải quyết khiếu nại; chưa có case và audit trail.'),
      ]},
    ],
    flows:[
      {id:'JG1',title:'Hoàn thành và nhận thưởng',steps:['G01','G02','G03','G04','G05','G06','G07'],recovery:'Hoàn thành hành động không tự bằng được thưởng; pending verification ở G04; claim retry dùng cùng entitlement; lỗi mở G10.'},
      {id:'JG2',title:'Dùng phần thưởng voucher',steps:['G06','G07','V05','V06','V07','V08'],recovery:'Reward đã cấp nhưng ví chưa đồng bộ vẫn hiện đang cấp; không cấp thêm voucher khi refresh.'},
      {id:'JG4',title:'Nhận thưởng VPoint và đối soát',steps:['G04','G06','G07','S03','G10'],recovery:'Claim được duyệt chưa bằng đã ghi có; reward service cấp, ledger xác nhận. Pending/failed credit retry cùng claim ID; expiry/reversal/thu hồi là bút toán có lý do, không âm thầm sửa số dư.'},
      {id:'JG3',title:'Danh hiệu qua giới thiệu',steps:['G09','G03','G08','G06','G07'],recovery:'Chỉ bật nếu chương trình cho phép đối tượng nhân viên; attribution/anti-fraud phải được quyết định trước triển khai thật.'},
    ],
    acceptance:['Tách game progress/XP khỏi VPoint và chỉ số xét hạng.','Không tự quy đổi XP sang tiền, VPoint hoặc hạng.','Một entitlement chỉ nhận một lần; event phát lại không tăng thưởng.','Voucher thưởng đi vào ví voucher chung; không tạo ví thưởng trùng.'],
    policies:['Campaign, hành vi hợp lệ, chu kỳ, giới hạn và ngân sách thưởng.','Loại thưởng, expiry, verification, chống gian lận; referral/streak/leaderboard chưa được xác nhận, không mặc định bắt buộc.'],
  },
  {
    id:'membership',title:'Hạng nhân viên',nav:'Hội viên',goal:'Nhân viên biết tư cách, hạng, điều kiện hưởng quyền lợi và cách xử lý khi dữ liệu sai hoặc trạng thái làm việc thay đổi.',
    groups:[
      {title:'Tư cách nhân viên',screens:[
        screen('M01','Liên kết / xác minh nhân viên','Liên kết tài khoản với nguồn nhân sự/SSO được cấp quyền; chỉ thu thông tin cần thiết.',['Chưa liên kết','Đang xác minh','Đã xác minh','Không khớp','Không còn đủ điều kiện'],'Chưa có employee identity/eligibility; chưa chọn phương thức xác minh.'),
        screen('M02','Hồ sơ hội viên nhân viên','Xem tư cách, đơn vị liên kết, trạng thái quyền lợi và lần đồng bộ; kiểm soát riêng tư.',['Đang hoạt động','Cần xác minh lại','Tạm dừng','Đã ngừng'],'Hồ sơ hiện là thành viên consumer mẫu.','account'),
      ]},
      {title:'Hạng & quyền lợi',screens:[
        screen('M03','Hạng hiện tại','Biết hạng, hiệu lực, kỳ xét và điều kiện giữ/nâng theo chính sách nhân viên.',['Chưa liên kết → M01','Không có hạng','Không thuộc đối tượng','Có hạng','Chờ xét','Sắp hết kỳ','Tạm dừng','Cần cập nhật'],'Mới có thẻ Gold/Platinum mẫu; không phải policy hạng nhân viên.','rank'),
        screen('M04','Điều kiện / tiến trình xét hạng','Hiểu chỉ số đủ điều kiện, dữ liệu chờ duyệt và thời điểm cập nhật.',['Đang tích lũy','Chờ đối soát','Đủ điều kiện','Chưa đạt','Cần giải thích'],'Chưa có qualification model; không lấy XP/điểm tiêu dùng thay thế.'),
        screen('M05','Quyền lợi theo hạng','Xem quyền lợi đang được hưởng, giới hạn và nơi sử dụng.',['Đủ điều kiện','Đã dùng quota','Chưa mở','Đã hết hiệu lực'],'Chưa có danh mục quyền lợi/entitlement theo nhân viên.'),
        screen('M06','So sánh / lịch sử hạng','So điều kiện và giá trị thật; truy vết thay đổi hạng, hiệu lực và lý do.',['Nâng hạng','Giữ hạng','Điều chỉnh','Hết hiệu lực'],'Chưa có so sánh và lịch sử xét hạng.'),
      ]},
      {title:'Sử dụng quyền lợi & vòng đời',screens:[
        screen('M07','Thẻ / mã hội viên','Xuất trình đúng thẻ có hiệu lực; không dùng mã này thay voucher hoặc vé sự kiện.',['Hoạt động','Cần xác thực lại','Tạm dừng','Đã ngừng'],'Có QR thành viên mẫu; chưa xác nhận quyền nhân viên.','qr'),
        screen('M08','Chi tiết quyền lợi','Nhận ưu đãi hoặc suất vé với eligibility snapshot và dẫn tới module sở hữu.',['Có thể nhận','Hết quota','Đã nhận','Không còn đủ điều kiện'],'Chưa có cross-module entitlement checks.'),
        screen('M09','Thay đổi tư cách / hiệu lực','Giải thích quyền lợi khi đổi đơn vị, nghỉ việc hoặc dữ liệu nhân sự thay đổi.',['Đổi đơn vị','Chờ cập nhật','Tạm dừng','Ngừng tư cách','Có quyền lợi đã sở hữu'],'Chưa có lifecycle và policy xử lý quyền lợi đã cấp.'),
        screen('M10','Yêu cầu điều chỉnh hạng / tư cách','Gửi yêu cầu gắn hồ sơ và kỳ xét; theo dõi phản hồi.',['Đã gửi','Chờ xử lý','Cần bổ sung','Đã giải quyết'],'Chưa có case theo employee/rank.','support-request'),
      ]},
    ],
    flows:[
      {id:'JM1',title:'Xác minh và nhận quyền lợi nhân viên',steps:['M01','M02','M03','M05','M08','V02','V03','V05'],recovery:'Mismatch không cấp quyền; xác minh lại trước nhận nếu stale; hồ sơ bị tạm dừng không xóa lịch sử giao dịch.'},
      {id:'JM2',title:'Ưu tiên mua vé theo hạng',steps:['M03','M05','M08','E02','E03','E04','E05','E07'],recovery:'Recheck eligibility ở bước giữ ghế và đặt đơn; hết quota cho biết lý do và đường mua thông thường nếu policy cho phép.'},
      {id:'JM4',title:'Mở Hội viên và xuất trình thẻ',steps:['M03','M01','M02','M07'],recovery:'M03 chưa xác minh dẫn M01 trong hub Hội viên, không chặn toàn app; đã xác minh đi thẳng M02/M07. Thẻ hết hiệu lực hiển thị lý do và đường sửa M10.'},
      {id:'JM3',title:'Đối soát hoặc mất tư cách',steps:['M02','M04','M06','M09','M10'],recovery:'Tách tư cách nhân viên với quyền sở hữu đã phát sinh; xử lý voucher/vé đã mua theo policy, không tự thu hồi hàng loạt.'},
    ],
    acceptance:['Hạng nhân viên không mặc định bằng cấp bậc công việc/thâm niên.','Tư cách nhân viên, hạng và quyền lợi là ba đối tượng riêng.','Kiểm tra quyền tại thời điểm nhận/mua/dùng theo policy.','Có đường sửa dữ liệu và xử lý nghỉ việc, chuyển đơn vị, tái xác minh.'],
    policies:['Nguồn nhân sự/SSO, đối tượng đủ điều kiện và quyền riêng tư.','Tên hạng, chỉ số xét, ngưỡng, kỳ xét, giữ/nâng/giảm hạng; chưa có nguồn chốt.','Định nghĩa hiệu lực và xử lý tài sản đã nhận khi thay đổi tư cách.'],
  },
]
export const sharedScreens: IAScreen[] = [
  screen('S01','Trang chủ','Tổng hợp hành động tiếp theo của cả bốn mảng; không tạo thêm module kinh doanh.',['Có dữ liệu','Chưa đủ điều kiện','Đang tải','Lỗi từng khối'],'Home cần lối vào gamification và block Sự kiện → E01; bán vé không có tab riêng.','home'),
  screen('S02','Tài khoản / phiên đăng nhập','Quản lý đăng nhập, liên kết và khôi phục phiên; giữ ý định khi quay lại.',['Khách','Đã đăng nhập','Hết phiên','Liên kết lại'],'Chưa có authentication thật.','account'),
  screen('S03','VPoint & lịch sử','Xem số dư khả dụng, đang giữ, đã dùng và đã hoàn theo giao dịch.',['Có số dư','Thiếu số dư','Chờ ghi có','Đã ghi có','Cấp điểm thất bại','Chờ đối soát','Hết hạn điểm','Thu hồi/điều chỉnh','Lịch sử trống'],'Mới có số dư mẫu; cần credit/earn, hold/debit/release/refund, expiry/reversal và reference tới reward claim.','points'),
  screen('S04','Thông báo & deep link','Mở đúng voucher, đơn vé, claim thưởng hoặc kỳ xét hạng.',['Chưa đọc','Đã đọc','Đối tượng không còn tồn tại','Cần đăng nhập'],'Mới có thông báo mẫu.','notifications'),
  screen('S05','Hỗ trợ theo đối tượng','Giữ ngữ cảnh voucher/order/claim/member và theo dõi case.',['Gửi mới','Đang xử lý','Cần bổ sung','Đã giải quyết'],'Có hỗ trợ chung; chưa theo dõi case.','support'),
  screen('S07','Quét QR','Mở camera để quét, nhập mã hoặc chọn ảnh khi được hỗ trợ; tách rõ quét mã và xuất trình mã của tôi.',['Chưa cấp quyền','Đang quét','Quyền camera bị từ chối','Không có camera','Không đọc được mã','Chọn ảnh/nhập mã'],'Chưa có scanner; QR hiện có chỉ là xuất trình thẻ hội viên.'),
  screen('S08','Nhận diện QR & mở đúng tác vụ','Xác thực loại mã, hạn dùng và quyền trước khi mở ưu đãi, sự kiện hoặc nhiệm vụ tương ứng.',['Mã hợp lệ','Không hỗ trợ','Hết hạn','Đã dùng','Không đủ quyền','Chờ xác minh mạng','Cần đăng nhập'],'Chưa có QR resolver/deep-link contract. Không tự xác nhận dùng voucher hoặc check-in.'),
  screen('S09','Mã của tôi','Chọn xuất trình thẻ hội viên, voucher sở hữu hoặc vé đã cấp; mỗi loại giữ mã và điều kiện riêng.',['Thẻ hội viên → M07','Voucher sở hữu → V05/V07','Vé sự kiện → E06/E07','Chưa có mã','Mã hết hiệu lực'],'Mới có QR hội viên; chưa có hub và mã voucher/vé.'),
  screen('S06','Lịch sử hoạt động / quyền riêng tư','Truy vết và giải thích thay đổi; quản lý đồng ý, liên kết và yêu cầu dữ liệu.',['Có hoạt động','Trống','Đã rút đồng ý','Cần xác minh'],'Chưa có trung tâm lịch sử/quyền riêng tư.'),
]
export const navigation = [
  { title:'Trang chủ', target:'S01', kind:'tab', detail:'Tóm tắt quyền lợi, thử thách và block Sự kiện → E01.' },
  { title:'Ưu đãi', target:'V01', kind:'tab', detail:'Khám phá ↔ Voucher của tôi; nhận, đổi và sử dụng cùng một nơi.' },
  { title:'Quét QR', target:'S07', kind:'action', detail:'Thao tác trung tâm: camera / chọn ảnh / nhập mã; lối chuyển sang Mã của tôi → S09.' },
  { title:'Thử thách', target:'G01', kind:'tab', detail:'Chương trình, nhiệm vụ, tiến trình và phần thưởng.' },
  { title:'Hội viên', target:'M03', kind:'tab', detail:'Tư cách, hạng và tài khoản; truy cập Vé/đơn của tôi → E06 và Mã của tôi → S09.' },
]
export const eventEntrypoints = [
  { from:'Trang chủ · block Sự kiện', target:'E01', purpose:'Khám phá, tìm kiếm và mua vé.' },
  { from:'Hội viên · Vé/đơn của tôi', target:'E06', purpose:'Mở vé đã mua, đơn chờ và hậu mãi.' },
  { from:'Quét QR / deeplink sự kiện', target:'E02', purpose:'Mở chi tiết sự kiện từ mã được hỗ trợ; không tự check-in.' },
  { from:'Quyền lợi hạng · Suất vé', target:'M08', purpose:'Đi tới E02 theo eligibility; vẫn giữ luồng bán vé đầy đủ.' },
]
export const qrFlows: IAFlow[] = [
  {id:'JQ1',title:'Quét mã ưu đãi',steps:['S07','S08','V02','V03','V04','V05'],recovery:'Từ chối camera cho đường nhập mã/chọn ảnh nếu hỗ trợ; mã lỗi cho quét lại. Mã yêu cầu đăng nhập giữ ý định; entitlement vẫn kiểm tại bước nhận. Merchant mới xác nhận sử dụng.'},
  {id:'JQ2',title:'Quét mã mở sự kiện',steps:['S07','S08','E02','E03','E04','E05','E07'],recovery:'Mã hết hạn/không hỗ trợ không tự mở URL ngoài. Nếu là mã vé sở hữu, mở E07 theo quyền; check-in do organizer xác nhận, không do người dùng tự quét.'},
  {id:'JQ3',title:'Quét mã nhiệm vụ',steps:['S07','S08','G04','G05','G06','G07'],recovery:'Quét được mã chưa bằng hoàn thành nhiệm vụ. Hệ thống xác minh sự kiện/thời gian/quyền trước cấp tiến trình và thưởng; chống phát lại mã.'},
  {id:'JQ4',title:'Xuất trình mã thành viên',steps:['S07','S09','M07'],recovery:'Trong scanner chuyển sang Mã của tôi; S09 cũng có đường riêng tới V05/V07 và E06/E07 theo tài sản sở hữu. Mã hết hiệu lực hiện lý do và đường khôi phục, không thay mã bằng QR loại khác.'},
]
export const dataObjects = [
  {name:'Employee identity',owner:'Nguồn nhân sự / IAM',rule:'Tư cách và trạng thái được xác minh; không phải cấp bậc thành viên.'},
  {name:'Membership / qualification',owner:'Chính sách hội viên',rule:'Hạng, kỳ xét và điều kiện riêng; không suy từ XP hoặc VPoint.'},
  {name:'Offer → owned voucher → redemption',owner:'Voucher / merchant',rule:'Catalog, tài sản sở hữu và lần sử dụng là ba đối tượng riêng.'},
  {name:'Event → order → payment → ticket → check-in',owner:'Sự kiện / thanh toán / vận hành',rule:'Mỗi đối tượng có ID và state riêng; callback không tự cấp hai lần.'},
  {name:'Campaign → mission → verification → reward claim',owner:'Gamification',rule:'Action hoàn thành chưa đồng nghĩa reward đã cấp; claim chống trùng.'},
  {name:'QR payload / resolver',owner:'Hệ thống QR / nghiệp vụ đích',rule:'Có loại mã, định danh, hạn dùng và quyền. Quét không bằng tiêu voucher, check-in hoặc hoàn thành nhiệm vụ; xác thực lại ở dịch vụ đích.'},
  {name:'VPoint ledger',owner:'Hệ thống điểm',rule:'Có credit/earn, hold/debit/release/refund, expiry/reversal/thu hồi có lý do và cùng reference về claim/order; không ngầm quy đổi sang tiền.'},
]
export const allFlows = [...modules.flatMap(m => m.flows), ...qrFlows]
export const allScreens = [...modules.flatMap(m => m.groups.flatMap(g => g.screens)), ...sharedScreens]
