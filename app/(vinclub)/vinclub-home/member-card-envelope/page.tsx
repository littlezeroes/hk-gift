"use client";
import {useSearchParams} from "next/navigation";
import {GoldHome} from "../visual-10/gold-home";
import {MemberCardEnvelopeExperience} from "./envelope-experience";
/** Standalone animation preview. Signup reuses the same component after OTP verification.
 *  user 2026-11-25 "thiệp đỏ vào home có thẻ vàng": ?tier=Vàng (Thành viên · Vàng · Bạch Kim · Kim Cương); mặc định Thành viên. */
const TIERS=["Thành viên","Vàng","Bạch Kim","Kim Cương"];
export default function MemberCardEnvelope(){
 const asked=useSearchParams().get("tier")??"";
 const tier=TIERS.includes(asked)?asked:"Thành viên";
 return <MemberCardEnvelopeExperience tier={tier} onEnter={()=>{const url=new URL(location.href);url.searchParams.set("tier",tier);history.replaceState(null,"",url)}} homeContent={<GoldHome redShader classicBalance skipSplash/>}/>
}
