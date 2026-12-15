"use client"
import * as React from "react"
import {type IconSvgElement} from "@hugeicons/react"
import {Icon as DlsIcon} from "@vsp/design-system/components/base/icon/icon"
import {PlayIcon,ArrowRight01Icon,InformationCircleIcon,Home01Icon,DashboardSquare01Icon,ShoppingBag01Icon,GiftIcon,QrCodeIcon} from "@hugeicons/core-free-icons"
import {Button} from "@vsp/design-system/components/base/button/button"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import {Card,CardFooter,CardContent} from "@vsp/design-system/components/composite/card/card"
import {ImageFrame} from "@vsp/design-system/components/composite/image-frame/image-frame"
import {Text} from "@vsp/design-system/components/base/text/text"
import {Badge} from "@vsp/design-system/components/base/badge/badge"
import {Chip} from "@vsp/design-system/components/base/chip/chip"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import {HomeBottomBar} from "@vsp-dls/home-bottom-bar"
import {HomeQrMark} from "@vsp-dls/home-qr-mark"
import {FluidSurface} from "@vinclub-app/vinclub-home/visual-10/fluid-surface"
import {HomeIcon,HomeSolidIcon,DashboardSquareIcon,DashboardSquareSolidIcon,ShoppingBagIcon,ShoppingBagSolidIcon,VoucherIcon,VoucherSolidIcon} from "@vinclub-app/vinclub-home/december/source-icons"
import {GlassSurface} from "@vsp/design-system/components/composite/glass-surface/glass-surface"
import {ItemListItem} from "@vsp/design-system/components/composite/item-list/item-list"
import {BrandLogo,Price} from "@registry/features/utilities/voucher/_parts"
import {brandOf,formatPoints,type Voucher} from "@registry/features/utilities/voucher/_data"
const ART="/vinclub-assets/shows/"
const EDITORIAL_PHOTOS:Record<string,string>={"show-8wonder.webp":"concert","show-awards.webp":"awards","vinhomes-apt.webp":"home","vinfast-vf.webp":"vinfast-cockpit","escape.webp":"resort","dao-ngoc.webp":"park"}
export function shoppingPhoto(file:string){const name=file.split("/").pop()||file;return EDITORIAL_PHOTOS[name]?`/shopping/editorial/${EDITORIAL_PHOTOS[name]}-v1.webp`:file.startsWith("/")||file.startsWith("data:")?file:ART+file}

export function Icon({ icon, size = 20 }: { icon: IconSvgElement; size?: number }) { return <DlsIcon icon={icon} size={size} strokeWidth={1.6} aria-hidden /> }
export function Picture({ file, className = "", alt = "" }: { file: string; className?: string; alt?: string }) { return <img src={shoppingPhoto(file)} className={className} alt={alt} /> }
export function Action({ children, onClick, className = "", disabled = false, primary = false }: { children: React.ReactNode; onClick?: () => void; className?: string; disabled?: boolean; primary?: boolean }) { if(className.split(" ").includes("sm-filter"))return <Chip className="sm-dls-chip" selected={className.split(" ").includes("selected")} onClick={onClick} disabled={disabled}>{children}</Chip>;return <Button className={className} variant={primary ? "primary" : "secondary"} onClick={onClick} disabled={disabled}>{children}</Button> }
export function Link({ children, onClick }: { children: React.ReactNode; onClick: () => void }) { return <Action className="sm-link" onClick={onClick}>{children}<Icon icon={ArrowRight01Icon} size={16} /></Action> }
export function Tag({ children, tone = "" }: { children: React.ReactNode; tone?: string }) { return <Badge variant={tone === "sale" ? "success" : "default"}>{children}</Badge> }
export function Block({ title, children, action, onAction }: { title?: string; children: React.ReactNode; action?: string; onAction?: () => void }) { return <Section variant="page" title={title} action={action} onAction={onAction} className="sm-section">{children}</Section> }
export function Pair({ label, children, strong = false }: { label: string; children: React.ReactNode; strong?: boolean }) { return <div className={`sm-pair ${strong ? "strong" : ""}`}><span>{label}</span><b>{children}</b></div> }
export function Notice({ children, warning = false }: { children: React.ReactNode; warning?: boolean }) { return <InformMessage hierarchy={warning?"warning":"secondary"} icon={<Icon icon={InformationCircleIcon}/>} body={children}/> }

/** Shopping compositions use DLS Card, ImageFrame, Text and Button. */
export function EditorialCard({image,eyebrow,title,description,brand,icon,onOpen,compact=false,format,meta,reason,glass=false,cta}:{cta?:string;image:string;eyebrow:string;title:string;description:string;brand:string;icon:string;onOpen:()=>void;compact?:boolean;format?:"square"|"portrait"|"feature"|"spotlight"|"landscape"|"benefit"|"curated";meta?:string;reason?:string;glass?:boolean}){
 const src=shoppingPhoto(image)
 const shape=format||(compact?"portrait":"feature")
 if(shape==="spotlight")return <Card padding="none" gap="none" className="sm-editorial sm-event-invitation rounded-28">
  <ImageFrame src={src} ratio="wide" className="sm-invitation-image rounded-none"/>
  <CardContent className="sm-invitation-copy"><Text as="h3" variant="titleL">{title}</Text></CardContent>
  <GlassSurface className="sm-invitation-glass"><div><Text variant="captionM" color="foregroundSecondary">{description}</Text><Text variant="titleXs">{meta}</Text></div><Icon icon={ArrowRight01Icon}/></GlassSurface>
  <Button variant="secondary" className="sm-editorial-hit" onClick={onOpen} aria-label={`${title} · ${brand}`}><span className="sr-only">{title}</span></Button>
 </Card>
 if(shape==="benefit")return <Card padding="none" gap="none" className="sm-editorial sm-benefit-card rounded-14" data-brand={brand}>
  <CardContent className="sm-benefit-copy"><Text variant="captionM" color="foregroundSecondary">{eyebrow}</Text><Text as="h3" variant="titleL">{title}</Text><Text as="p" variant="captionM">{description}</Text></CardContent>
  <ImageFrame src={src} ratio="square" className="sm-benefit-art"/>
  <div className="sm-benefit-cost"><Text variant="captionM">{meta}</Text><Icon icon={ArrowRight01Icon} size={14}/></div>
  <Button variant="secondary" className="sm-editorial-hit" onClick={onOpen} aria-label={`${brand} · ${title} ${description} · ${meta}`}><span className="sr-only">{brand} · {title}</span></Button>
 </Card>
 const inverse=false
 const info=(<CardContent className="sm-discovery-info">
   {shape!=="square"&&shape!=="landscape"&&<Text as="p" variant="captionM" color={inverse?"foregroundWhite":"foregroundSecondary"}>{shape==="portrait"?eyebrow.charAt(0)+eyebrow.slice(1).toLowerCase():eyebrow}</Text>}
   <Text as="h3" variant={inverse?"titleL":shape==="square"?"titleXs":"titleS"} color={inverse?"foregroundWhite":"foregroundPrimary"}>{title}</Text>
   {description&&<Text as="p" variant="bodyS" color={inverse?"foregroundWhite":"foregroundTertiary"}>{description}</Text>}
   {meta&&<div className="sm-discovery-meta"><Text variant="titleXs" color={inverse?"foregroundWhite":"foregroundPrimary"}>{meta}</Text><Icon icon={ArrowRight01Icon} size={18}/></div>}
   {shape==="landscape"&&<span className="sm-experience-link"><Text variant="captionM">{cta??(compact?"Đăng ký lái thử":"Đăng ký tham quan")}</Text><Icon icon={ArrowRight01Icon} size={16}/></span>}
  </CardContent>)
 return <Card padding="none" bordered={shape==="curated"||shape==="feature"} gap="none" className={`sm-editorial sm-discovery-card sm-discovery-${shape} ${glass?"sm-event-glass":""} ${compact?"sm-discovery-compact":""} rounded-28`}>
  <div className="sm-editorial-art"><ImageFrame src={src} ratio={shape==="portrait"?"tall":shape==="landscape"?"square":"wide"} className="sm-editorial-image rounded-none"/></div>
  {glass?<GlassSurface className="sm-event-glass-surface">{info}</GlassSurface>:info}
  {reason&&<CardFooter className="sm-curated-reason">{icon&&<ImageFrame src={icon} alt="" ratio="square" style={{width:24,height:24,flex:"none",background:"transparent"}}/>}<Text variant="captionM">{reason}</Text></CardFooter>}
  <Button variant="secondary" className="sm-editorial-hit" onClick={onOpen} aria-label={`${title} · ${brand}`}><span className="sr-only">{title}</span></Button>
 </Card>
}



/** Same shared Home bar for root content and its loading/error states. */
/* user 01/12 "sai bar": dùng đúng thanh dưới của Trang chủ VinClub (HomeBottomBar: 4 tab + nút QR tách bên phải, liquid glass) thay HomeGlassBar QR giữa */
export function ShoppingBottomBar({onHub}:{onHub?:()=>void}){return <HomeBottomBar look="labels" className="sm-shared-glassbar" homeIndicator="auto" value="Mua sắm" items={[
 {value:"Trang chủ",label:"Trang chủ",icon:<HomeIcon/>,activeIcon:<HomeSolidIcon/>},
 {value:"Tiện ích",label:"Tiện ích",icon:<DashboardSquareIcon/>,activeIcon:<DashboardSquareSolidIcon/>},
 {value:"Mua sắm",label:"Mua sắm",icon:<ShoppingBagIcon/>,activeIcon:<ShoppingBagSolidIcon/>},
 {value:"VinCare",label:"VinCare",icon:<VoucherIcon/>,activeIcon:<VoucherSolidIcon/>},
]} onChange={value=>{if(value==="Mua sắm"){onHub?.();return}location.assign(value==="Trang chủ"?"/vinclub-home/visual-10?visual=V15&layout=2&bar=labels&entryTab=home&launch=0":"/vinclub-home/visual-10?visual=V15&layout=2&bar=labels&entryTab="+(value==="VinCare"?"care":"utilities")+"&launch=0")}} mainItem={{icon:<HomeQrMark labels={["VinPay","VPoint"]}/>,background:<FluidSurface tone="blackgold"/>,style:{"--qr-key-black":"var(--vp-color-background-contextual-black)","--qr-black-gold":"var(--vp-color-background-brand)"} as React.CSSProperties,accessibilityLabel:"Quét QR",onPress:()=>location.assign("/core-wallet/flows?embedded=1&fit=viewport&flow=F10&state=F10-S01&hostCanvas=sumeria&canvas=host&brand=vsp")}}/>}

/** user 05/12 "VPoint và ưu đãi của tôi phải đồng bộ với profile ở home và glass noti": nút kính cao 44, bo tròn, kính trắng 8% + blur như nút Hồ sơ / Thông báo Trang chủ */
export function AssetChips({points,offers,onPoints,onOffers}:{points:number;offers:number;onPoints:()=>void;onOffers:()=>void}){
 return <div className="sm-asset-chips">
  <Button variant="secondary" className="sm-glass-pill" onClick={onPoints} aria-label={`${points.toLocaleString("vi-VN")} VPoint`}><img src="/core-wallet/history/vpoint-coins-gold-v2.webp" alt="" className="sm-glass-pill-icon"/><span>{points.toLocaleString("vi-VN")}</span></Button>
  <Button variant="secondary" className="sm-glass-pill" onClick={onOffers} aria-label={`Ưu đãi của tôi, ${offers}`}><VoucherSolidIcon className="sm-glass-pill-icon"/><span>{offers}</span></Button>
 </div>
}

/** Thẻ ưu đãi: ảnh 1:1 bo 12, logo thương hiệu góc trái dưới, tên + thương hiệu + giá VPoint */
export function ShopOfferCard({voucher,image,onPress}:{voucher:Voucher;image:string;onPress:()=>void}){
 const brand=brandOf(voucher.brandId)
 return <Card padding="none" gap="none" className="sm-offer-card" role="listitem" data-sold-out={voucher.soldOut||undefined}>
  <div className="sm-offer-art"><ImageFrame src={image} alt="" ratio="square" className="sm-offer-image"/><span className="sm-offer-logo"><BrandLogo brand={brand} size={32}/></span>{voucher.soldOut&&<span className="sm-offer-flag"><Badge variant="default">Hết lượt</Badge></span>}</div>
  <CardContent className="sm-offer-copy"><Text as="h3" variant="titleXs">{voucher.title}</Text><Text as="p" variant="captionM" color="foregroundSecondary">{brand.name}</Text><Price voucher={voucher}/></CardContent>
  <Button variant="secondary" className="sm-editorial-hit" onClick={onPress} aria-label={`${voucher.title}, ${brand.name}, ${voucher.cost?`${formatPoints(voucher.cost)} VPoint`:"miễn phí"}${voucher.soldOut?", đã hết lượt đổi":""}`}><span className="sr-only">{voucher.title}</span></Button>
 </Card>
}

/** user 05/12 "giống video giới thiệu nhà xe chạy trong city": nền trên = các khung phim điện ảnh (Codex) chuyển cảnh mờ dần + zoom chậm, lặp vòng; tắt chuyển động khi giảm chuyển động */
export type FilmSlide={brand:string;title:string;cta:string;frames:string[];onOpen:()=>void;copyAt?:"top"}
/** user 05/12 "phía trên là tham quan Đảo Ngọc, là lái thử xe, kiểu Netflix … giao diện premium": nền phim toàn khung (chuyển cảnh + zoom chậm),
 *  mỗi chương một tiêu đề lớn + nút phát trắng; vạch tiến độ dưới đáy, tự chuyển chương khi chạy hết khung. */
export function FilmHero({slides}:{slides:FilmSlide[]}){
 const [i,setI]=React.useState(0)
 const s=slides[i], ms=s.frames.length*6000
 React.useEffect(()=>{const t=setTimeout(()=>setI(n=>(n+1)%slides.length),ms);return()=>clearTimeout(t)},[i,ms,slides.length])
 return <>
  <div className="sm-film" aria-hidden inert key={`bg-${i}`} style={{"--sm-film-count":s.frames.length} as React.CSSProperties}>{s.frames.map((src,k)=><img key={src} src={src} alt="" className="sm-film-frame" style={{"--sm-film-i":k} as React.CSSProperties}/>)}</div>
  <div className="sm-film-hero" data-copy={s.copyAt} role="region" aria-roledescription="carousel" aria-label="Nổi bật">
   <div className="sm-film-copy" key={`copy-${i}`}>
    <Text as="p" variant="captionM" className="sm-film-eyebrow" style={{color:"var(--vp-color-background-brand)"}} /* màu chữ của Text là inline: foregroundBrand ở brand vsp gần đen → ghi thẳng vàng thương hiệu */>{s.brand}</Text>
    <Text as="h2" variant="headingM" color="foregroundWhite" className="sm-film-title">{s.title}</Text>
    <Button size="48" className="sm-film-cta" onClick={s.onOpen} leftIcon={<Icon icon={PlayIcon} size={20}/>}>{s.cta}</Button>
   </div>
   <div className="sm-film-progress" aria-hidden>{slides.map((x,k)=><span key={x.title} data-state={k<i?"done":k===i?"active":undefined} style={k===i?{"--sm-film-ms":`${ms}ms`} as React.CSSProperties:undefined}/>)}</div>
  </div>
 </>
}

/** user 05/12 "chưa clean, cần simple và clean hơn, card xám nhẹ": thẻ dịch vụ vuông nền xám nhẹ không viền — việc làm, hình 3D góc phải dưới cùng cỡ */
export function CategoryCard({icon,title,description,onOpen}:{icon:string;title:string;description?:string;onOpen:()=>void}){
 return <Card tone="secondary" padding="md" className="sm-category-card" role="listitem" onPress={onOpen} aria-label={description?`${title}, ${description}`:title}>
  <Text as="h3" variant="titleS">{title}</Text>{description&&<Text as="p" variant="captionM" color="foregroundSecondary">{description}</Text>}
  <ImageFrame src={icon} alt="" ratio="square" className="sm-category-icon"/>
 </Card>
}

/** user 05/12 "kỳ nghỉ, mua nhà premium hơn, phù hợp hình thứ nhất … tông vàng nâu gold … hierarchy": cùng khuôn thẻ "Xe dành cho bạn" —
 *  nhãn · tên · vật thể 3D trên sân khấu xám · nơi chốn + nút vàng */
export function DreamCard({brand,eyebrow,title,place,image,cta,onOpen}:{brand:string;eyebrow:string;title:string;place?:string;image:string;cta:string;onOpen:()=>void}){
 return <Card tone="secondary" padding="none" gap="none" className="sm-car-widget sm-dream-card" role="listitem">
  <BrandLine brand={brand}/>
  <div className="sm-car-widget-top sm-foryou-head"><Text as="h3" variant="titleS">{eyebrow}</Text><Text as="p" variant="captionM" color="foregroundSecondary" className="sm-dream-title">{title}</Text></div>
  <div className="sm-car-widget-stage sm-dream-stage"><img src={image} alt="" className="sm-dream-object"/></div>
  <div className="sm-car-widget-bottom">{place&&<Text as="p" variant="captionM" color="foregroundSecondary" className="sm-dream-place">{place}</Text>}<Button size="40" className="sm-car-widget-cta sm-car-widget-glass" onClick={onOpen}>{cta}</Button></div>
 </Card>
}

/** user 05/12 "mấy cái khác cũng phải có tên của brand" (như VINHOMES / VINFAST trên hero): dòng thương hiệu vàng, chữ giãn, gạch mảnh dẫn */
export function BrandLine({brand}:{brand:string}){ return <Text as="p" variant="captionM" className="sm-brand-line" style={{color:"color-mix(in srgb,var(--vp-color-background-brand) 72%,var(--vp-color-background-contextual-black))"}}>{brand}</Text> }
