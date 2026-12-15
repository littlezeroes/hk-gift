"use client";
import {useEffect,useState} from "react";
import {createPortal} from "react-dom";
import {useScreenPush} from "./screen-push-motion";
import {NotificationCenter,type NotificationEntry} from "@vsp/design-system/src/react-dom/notification-center"; /* Huy 15/12 "sao ko dùng component của DS": bản DS (Header · Tab · FixedBottom · FeedbackState DS), không dùng bản chép home-kit */
const assets="/figma/notification-vsp";
const artwork="/vsp-dls/notifications";
const rows=[
 ["important","HÔM NAY","Tiền nhàn rỗi tự sinh lời mỗi ngày","Tài khoản của bạn sẽ tự động được chuyển vào gói sinh lời của Techcombank mà không cần thao tác thủ công.","14:30"],
 ["important","HÔM NAY","Chia sẻ trên mạng xã hội","Chia sẻ nội dung trực tiếp lên các mạng xã hội.","15:00"],
 ["important","12/11/2025","Tích hợp AI","Sử dụng công nghệ AI để cải thiện trải nghiệm người dùng.","15:30"],
 ["important","12/11/2025","Khả năng tùy chỉnh","Tùy chỉnh giao diện theo sở thích cá nhân.","16:00"],
 ["important","11/11/2025","Chế độ tối","Bật chế độ tối để bảo vệ mắt và tiết kiệm pin.","16:30"],
 ["transactions","HÔM NAY","Giao dịch thành công","Bạn vừa nhận được 5.000.000đ từ Nguyễn Văn A.","14:30"], // dls-allow: receipt-shared — nội dung thông báo mẫu
 ["transactions","HÔM NAY","Chuyển tiền thành công","Bạn vừa chuyển 2.000.000đ đến Trần Thị B.","15:00"],
 ["transactions","12/11/2025","Thanh toán hóa đơn","Bạn vừa thanh toán hóa đơn điện tháng 11 thành công.","15:30"],
 ["transactions","12/11/2025","Nạp tiền điện thoại","Bạn vừa nạp 100.000đ vào số điện thoại 0901234567.","16:00"],
 ["transactions","11/11/2025","Rút tiền thành công","Bạn vừa rút 3.000.000đ từ tài khoản.","16:30"],
 ["offers","HÔM NAY","Hoàn tiền lên đến 5% cho mỗi giao dịch","Tham gia chương trình hoàn tiền của ví điện tử, nhận ngay ưu đãi mỗi lần chi tiêu.","09:00","0a43e.png"],
 ["offers","HÔM NAY","Miễn phí duy trì tài khoản nửa năm đầu","Mở tài khoản mới tại ngân hàng và được miễn phí duy trì trong 6 tháng đầu tiên.","11:00","eec1a.png"],
 ["offers","12/11/2025","Lãi suất ưu đãi cho khoản gửi tiết kiệm","Gửi tiết kiệm với lãi suất cao hơn 1% so với các ngân hàng khác.","15:00","fb1f4.png"],
 ["offers","12/11/2025","Quà tặng hấp dẫn cho khách hàng mới","Khách hàng mới sẽ nhận được quà tặng giá trị khi mở tài khoản tại ngân hàng.","17:00","0274f.png"],
 ["offers","11/11/2025","Chương trình giới thiệu bạn bè","Giới thiệu bạn bè mở tài khoản và nhận ngay ưu đãi tiền mặt cho cả hai.","12:00","268b2.png"],
];
const items:NotificationEntry[]=rows.map(([category,date,title,description,time,image],index)=>({id:`vsp-${index}`,category:category as NotificationEntry["category"],date,title,description,time,image:image?`${artwork}/${index===12?"savings":index===11?"default":"rewards"}-v1.webp`:undefined,...(index===0?{hero:`${artwork}/savings-v1.webp`,heading:"Lãi được tính theo ngày, rút về sử dụng bất cứ lúc nào:",bullets:["Khoản tiền chưa dùng đến sẽ tự động được đưa vào gói sinh lời có lãi suất hấp dẫn. Không kỳ hạn, không ràng buộc, rút về bất cứ lúc nào.","Techcombank giúp tối ưu dòng tiền của bạn với cơ chế sinh lời hằng ngày. Tài khoản vẫn luôn sẵn sàng khi bạn chi tiêu."]}:{})}));
const storageKey="vinclub:vsp-notifications:read:v1";
export function GoldNotifications({onClose,preview=false}:{onClose:()=>void;preview?:boolean}){
 const [mounted,setMounted]=useState(false),[readIds,setReadIds]=useState<string[]>([]),[chrome,setChrome]=useState(preview);
 /* ?notiState=empty|error shows the real DLS feedback state (review cases); Thử lại returns to the list. */
 const [status,setStatus]=useState<"ready"|"empty"|"error">("ready");
 const [gsm,setGsm]=useState(false);
 useEffect(()=>{setMounted(true);setGsm(document.documentElement.dataset.brand==="gsm"||new URLSearchParams(window.location.search).get("brand")==="gsm");const requested=new URLSearchParams(window.location.search).get("notiState");if(requested==="empty"||requested==="error")setStatus(requested);setChrome(preview||document.documentElement.hasAttribute("data-framed"));try{const saved=JSON.parse(localStorage.getItem(storageKey)||"[]");if(Array.isArray(saved))setReadIds(saved.filter((x:unknown)=>typeof x==="string"))}catch{}const meta=document.querySelector('meta[name="theme-color"]'),old=meta?.getAttribute("content");meta?.setAttribute("content",getComputedStyle(document.documentElement).getPropertyValue("--vsp-colors-backgroundSurfacePrimary").trim()||"white");return()=>{if(old)meta?.setAttribute("content",old)}},[preview]);
 const {layer,close}=useScreenPush(mounted,onClose);
 if(!mounted)return null;
 return createPortal(<div ref={layer} data-screen-push="notifications" style={{position:"fixed",inset:0,zIndex:10000}}><NotificationCenter brand={gsm?"gsm":undefined} items={items} readIds={readIds} onRead={id=>setReadIds(previous=>{const next=[...new Set([...previous,id])];try{localStorage.setItem(storageKey,JSON.stringify(next))}catch{}return next})} onClose={close} assetBase={assets} defaultImage={`${artwork}/default-v1.webp`} notificationIcon={`${artwork}/bell-reminder-crystal-v3.webp`} previewChrome={chrome} status={status} onRetry={()=>setStatus("ready")} emptyImage={`${artwork}/noti-empty-v1.png`} errorImage={`${artwork}/noti-error-v1.png`}/></div>,document.body);
}
