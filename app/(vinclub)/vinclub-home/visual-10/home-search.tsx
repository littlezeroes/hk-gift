"use client";
import {HomeSearchFrame} from "@vsp-dls/home-compositions";
import {SiriSearch} from "../siri-search";
import {v15Runtime} from "@vsp-dls/runtime";
import {ComposerLoader} from "./composer-loader";
/* Viền sáng search: vàng kem #F5E6C3 (Gold #D9B06F pha trắng) xen cam nhạt #F2A96A, intensity 0.75 cho nhẹ. dls-allow: hex-color — artwork: comment naming the search rim art colours (v15Runtime.searchRim) */
export function HomeSearch({onOpen}:{onOpen:(target:string)=>void}){
 return <HomeSearchFrame><SiriSearch tier="Vàng" docked idleLabel="Tìm kiếm trong VinClub" rim={<ComposerLoader active surface={false} colors={v15Runtime.searchRim as [string,string,string,string]} {...v15Runtime.searchLoader} className="ss-composer-rim"/>} onOpen={target=>onOpen(target==="member"?"Hạng thành viên":target==="wallet"?"Tiện ích":target==="events"?"Mua sắm":"VinCare")}/></HomeSearchFrame>
}
