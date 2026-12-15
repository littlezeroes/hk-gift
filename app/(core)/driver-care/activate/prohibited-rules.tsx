"use client"


/* Các hành vi không được thực hiện: nội dung nguyên văn pháp lý V-Smart, không rút gọn.
 * user 10/12 "Hành vi không được thực hiện khi sử dụng V-Smart Pay thì để thành một cái box text nhỏ ở dưới màn kích hoạt thành công":
 * bỏ khỏi card hướng dẫn eKYC (card trở lại 3 bước QR · NFC · khuôn mặt), đặt thành ô chữ nhỏ cuối màn Kích hoạt thành công. */
export const PROHIBITED_TITLE='Hành vi không được thực hiện khi sử dụng V-Smart Pay'
export const PROHIBITED_RULES=[
 'Cung cấp không trung thực thông tin có liên quan đến việc sử dụng dịch vụ V-Smart.',
 'Mở hoặc duy trì V-Smart nặc danh, mạo danh; mua, bán, thuê, cho thuê, mượn, cho mượn V-Smart; lấy cắp, thông đồng để lấy cắp, mua, bán thông tin V-Smart.',
 'Sử dụng V-Smart, dịch vụ V-Smart cho bất kỳ mục đích hoặc liên quan đến bất kỳ hành động rửa tiền, giao dịch liên quan đến tiền ảo, tài trợ khủng bố, tài trợ phổ biến vũ khí hủy diệt hàng loạt, đánh bạc, tổ chức đánh bạc, gian lận, lừa đảo, kinh doanh trái pháp luật, thực hiện giao dịch khống, bất hợp pháp hoặc bị cấm và thực hiện các hành vi vi phạm pháp luật khác.',
 'Tiết lộ thông tin tài khoản ví điện tử cho người khác mà không có lý do chính đáng, hợp pháp.',
] as const

export function ProhibitedRulesBox(){
 /* Huy 10/12 "ko alignment": cùng khung với thẻ tiến trình phía trên (nền sub-primary, bo card-compact, padding card-padding) → mép trái dấu check = tiêu đề = số thứ tự;
    số thứ tự là cột riêng thẳng mép tiêu đề, nội dung dòng thụt đều sau cột số. */
 return <section data-prohibited-rules aria-labelledby="prohibited-rules-title" className="flex flex-col gap-[var(--vp-space-stack-sm)] rounded-[var(--vp-radius-card-compact)] bg-sub-primary p-[var(--vp-space-card-padding)]">
  <h2 id="prohibited-rules-title" className="vp-type-title-xs">{PROHIBITED_TITLE}</h2>
  <ol className="flex flex-col gap-[var(--vp-space-stack-xs)] vp-type-body-xs text-foreground-secondary">{PROHIBITED_RULES.map((rule,i)=><li key={rule} className="grid grid-cols-[var(--vp-space-stack-lg)_1fr]"><span aria-hidden="true">{i+1}.</span><span>{rule}</span></li>)}</ol>
 </section>
}
