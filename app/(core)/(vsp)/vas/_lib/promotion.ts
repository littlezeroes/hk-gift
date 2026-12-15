/** Review fixture for the requested Promotion case. Real eligibility comes from Promotion Service. */
export const PROMOTION_PREVIEW={code:"VASDEMO10K",name:"Ưu đãi mẫu",amount:10000} as const
export function promotionFor(params:{get:(key:string)=>string|null},amount:number){
 const state=params.get("promotion")
 const discount=state==="applied"?Math.min(Math.max(0,amount),PROMOTION_PREVIEW.amount):0
 return {available:state==="available"||state==="applied",applied:discount>0,discount,code:discount?PROMOTION_PREVIEW.code:undefined}
}
