import type {ButtonHTMLAttributes, HTMLAttributes} from 'react';
import './biometric-surface.css';

export type BiometricAlignmentState = 'searching' | 'holding' | 'done';

/**
 * Khung căn khuôn mặt (Huy 10/12 "lúc đặt mặt giữa mới ok", "animation xác thực khuôn mặt nào cháy hơn"):
 * searching = mặt lệch, vệt quét dọc + cung sáng chạy quanh viền; holding = mặt vào giữa, lưới điểm khuôn mặt hiện, vòng tiến trình chạy hết `holdMs`;
 * done = vòng đủ, ảnh phủ trắng mờ, dấu check vẽ ra. `aligned` (cũ) = holding. Giảm chuyển động: không quét, không xoay, vòng hiện đủ ngay.
 */
export function BiometricAlignmentFrame({photo, aligned, state, holdMs = 1600, style, ...props}: {photo: string; aligned?: boolean; state?: BiometricAlignmentState; holdMs?: number} & HTMLAttributes<HTMLDivElement>) {
  const phase = state ?? (aligned ? 'holding' : 'searching');
  return <div {...props} style={{...style, ['--screen-face-hold' as string]: `${holdMs}ms`}} data-slot="screen-face-alignment" data-state={phase} data-aligned={phase !== 'searching' || undefined}>
    <img src={photo} alt="" />
    {/* Huy 10/12 "lúc scan không có animation ở giữa và không có dấu check": chỉ ảnh + vòng tiến trình quanh khung; bỏ vạch quét, lưới chấm, sao chổi giữa mặt và dấu check. */}
    <span data-part="ring" aria-hidden="true" />
  </div>;
}

export function BiometricHud(props: HTMLAttributes<HTMLSpanElement>) {
  return <span {...props} data-slot="screen-biometric-hud" />;
}

export function BiometricPrompt(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} data-slot="screen-biometric-prompt" />;
}
