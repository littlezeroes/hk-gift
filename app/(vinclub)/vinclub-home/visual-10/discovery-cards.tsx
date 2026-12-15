"use client";
import {DiscoveryRail} from "@vsp-dls/home-compositions";
import {DiscoveryBanner} from "@vsp-dls/discovery-banner";
import type {NextAction} from "./next-recommendations";
import {VINPAY_GLASS_MARK} from "@registry/blocks/wallet-card/wallet-logo";
type Banner={tone:string;tag:string;title:string;description?:string;image:string;brand:string;logo:string;cta:string;target?:string;action?:NextAction;kind?:"suggestion"};
const experiences:Banner[]=[
 {tone:"light",tag:"NGHỈ DƯỠNG",title:"Một khoảng trời cho riêng bạn",image:"/vinclub-visual-10/assets/lux-169/resort.webp",brand:"Vinpearl",logo:"/vinclub-rank/dls/brand-vinpearl.png",cta:"Xem chi tiết",target:"Mua sắm"},
 {tone:"light",tag:"TRẢI NGHIỆM",title:"Giữa đảo ngọc",image:"/vinclub-visual-10/assets/lux-169/island.webp",brand:"VinWonders",logo:"/vinclub-vouchers/logos-cut/vinwonders.png",cta:"Xem chi tiết",target:"Mua sắm"},
 {tone:"light",tag:"ẨM THỰC",title:"Hẹn nhau một bữa thật ngon",image:"/vinclub-visual-10/assets/lux-169/food.webp",brand:"Vincom",logo:"/vinclub-rank/dls/brand-vincom.png",cta:"Xem chi tiết",target:"Mua sắm"},
];

export function DiscoveryCards({onOpen,onAction,walletActive=false,billDue=true}:{onOpen:(target:string)=>void;onAction:(action:NextAction)=>void;walletActive?:boolean;billDue?:boolean}){
 const suggestions:Banner[]=[
  ...(!walletActive?[{tone:"light",tag:"Ví điện tử thông minh",title:"Thanh toán tiện lợi mỗi ngày",image:"/vinclub-visual-10/assets/suggest-people/open-wallet-3d-v3.webp",brand:"VinPay",logo:VINPAY_GLASS_MARK /* Huy 15/12 "lỗi này cứ bị hoài khi back về home": ô logo VinPay trống */,cta:"Kích hoạt",action:{target:"activation" as const},kind:"suggestion" as const}]:[]),
  ...(billDue?[{tone:"light",tag:"HÓA ĐƠN",title:"Thêm hóa đơn để thanh toán",image:"/vinclub-visual-10/assets/suggest-people/pay-bills-3d-v3.webp",brand:"Tiện ích VinPay",logo:VINPAY_GLASS_MARK,cta:"Thêm ngay",action:{view:"bills" as const},kind:"suggestion" as const}]:[]),
 ];
 return <DiscoveryRail>{[...suggestions,...experiences].map(card=><DiscoveryBanner key={card.title} {...card} onPress={()=>card.action?onAction(card.action):onOpen(card.target!)}/>)}</DiscoveryRail>;
}
