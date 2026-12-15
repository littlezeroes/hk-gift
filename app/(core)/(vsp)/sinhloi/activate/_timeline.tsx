/* user 2026-11-27 "không thấy gì, cho màu xanh dương chữ trắng": ô ngày nền bg-info, chữ text-white (trước đây brand tối trên tối).
   Sheet slot — px 22 py 16 · copy (Body/M) gap 24 · timeline 369.5 × 88 centred (Figma 40027140:64597) */
export function PayoutTimeline({ className = "-mx-[var(--vp-space-stack-lg)]" }: { className?: string }) {
  const chip = "flex h-[30px] shrink-0 items-center justify-center rounded-8 px-[var(--vp-space-surface-block-inset)] font-title text-[12px] font-semibold leading-[20px] text-white"
  const dots = "h-[2px] bg-[repeating-linear-gradient(90deg,var(--foreground-brand)_0_2px,transparent_2px_3.5px)]"
  return (
    <div className={`${className} flex flex-col items-center gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-card-padding)]`}>
      <p className="w-full font-body text-[16px] leading-[24px] text-foreground">
        Lợi nhuận được chi trả trong vòng <span className="font-semibold">5 ngày làm việc đầu tiên</span> của tháng tiếp theo (không bao gồm Thứ Bảy, Chủ Nhật, ngày lễ, Tết theo quy định của pháp luật).
      </p>
      {/* user 02/12 "bug": ô 04/04 lòi ra ngoài khung chấm (vị trí tuyệt đối, chip rộng hơn Figma). Dựng lại bằng flex: chip nằm trong khung, khung tự ôm. */}
      <div className="flex w-full max-w-[369.5px] items-start">
        <div className={`${dots} mt-[17.5px] w-[12px] shrink-0`} />
        <div className="flex shrink-0 flex-col items-center">
          <div className="flex h-[37px] w-[213px] items-center justify-between rounded-12 border-2 border-dotted border-foreground-brand px-[2px]">
            <span className={`${chip} bg-info`}>05/03</span>
            <span className="font-caption text-[12px] font-semibold leading-[20px] text-foreground-brand">1 tháng</span>
            <span className={`${chip} bg-info`}>04/04</span>
          </div>
          <div className="h-[31px] w-[0.8px] bg-border-bold" />
          <span className="text-center font-body text-[14px] leading-[20px] text-foreground">Chu kỳ tính<br />lợi nhuận</span>{/* user 02/12 "cái text kia cũng xuống hàng": 2 nhãn cùng 2 dòng */}
        </div>
        <div className={`${dots} mt-[17.5px] min-w-[8px] flex-1`} />
        <div className="flex shrink-0 flex-col items-center">
          <div className="flex h-[37px] items-center"><span className={`${chip} bg-foreground-success`}>05/04-10/04</span></div>
          <div className="h-[31px] w-[0.8px] bg-border-bold" />
          {/* user 02/12 "bị dính sát padding": nhãn tràn ra lề phải (w-0 căn giữa thò ra ngoài) → gói trong bề ngang cột, xuống 2 dòng căn giữa */}<span className="w-0 min-w-full text-balance text-center font-body text-[14px] leading-[20px] text-foreground">Ngày nhận lợi nhuận</span>
        </div>
        <div className={`${dots} mt-[17.5px] w-[12px] shrink-0`} />
      </div>
    </div>
  )
}
