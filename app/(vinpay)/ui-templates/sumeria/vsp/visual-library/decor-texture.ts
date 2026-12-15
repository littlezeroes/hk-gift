"use client"
export type GraphicTexture = { url: string; bytes: Uint8Array }
const textures = new Map<string, Promise<GraphicTexture>>()
/** Recolour only the authored cyan material; neutral metal, leather and ceramic stay intact. */
export function graphicTexture(src: string, rgb: number[], mask: "cyan" | "sage" = "cyan"): Promise<GraphicTexture> {
  const key = src + rgb.join(",") + mask
  const cached = textures.get(key)
  if (cached) return cached
  const job = (async () => {
    const bitmap = await createImageBitmap(await (await fetch(src)).blob())
    const canvas = document.createElement("canvas"); canvas.width = bitmap.width; canvas.height = bitmap.height
    const context = canvas.getContext("2d", { willReadFrequently: true })!
    context.drawImage(bitmap, 0, 0); bitmap.close()
    const image = context.getImageData(0, 0, canvas.width, canvas.height)
    const [tr,tg,tb] = rgb.map(v => v/255), max = Math.max(tr,tg,tb), min = Math.min(tr,tg,tb)
    const delta=max-min, light=(max+min)/2
    const saturation=delta===0?0:delta/(1-Math.abs(2*light-1))
    let hue=delta===0?0:max===tr?((tg-tb)/delta)%6:max===tg?(tb-tr)/delta+2:(tr-tg)/delta+4
    hue=(hue+6)%6
    const p=image.data
    for(let i=0;i<p.length;i+=4){
      const r=p[i]/255,g=p[i+1]/255,b=p[i+2]/255
      const chroma=Math.max(r,g,b)-Math.min(r,g,b)
      const selected = mask === "sage" ? g-r > .025 && g-b > .025 : g-r >= .035 && b-r >= .035 && b-g <= .22
      if(p[i+3]===0 || !selected || chroma<.06) continue
      const originalS=chroma/(1-Math.abs(r+Math.max(g,b)-1)+.0001)
      const l=(Math.max(r,g,b)+Math.min(r,g,b))/2
      const c=(1-Math.abs(2*l-1))*Math.min(1,saturation*(mask === "sage" ? 1 : Math.max(.65,originalS)))
      const x=c*(1-Math.abs(hue%2-1)),m=l-c/2
      const target=hue<1?[c,x,0]:hue<2?[x,c,0]:hue<3?[0,c,x]:hue<4?[0,x,c]:hue<5?[x,0,c]:[c,0,x]
      const weight=Math.min(1,mask === "sage" ? (g-Math.min(r,b))/.05 : (Math.min(g,b)-r)/.15)
      for(let k=0;k<3;k++)p[i+k]=Math.round(p[i+k]*(1-weight)+(target[k]+m)*255*weight)
    }
    context.putImageData(image,0,0)
    const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(Error("Graphic texture encoding failed")),"image/png"))
    return { url:URL.createObjectURL(blob), bytes:new Uint8Array(await blob.arrayBuffer()) }
  })()
  textures.set(key,job); return job
}
export function tokenRgb(element: HTMLElement, token: string): number[] {
  const value=getComputedStyle(element).getPropertyValue(token).trim()
  const canvas=document.createElement("canvas");canvas.width=canvas.height=1
  const context=canvas.getContext("2d")!;context.fillStyle=value;context.fillRect(0,0,1,1)
  return [...context.getImageData(0,0,1,1).data].slice(0,3)
}
