/* Tên sản phẩm theo brand (user 08/12 "GSM thì phải hiện GSM"; Huy 09/12 "GSM: VinPay Earn → V-Smart Earn, VinClub giữ").
 * Một nguồn duy nhất cho tên ví / tên Sinh lời: màn nào hiện tên sản phẩm thì lấy từ đây, không ghi cứng từng màn. */
import { useBrand } from "@core/components/providers/brand-provider"

export const walletName = (brand: string) => brand === "gsm" ? "V-Smart" : "VinPay"
export const earnName = (brand: string) => brand === "gsm" ? "Sinh lời" /* Huy 15/12 "V-Smart Earn -> Sinh lời" (nhắc 3 lần): GSM gọi tên sản phẩm là Sinh lời ở mọi màn */ : `${walletName(brand)} Earn`
export function useWalletName() { const [brand] = useBrand(); return walletName(brand) }
export function useEarnName() { const [brand] = useBrand(); return earnName(brand) }
/** Dữ liệu mẫu (nguồn tiền, bên gửi/nhận, lịch sử) giữ khoá "VinPay Earn"; đổi sang tên theo brand lúc hiển thị. */
/* PO 03/12 QD-qr-result-*, DC-*-quet-qr-success: dịch vụ "Thanh toán VinPay QR"; GSM ghi theo brand → "Thanh toán V-Smart QR" (Huy 10/12). */
export const brandText = (text: string, brand: string) => brand === "gsm" ? text.replaceAll("VinPay Earn", earnName(brand)).replaceAll("VinPay QR", `${walletName(brand)} QR`) : text
export function useBrandText() { const [brand] = useBrand(); return (text: string) => brandText(text, brand) }
/** Văn bản riêng của Sinh lời (hợp đồng, chính sách, lưu ý, bên gửi/nhận): GSM đổi mọi tên ví VinPay, kể cả VinPay Earn.
 *  Huy 10/12 "Sinh lời bug tùm lum": GSM còn "VinPay tôn trọng…", "tài khoản VinPay". Không dùng cho dữ liệu chung (LSGD, QR) — tên dịch vụ ở đó PO chốt riêng. */
export const brandWalletText = (text: string, brand: string) => brand === "gsm" ? brandText(text, brand).replaceAll("VinPay", walletName(brand)) : text
export function useBrandWalletText() { const [brand] = useBrand(); return (text: string) => brandWalletText(text, brand) }
