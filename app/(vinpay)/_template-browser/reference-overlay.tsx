"use client";

import Image from "next/image";
import frames from "./reference-frames.json";
import type { AppKey } from "./types";

type Props={app:AppKey;sourceId:string;name:string;opacity:number;visible:boolean};

/** Reference-only comparison layer, outside the editable product screen. */
export default function ReferenceOverlay({app,sourceId,name,opacity,visible}:Props){
  const frame=frames[`${app}:${sourceId}` as keyof typeof frames];
  if(!frame)return <p role="alert" className="tb-overlay-error">Chưa có kích thước ảnh nguồn đã kiểm tra.</p>;
  return <div className="tb-reference-overlay" aria-hidden={!visible} data-reference-id={sourceId}
    data-source-crop={`${frame.cropX},${frame.cropY},${frame.cropWidth},${frame.cropHeight}`}
    style={{opacity:visible?opacity/100:0}}>
    <Image src={frame.sourceUrl} alt={`Lớp đối chiếu ảnh gốc ${name}`}
      width={frame.width} height={frame.height} unoptimized draggable={false}
      style={{width:`${frame.width/frame.cropWidth*100}%`,maxWidth:"none",height:"auto"}}/>
  </div>;
}
