# Raw UI 9

- app/(vinpay)/ui-templates/sumeria/vsp/wallet-deck.tsx:126 — carousel thẻ ví — Tab chỉ nhận nhãn văn bản, không hỗ trợ thẻ tương tác vuốt và chuyển cảnh FLIP.
- app/(vinpay)/ui-templates/sumeria/vsp/wallet-deck.tsx:132 — hình heo và đồng xu chuyển động — artwork xếp lớp và animation; ImageFrame không hỗ trợ các lớp này.
- app/(vinpay)/ui-templates/sumeria/vsp/leather-wallet.tsx:266 — hình túi ví và lớp kính — hình trang trí với mask và clip path động, không có component phù hợp.
- app/(vinpay)/ui-templates/sumeria/vsp/history-item.tsx:16 — logo VPoint cạnh số tiền — ImageFrame có phần tử gốc div, không phù hợp với suffix dạng span của ItemListItem.
