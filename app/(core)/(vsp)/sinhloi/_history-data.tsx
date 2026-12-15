"use client"
import { EarnServiceIcon } from "./earn-service-icon"
import {TypeGlyph} from '@registry/blocks/receipt/type-glyph';
import {HistoryAsset} from '../core-wallet/flows/_history-parts';
import {TYPE_ART} from '@registry/lib/fixtures/history-art';
import type {HistoryListRow} from '@registry/lib/contracts/history';
import type {ReceiptData} from '../core-wallet/flows/_receipt-adapter';
import {VINPAY_GLASS_MARK} from '../core-wallet/_wallet-logo';
import {MOCK_TRANSACTIONS_FULL,MOCK_USER,type SinhLoiTransaction} from './data';

export const earnType=(tx:SinhLoiTransaction)=>tx.type==='deposit'?'earn-topup':tx.type==='withdrawal'?'earn-withdraw':'earn-profit';
export const earnTitle=(tx:SinhLoiTransaction)=>tx.type==='deposit'?'Nạp tiền vào Sinh lời':tx.type==='withdrawal'?'Rút tiền từ Sinh lời':'Nhận tiền lời';
export const EARN_HISTORY_ROWS:HistoryListRow[]=MOCK_TRANSACTIONS_FULL.map(tx=>({id:tx.id,title:tx.type==='deposit'?'Nạp tiền':tx.type==='withdrawal'?'Rút tiền':'Nhận lãi',recipient:'VinPay Earn',amount:tx.amount,status:tx.status,source:tx.type==='interest'?'earn':'wallet',date:tx.date,time:'09:41',type:earnType(tx),art:TYPE_ART[earnType(tx)]}));
/* Huy 10/12: mã giao dịch cùng dạng biên lai Nạp/Rút (VSE + ngày + NAP/RUT/LAI + số thứ tự), không để mã mẫu "T2". */
export const earnTxnId=(tx:SinhLoiTransaction)=>{const [d,m,y]=tx.date.split('/');return `VSE${y}${m}${d}${tx.type==='deposit'?'NAP':tx.type==='withdrawal'?'RUT':'LAI'}${tx.id.replace(/\D/g,'').padStart(4,'0')}`};
export function earnReceipt(tx:SinhLoiTransaction,bt:(text:string)=>string=t=>t):ReceiptData{
 const wallet={name:MOCK_USER.fullName.toUpperCase(),description:bt('VinPay · Ví của bạn'),icon:<HistoryAsset file={VINPAY_GLASS_MARK} size={44}/>};
 const earn={name:bt('VinPay Earn'),icon:<EarnServiceIcon className="size-[44px] object-contain"/>};
 return{amount:Math.abs(tx.amount),status:tx.status,id:earnTxnId(tx),time:`09:41 ${tx.date}`,title:earnTitle(tx),service:earnTitle(tx),parties:tx.type==='interest'?[earn]:tx.type==='deposit'?[wallet,earn]:[earn,wallet],incoming:tx.amount>0,hero:<TypeGlyph type={earnType(tx)} size={56}/>,showAmount:tx.type!=='interest',fee:tx.type==='interest'?undefined:{label:'Phí dịch vụ',value:'Miễn phí'},resultActions:[],detailActions:[]};
}
