"use client";
import {useEffect,useRef} from "react";
import {Button} from "./button";
import type {ReactNode} from "react";

import {ChevronRight,Check,Store,X} from "lucide-react";
export function VPointPaymentGuide({mode,onClose,onMode,paymentIcon}:{mode:"guide"|"places";onClose:()=>void;onMode:(mode:"guide"|"places")=>void;paymentIcon:ReactNode}){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const node=dialog.current;node?.showModal();return()=>{node?.close()}},[]);
 return <dialog ref={dialog} className="vp-payment-guide" aria-labelledby="vp-guide-title" onCancel={onClose} onClick={event=>{if(event.target===event.currentTarget)onClose()}}><div><Button variant="secondary" className="vp-guide-close" aria-label="Đóng hướng dẫn" onClick={onClose}><X size={22}/></Button><span className="vp-guide-symbol">{mode==="guide"?paymentIcon:<Store size={32}/>}</span><p className="vp-guide-kicker">VPOINT · MỘT CÁCH THANH TOÁN</p><h2 id="vp-guide-title">{mode==="guide"?"Thanh toán bằng VPoint":"Dùng VPoint ở đâu?"}</h2><p>{mode==="guide"?"Ngoài đổi ưu đãi, bạn có thể dùng VPoint để thanh toán tại điểm chấp nhận.":"Tìm biểu tượng VPoint tại quầy hoặc trong phần chọn phương thức thanh toán của đối tác."}</p>{mode==="guide"?<ol><li><b>1</b><span><strong>Kiểm tra điểm chấp nhận</strong><small>Tìm biểu tượng VPoint trước khi thanh toán.</small></span></li><li><b>2</b><span><strong>Chọn thanh toán bằng VPoint</strong><small>Làm theo hướng dẫn tại quầy hoặc trên ứng dụng đối tác.</small></span></li><li><b>3</b><span><strong>Kiểm tra và xác nhận</strong><small>Xem số VPoint sử dụng và phần tiền cần trả thêm, nếu có.</small></span></li></ol>:<div className="vp-acceptance-note"><Check size={20}/><span>Điểm chấp nhận và điều kiện sử dụng được hiển thị ở bước thanh toán của từng đối tác.</span></div>}<Button variant="secondary" className="vp-guide-link" onClick={()=>onMode(mode==="guide"?"places":"guide")}>{mode==="guide"?"Xem nơi sử dụng":"Xem cách thanh toán"}<ChevronRight size={18}/></Button><Button variant="primary" className="vp-guide-done" onClick={onClose}>Đã hiểu</Button></div></dialog>;
}
