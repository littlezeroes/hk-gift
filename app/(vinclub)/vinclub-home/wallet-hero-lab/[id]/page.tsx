import {notFound} from "next/navigation";
import {WalletHero} from "../hero";
import {options} from "../catalog";
export default async function HeroPage({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{capture?:string}>}){const {id}=await params;const q=await searchParams;if(!options.some(o=>o.id===id))notFound();return <WalletHero optionId={id} capture={q.capture==="1"}/>}
