/* Payment room · screen/state catalog. GENERATED snapshot of the Design Engine catalog
   (Design Engine/Canva/public/catalog: draft-deposit ND · draft-transfer CD · draft-scanqr QD · draft-shared DC).
   Groups = catalog screens, states keep the catalog url (the real prototype screen). Regenerate if the catalog changes. */
export type PayState={key:string;title:string;url:string};
export type PayGroup={id:string;code:string;title:string;states:PayState[]};
export type FeatureId="nap"|"rut"|"chuyen"|"qr";
export type PayFeature={id:FeatureId;label:string;default:string;groups:PayGroup[]};
export const FEATURES:PayFeature[]=[
 {
  "id": "nap",
  "label": "Nạp tiền",
  "default": "deposit-ready",
  "groups": [
   {
    "id": "ND:amount",
    "code": "ND",
    "title": "Nạp / Rút",
    "states": [
     {
      "key": "deposit-empty",
      "title": "Nạp: chưa nhập tiền, CTA disabled",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-ready",
      "title": "Nạp: đã nhập tiền, miễn phí giao dịch",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-fido",
      "title": "Nạp: Face ID trên màn số tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-min",
      "title": "Dưới hạn mức tối thiểu (10.000đ)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S13&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-max-txn",
      "title": "Vượt hạn mức tối đa mỗi giao dịch",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S14&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-max-daily",
      "title": "Vượt hạn mức tối đa mỗi ngày",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S15&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-max-monthly",
      "title": "Vượt hạn mức tối đa mỗi tháng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S16&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-source-error",
      "title": "Nạp: nguồn tiền lỗi / ngân hàng không khả dụng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S17&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "sotp-activate",
      "title": "Chưa kích hoạt Smart OTP: giới thiệu + Kích hoạt ngay",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-sotp-inactive",
      "title": "Nạp: thiết bị chưa kích hoạt Smart OTP",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S02&hostCanvas=sumeria&canvas=host&sotp=inactive"
     },
     {
      "key": "deposit-no-linked",
      "title": "Nạp: chưa liên kết ngân hàng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S24&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "deposit-level-1",
      "title": "deposit: Chưa eKYC",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S02&hostCanvas=sumeria&canvas=host&customerLevel=1"
     },
     {
      "key": "deposit-level-2",
      "title": "deposit: Cần liên kết ngân hàng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S02&hostCanvas=sumeria&canvas=host&customerLevel=2"
     }
    ]
   },
   {
    "id": "ND:bank-otp",
    "code": "ND",
    "title": "Nhập mã OTP ngân hàng",
    "states": [
     {
      "key": "otp-empty",
      "title": "Chưa nhập OTP",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "otp-partial",
      "title": "Đang nhập một phần",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "otp-expired",
      "title": "OTP hết hiệu lực (màn mờ)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "otp-error-filled",
      "title": "Sai OTP, còn hiện dãy số + báo số lần còn lại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "otp-error-cleared",
      "title": "Sai OTP, tự động clear các ô",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "otp-8-digits",
      "title": "Biến thể OTP > 6 ký tự (8 số)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S18&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "otp-8-digits-error",
      "title": "OTP 8 số – nhập sai",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S19&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "otp-exit-dialog",
      "title": "Dialog 'Chưa hoàn tất nạp tiền' khi Back (Thoát / Tiếp tục)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S20&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "ND:bank-app-handoff",
    "code": "ND",
    "title": "Chờ xác thực trên app ngân hàng",
    "states": [
     {
      "key": "handoff-countdown",
      "title": "Vui lòng mở app (Tên Ngân Hàng) + countdown",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F02&state=F02-S04&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "ND:bank-code",
    "code": "ND",
    "title": "Lấy mã từ ngân hàng",
    "states": [
     {
      "key": "code-guide",
      "title": "Xác thực OTP: bước 1 mở app, bước 2 nhập mã 8 số",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F03&state=F03-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "code-countdown-sheet",
      "title": "Sheet 'Chuyển sang ứng dụng … để lấy mã' (3s)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F03&state=F03-S04&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "ND:bank-code-input",
    "code": "ND",
    "title": "Nhập mã xác thực",
    "states": [
     {
      "key": "code-autofill",
      "title": "Auto-fill mã, hiện CTA Tiếp tục",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F03&state=F03-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "code-manual-partial",
      "title": "Nhập mã thủ công chưa đủ 8 số",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F03&state=F03-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "code-paste",
      "title": "Icon Dán hiện/ẩn tuỳ bank",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F03&state=F03-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "code-error-filled",
      "title": "Mã sai, còn hiện dãy số + báo lỗi",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F03&state=F03-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "code-error-cleared",
      "title": "Mã sai, tự động clear textfield",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F03&state=F03-S09&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "ND:bank-code-guide",
    "code": "ND",
    "title": "Hướng dẫn xác thực",
    "states": [
     {
      "key": "code-guide-webview",
      "title": "Xem hướng dẫn lấy mã (webview)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F03&state=F03-S12&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:auth",
    "code": "DC",
    "title": "Xác thực giao dịch",
    "states": [
     {
      "key": "biometric-retry",
      "title": "Face Not Recognized – Try Face ID Again",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "biometric-failed",
      "title": "Sai lần 2 – Cancel, chuyển Nhập mã PIN",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-fido",
      "title": "≤10tr: Face ID/Touch ID trên màn số tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S01&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:sotp",
    "code": "DC",
    "title": "Mã Smart OTP",
    "states": [
     {
      "key": "smart-otp",
      "title": "Mã Smart OTP của bạn (tự điền) + Xác thực",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-sotp-states",
      "title": "Smart OTP: đang lấy / làm mới / lỗi / hết hạn",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S08&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:face",
    "code": "DC",
    "title": "Xác thực khuôn mặt",
    "states": [
     {
      "key": "auth-face-start",
      "title": ">10tr: xác thực khuôn mặt",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-face-scanning",
      "title": "Đang nhận diện khuôn mặt",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S04&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:result",
    "code": "DC",
    "title": "Kết quả giao dịch",
    "states": [
     {
      "key": "result-nap-tien-success",
      "title": "Nạp tiền vào ví – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-nap-tien-pending",
      "title": "Nạp tiền vào ví – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-nap-tien-failed",
      "title": "Nạp tiền vào ví – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S06&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:detail",
    "code": "DC",
    "title": "Chi tiết giao dịch",
    "states": [
     {
      "key": "detail-nap-tien-success",
      "title": "Nạp tiền vào ví – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-nap-tien-pending",
      "title": "Nạp tiền vào ví – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-nap-tien-failed",
      "title": "Nạp tiền vào ví – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S10&hostCanvas=sumeria&canvas=host"
     }
    ]
   }
  ]
 },
 {
  "id": "rut",
  "label": "Rút tiền",
  "default": "withdraw-ready",
  "groups": [
   {
    "id": "ND:amount",
    "code": "ND",
    "title": "Nạp / Rút",
    "states": [
     {
      "key": "withdraw-empty",
      "title": "Rút: chưa nhập tiền, CTA Tiếp tục disabled",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-ready",
      "title": "Rút: đã nhập tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-bank-only",
      "title": "Rút: chỉ có nguồn ngân hàng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-min",
      "title": "Rút: dưới hạn mức tối thiểu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-max-txn",
      "title": "Rút: vượt hạn mức mỗi giao dịch",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-max-daily",
      "title": "Rút: vượt hạn mức mỗi ngày",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-max-monthly",
      "title": "Rút: vượt hạn mức mỗi tháng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-insufficient",
      "title": "Rút: số tiền lớn hơn số dư ví (không đủ số dư)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S12&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-account-list",
      "title": "Danh sách ngân hàng + Thêm ngân hàng liên kết",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-no-linked-account",
      "title": "Rút: chưa có tài khoản ngân hàng liên kết",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S13&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-confirm-default",
      "title": "Xác nhận giao dịch rút",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-fido",
      "title": "Rút: Face ID trên sheet xác nhận",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S14&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-fido-retry",
      "title": "Rút: Face ID sai lần 1",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S15&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-fido-failed",
      "title": "Rút: Face ID sai lần 2 → PIN",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S16&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-sotp-inactive",
      "title": "Rút: thiết bị chưa kích hoạt Smart OTP",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S02&hostCanvas=sumeria&canvas=host&sotp=inactive"
     },
     {
      "key": "withdraw-level-1",
      "title": "withdraw: Chưa eKYC",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S02&hostCanvas=sumeria&canvas=host&customerLevel=1"
     },
     {
      "key": "withdraw-level-2",
      "title": "withdraw: Cần liên kết ngân hàng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F05&state=F05-S02&hostCanvas=sumeria&canvas=host&customerLevel=2"
     }
    ]
   },
   {
    "id": "DC:auth",
    "code": "DC",
    "title": "Xác thực giao dịch",
    "states": [
     {
      "key": "biometric-retry",
      "title": "Face Not Recognized – Try Face ID Again",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "biometric-failed",
      "title": "Sai lần 2 – Cancel, chuyển Nhập mã PIN",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-fido",
      "title": "≤10tr: Face ID/Touch ID trên màn số tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S01&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:sotp",
    "code": "DC",
    "title": "Mã Smart OTP",
    "states": [
     {
      "key": "smart-otp",
      "title": "Mã Smart OTP của bạn (tự điền) + Xác thực",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-sotp-states",
      "title": "Smart OTP: đang lấy / làm mới / lỗi / hết hạn",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S08&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:face",
    "code": "DC",
    "title": "Xác thực khuôn mặt",
    "states": [
     {
      "key": "auth-face-start",
      "title": ">10tr: xác thực khuôn mặt",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-face-scanning",
      "title": "Đang nhận diện khuôn mặt",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S04&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:result",
    "code": "DC",
    "title": "Kết quả giao dịch",
    "states": [
     {
      "key": "withdraw-success",
      "title": "Rút tiền thành công (chỉ CTA Đóng)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-pending",
      "title": "Rút tiền đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-failed",
      "title": "Rút tiền thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S03&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:detail",
    "code": "DC",
    "title": "Chi tiết giao dịch",
    "states": [
     {
      "key": "withdraw-detail-success",
      "title": "Chi tiết rút – thành công (-số tiền)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-detail-pending",
      "title": "Chi tiết rút – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "withdraw-detail-failed",
      "title": "Chi tiết rút – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S03&hostCanvas=sumeria&canvas=host"
     }
    ]
   }
  ]
 },
 {
  "id": "chuyen",
  "label": "Chuyển tiền",
  "default": "amount-ready-wallet",
  "groups": [
   {
    "id": "CD:amount",
    "code": "CD",
    "title": "Nhập số tiền",
    "states": [
     {
      "key": "amount-empty-wallet",
      "title": "Ví: chưa nhập số tiền",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount"
     },
     {
      "key": "amount-ready-wallet",
      "title": "Ví: đã nhập tiền, miễn phí",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-ready"
     },
     {
      "key": "amount-empty-bank",
      "title": "Ngân hàng: chưa nhập số tiền",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-bank-empty"
     },
     {
      "key": "amount-ready-bank-free",
      "title": "Ngân hàng: đã nhập tiền, KHÔNG phí",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-bank-free"
     },
     {
      "key": "amount-ready-bank-fee",
      "title": "Ngân hàng: đã nhập tiền, CÓ phí",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-bank"
     },
     {
      "key": "amount-fee-loading",
      "title": "Đang tải phí",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-loading"
     },
     {
      "key": "amount-min",
      "title": "Ví: dưới hạn mức tối thiểu (inline đỏ, CTA tắt)",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-min"
     },
     {
      "key": "amount-max",
      "title": "Ví: vượt hạn mức tối đa/giao dịch",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-max"
     },
     {
      "key": "amount-daily",
      "title": "Ví: vượt hạn mức trong ngày (dialog)",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-day"
     },
     {
      "key": "amount-monthly",
      "title": "Ví: vượt hạn mức trong tháng (dialog)",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-month"
     },
     {
      "key": "amount-ineligible",
      "title": "Ví người nhận không đủ điều kiện (Lỗi khác)",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-ineligible"
     },
     {
      "key": "amount-insufficient",
      "title": "Ví: số dư V-Smart không đủ (Nạp thêm / Quay lại)",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-insufficient"
     },
     {
      "key": "amount-bank-min",
      "title": "Ngân hàng: dưới hạn mức tối thiểu",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-bank-min"
     },
     {
      "key": "amount-bank-max",
      "title": "Ngân hàng: vượt hạn mức tối đa",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-bank-max"
     },
     {
      "key": "amount-bank-daily",
      "title": "Ngân hàng: vượt hạn mức ngày",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-bank-monthly",
      "title": "Ngân hàng: vượt hạn mức tháng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S13&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-bank-other-error",
      "title": "Ngân hàng: lỗi khác (người nhận không đủ điều kiện)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S14&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-bank-insufficient",
      "title": "Ngân hàng: số dư không đủ",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=amount-bank-insufficient"
     }
    ]
   },
   {
    "id": "CD:transfer-hub",
    "code": "CD",
    "title": "Chuyển tiền đến",
    "states": [
     {
      "key": "hub-recent-problem",
      "title": "Tab Giao dịch gần đây (có ghi chú vấn đề)",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=recent"
     }
    ]
   },
   {
    "id": "CD:contacts-permission",
    "code": "CD",
    "title": "Quyền danh bạ (phủ trên Người nhận)",
    "states": [
     {
      "key": "permission-ios-system",
      "title": "Hộp thoại iOS xin truy cập danh bạ (Từ chối / Tiếp tục)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-ios-share",
      "title": "iOS 18: chia sẻ các liên hệ như thế nào? (Chọn các liên hệ / Chia sẻ tất cả)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S04&step=ios-share&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-android-system",
      "title": "Android: hộp thoại hệ thống Allow / Don't allow",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-limited-picker",
      "title": "iOS: chọn từng liên hệ để chia sẻ",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-limited-confirm",
      "title": "iOS: 'Cho phép truy cập vào 1 liên hệ?' (Cho phép liên hệ được chọn / Để sau)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S07&step=picker-confirm&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-denied-explain",
      "title": "Dialog yêu cầu cấp lại quyền (Hủy / Mở cài đặt)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-denied-explain-android",
      "title": "Android: dialog yêu cầu cấp lại quyền (không hình)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S10&os=android&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-settings",
      "title": "Cài đặt iOS › V-Smart Pay (Danh bạ: Không có)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S15&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-settings-contacts",
      "title": "Cài đặt iOS › Danh bạ: Không có / Truy cập giới hạn / Truy cập đầy đủ",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S16&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-limited-list",
      "title": "Quyền giới hạn: Danh bạ chỉ liên hệ đã chọn + banner 'Cho phép truy cập danh bạ'",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-limited-later",
      "title": "Để sau / Chọn liên hệ vào lúc khác: Danh bạ rỗng + banner 'Cho phép truy cập danh bạ'",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S08&contacts=later&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-denied-banner",
      "title": "Từ chối / Bỏ qua: Người nhận + banner 'Đồng bộ danh bạ điện thoại'",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S09&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "CD:wallet-recipient",
    "code": "CD",
    "title": "Người nhận VinPay",
    "states": [
     {
      "key": "recipient-synced-contacts",
      "title": "Sau cấp quyền: gần đây + Danh bạ A–Z",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-second-time",
      "title": "Lần 2: ô tìm tự focus, bàn phím mở, ô trống",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-search-loading",
      "title": "Đang tìm 'an', skeleton",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-search-number-result",
      "title": "Tìm theo số, có 1 kết quả",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-contacts-empty",
      "title": "Danh bạ không có ai dùng V-Smart",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S14&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-sync-error",
      "title": "Danh bạ lỗi đồng bộ, nút Thử lại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S13&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-recent-default",
      "title": "Mặc định tối đa 4 người nhận gần đây",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-recent-expanded",
      "title": "Xem thêm: tối đa 10 người nhận gần đây",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-no-recent",
      "title": "Không có người nhận gần đây",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-paste",
      "title": "Focus ô tìm + Dán thay giá trị đang có",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-search-name-result",
      "title": "Tìm theo tên, chỉ người dùng VSP",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-search-empty",
      "title": "Không tìm thấy người nhận",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "recipient-scroll-sticky",
      "title": "Cuộn: header tìm kiếm dính trên",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F06&state=F06-S18&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-explain",
      "title": "Giải thích đồng bộ danh bạ (Bỏ qua / Tiếp tục)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-syncing",
      "title": "Đang đồng bộ danh bạ (spinner)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "permission-sync-failed-dialog",
      "title": "Dialog 'Chưa thể đồng bộ danh bạ' (Để sau / Thử lại)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F08&state=F08-S12&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "CD:invite",
    "code": "CD",
    "title": "Mời bạn bè (trên màn Người nhận)",
    "states": [
     {
      "key": "invite-list",
      "title": "Danh bạ có người chưa dùng V-Smart (nút Mời)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F09&state=F09-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "invite-share",
      "title": "Share sheet hệ thống mời bạn",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F09&state=F09-S02&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "CD:bank-picker",
    "code": "CD",
    "title": "Chọn ngân hàng",
    "states": [
     {
      "key": "bank-list",
      "title": "Danh sách ngân hàng",
      "url": "/core-wallet/transfer?embedded=1&fit=viewport&state=banks"
     },
     {
      "key": "bank-search-loading",
      "title": "Tìm ngân hàng: skeleton",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "bank-search-result",
      "title": "Tìm ngân hàng có kết quả",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "bank-search-empty",
      "title": "Không tìm thấy ngân hàng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S03&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "CD:bank-account",
    "code": "CD",
    "title": "Thông tin người nhận · nhập số tài khoản",
    "states": [
     {
      "key": "account-empty",
      "title": "Chưa nhập số tài khoản, bàn phím số",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "account-valid",
      "title": "Có tên người nhận, Tiếp tục",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S06&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "CD:recipient-info",
    "code": "CD",
    "title": "Thông tin người nhận",
    "states": [
     {
      "key": "account-invalid",
      "title": "Số tài khoản không hợp lệ",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "account-save",
      "title": "Bật Lưu thông tin người nhận",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F07&state=F07-S07&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:amount-shared",
    "code": "DC",
    "title": "Sheet dùng chung của màn số tiền (nguồn tiền · nội dung)",
    "states": [
     {
      "key": "amount-source-sheet",
      "title": "Sheet chọn nguồn thanh toán (Xem tất cả)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F19&state=F19-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-note-edit",
      "title": "Sheet sửa ghi chú",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-note-required",
      "title": "Ghi chú trống bị báo lỗi bắt buộc",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-note-bank",
      "title": "Ghi chú chuyển ngân hàng: loại dấu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S08&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:auth",
    "code": "DC",
    "title": "Xác thực giao dịch",
    "states": [
     {
      "key": "biometric-retry",
      "title": "Face Not Recognized – Try Face ID Again",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "biometric-failed",
      "title": "Sai lần 2 – Cancel, chuyển Nhập mã PIN",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-fido",
      "title": "≤10tr: Face ID/Touch ID trên màn số tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S01&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:sotp",
    "code": "DC",
    "title": "Mã Smart OTP",
    "states": [
     {
      "key": "smart-otp",
      "title": "Mã Smart OTP của bạn (tự điền) + Xác thực",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-sotp-states",
      "title": "Smart OTP: đang lấy / làm mới / lỗi / hết hạn",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S08&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:face",
    "code": "DC",
    "title": "Xác thực khuôn mặt",
    "states": [
     {
      "key": "auth-face-start",
      "title": ">10tr: xác thực khuôn mặt",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-face-scanning",
      "title": "Đang nhận diện khuôn mặt",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S04&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:result",
    "code": "DC",
    "title": "Kết quả giao dịch",
    "states": [
     {
      "key": "result-p2p-success",
      "title": "Chuyển tiền P2P – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-p2p-pending",
      "title": "Chuyển tiền P2P – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-p2p-failed",
      "title": "Chuyển tiền P2P – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-vi-ngan-hang-success",
      "title": "Chuyển tiền ví & ngân hàng khác – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-vi-ngan-hang-pending",
      "title": "Chuyển tiền ví & ngân hàng khác – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-vi-ngan-hang-failed",
      "title": "Chuyển tiền ví & ngân hàng khác – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S12&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:detail",
    "code": "DC",
    "title": "Chi tiết giao dịch",
    "states": [
     {
      "key": "detail-p2p-success",
      "title": "Chuyển tiền P2P – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-p2p-pending",
      "title": "Chuyển tiền P2P – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S12&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-p2p-failed",
      "title": "Chuyển tiền P2P – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S13&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-vi-ngan-hang-success",
      "title": "Chuyển tiền ví & ngân hàng khác – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S14&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-vi-ngan-hang-pending",
      "title": "Chuyển tiền ví & ngân hàng khác – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S15&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-vi-ngan-hang-failed",
      "title": "Chuyển tiền ví & ngân hàng khác – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S16&hostCanvas=sumeria&canvas=host"
     }
    ]
   }
  ]
 },
 {
  "id": "qr",
  "label": "Scan QR",
  "default": "open-free",
  "groups": [
   {
    "id": "QD:amount",
    "code": "QD",
    "title": "Nhập số tiền / Thanh toán",
    "states": [
     {
      "key": "open-empty",
      "title": "QR không số tiền: chưa nhập",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-loading",
      "title": "Skeleton kiểm tra phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-free",
      "title": "Đã nhập, miễn phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-fee",
      "title": "Đã nhập, có phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-min",
      "title": "Dưới hạn mức tối thiểu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-max",
      "title": "Vượt hạn mức tối đa",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-day",
      "title": "Dialog vượt hạn mức ngày",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-month",
      "title": "Dialog vượt hạn mức tháng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-ineligible",
      "title": "Dialog ví nhận không đáp ứng điều kiện",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "open-insufficient",
      "title": "QR không số tiền: không đủ số dư",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F12&state=F12-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-wallet",
      "title": "QR có số tiền: người nhận ví, có nội dung",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-bank",
      "title": "QR có số tiền: người nhận ngân hàng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-fee",
      "title": "QR có số tiền: có phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-auto-bank",
      "title": "Tự chọn ngân hàng giao dịch gần nhất",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-insufficient",
      "title": "Không đủ số dư, CTA disabled",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-min",
      "title": "Dưới hạn mức tối thiểu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-max",
      "title": "Vượt hạn mức tối đa",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-day",
      "title": "Dialog vượt hạn mức ngày",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-month",
      "title": "Dialog vượt hạn mức tháng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "fixed-ineligible",
      "title": "Dialog ví nhận không đủ điều kiện",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F11&state=F11-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-open-empty",
      "title": "VNPAY Type 1 QR không số tiền: chưa nhập (0đ)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-day",
      "title": "VNPAY Type 1: dialog vượt hạn mức ngày",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-month",
      "title": "VNPAY Type 1: dialog vượt hạn mức tháng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-insufficient",
      "title": "VNPAY Type 1: số dư không đủ",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn4-fixed-free",
      "title": "VNPAY Type 4: không phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F16&state=F16-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn4-fixed-fee",
      "title": "VNPAY Type 4: có phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F16&state=F16-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn4-open",
      "title": "VNPAY Type 4: biến thể nhập số tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F16&state=F16-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-empty",
      "title": "VietQR: mặc định, chưa nhập",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-free",
      "title": "VietQR: miễn phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-fee",
      "title": "VietQR: có phí (phí thu hộ đối tác)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-fee-sheet",
      "title": "VietQR: sheet chi tiết phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-fixed-note",
      "title": "VietQR: QR có số tiền, trả về ghi chú",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global",
      "title": "VietQR Pay global: chọn LAK/VND",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-compact",
      "title": "VietQR Pay global: biến thể 2",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-fixed-fee",
      "title": "VietQR global: QR có số tiền LAK, có phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-fixed-free",
      "title": "VietQR global: QR có số tiền LAK, miễn phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S12&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-min",
      "title": "VietQR global: nhập LAK dưới hạn mức tối thiểu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S13&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-max",
      "title": "VietQR global: nhập LAK vượt hạn mức tối đa",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S14&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-fixed-min",
      "title": "VietQR global: QR có số tiền LAK dưới tối thiểu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S15&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-fixed-max",
      "title": "VietQR global: QR có số tiền LAK vượt tối đa",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S16&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-fixed-insufficient",
      "title": "VietQR global: QR có số tiền LAK, không đủ số dư",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S17&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-global-insufficient",
      "title": "VietQR global: nhập LAK, không đủ số dư",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S18&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-ineligible",
      "title": "VNPAY Type 1: ví nhận không đủ điều kiện",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-day",
      "title": "VietQR: dialog vượt hạn mức ngày",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-month",
      "title": "VietQR: dialog vượt hạn mức tháng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vq-ineligible",
      "title": "VietQR: ví nhận không đủ điều kiện",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F17&state=F17-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "src-expanded",
      "title": "Sheet mở rộng Earn/Pay Later, thiếu số dư",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F19&state=F19-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "note-empty",
      "title": "Nội dung trống",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "note-long-typing",
      "title": "Nội dung dài đang nhập",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "note-limit",
      "title": "Đạt giới hạn ký tự, ngừng nhập",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "note-long-outfocus",
      "title": "Nội dung dài sau outfocus, rút gọn",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "note-default-fixed",
      "title": "QR có số tiền chưa có nội dung: default",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-open-loading",
      "title": "VNPAY Type 1: Đang kiểm tra phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-open-free",
      "title": "VNPAY Type 1: Đã nhập, miễn phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-open-fee",
      "title": "VNPAY Type 1: Đã nhập, có phí",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S12&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-min",
      "title": "VNPAY Type 1: Dưới hạn mức tối thiểu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S13&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vn1-max",
      "title": "VNPAY Type 1: Vượt hạn mức tối đa",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S14&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "QD:scanner",
    "code": "QD",
    "title": "Quét QR",
    "states": [
     {
      "key": "scan-default",
      "title": "Chờ quét + Tải ảnh QR",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-permission-prompt",
      "title": "Popup hệ thống xin quyền máy ảnh",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S25&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-permission",
      "title": "Chưa cấp quyền camera",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-unavailable",
      "title": "Không quét được mã QR (dịch vụ gián đoạn)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-invalid",
      "title": "Mã QR không hợp lệ",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-invalid-recipient",
      "title": "Mã QR không hợp lệ · người nhận chưa nhận tiền qua ví",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S24&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-offline",
      "title": "Không có kết nối",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-no-code",
      "title": "Không tìm thấy mã QR trong ảnh",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-recipient-error",
      "title": "Người nhận chưa thể nhận tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-blurred",
      "title": "Ảnh mờ hoặc nghiêng",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-multiple",
      "title": "Nhiều mã QR",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "scan-unsupported",
      "title": "Mã QR chưa được hỗ trợ",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vnpay-paid-open",
      "title": "VNPAY: Mã QR đã được thanh toán (QR không số tiền)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F15&state=F15-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vnpay-expired",
      "title": "VNPAY Type 4: Mã QR đã hết hạn (dialog trên máy quét F10)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F16&state=F16-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "vietqr-countries",
      "title": "VietQR global: Quốc gia hỗ trợ",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S12&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "QD:receive-code",
    "code": "QD",
    "title": "Mã nhận tiền",
    "states": [
     {
      "key": "rc-plain",
      "title": "QR chưa gắn số tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-add-empty",
      "title": "Thêm số tiền: chưa nhập",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-add-min",
      "title": "Thêm số tiền: dưới tối thiểu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-add-max",
      "title": "Thêm số tiền: vượt tối đa",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-add-ready",
      "title": "Thêm số tiền: đã nhập",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-note-focus",
      "title": "Ghi chú đang nhập",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S08&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-note-filled",
      "title": "Ghi chú đã nhập",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S09&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-amount",
      "title": "QR có số tiền và ghi chú",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-masked",
      "title": "Số điện thoại được che",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-saved",
      "title": "Lưu ảnh thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S10&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-save-error",
      "title": "Lưu ảnh: chưa có quyền thư viện ảnh (dialog Mở Cài đặt / Đóng)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S11&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-export",
      "title": "Ảnh xuất có SĐT che",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S12&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "rc-share",
      "title": "Share sheet hệ điều hành",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F13&state=F13-S13&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "QD:payment-code",
    "code": "QD",
    "title": "Mã thanh toán",
    "states": [
     {
      "key": "pc-loading",
      "title": "Đang tạo mã",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F14&state=F14-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "pc-error",
      "title": "Tạo mã lỗi, nút tạo lại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F14&state=F14-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "pc-ready",
      "title": "Mã sẵn sàng, đếm ngược 50s",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F14&state=F14-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "pc-qr",
      "title": "Xem mã QR",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F14&state=F14-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "pc-barcode",
      "title": "Xem barcode",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F14&state=F14-S07&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "pc-screenshot",
      "title": "Chi tiết mã QR: nhãn cảnh báo, chụp màn hình bị chặn (không dialog)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F14&state=F14-S08&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:amount-shared",
    "code": "DC",
    "title": "Sheet dùng chung của màn số tiền (nguồn tiền · nội dung)",
    "states": [
     {
      "key": "amount-source-sheet",
      "title": "Sheet chọn nguồn thanh toán (Xem tất cả)",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F19&state=F19-S01&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-note-edit",
      "title": "Sheet sửa ghi chú",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S03&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-note-required",
      "title": "Ghi chú trống bị báo lỗi bắt buộc",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "amount-note-bank",
      "title": "Ghi chú chuyển ngân hàng: loại dấu",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F18&state=F18-S08&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:auth",
    "code": "DC",
    "title": "Xác thực giao dịch",
    "states": [
     {
      "key": "biometric-retry",
      "title": "Face Not Recognized – Try Face ID Again",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S04&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "biometric-failed",
      "title": "Sai lần 2 – Cancel, chuyển Nhập mã PIN",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S05&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-fido",
      "title": "≤10tr: Face ID/Touch ID trên màn số tiền",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S01&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:sotp",
    "code": "DC",
    "title": "Mã Smart OTP",
    "states": [
     {
      "key": "smart-otp",
      "title": "Mã Smart OTP của bạn (tự điền) + Xác thực",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S06&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-sotp-states",
      "title": "Smart OTP: đang lấy / làm mới / lỗi / hết hạn",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S08&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:face",
    "code": "DC",
    "title": "Xác thực khuôn mặt",
    "states": [
     {
      "key": "auth-face-start",
      "title": ">10tr: xác thực khuôn mặt",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S02&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "auth-face-scanning",
      "title": "Đang nhận diện khuôn mặt",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F25&state=F25-S04&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:result",
    "code": "DC",
    "title": "Kết quả giao dịch",
    "states": [
     {
      "key": "result-quet-qr-success",
      "title": "Quét QR – Thanh toán – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S25&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-quet-qr-pending",
      "title": "Quét QR – Thanh toán – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S26&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-quet-qr-failed",
      "title": "Quét QR – Thanh toán – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S27&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-qr-vnpay-success",
      "title": "Quét QR VNPAY – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S28&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-qr-vnpay-pending",
      "title": "Quét QR VNPAY – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S29&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-qr-vnpay-failed",
      "title": "Quét QR VNPAY – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S30&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-vietqr-global-success",
      "title": "VietQR global (quy đổi) – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S31&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-vietqr-global-pending",
      "title": "VietQR global (quy đổi) – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S32&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "result-vietqr-global-failed",
      "title": "VietQR global (quy đổi) – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F20&state=F20-S33&hostCanvas=sumeria&canvas=host"
     }
    ]
   },
   {
    "id": "DC:detail",
    "code": "DC",
    "title": "Chi tiết giao dịch",
    "states": [
     {
      "key": "detail-quet-qr-success",
      "title": "Quét QR – Thanh toán – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S51&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-quet-qr-pending",
      "title": "Quét QR – Thanh toán – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S52&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-quet-qr-failed",
      "title": "Quét QR – Thanh toán – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S53&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-qr-vnpay-success",
      "title": "Quét QR VNPAY – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S54&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-qr-vnpay-pending",
      "title": "Quét QR VNPAY – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S55&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-qr-vnpay-failed",
      "title": "Quét QR VNPAY – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S56&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-vietqr-global-success",
      "title": "VietQR global (quy đổi) – thành công",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S57&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-vietqr-global-pending",
      "title": "VietQR global (quy đổi) – đang xử lý",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S58&hostCanvas=sumeria&canvas=host"
     },
     {
      "key": "detail-vietqr-global-failed",
      "title": "VietQR global (quy đổi) – thất bại",
      "url": "/core-wallet/flows?embedded=1&fit=viewport&flow=F21&state=F21-S59&hostCanvas=sumeria&canvas=host"
     }
    ]
   }
  ]
 }
];
