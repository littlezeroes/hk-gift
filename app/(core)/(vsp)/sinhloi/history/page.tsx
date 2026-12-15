"use client"
import { earnHome } from "../earn-home"
import {useMemo,useState} from 'react';
import {useRouter,useSearchParams} from '@registry/lib/preview-navigation';
import {HistoryScreen} from '@registry/features/history/screens';
import {ReceiptDetailScreen} from '../../core-wallet/flows/_receipt-adapter';
import type {ScreenProps} from '../../core-wallet/flows/_types';
import {DEFAULT_FILTERS,seedDraft} from '../../core-wallet/flows/_model';
import {FLOWS} from '../../core-wallet/flows/_catalog';
import {EARN_HISTORY_ROWS,earnReceipt} from '../_history-data';
import {MOCK_TRANSACTIONS_FULL} from '../data';
import { useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"

export default function EarnHistoryPage(){
  const bt = useBrandText()
 const router=useRouter(),query=useSearchParams();
 const [filters,setFilters]=useState(DEFAULT_FILTERS),[selected,setSelected]=useState<string|null>(null);
 const empty=query.get('state')==='empty';
 const feed=useMemo(()=>({rows:empty?[]:EARN_HISTORY_ROWS.map(r=>({...r,recipient:bt(r.recipient)})),tabs:[{label:'Tất cả',value:'all'},{label:'Nạp/Rút',value:'funding'},{label:'Lãi',value:'interest'}],initialTab:query.get('tab')==='interest'?'interest':undefined /* user 02/12 comment SL-history-data: List GD trả lãi */,title:'Lịch sử giao dịch',emptyDescription:'Các giao dịch Sinh lời sẽ hiển thị tại đây.',onBack:()=>router.push(earnHome()),match:(category:string,tx:{type?:string})=>category==='all'||(category==='funding' && (tx.type==='earn-topup'||tx.type==='earn-withdraw'))||(category==='interest' && tx.type==='earn-profit')}),[empty,router]);
 const tx=MOCK_TRANSACTIONS_FULL.find(t=>t.id===selected);
 if(tx)return <ReceiptDetailScreen data={earnReceipt(tx,bt)} onClose={()=>setSelected(null)}/>;
 const noop=()=>{};
 const p:ScreenProps={scenario:{id:'earn-history',flowId:'earn-history',view:'history',variant:empty?'empty':'default',label:'Lịch sử Sinh lời',evidence:[]},draft:seedDraft(FLOWS.find(f=>f.id==='F22')!.states[0]),update:noop,go:feed.onBack,show:noop,back:feed.onBack,complete:noop,transactions:[],transaction:null,inspect:t=>setSelected(t.id),filters,setFilters,toast:noop,fund:noop,resume:noop,home:feed.onBack,canResume:false,service:'VinPay Earn'};
 return <HistoryScreen {...p} feed={feed}/>;
}
