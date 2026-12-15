"use client"

import { useState } from "react"
import { ChevronDown, Wallet, Sparkles } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { useGameStyle, styleAsset } from "./game-style"
import missions from "./campaign-missions.json"

const missionGoals:Record<string,(n:number)=>string>={
 "1.1.1":n=>`Đổi ${n} voucher bằng VPoint`,"1.1.2":n=>`Sử dụng ${n} voucher`,"1.1.3":n=>`Tích VPoint từ ${n} đơn hàng hợp lệ`,"1.1.4":n=>`Dùng VPoint thanh toán ${n} lần`,"1.1.5":n=>`Chuyển VPoint thành công ${n} lần`,"1.1.6":()=>"Xác minh danh tính thành công", "1.1.7":()=>"Xem quyền lợi hạng thành viên", "1.1.8":n=>`Liên kết tài khoản của ${n} thương hiệu`,"1.1.9":n=>`Mời ${n} bạn tham gia VinClub`,"1.1.10":n=>`Đăng ký ${n} sự kiện Tết`,
 "1.2.1":()=>"Mở ví VinPay thành công", "1.2.2":()=>"Xác minh danh tính thành công", "1.2.3":()=>"Liên kết ngân hàng thành công", "1.2.4":()=>"Ghé trang chủ VinPay", "1.2.5":n=>`Nạp tiền vào ví thành công ${n} lần`,"1.2.6":n=>`Quét QR thanh toán ${n} lần`,"1.2.7":n=>`Thanh toán hóa đơn ${n} lần`,"1.2.8":n=>`Chuyển tiền thành công ${n} lần`,"1.2.9":()=>"Kích hoạt Sinh lời tự động", "1.2.10":n=>`Duy trì số dư Sinh lời ${n} ngày${n>=5?" liên tiếp":""}`,"1.2.11":n=>`Nạp tiền vào Sinh lời trong ${n} ngày khác nhau`,
}
const missionGoal=(id:string,n:number)=>missionGoals[id]?.(n)??`Thực hiện nhiệm vụ ${n} lần`

/** Campaign copy from workbook Mission!B7:G28. No simulated transaction is rewarded. */
export default function CampaignMissions() {
  const style=useGameStyle()
  const [group, setGroup] = useState("VinClub")
  const [expanded, setExpanded] = useState<string | null>(null)
  return <div className="ct-campaign-missions">
    <div className="ct-missions-hero"><img src={styleAsset(style==='wireframe'?'vinyl':style,'mission-medallion.webp')} alt=""/><div><strong>Sổ nhiệm vụ Tết</strong><p>Khám phá VinClub và VinPay.<br/>Chọn một thẻ để xem cách hoàn thành.</p></div></div>
    <div className="ct-mission-tabs" role="tablist" aria-label="Nhóm nhiệm vụ">
      {["VinClub", "VinPay"].map(name => <Button key={name} variant="secondary" role="tab" id={`missions-tab-${name}`} aria-controls="missions-panel" aria-selected={group === name} tabIndex={group===name?0:-1} onKeyDown={event=>{if(["ArrowLeft","ArrowRight","Home","End"].includes(event.key)){event.preventDefault();const next=event.key==="Home"?"VinClub":event.key==="End"?"VinPay":group==="VinClub"?"VinPay":"VinClub";setGroup(next);setExpanded(null);document.getElementById(`missions-tab-${next}`)?.focus()}}} onClick={() => { setGroup(name); setExpanded(null) }}>{name === "VinClub" ? <Sparkles size={16}/> : <Wallet size={16}/>} {name}<span>{missions.filter(m => m.group === name).length}</span></Button>)}
    </div>
    <div role="tabpanel" id="missions-panel" aria-labelledby={`missions-tab-${group}`}>
      {missions.filter(m => m.group === group).map(m => <article className="ct-mission-card" key={m.id}>
        <div className="ct-mission-summary"><span className="ct-mission-art"><img src={styleAsset(style==='wireframe'?'vinyl':style,m.group==='VinPay'?'reward-card.webp':m.category.toLowerCase().includes('voucher')?'reward-envelope.webp':'reward-basket.webp')} alt=""/></span><div><small>{m.category}</small><h3>{m.title}</h3></div></div>
        <div className="ct-mission-objective"><small>{m.thresholds.length>1?"MỤC TIÊU ĐẦU TIÊN":"MỤC TIÊU"}</small><strong>{missionGoal(m.id,m.thresholds[0])}</strong></div>
        <Button variant="secondary" className="ct-mission-details" aria-label={`${expanded===m.id?'Thu gọn':'Xem cách hoàn thành'}: ${m.title}`} aria-expanded={expanded===m.id} aria-controls={`mission-${m.id}`} onClick={()=>setExpanded(expanded===m.id?null:m.id)}>{expanded===m.id?'Thu gọn':'Xem cách hoàn thành'}<ChevronDown size={18}/></Button>
        {expanded === m.id && <div className="ct-mission-condition" id={`mission-${m.id}`}>{m.thresholds.length>1&&<div className="ct-mission-next-goals"><h4>Các mốc tiếp theo</h4><ol>{m.thresholds.slice(1).map(n=><li key={n}>{missionGoal(m.id,n)}</li>)}</ol></div>}<h4>Cách tính hoàn thành</h4><p>{m.id==="1.2.10"?"Duy trì số dư Sinh lời tại thời điểm chốt ngày 23:59:59. Mốc 1 và 3 tính tổng số ngày đạt; mốc 5 và 7 cần các ngày liên tiếp. Ngày không đạt làm chuỗi về 0, các mốc đã hoàn thành vẫn được giữ.":m.id==="1.2.11"?"Tính số ngày khác nhau có giao dịch nạp hợp lệ vào Sinh lời, từ ví VinPay hoặc ngân hàng liên kết. Không tính khoản hệ thống tự chuyển lãi. Các ngày không cần liên tiếp.":m.condition}</p>{m.audience && <small>Dành cho: {m.audience}</small>}{m.condition.includes("[X]") || m.condition.includes("[Y]") ? <small>Mức tiền áp dụng cho nhiệm vụ này chưa được chốt.</small> : null}</div>}
      </article>)}
    </div>
  </div>
}
