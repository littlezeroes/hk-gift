"use client";
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state";
import {ChevronRight} from "@vsp/design-system/components/base/icon/icon";
import {TextButton} from "@vsp/design-system/components/base/text-button/text-button";
import {Header} from "@vsp/design-system/components/composite/header/header";
import {ItemList, ItemListItem} from "@vsp/design-system/components/composite/item-list/item-list";
import "./earn-sheet-content.css";

type Activity={id:string;title:string;sub:string;amount:number;date:string};
/** The same white sheet stays mounted when the wallet's front card changes. */
export function EarnSheetContent({enabled,activity,onDetails}:{enabled:boolean;activity:Activity[];onDetails:()=>void}){
 return <section className="vu-earn-content" aria-label="Nội dung Sinh lời">
  <Header variant="large-title" showStatusBar={false} showNavigationBar={false} background={false} largeTitle="Sinh lời tự động" description={enabled?"Đang bật":"Chưa bật"}/>
  <div className="vu-earn-rate"><span>Lợi suất đến<strong>5,75%/năm</strong></span><TextButton onClick={onDetails} rightIcon={<ChevronRight size={16}/>}>{enabled?"Xem hoạt động":"Bật sinh lời"}</TextButton></div>
  <h3>Hoạt động gần đây</h3>
  {activity.length?<ItemList>{activity.slice(0,3).map(row=><ItemListItem key={row.id} label={row.title} sublabel={row.sub} subtitle={row.date} metadata={`${row.amount>0?"+":"−"}${Math.abs(row.amount).toLocaleString("vi-VN")}đ`}/>)}</ItemList>:<EmptyState emptyKind="history-empty" title="Chưa có giao dịch Sinh lời."/>}
 </section>;
}
