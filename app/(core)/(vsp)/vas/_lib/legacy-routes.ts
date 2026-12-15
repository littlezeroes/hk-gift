/** Compatibility for registry links predating the current VAS routes.
 * Existing current screens and payment behavior remain their source of truth.
 * A successful redirect does not certify parity of every legacy loading/error state.
 */
export type LegacyQuery=Record<string,string|string[]|undefined>;
export function legacyVasDestination(route:"finance"|"finance-input"|"confirm"|"saved-detail"|"save-bill",input:LegacyQuery){
 const params=new URLSearchParams();for(const [key,value] of Object.entries(input)){if(Array.isArray(value))for(const item of value)params.append(key,item);else if(value!==undefined)params.set(key,value);}
 let target:string;
 if(route==="saved-detail"||route==="save-bill"){
  target=route==="save-bill"?"/vas/bill":"/vas/bill-detail";if(params.get("state")==="confirm-delete")params.set("state","delete");
 }else if(route==="finance"||route==="finance-input"){
  target=route==="finance"?"/vas/bill/provider":"/vas/bill/input";params.set("type","loan");
  if(params.get("state")==="guide-sheet")params.set("state","photoview");
 }else{
  const type=params.get("type");target=type==="topup"?"/vas/topup":"/vas/bill-detail";
  if(type!=="topup"){params.set("type","electric");if(!params.get("provider")||params.get("provider")==="EVN HCMC")params.set("provider","evn");}
  const amount=params.get("amount");if(amount)params.set("amount",amount.replace(/[,\.\s]/g,""));
  params.set("sheet","pay");if(params.get("state")==="insufficient")params.set("balance","low");
 }
 return target+"?"+params.toString();
}
