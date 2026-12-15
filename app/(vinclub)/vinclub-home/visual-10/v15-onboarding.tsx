"use client";
/* Signup: three product pillars, existing phone/OTP verification, then the shared envelope reveal.
 * Controls use the canonical VSP Design OS DLS. Demo OTP is 246810. */
import {useCallback,useEffect,useRef,useState,type PointerEvent as RPointerEvent} from "react";
import {Wifi} from "lucide-react";
import {Button,BackButton,PhoneField,PinInput,Keypad} from "@vinclub/home-kit/onboarding/controls";
import {VinCareCardFlip} from "./vincare-card-flip";
import {SignupUtilitiesScene} from "./signup-utilities-scene";
import {MemberCardEnvelopeExperience} from "../member-card-envelope/envelope-experience";
import "./v15-onboarding.css";
import "./signup-motion.css";

type Path="signup"|"login";
type Step="stories"|"phone"|"otp"|"welcome";

const STORIES=[
 {id:"utilities",label:"Tiện ích",lines:["Đa dạng", "tiện ích."],description:"Thanh toán, chuyển tiền, hóa đơn, nạp rút và nhiều tiện ích khác trong VinClub.",art:null,alt:"Logo V-Smart 3D và các dịch vụ thanh toán"},
 {id:"shopping",label:"Mua sắm",lines:["Chọn điều", "bạn yêu thích."],description:"Khám phá sản phẩm, dịch vụ và trải nghiệm từ các thương hiệu trong hệ sinh thái Vingroup.",art:"/vinclub-assets/icons/shopping.webp",alt:"Túi mua sắm VinClub"},
 {id:"care",label:"VinCare",lines:["Quyền lợi", "dành cho bạn."],description:"Theo dõi quyền lợi hội viên, khám phá ưu đãi theo hạng và đổi VPoint cho ưu đãi phù hợp.",art:null,alt:"Các mẫu thẻ hội viên VinClub lật và xoay 3D"},
] as const;
const DEMO_PHONE="912345678";
const DEMO_OTP="246810";
const CONTOUR="M10.242382 6.290798C10.242382 6.290798 17.573054 5.798374 17.36324 8.059235 17.157706 10.315811 13.475242 16.049323 0 20.361229 0 20.361229 11.321429 21.919852 19.555586 13.762768 19.555586 13.762768 12.82439 27.580567 21.26408 35.249509 29.699488 42.905607 40.16025 42.370367 40.16025 42.370367 40.16025 42.370367 29.523926 40.469186 27.618466 33.875009 25.717288 27.27655 29.46398 18.537127 32.315748 12.533855 35.167516 6.530586 34.51666 .527313 26.547984 .946941 18.583588 1.362289 12.413324 5.21175 10.238103 6.290798H10.242382Z";

const formatPhone=(digits:string)=>[digits.slice(0,3),digits.slice(3,6),digits.slice(6,9)].filter(Boolean).join(" ");
const phoneValid=(digits:string)=>digits.length===9&&/^[35789]/.test(digits);

function StatusBar(){
 return <div className="gold-status v15ob-status" aria-hidden="true"><span>9:41</span><span><svg viewBox="0 0 28 20"><g fill="currentColor"><rect x="1" y="13" width="4" height="6" rx="1"/><rect x="8" y="9" width="4" height="10" rx="1"/><rect x="15" y="5" width="4" height="14" rx="1"/><rect x="22" y="1" width="4" height="18" rx="1"/></g></svg><Wifi size={24} strokeWidth={3}/><span className="gold-battery"/></span></div>;
}

/** Same feather contour as the V15 Home ground, static and quieter so the story art leads. */
function Contour(){
 return <svg className="v15ob-contour" viewBox="0 0 480 600" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth=".6">{Array.from({length:26},(_,i)=>{const scale=3+i*.55;return <path key={i} d={CONTOUR} vectorEffect="non-scaling-stroke" transform={`translate(${285-scale*20} ${260+scale*21}) scale(${scale} ${-scale})`} opacity={.5-i*.014}/>})}</g></svg>;
}

export function V15Onboarding({active,leaving,onLeave,onDone,getCardTarget}:{
 /** false while the launch splash still covers the screen: stories wait before auto-advancing. */
 active:boolean;
 leaving:boolean;
 /** handoff=true: the welcome card flies into the Home card (new member). */
 onLeave:(handoff:boolean)=>void;
 onDone:()=>void;
 getCardTarget:()=>DOMRect|null;
}){
 const [step,setStep]=useState<Step>("stories");
 const [path,setPath]=useState<Path>("signup");
 const [index,setIndex]=useState(0);
 const [held,setHeld]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [phone,setPhone]=useState("");
 const [otp,setOtp]=useState("");
 const [verifying,setVerifying]=useState(false);
 const [resendIn,setResendIn]=useState(59);
 const root=useRef<HTMLElement>(null);
 const press=useRef<{x:number;y:number;t:number}|null>(null);
 const holdTimer=useRef<number|undefined>(undefined);
 const handoff=useRef(false);
 const [otpError,setOtpError]=useState(false);
 const [agreed,setAgreed]=useState(false);

 useEffect(()=>{const query=matchMedia("(prefers-reduced-motion: reduce)");const sync=()=>setReduced(query.matches);sync();query.addEventListener("change",sync);return()=>query.removeEventListener("change",sync)},[]);
 useEffect(()=>{if(active&&step==="stories")root.current?.focus({preventScroll:true})},[active,step]);

 const goStory=useCallback((delta:number)=>setIndex(value=>Math.max(0,Math.min(STORIES.length-1,value+delta))),[]);
 const autoplay=false; // Feature intros advance by swipe/tap, so users control reading time.
 const paused=held||!autoplay;

 const begin=(next:Path)=>{setPath(next);setStep("phone")};
 const sendCode=()=>{setOtp("");setOtpError(false);setVerifying(false);setResendIn(59);setStep("otp")};

 /* OTP: resend countdown, then verify once all six digits are in. */
 useEffect(()=>{if(step!=="otp"||resendIn<=0)return;const timer=window.setTimeout(()=>setResendIn(value=>value-1),1000);return()=>window.clearTimeout(timer)},[step,resendIn]);
 useEffect(()=>{if(step!=="otp"||otp.length<6)return;setVerifying(true);const timer=window.setTimeout(()=>{if(otp!==DEMO_OTP){setOtpError(true);setVerifying(false);return}if(path==="signup"){setStep("welcome");setVerifying(false)}else{handoff.current=false;onLeave(false)}},900);return()=>window.clearTimeout(timer)},[otp,step,path,onLeave]);

 /* Returning members fade into Home. The verified signup branch delegates flight timing to the existing envelope. */
 useEffect(()=>{if(!leaving||step==="welcome")return;const timer=window.setTimeout(onDone,reduced?0:460);return()=>window.clearTimeout(timer)},[leaving,step,reduced,onDone]);
 const changeOtp=(value:string)=>{setOtpError(false);setOtp(value)};
 const typeDigit=(digit:string)=>{
  if(step==="phone")setPhone(value=>value.length===0&&digit==="0"?value:value.length>=9?value:value+digit);
  if(step==="otp"&&!verifying){setOtpError(false);setOtp(value=>value.length>=6?value:value+digit)};
 };
 const backspace=()=>{if(step==="phone")setPhone(value=>value.slice(0,-1));if(step==="otp"&&!verifying){setOtpError(false);setOtp(value=>value.slice(0,-1))}};
 const back=()=>{if(step==="otp")setStep("phone");else if(step==="phone")setStep("stories")};

 const onKeyDown=(event:React.KeyboardEvent)=>{
  if(leaving)return;
  if(step==="stories"){if(event.key==="ArrowRight")goStory(1);if(event.key==="ArrowLeft")goStory(-1);return}
  if(!(event.target instanceof HTMLInputElement)&&(step==="phone"||step==="otp")&&/^[0-9]$/.test(event.key)){event.preventDefault();typeDigit(event.key)}
  if(!(event.target instanceof HTMLInputElement)&&(step==="phone"||step==="otp")&&event.key==="Backspace"){event.preventDefault();backspace()}
  if(step==="phone"&&event.key==="Enter"&&phoneValid(phone)){event.preventDefault();sendCode()}
  if(event.key==="Escape"&&(step==="phone"||step==="otp"))back();
 };

 /* Story gestures: tap left 30% = back, elsewhere = next; hold = pause; horizontal swipe = page. */
 const onStoryDown=(event:RPointerEvent<HTMLDivElement>)=>{press.current={x:event.clientX,y:event.clientY,t:performance.now()};holdTimer.current=window.setTimeout(()=>setHeld(true),220)};
 const onStoryUp=(event:RPointerEvent<HTMLDivElement>)=>{
  window.clearTimeout(holdTimer.current);setHeld(false);
  const start=press.current;press.current=null;if(!start)return;
  const dx=event.clientX-start.x,dy=event.clientY-start.y,long=performance.now()-start.t>220;
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)){goStory(dx<0?1:-1);return}
  if(long||Math.abs(dx)>10||Math.abs(dy)>10)return;
  const box=event.currentTarget.getBoundingClientRect();
  goStory(event.clientX-box.left<box.width*.3?-1:1);
 };
 const onStoryCancel=()=>{window.clearTimeout(holdTimer.current);setHeld(false);press.current=null};

 const story=STORIES[index];
 const phoneError=phone.length===9&&!phoneValid(phone);
 const canSend=phoneValid(phone)&&(path!=="signup"||agreed);

 return <section ref={root} tabIndex={-1} className="v15ob" data-step={step} data-leaving={leaving&&step!=="welcome"||undefined} data-envelope-entering={leaving&&step==="welcome"||undefined} data-handoff={leaving&&handoff.current||undefined} role="dialog" aria-modal="true" aria-label="Chào mừng đến VinClub" onKeyDown={onKeyDown}>
  {/* ── Stories ── */}
  <div className="v15ob-screen v15ob-stories" hidden={step!=="stories"} data-story={story.id}>
   <div className="v15ob-ground" aria-hidden="true">
    <Contour/>
    {STORIES.map((item,at)=><figure key={item.id} className={`v15ob-art v15ob-art--${item.id}`} data-current={at===index||undefined}>{item.art?<img src={item.art} alt="" draggable={false}/>:null}</figure>)}
   </div>
   <StatusBar/>
   <div className="v15ob-progress" role="group" aria-label="Các trang giới thiệu" data-paused={paused||undefined}>
    {STORIES.map((item,at)=><button type="button" key={item.id} aria-label={`Trang ${at+1} trên ${STORIES.length}: ${item.label}`} aria-current={at===index?"step":undefined} data-state={at<index?"done":at===index?"current":"next"} onClick={()=>setIndex(at)}>
     <span key={at===index?`${item.id}-${index}`:item.id}  data-run={at===index&&autoplay||undefined} data-full={at<index||(at===index&&!autoplay)||undefined} onAnimationEnd={()=>{if(at===index)goStory(1)}}/>
    </button>)}
   </div>
   <div className="v15ob-tap" onPointerDown={onStoryDown} onPointerUp={onStoryUp} onPointerCancel={onStoryCancel} onPointerLeave={onStoryCancel} aria-hidden="true"/>
   {story.id==="utilities"&&step==="stories"&&<div className="v15ob-services-stage"><SignupUtilitiesScene active={active} reduced={reduced}/></div>}
   {story.id==="care"&&step==="stories"&&<div className="v15ob-orbit-stage"><VinCareCardFlip active={active} reduced={reduced}/></div>}
   <div className="v15ob-headline-wrap" key={story.id} aria-live="polite"><p className="v15ob-pillar">{story.label}</p><h1 className="v15ob-headline"><span>{story.lines[0]}</span><span>{story.lines[1]}</span></h1><p className="v15ob-description">{story.description}</p><p className="sr-only">{story.alt}</p></div>
   <footer className="v15ob-dock">
    <Button variant="primary" className="v15ob-cta" onClick={()=>begin("signup")}>Bắt đầu</Button>
    <Button variant="secondary" className="v15ob-cta" onClick={()=>begin("login")}>Tôi đã có tài khoản</Button>
    <div className="v15ob-indicator" aria-hidden="true"/>
   </footer>
  </div>

  {/* ── Phone number ── */}
  {step==="phone"&&<div className="v15ob-screen v15ob-auth">
   <StatusBar/>
   <BackButton onClick={back}/>
   <div className="v15ob-auth-body">
    <p className="v15ob-kicker">{path==="signup"?"Tạo tài khoản":"Đăng nhập"}</p>
    <h1 className="v15ob-auth-title">Số điện thoại<br/><span className="v15ob-gold-text">của bạn</span></h1>
    <div className="v15ob-field-wrap"><PhoneField value={phone} onChange={setPhone} error={phoneError}/></div>
   </div>
   <div className="v15ob-auth-foot">
    {path==="signup"&&<div className="v15ob-consent"><button type="button" role="checkbox" aria-checked={agreed} aria-labelledby="v15ob-consent-label" className="v15ob-checkbox" data-checked={agreed||undefined} onClick={()=>setAgreed(value=>!value)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><p id="v15ob-consent-label">Tôi đồng ý với <a href="#" onClick={e=>e.preventDefault()}>Điều khoản sử dụng</a> và <a href="#" onClick={e=>e.preventDefault()}>Chính sách bảo mật</a> của VinClub.</p></div>}
    <Button variant="primary" className="v15ob-cta" disabled={!canSend} onClick={()=>{if(canSend)sendCode()}}>Gửi mã xác thực</Button>
   </div>
   <Keypad suggestion={phone.length<9?{label:"Số của tôi",value:`+84 ${formatPhone(DEMO_PHONE)}`}:undefined} onDigit={typeDigit} onBackspace={backspace} onSuggestion={()=>setPhone(DEMO_PHONE)}/>
  </div>}

  {/* ── OTP ── */}
  {step==="otp"&&<div className="v15ob-screen v15ob-auth">
   <StatusBar/>
   <BackButton onClick={back}/>
   <div className="v15ob-auth-body">
    <p className="v15ob-kicker">Xác thực</p>
    <h1 className="v15ob-auth-title">Nhập mã<br/><span className="v15ob-gold-text">xác thực</span></h1>
    <p className="v15ob-auth-copy">Đã gửi tới <strong>+84 {formatPhone(phone)}</strong>. <button type="button" className="v15ob-link" onClick={()=>setStep("phone")}>Đổi số</button></p>
    <div className="v15ob-field-wrap"><PinInput value={otp} onChange={changeOtp} verifying={verifying} error={otpError}/></div>
    <p className="v15ob-field-note" role="status">{otpError?<span role="alert" className="v15ob-otp-error">Mã xác thực chưa đúng. Vui lòng thử lại.</span>:verifying?<span className="v15ob-verifying"><i aria-hidden="true"/>Đang xác thực…</span>:resendIn>0?`Gửi lại mã sau 0:${String(resendIn).padStart(2,"0")}`:<button type="button" className="v15ob-link" onClick={()=>{setOtp("");setResendIn(59)}}>Gửi lại mã</button>}</p>
   </div>
   <Keypad suggestion={otp.length===0?{label:"Từ Tin nhắn",value:`${DEMO_OTP.slice(0,3)} ${DEMO_OTP.slice(3)}`}:undefined} onDigit={typeDigit} onBackspace={backspace} onSuggestion={()=>changeOtp(DEMO_OTP)}/>
  </div>}

  {/* Existing four-flap envelope, reached only after OTP verification. */}
  {step==="welcome"&&<MemberCardEnvelopeExperience tier="Thành viên" embedded getCardTarget={getCardTarget} onEnter={()=>{handoff.current=true;onLeave(true)}} onComplete={onDone}/>}

 </section>;
}
