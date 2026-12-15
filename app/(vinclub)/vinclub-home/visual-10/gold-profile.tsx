"use client";
/* V15 Home › Hồ sơ. Glass profile with the VinClub v1 Tài khoản content (Figma yn9dmCEvFll3VRFG9DdbKt · Nhóm · Tài khoản,
   flows 04 and 20–25), mapped to X and kept 2–3 levels deep: profile → panel → sub-panel (a small stack).
   Left out on purpose (v1 → X decisions): Liên kết tài khoản thương hiệu (PnL Link excluded), Sự kiện của bạn (events/tickets
   excluded), Voucher của bạn (lives in Tiện ích › VPoint › Đổi ưu đãi). Labels used by the Design Engine cases are unchanged:
   Thông tin tài khoản (first input = name), Ngôn ngữ, Cài đặt thông báo, Bảo mật & đăng nhập, Trợ giúp & hỗ trợ, Hộp thư. */
import {createContext,useContext,useEffect,useLayoutEffect,useRef,useState,type ComponentType,type ReactNode} from "react";
import {Bell,Check,ChevronLeft,ChevronRight,Copy,CreditCard,ExternalLink,FileText,Fingerprint,Gift,Globe,HelpCircle,IdCard,Info,KeyRound,Lock,LogOut,Mail,MessageSquare,Phone,Share2,ShieldCheck,Smartphone,Sparkles,Star,Ticket,Trash2,UserPlus,UserRound,Users,Wallet,X} from "lucide-react";
import {HomeStatusBar} from "@vsp-dls/home-header";
import {Button as LegacyButton} from "@vinclub/components/ui/button";
import {Button as DSButton} from "@vsp/design-system/components/base/button/button";
import {ItemListItem} from "@vsp/design-system/components/composite/item-list/item-list";
import {Toggle} from "@vsp/design-system/components/base/toggle/toggle";
import {Radio} from "@vsp/design-system/components/base/radio/radio";
import {Chip} from "@vsp/design-system/components/base/chip/chip";
import {TextField} from "@vsp/design-system/components/composite/text-field/text-field";
import {TextArea} from "@vsp/design-system/components/composite/text-area/text-area";
import {Header} from "@vsp/design-system/components/composite/header/header";
import {DateField} from "@vsp/design-system/components/composite/date-field/date-field";
import {SheetHeader} from "@vsp/design-system/components/composite/sheet-header/sheet-header";
import {InformMessage} from "@vsp/design-system/components/composite/inform-message/inform-message";
import {TextButton} from "@vsp/design-system/components/base/text-button/text-button";
import {HugeiconsIcon} from "@hugeicons/react";
import {Camera01Icon,Image02Icon,SquareLock02Icon,Tick02Icon} from "@hugeicons/core-free-icons";
import "@vinclub/home-kit/react/styles/overlays/search-dialog-tokens.css";
const DSPanel=createContext(false);
function Button(props:React.ComponentProps<typeof LegacyButton>){const panel=useContext(DSPanel);if(!panel)return <LegacyButton {...props}/>;const {className,...rest}=props;return <DSButton {...rest}/>}

import {ProfileGlassIcon} from "./profile-glass-icon";
import {playProfileTransition} from "./profile-motion";
import "./gold-profile.css";
import "./gold-profile-v1.css";
import "./profile-ds-consumer.css";

/* v1 content (STAGING 1.6.0 screenshots 20-xx…25-xx, 04-xx). Member data is sample. */
const APP_VERSION="1.6.0 (894)";
const HOTLINE={label:"1900 2323 89 (Nhánh 0)",href:"tel:1900232389,,0"};
const SUPPORT_EMAIL="support@vinclub.vn";
const REF_CODE="VCBREF-ZLWTG4";
const REFERRALS={done:[{name:"Nguyễn Thu Hà",date:"02/11/2026"}],pending:[] as {name:string;date:string}[]};
const BRANDS=["VinClub","VinFast","Vinmec","Vinpearl","Vinhomes","Vinschool","Green SM"];
const ISSUES=["Nạp VPoint","Chuyển VPoint","Tích VPoint","Tiêu VPoint","Xét hạng","Khác"];
const LIKES=["Ứng dụng dễ sử dụng","Hỗ trợ khách hàng","Tính năng tích tiêu điểm","Tính năng ưu đãi thành viên","Voucher"];
const IMPROVE=["Dịch vụ chăm sóc khách hàng","Chức năng ứng dụng","Phương thức đăng nhập"];
/* Only questions whose answers come from v1 (25-07, Nguyên tắc xét hạng, Green SM policy) or vinclub.vn. */
const FAQ:{q:string;a:string[]}[]=[
 {q:"Tính năng cho tặng điểm",a:["Bên tặng: thành viên hạng Vàng trở lên đã xác thực định danh (eKYC). Bên nhận: thành viên ở hạng bất kỳ đã eKYC.","Cách tặng: vào VPoint › Chuyển VPoint, nhập số điện thoại hoặc email người nhận và số VPoint, xác nhận bằng mã PIN.","Giới hạn bên tặng: tối thiểu 10 VPoint/giao dịch, tối đa 10.000 VPoint/giao dịch và 50.000 VPoint/tháng/tài khoản."]},
 {q:"Tính năng Nạp điểm",a:["Nạp VPoint sau khi xác thực eKYC, tối thiểu 10 VPoint/lần và tối đa 5.000 VPoint/ngày."]},
 {q:"Căn cứ tích VPoint là giá trên hóa đơn hay giá bán?",a:["VPoint được tích trên giá trị bạn thanh toán cuối cùng của đơn hàng (gồm thuế GTGT), sau khi đã trừ chiết khấu, khuyến mại nếu có."]},
 {q:"Điểm VPoint có thể sử dụng vào những việc gì?",a:["Thanh toán đơn hàng online, offline và đổi voucher tại Tiện ích › VPoint › Đổi ưu đãi."]},
 {q:"Khi đạt mức điều kiện xét hạng, tôi cần làm gì để được lên hạng?",a:["Không cần thao tác: hệ thống nâng hạng ngay khi bạn đạt đủ điều kiện. Doanh số xét hạng = doanh số năm nay + 30% doanh số năm trước."]},
];
const DELETE_TERMS=["toàn bộ 12.450 VPoint tích lũy sẽ bị xóa và không thể hoàn lại","tất cả voucher chưa sử dụng sẽ bị xóa và không thể hoàn lại","thông tin cá nhân sẽ bị xóa khỏi hệ thống","thông tin giới thiệu bạn bè và các quyền lợi liên quan sẽ bị xóa","tất cả doanh số đã tích lũy tại các công ty thành viên trong Hệ sinh thái Vingroup sẽ bị xóa"];

type Props={tier:string;onClose:()=>void;onMembership:()=>void;onOffers:()=>void;onNotifications:()=>void;onMotion:()=>void;motionEnabled:boolean};
type Icon=ComponentType<{size?:number;strokeWidth?:number}>;

/* Row helpers live at module level so they keep their identity across renders (focus stays on a toggled switch/chip). */
const LegacyRow=({label,Icon,onClick,value}:{label:string;Icon:Icon;onClick:()=>void;value?:string})=><Button variant="secondary" className="gp-row" onClick={onClick}><Icon size={19} strokeWidth={1.7}/><span>{label}</span>{value&&<small>{value}</small>}<ChevronRight size={15}/></Button>;
const Row=(props:{label:string;Icon:Icon;onClick:()=>void;value?:string})=>useContext(DSPanel)?<ItemListItem label={props.label} prefix={<props.Icon size={24}/>} metadata={props.value} showChevron onPress={props.onClick}/>:<LegacyRow {...props}/>;
const SwitchRow=({label,Icon,on,onChange}:{label:string;Icon:Icon;on:boolean;onChange:()=>void})=><ItemListItem label={label} prefix={<Icon size={24}/>} suffix={<Toggle aria-label={label} checked={on} onChange={onChange}/>}/>;
const LinkRow=({label,Icon,href,value}:{label:string;Icon:Icon;href:string;value?:string})=><a href={href} {...(href.startsWith("http")?{target:"_blank",rel:"noopener noreferrer"}:{})}><ItemListItem label={label} metadata={value} prefix={<Icon size={24}/>} showChevron/></a>;
const Choice=({label,on,onClick,role="radio"}:{label:string;on:boolean;onClick:()=>void;role?:"radio"|"checkbox"})=><Chip selected={on} role={role} aria-checked={on} onClick={onClick}>{label}</Chip>;
const Section=({title,children}:{title:string;children:ReactNode})=><><h3 className="gp-section-title">{title}</h3><section className="gp-group" aria-label={title}>{children}</section></>;

export function GoldProfile({tier,onClose,onMembership,onOffers,onNotifications,onMotion,motionEnabled}:Props){
 const root=useRef<HTMLElement>(null),scene=useRef<HTMLDivElement>(null),closing=useRef(false),motionCleanup=useRef<(()=>void)|null>(null);
 /* Panel stack: [] = profile; ["Bảo mật & đăng nhập","Đổi mã PIN"] = third level. */
 const [stack,setStack]=useState<string[]>([]);
 const panel=stack.at(-1)??"";
 const [name,setName]=useState("Minh"),[draft,setDraft]=useState("Minh");
 const [gender,setGender]=useState("Nam");
 const [birth,setBirth]=useState(new Date(1990,0,8)),[birthDraft,setBirthDraft]=useState<Date|undefined>(new Date(1990,0,8));
 /* Thông tin tài khoản (Revolut "Personal details"): each field edits in its own in-panel sheet, saved there. */
 const [edit,setEdit]=useState<null|"name"|"birth"|"gender"|"photo">(null);
 const [notifications,setNotifications]=useState({activity:true,offers:true});
 const [language,setLanguage]=useState("Tiếng Việt");
 const [answer,setAnswer]=useState(false);
 const [biometric,setBiometric]=useState(false),[autoLock,setAutoLock]=useState(true);
 const [pin,setPin]=useState({step:"current" as "current"|"new"|"done",value:""});
 const [agreed,setAgreed]=useState<number[]>([]);
 const [request,setRequest]=useState({brand:"",issue:"",text:"",sent:false});
 const [rating,setRating]=useState({stars:0,likes:[] as string[],improve:[] as string[],note:"",sent:false});
 const [faqOpen,setFaqOpen]=useState<number|null>(null);
 const [referralTab,setReferralTab]=useState<"done"|"pending">("done");
 const [logout,setLogout]=useState(false);
 const [note,setNote]=useState("");
 useEffect(()=>{if(!note)return;const timer=setTimeout(()=>setNote(""),2600);return()=>clearTimeout(timer);},[note]);
 const close=(action?:()=>void)=>{
  if(closing.current)return;closing.current=true;
  const done=()=>{onClose();action?.();};
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||!scene.current||!root.current){done();return;}
  motionCleanup.current=playProfileTransition(root.current,scene.current,true,done);
 };
 useLayoutEffect(()=>{
  const node=scene.current;if(!node)return;
  if(!root.current)return;
  motionCleanup.current=playProfileTransition(root.current,node);
  root.current?.querySelector<HTMLButtonElement>('button[aria-label="Đóng hồ sơ"]')?.focus({preventScroll:true});
  return()=>motionCleanup.current?.();
 },[]);
 /* Each panel opens fresh: unsaved drafts and half-done forms don't survive leaving it. */
 const open=(title:string)=>{
  setStack(current=>[...current,title]);setAnswer(false);
  if(title==="Thông tin tài khoản"){setDraft(name);setEdit(null);}
  if(title==="Đổi mã PIN")setPin({step:"current",value:""});
  if(title==="Hủy tài khoản")setAgreed([]);
  if(title==="Gửi yêu cầu hỗ trợ")setRequest({brand:"",issue:"",text:"",sent:false});
  if(title==="Đánh giá trải nghiệm")setRating({stars:0,likes:[],improve:[],note:"",sent:false});
  if(title==="Câu hỏi thường gặp")setFaqOpen(null);
 };
 const back=()=>{setEdit(null);setStack(current=>current.slice(0,-1));};
 const openEdit=(field:"name"|"birth"|"gender"|"photo")=>{setDraft(name);setBirthDraft(birth);setEdit(field);};
 const dmy=(date:Date)=>`${String(date.getDate()).padStart(2,"0")}/${String(date.getMonth()+1).padStart(2,"0")}/${date.getFullYear()}`;
 const toggle=(list:string[],value:string)=>list.includes(value)?list.filter(item=>item!==value):[...list,value];
 const copyCode=async()=>{try{await navigator.clipboard.writeText(REF_CODE);setNote("Đã sao chép mã giới thiệu");}catch{setNote(`Mã giới thiệu: ${REF_CODE}`);}};
 const shareLink=async()=>{const url=`https://vinclub.vn/?ref=${REF_CODE}`;try{if(navigator.share){await navigator.share({title:"VinClub",text:`Dùng mã ${REF_CODE} khi đăng ký VinClub`,url});return;}await navigator.clipboard.writeText(url);setNote("Đã sao chép liên kết giới thiệu");}catch{/* share sheet dismissed */}};


 const detail=():ReactNode=>{switch(panel){
  /* v1 04-01 (Figma Sitemap STAGING · Luồng 04) has 6 items: ảnh đại diện, họ tên, ngày sinh, giới tính (editable) +
     email, số điện thoại (locked). Laid out like Revolut Personal details: avatar on top, grouped rows, one sheet per field. */
  case "Thông tin tài khoản":return <div className="gp-stack gp-account">
   <div className="gp-account-head"><span className="gp-account-avatar" aria-hidden="true">{name.trim().charAt(0).toUpperCase()}</span><TextButton label="Thay đổi ảnh đại diện" leftIcon={<HugeiconsIcon icon={Camera01Icon} size={20}/>} onClick={()=>openEdit("photo")}/></div>
   <div><h3 className="gp-section-title">Thông tin cá nhân</h3><div className="gp-group">
    <ItemListItem label="Họ tên" metadata={name} showChevron onPress={()=>openEdit("name")}/>
    <ItemListItem label="Ngày sinh" metadata={dmy(birth)} showChevron onPress={()=>openEdit("birth")}/>
    <ItemListItem label="Giới tính" metadata={gender} showChevron onPress={()=>openEdit("gender")}/>
   </div></div>
   <div><h3 className="gp-section-title">Thông tin đăng nhập</h3><div className="gp-group">
    <ItemListItem label="Email" metadata="minh.nguyen@gmail.com" suffix={<HugeiconsIcon icon={SquareLock02Icon} size={20} aria-label="Không đổi được"/>}/>
    <ItemListItem label="Số điện thoại" metadata="0912 345 678" suffix={<HugeiconsIcon icon={SquareLock02Icon} size={20} aria-label="Không đổi được"/>}/>
   </div></div>
   <InformMessage body="Email và số điện thoại dùng để đăng nhập và liên kết thương hiệu nên không thể thay đổi."/>
  </div>;
  case "Ngôn ngữ":return <div className="gp-group">{["Tiếng Việt","English"].map(value=><ItemListItem key={value} label={value} suffix={<Radio aria-label={value} checked={language===value} onChange={()=>setLanguage(value)}/>}/>)}</div>;
  case "Cài đặt thông báo":return <div className="gp-group">{([{key:"activity",label:"Giao dịch & hoạt động",Icon:Wallet},{key:"offers",label:"Ưu đãi & đặc quyền",Icon:Gift}] as const).map(item=><SwitchRow key={item.key} label={item.label} Icon={item.Icon} on={notifications[item.key]} onChange={()=>setNotifications(previous=>({...previous,[item.key]:!previous[item.key]}))}/>)}</div>;

  case "Giới thiệu bạn bè":return <div className="gp-stack">
   <p className="gp-lead">Bạn và người được giới thiệu đều có cơ hội nhận phần thưởng.</p>
   <div className="gp-card"><span className="gp-label">Mã giới thiệu</span><strong className="gp-code">{REF_CODE}</strong>
    <div className="gp-actions"><Button variant="secondary" className="gp-action" onClick={copyCode}><Copy size={16} aria-hidden/>Sao chép mã</Button><Button variant="secondary" className="gp-action" onClick={shareLink}><Share2 size={16} aria-hidden/>Chia sẻ liên kết</Button></div></div>
   <div className="gp-card gp-stats"><div><span className="gp-label">Thành công</span><strong>{REFERRALS.done.length}</strong></div><div><span className="gp-label">Đang chờ</span><strong>{REFERRALS.pending.length}</strong></div></div>
   <div className="gp-group"><Row label="Giới thiệu của bạn" Icon={Users} value="Chi tiết" onClick={()=>{setReferralTab("done");open("Giới thiệu của bạn");}}/></div>
   <h3 className="gp-section-title">Cách thức hoạt động</h3>
   <ol className="gp-steps"><li>Chia sẻ mã hoặc đường dẫn giới thiệu cho người bạn muốn giới thiệu.</li><li>Người được giới thiệu tải ứng dụng và nhập mã của bạn khi đăng ký.</li><li>Người được giới thiệu đăng ký tài khoản thành công.</li></ol>
  </div>;
  case "Giới thiệu của bạn":{const list=REFERRALS[referralTab];return <div className="gp-stack">
   <div className="gp-chips" role="tablist" aria-label="Trạng thái giới thiệu">{([["done","Thành công"],["pending","Đang chờ"]] as const).map(([key,label])=><button key={key} type="button" role="tab" className="gp-chip" aria-selected={referralTab===key} aria-checked={referralTab===key} onClick={()=>setReferralTab(key)}>{label} · {REFERRALS[key].length}</button>)}</div>
   {list.length?<div className="gp-group">{list.map(item=><div key={item.name} className="gp-item"><UserRound size={19} strokeWidth={1.7} aria-hidden/><span>{item.name}</span><small>{item.date}</small></div>)}</div>:<p className="gp-empty">Chưa có lượt giới thiệu nào ở trạng thái này.</p>}
  </div>;}
  case "Giới thiệu khách hàng":return <div className="gp-stack">
   <p className="gp-lead">Giới thiệu khách hàng cho các đối tác của VinClub để nhận những phần quà đặc biệt hấp dẫn.</p>
   <div className="gp-group"><Row label="Chương trình đang diễn ra" Icon={Gift} onClick={()=>open("Chương trình giới thiệu")}/></div>
   <div className="gp-card gp-stats"><div><span className="gp-label">Đã giới thiệu</span><strong>0</strong></div></div>
  </div>;
  case "Chương trình giới thiệu":return <p className="gp-empty">Hiện chưa có chương trình giới thiệu khách hàng nào. Chương trình mới sẽ hiện ở đây.</p>;

  case "Bảo mật & đăng nhập":return <div className="gp-stack">
   <div className="gp-group">
    <div className="gp-item"><IdCard size={19} strokeWidth={1.7} aria-hidden/><span>Giấy tờ tuỳ thân</span><small className="gp-ok"><Check size={14} aria-hidden/>Đã xác thực</small></div>
    <Row label="Đổi mã PIN" Icon={KeyRound} onClick={()=>open("Đổi mã PIN")}/>
    <SwitchRow label="Mở khóa bằng sinh trắc học" Icon={Fingerprint} on={biometric} onChange={()=>setBiometric(value=>!value)}/>
    <SwitchRow label="Tự động khóa ứng dụng" Icon={Lock} on={autoLock} onChange={()=>setAutoLock(value=>!value)}/>
   </div>
   <div className="gp-group"><Row label="Thiết bị hiện tại" Icon={Smartphone} value="Trình duyệt" onClick={()=>setAnswer(!answer)}/>{answer&&<p className="gp-answer">Bạn đang xem phiên trải nghiệm trên thiết bị này.</p>}</div>
   <div className="gp-group"><Button variant="secondary" className="gp-row gp-danger" onClick={()=>open("Hủy tài khoản")}><Trash2 size={19} strokeWidth={1.7}/><span>Hủy tài khoản</span><ChevronRight size={15}/></Button></div>
  </div>;
  case "Đổi mã PIN":return pin.step==="done"
   ?<div className="gp-stack"><p className="gp-result"><Check size={18} aria-hidden/>Đã ghi nhận mã PIN mới.</p><p className="gp-hint">Bản xem thử: chưa nối hệ thống, mã PIN thật không thay đổi.</p><Button onClick={back}>Xong</Button></div>
   :<form onSubmit={event=>{event.preventDefault();if(pin.value.length===6)setPin(current=>({step:current.step==="current"?"new":"done",value:""}));}}>
    <label>{pin.step==="current"?"Nhập mã PIN hiện tại":"Nhập mã PIN mới"}<input key={pin.step} type="password" inputMode="numeric" autoComplete="off" maxLength={6} value={pin.value} onChange={event=>setPin(current=>({...current,value:event.target.value.replace(/\D/g,"").slice(0,6)}))} aria-describedby="gp-pin-hint"/></label>
    <p id="gp-pin-hint" className="gp-hint">Mã PIN gồm 6 chữ số{pin.step==="new"?", không trùng mã PIN hiện tại.":"."}</p>
    <Button type="submit" disabled={pin.value.length!==6}>{pin.step==="current"?"Tiếp tục":"Đổi mã PIN"}</Button>
   </form>;
  case "Hủy tài khoản":return <div className="gp-stack">
   <p className="gp-lead">Hủy tài khoản là hành động vĩnh viễn và không thể khôi phục. Vui lòng xác nhận từng mục để tiếp tục:</p>
   <div className="gp-group" role="group" aria-label="Cam kết khi hủy tài khoản">{DELETE_TERMS.map((term,index)=><button key={term} type="button" className="gp-check" role="checkbox" aria-checked={agreed.includes(index)} onClick={()=>setAgreed(current=>current.includes(index)?current.filter(item=>item!==index):[...current,index])}><span className="gp-box" aria-hidden>{agreed.includes(index)&&<Check size={14}/>}</span><span>Tôi hiểu và đồng ý {term}.</span></button>)}</div>
   <p className="gp-hint">Nếu chỉ muốn tạm ngưng sử dụng, bạn có thể đăng xuất hoặc tắt thông báo.</p>
   <div className="gp-actions"><Button variant="secondary" className="gp-action" onClick={back}>Thoát</Button><Button className="gp-action gp-action-danger" disabled={agreed.length<DELETE_TERMS.length} onClick={()=>{setNote("Bản xem thử: tài khoản không bị hủy");back();}}>Hủy tài khoản</Button></div>
  </div>;

  case "Trợ giúp & hỗ trợ":return <div className="gp-stack">
   <div className="gp-group"><LinkRow label="Hotline" Icon={Phone} href={HOTLINE.href} value={HOTLINE.label}/><LinkRow label="Email hỗ trợ" Icon={Mail} href={`mailto:${SUPPORT_EMAIL}`} value={SUPPORT_EMAIL}/></div>
   <div className="gp-group"><Row label="Gửi yêu cầu hỗ trợ" Icon={MessageSquare} onClick={()=>open("Gửi yêu cầu hỗ trợ")}/><Row label="Câu hỏi thường gặp" Icon={HelpCircle} onClick={()=>open("Câu hỏi thường gặp")}/><Row label="Đánh giá trải nghiệm" Icon={Star} onClick={()=>open("Đánh giá trải nghiệm")}/></div>
   <div className="gp-group"><Row label="Thông tin ứng dụng" Icon={Info} value={APP_VERSION.split(" ")[0]} onClick={()=>open("Thông tin ứng dụng")}/></div>
  </div>;
  case "Gửi yêu cầu hỗ trợ":return request.sent
   ?<div className="gp-stack"><p className="gp-result"><Check size={18} aria-hidden/>Đã gửi yêu cầu hỗ trợ.</p><p className="gp-hint">VinClub sẽ liên hệ lại qua số điện thoại hoặc email của bạn. Bản xem thử: yêu cầu chưa được gửi đi thật.</p><Button onClick={back}>Xong</Button></div>
   :<form onSubmit={event=>{event.preventDefault();if(request.brand&&request.issue&&request.text.trim())setRequest(current=>({...current,sent:true}));}}>
    <div className="gp-field"><span>Thương hiệu cần hỗ trợ</span><div className="gp-chips" role="radiogroup" aria-label="Thương hiệu cần hỗ trợ">{BRANDS.map(brand=><Choice key={brand} label={brand} on={request.brand===brand} onClick={()=>setRequest(current=>({...current,brand}))}/>)}</div></div>
    <div className="gp-field"><span>Vấn đề bạn đang gặp</span><div className="gp-chips" role="radiogroup" aria-label="Vấn đề bạn đang gặp">{ISSUES.map(issue=><Choice key={issue} label={issue} on={request.issue===issue} onClick={()=>setRequest(current=>({...current,issue}))}/>)}</div></div>
    <TextArea label="Mô tả chi tiết" rows={4} maxLength={500} value={request.text} onChange={value=>setRequest(current=>({...current,text:value}))} placeholder="Nhập nội dung"/>
    <Button type="submit" disabled={!request.brand||!request.issue||!request.text.trim()}>Gửi yêu cầu</Button>
   </form>;
  case "Đánh giá trải nghiệm":return rating.sent
   ?<div className="gp-stack"><p className="gp-result"><Check size={18} aria-hidden/>Cảm ơn bạn đã đánh giá.</p><p className="gp-hint">Bản xem thử: đánh giá chưa được gửi đi thật.</p><Button onClick={back}>Xong</Button></div>
   :<form onSubmit={event=>{event.preventDefault();if(rating.stars)setRating(current=>({...current,sent:true}));}}>
    <div className="gp-field"><span>Mức độ hài lòng với ứng dụng</span><div className="gp-stars" role="radiogroup" aria-label="Mức độ hài lòng">{[1,2,3,4,5].map(value=><button key={value} type="button" role="radio" aria-checked={rating.stars===value} aria-label={`${value} sao`} data-on={rating.stars>=value||undefined} onClick={()=>setRating(current=>({...current,stars:value}))}><Star size={28} aria-hidden/></button>)}</div></div>
    <div className="gp-field"><span>Bạn thích điều gì?</span><div className="gp-chips">{LIKES.map(item=><Choice key={item} role="checkbox" label={item} on={rating.likes.includes(item)} onClick={()=>setRating(current=>({...current,likes:toggle(current.likes,item)}))}/>)}</div></div>
    <div className="gp-field"><span>Cần cải thiện</span><div className="gp-chips">{IMPROVE.map(item=><Choice key={item} role="checkbox" label={item} on={rating.improve.includes(item)} onClick={()=>setRating(current=>({...current,improve:toggle(current.improve,item)}))}/>)}</div></div>
    <TextArea label="Ghi chú" rows={3} maxLength={300} value={rating.note} onChange={value=>setRating(current=>({...current,note:value}))}/>
    <Button type="submit" disabled={!rating.stars}>Gửi đánh giá</Button>
   </form>;
  case "Câu hỏi thường gặp":return <div className="gp-group gp-faq">{FAQ.map((item,index)=><div key={item.q}>
   <button type="button" className="gp-faq-q" aria-expanded={faqOpen===index} aria-controls={`gp-faq-${index}`} onClick={()=>setFaqOpen(current=>current===index?null:index)}><span>{item.q}</span><ChevronRight size={15} aria-hidden/></button>
   {faqOpen===index&&<div id={`gp-faq-${index}`} className="gp-faq-a">{item.a.map(line=><p key={line}>{line}</p>)}</div>}
  </div>)}</div>;
  case "Thông tin ứng dụng":return <div className="gp-stack">
   <div className="gp-card gp-about"><strong>VinClub</strong><span>Phiên bản ứng dụng {APP_VERSION}</span><small className="gp-ok"><Check size={14} aria-hidden/>Đã cập nhật phiên bản mới nhất</small></div>
   <div className="gp-group"><LinkRow label="Điều khoản và điều kiện sử dụng" Icon={FileText} href="https://vinclub.vn/"/><LinkRow label="Chính sách bảo vệ và xử lý dữ liệu" Icon={ShieldCheck} href="https://vinclub.vn/"/><LinkRow label="Website" Icon={Globe} href="https://vinclub.vn/" value="vinclub.vn"/></div>
   <p className="gp-company"><strong>Công ty cổ phần VinSmart Future</strong>Số 7, Đường Bằng Lăng 1, KĐT sinh thái Vinhomes Riverside, Phường Phúc Lợi, Thành phố Hà Nội, Việt Nam. Hotline {HOTLINE.label}.</p>
  </div>;
  default:return null;
 }};

 return <section ref={root} className="gold-profile" style={{backdropFilter:"var(--vsp-v15-profile-filter)",WebkitBackdropFilter:"var(--vsp-v15-profile-filter)"}} role="dialog" aria-modal="true" aria-label="Hồ sơ cá nhân" onKeyDown={event=>{
  if(event.key==="Escape"){event.preventDefault();if(logout)setLogout(false);else if(edit)setEdit(null);else if(panel)back();else close();}
  if(event.key==="Tab"){
   const items=[...event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled),input,textarea,a[href]')].filter(node=>node.offsetParent!==null);
   const first=items[0],last=items.at(-1);
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
   if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
  }
 }}>
  {/* The same V15 status bar as every other screen (was a "5G ▰" placeholder). */}
  <HomeStatusBar className="gold-status gp-status" ariaHidden/>
  <Button variant="secondary" className="gp-close" aria-label="Đóng hồ sơ" onClick={()=>close()}><X size={23}/></Button>
  <div className="gp-avatar" aria-hidden="true"><ProfileGlassIcon width={40} height={40}/></div>
  <div ref={scene} className="gp-scene" onScroll={event=>root.current?.style.setProperty("--profile-scroll",`${event.currentTarget.scrollTop}px`)}>
   <header className="gp-identity"><div className="gp-avatar-space" aria-hidden="true"/><h1>{name}</h1><p>Hội viên {tier}</p></header>
   <div className="gp-content">
    <section className="gp-features" aria-label="Hội viên và ưu đãi"><Button variant="secondary" className="gp-feature" onClick={()=>close(onMembership)}><CreditCard size={22}/><strong>{tier}</strong><small>Hạng thành viên</small></Button><Button variant="secondary" className="gp-feature" onClick={()=>close(onOffers)}><Gift size={22}/><strong>Ưu đãi đã lưu</strong><small>Ưu đãi của bạn</small></Button></section>
    <Section title="Tài khoản"><Row label="Thông tin tài khoản" Icon={UserRound} onClick={()=>open("Thông tin tài khoản")}/><Row label="VPoint" Icon={Wallet} value="12.450" onClick={()=>close(onMembership)}/><Row label="Ưu đãi & đặc quyền" Icon={Ticket} onClick={()=>close(onOffers)}/><Row label="Hộp thư" Icon={Mail} onClick={()=>close(onNotifications)}/></Section>
    <Section title="Dành cho bạn"><Row label="Giới thiệu bạn bè" Icon={UserPlus} onClick={()=>open("Giới thiệu bạn bè")}/><Row label="Giới thiệu khách hàng" Icon={Users} onClick={()=>open("Giới thiệu khách hàng")}/></Section>
    <Section title="Cài đặt"><Row label="Bảo mật & đăng nhập" Icon={ShieldCheck} onClick={()=>open("Bảo mật & đăng nhập")}/><Row label="Cài đặt thông báo" Icon={Bell} onClick={()=>open("Cài đặt thông báo")}/><Row label="Ngôn ngữ" Icon={Globe} value={language} onClick={()=>open("Ngôn ngữ")}/><Row label="Hiệu ứng thẻ 3D" Icon={Sparkles} value={motionEnabled?"Bật":"Tắt"} onClick={onMotion}/></Section>
    <Section title="Hỗ trợ"><Row label="Trợ giúp & hỗ trợ" Icon={HelpCircle} onClick={()=>open("Trợ giúp & hỗ trợ")}/></Section>
    <section className="gp-group"><Button variant="secondary" className="gp-row gp-danger" onClick={()=>setLogout(true)}><LogOut size={19} strokeWidth={1.7}/><span>Đăng xuất</span></Button></section>
    <p className="gp-version">Phiên bản ứng dụng {APP_VERSION}</p>
   </div>
  </div>
  {panel&&<DSPanel.Provider value={true}><section className="gp-ds-screen" role="region" aria-label={panel}>
   <Header title={panel} leading={<button type="button" aria-label={stack.length>1?`Quay lại ${stack.at(-2)}`:"Quay lại hồ sơ"} onClick={back} style={{width:44,height:44,display:"grid",placeItems:"center",background:"transparent",border:0,color:"inherit"}}><ChevronLeft size={24}/></button>}/>
   <div className="gp-ds-content">{detail()}</div>
   {panel==="Thông tin tài khoản"&&edit&&<div className="gp-sheet-backdrop" onClick={event=>{if(event.target===event.currentTarget)setEdit(null);}}>
    <div className="gp-sheet" role="dialog" aria-modal="true" aria-label={{name:"Họ tên",birth:"Ngày sinh",gender:"Giới tính",photo:"Ảnh đại diện"}[edit]}>
     <SheetHeader type="full" grabber title={{name:"Họ tên",birth:"Ngày sinh",gender:"Giới tính",photo:"Ảnh đại diện"}[edit]} leftIcon="close" onLeftPress={()=>setEdit(null)}/>
     <div className="gp-sheet-body">
      {edit==="name"&&<form onSubmit={event=>{event.preventDefault();if(draft.trim()){setName(draft.trim());setEdit(null);setNote("Đã cập nhật họ tên");}}}>
       <TextField name="fullName" label="Họ tên" value={draft} onChange={event=>setDraft(event.target.value)} maxLength={40} autoFocus helpText={`${draft.length}/40`}/>
       <Button type="submit" disabled={!draft.trim()||draft.trim()===name}>Lưu</Button>
      </form>}
      {edit==="birth"&&<form onSubmit={event=>{event.preventDefault();if(birthDraft){setBirth(birthDraft);setEdit(null);setNote("Đã cập nhật ngày sinh");}}}>
       <DateField label="Ngày sinh" value={birthDraft} onChange={setBirthDraft} max={new Date()}/>
       <Button type="submit" disabled={!birthDraft||birthDraft.getTime()===birth.getTime()}>Lưu</Button>
      </form>}
      {edit==="gender"&&<div className="gp-group" aria-label="Giới tính">{["Nam","Nữ","Khác"].map(value=><ItemListItem key={value} label={value} suffix={gender===value?<HugeiconsIcon icon={Tick02Icon} size={24} className="text-foreground-success" aria-label="Đang chọn"/>:undefined} onPress={()=>{setGender(value);setEdit(null);setNote("Đã cập nhật giới tính");}}/>)}</div>}
      {edit==="photo"&&<div className="gp-group">
       <ItemListItem label="Chụp ảnh" prefix={<HugeiconsIcon icon={Camera01Icon} size={24}/>} onPress={()=>{setEdit(null);setNote("Bản xem thử: mở máy ảnh của hệ thống");}}/>
       <ItemListItem label="Chọn từ thư viện" prefix={<HugeiconsIcon icon={Image02Icon} size={24}/>} onPress={()=>{setEdit(null);setNote("Bản xem thử: mở thư viện ảnh của hệ thống");}}/>
      </div>}
     </div>
    </div>
   </div>}
  </section></DSPanel.Provider>}
  {logout&&<div className="gp-dialog-backdrop" onClick={event=>{if(event.target===event.currentTarget)setLogout(false);}}><div className="gp-dialog" role="alertdialog" aria-modal="true" aria-labelledby="gp-logout-title" aria-describedby="gp-logout-text">
   <h2 id="gp-logout-title">Đăng xuất khỏi VinClub?</h2><p id="gp-logout-text">Bạn sẽ cần đăng nhập lại bằng số điện thoại hoặc email và mã PIN.</p>
   <div className="gp-actions"><Button variant="secondary" className="gp-action" onClick={()=>setLogout(false)} autoFocus>Hủy</Button><Button className="gp-action gp-action-danger" onClick={()=>{setLogout(false);setNote("Bản xem thử: không đăng xuất tài khoản");}}>Đăng xuất</Button></div>
  </div></div>}
  {note&&<p className="gp-toast" role="status">{note}</p>}
 </section>;
}
