/* Single source for the VinClub Tiện ích wallet values (sample data), shared by the app and the wallet iteration page.
   Money transactions come from @vinpay/lib/wallet-history (the shared VinPay ledger). */
import {VPOINT_AVAILABLE,VPOINT_LEDGER} from "@core-app/(vsp)/core-wallet/vpoint/_data";
export const WALLET_BALANCE=2328000;
export const EARN_BALANCE=12500000;
export const EARN_RATE="5,75%/năm";
export const VPOINT_BALANCE=VPOINT_AVAILABLE;
/* VPoint rows = the VPoint ledger used by the Tiện ích › VPoint flows (/core-wallet/vpoint), so both histories match.
   verb is the title without " VPoint" (Tích · Nạp · Tiêu · Chuyển · Nhận · Hoàn). */
export const VPOINT_HISTORY = VPOINT_LEDGER.map(t => ({ id: t.id, verb: t.title.replace(/ VPoint$/, ""), amount: t.amount, item: t.party, time: `${t.time} · ${t.date}`, status: t.status }))
