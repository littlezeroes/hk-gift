/** VinClub onboarding PRD v0.6, US03/US04. Pure presentation rules; no real identity or bank API. */
export type WalletLevel = 'none' | 0 | 2 | 3 | 4
export const GOALS = {
  wallet: {label:'ví VinPay', level:0, destination:'/core-wallet'},
  loan: {label:'Vay tiêu dùng', level:2, destination:'/cash-loan/external'},
  transfer: {label:'Chuyển tiền', level:3, destination:'/core-wallet/transfer?embedded=1'},
  topup: {label:'Nạp tiền', level:3, destination:'/core-wallet/flows?flow=F01&embedded=1'},
  withdraw: {label:'Rút tiền', level:3, destination:'/core-wallet/flows?flow=F05&embedded=1'},
  receive: {label:'Nhận tiền', level:3, destination:'/core-wallet/flows?flow=F13&embedded=1'},
  qr: {label:'Quét QR', level:3, destination:'/core-wallet/flows?flow=F10&embedded=1'},
  earn: {label:'Sinh lời', level:3, destination:'/sinhloi'},
  /* PRD US01: thẻ gợi ý "Kích hoạt" ở Trang chủ → kích hoạt đầy đủ tới Lv3, xong về Home ví (A1). */
  activate: {label:'đầy đủ ví VinPay', level:3, destination:'/core-wallet'},
} as const
export type Goal = keyof typeof GOALS
export function safeDestination(value:string|null) {return value?.startsWith('/')&&!value.startsWith('//')&&!/[\\\u0000-\u001f]/.test(value)?value:null}
export function parseLevel(value:string|null):WalletLevel {return value==='0'?0:value==='2'?2:value==='3'?3:value==='4'?4:'none'}
export function resolveGoal(goal:string|null,need:string|null):Goal {return goal&&Object.hasOwn(GOALS,goal)?goal as Goal:need==='3'?'transfer':need==='2'?'loan':'wallet'}
export function nextRequiredStep(level:WalletLevel,need:number) {
  if(level==='none')return 'intro'
  if(need===0)return 'complete'
  if(level===0||level===4)return 'verification'
  if(need===3&&level===2)return 'banks'
  return 'complete'
}
