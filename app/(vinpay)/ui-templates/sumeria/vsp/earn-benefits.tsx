import type {EarnBenefit as Benefit, EarnUpgradeCondition} from "@vsp/design-system/components/composite/earn-benefits/earn-benefits";
export {EarnBenefitsSheet,EarnRankIcon,EarnBenefitSummary} from "../../../../../packages/design-system/components/composite/earn-benefits/earn-benefits";
import "./earn-benefits.css";
// user 27/11 "điều kiện là input nên viết chung chung, ko nói tài xế". Figma 40057836:224125 design fixtures, not production policy. Runtime displays
// the last WN-confirmed tier. Rank/balance eligibility is supplied by the backend.
export const EARN_BENEFITS = [
 {id:"base",name:"Cơ bản",rankIndex:0,rate:"5,0",condition:"Dành cho tài xế mới hoặc chưa có hạng",balance:""},
 {id:"companion",name:"Đồng hành",rankIndex:1,rate:"5,25",condition:"Dành cho tài xế hạng Cần cải thiện",balance:"Duy trì từ 1.000.000đ/ngày"},
 {id:"priority",name:"Ưu tiên",rankIndex:2,rate:"5,5",condition:"Dành cho tài xế hạng Đạt",balance:"Duy trì từ 2.500.000đ/ngày"},
 {id:"privilege",name:"Đặc quyền",rankIndex:3,rate:"5,75",condition:"Dành cho tài xế hạng Xuất sắc/CBNV",balance:"Duy trì từ 5.000.000đ/ngày"},
] as const satisfies readonly Benefit[];
export type EarnBenefit = typeof EARN_BENEFITS[number];
/** Số điều kiện cần đạt để lên hạng kế (trên tổng 3). */
export const EARN_UPGRADE_REQUIRED=2;
export function getEarnBenefit(confirmedId:string|null){return EARN_BENEFITS.find(benefit=>benefit.id===confirmedId)??EARN_BENEFITS[0]}
export function getEarnUpgrade(confirmedId:string):readonly EarnUpgradeCondition[]{
 /* user 30/11 "cập nhật nội dung sheet, đảm bảo đủ nội dung": 3 điều kiện, cần đạt 2/3; mỗi điều kiện có giá trị hiện tại + Đã đạt/Chưa đạt */
 const data:Record<string,readonly EarnUpgradeCondition[]>={
  base:[{label:"Hạng tài khoản",value:"Cần cải thiện",met:true},{label:"Hạng VinClub",value:"Hạng Thành viên",met:false},{label:"Số dư duy trì mỗi ngày",value:"500.000 / 1.000.000đ",met:false}],
  companion:[{label:"Hạng tài khoản",value:"Cần cải thiện",met:false},{label:"Hạng VinClub",value:"Hạng Bạc",met:true},{label:"Số dư duy trì mỗi ngày",value:"2.000.000 / 2.500.000đ",met:false}],
  priority:[{label:"Hạng tài khoản",value:"Đạt",met:false},{label:"Hạng VinClub",value:"Hạng Bạc",met:false},{label:"Số dư duy trì mỗi ngày",value:"5.000.000 / 5.000.000đ",met:true}],
 };
 return data[confirmedId]??[];
}
