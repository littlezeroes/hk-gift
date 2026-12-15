"use client";
/* One transaction row of "Lịch sử giao dịch" (HistoryPanel). Shared with the "Ví của bạn" deck so recent activity looks
   exactly like history. Styles: DLS styles/utilities/vpoint.css (.vh-history-group / -icon / -copy). */
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state";
import {ArrowDownLeft,ArrowUpRight} from "@vsp/design-system/components/base/icon/icon";
import {ImageFrame} from "@vsp/design-system/components/composite/image-frame/image-frame";
import {ItemList, ItemListItem} from "@vsp/design-system/components/composite/item-list/item-list";

export type HistoryRow={id:string;kind:"money"|"vpoint";title:string;sub:string;amount:number;when:number;date:string;time?:string;status?:"pending"|"failed"};

export const historyAmount=(r:Pick<HistoryRow,"amount"|"kind">)=>`${r.amount>0?"+":"−"}${Math.abs(r.amount).toLocaleString("vi-VN")}${r.kind==="money"?"đ":""}`;

export function HistoryItem({row:r}:{row:HistoryRow}){
 return <li><ItemListItem label={r.title} sublabel={r.sub}
  subtitle={`${r.time?`${r.time} · `:""}${r.date}${r.status?` · ${r.status==="pending"?"Đang xử lý":"Thất bại"}`:""}`}
  prefix={<div className="vh-history-icon" data-kind={r.kind}>{r.kind==="vpoint"?<ImageFrame src="/vinclub/dls/vpoint.png" alt="" style={{width:24,height:24}}/>:r.amount>0?<ArrowDownLeft size={20}/>:<ArrowUpRight size={20}/>}</div>}
  prefixType="icon" suffix={<><b data-sign={r.amount>0?"in":"out"} data-failed={r.status==="failed"||undefined}>{historyAmount(r)}</b>{r.kind==="vpoint"&&<img src="/vinclub/dls/vpoint.png" alt="VPoint" width={16} height={16}/>}</>}/></li>;
}

/* A titled group of rows, same shell as one month in history. */
export function HistoryGroup({title,rows,empty}:{title:string;rows:HistoryRow[];empty?:string}){
 return <div className="vh-history-group"><h2>{title}</h2>{rows.length?<ItemList><ul>{rows.map(r=><HistoryItem key={r.id} row={r}/>)}</ul></ItemList>:<EmptyState emptyKind="history-empty" title={empty??"Chưa có giao dịch."}/>}</div>;
}
