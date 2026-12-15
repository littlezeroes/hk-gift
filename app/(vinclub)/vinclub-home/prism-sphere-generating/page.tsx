import {PrismSphereGenerating} from './PrismSphereGenerating';
export default async function Page({searchParams}:{searchParams:Promise<{autoplay?:string}>}){const params=await searchParams;return <PrismSphereGenerating autoPlay={params.autoplay==='1'}/>}
