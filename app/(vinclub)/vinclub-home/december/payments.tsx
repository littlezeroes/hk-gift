"use client";

/* Interactive December release prototype. Balances, bills, merchants and receipts below are
 * local fixtures persisted in browser storage; no bank, biller or payment API is called.
 * Integration must replace lookup/commit boundaries before financial transactions can occur.
 * Layout reference: local Revolut native/screens/payment.tsx (amount → source → confirm)
 * and native/screens/detail.tsx (receipt/status rows), composed with VSP DLS primitives.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDownLeft, ArrowUpRight, Bell, Camera, Check, CircleCheck, CreditCard, Droplets, History, Landmark, QrCode, ReceiptText, ShieldCheck, Wallet, Wifi, Zap } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { TextField } from "@vinclub/components/ui/text-field";
import { ReleaseCard, ReleaseLink, ReleaseRow, ReleaseScreen, ReleaseSection, formatMoney } from "./ui";
import "./payments.css";

export type PaymentEntry = "qr" | "bills" | "wallet" | "topup" | "history";
type View = "wallet" | "scanner" | "manual" | "merchant" | "categories" | "customer" | "bill" | "confirm" | "result" | "topup" | "withdraw" | "history" | "receipt" | "bank";
type Kind = "payment" | "bill" | "topup" | "withdraw";
type Transaction = { id:string; title:string; amount:number; kind:Kind; at:string; source:string; detail:string };
type SavedBill = { id:string; type:BillType; customer:string; reminder:boolean; paid:boolean };
type Ledger = { balance:number; linked:boolean; transactions:Transaction[]; bills:SavedBill[] };
type BillType = "electricity" | "water" | "internet";
const KEY = "vinclub:december:payment-ledger:v1";
const BILL_TYPES = {
  electricity:{ title:"Tiền điện", provider:"EVN Hà Nội", amount:486000, period:"Tháng 12/2026", icon:Zap, customer:"PD123456789" },
  water:{ title:"Tiền nước", provider:"Nước sạch Hà Nội", amount:128500, period:"Tháng 12/2026", icon:Droplets, customer:"NS12345678" },
  internet:{ title:"Internet", provider:"Internet gia đình", amount:220000, period:"Tháng 12/2026", icon:Wifi, customer:"NET12345678" },
} satisfies Record<BillType,{title:string;provider:string;amount:number;period:string;icon:typeof Zap;customer:string}>;
const INITIAL:Ledger={balance:28650000,linked:true,transactions:[],bills:[{id:"electricity-PD123456789",type:"electricity",customer:"PD123456789",reminder:true,paid:false}]};
const initialView=(entry:PaymentEntry):View=>entry==="qr"?"scanner":entry==="bills"?"categories":entry;
type QrDetector={detect:(v:HTMLVideoElement)=>Promise<Array<{rawValue:string}>>};
type DetectorCtor={new(options:{formats:string[]}):QrDetector;getSupportedFormats?:()=>Promise<string[]>};
type CameraState={stream:MediaStream|null;timer:ReturnType<typeof setInterval>|null;session:number;starting:boolean;detecting:boolean};
const releaseCamera=(cam:CameraState,el:HTMLVideoElement|null)=>{cam.session+=1;cam.starting=false;cam.detecting=false;if(cam.timer){clearInterval(cam.timer);cam.timer=null;}cam.stream?.getTracks().forEach(t=>t.stop());cam.stream=null;if(el)el.srcObject=null;};
const dateLabel=(s:string)=>new Date(s).toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"});

export function PaymentsFlow({entry,onClose,initialBillType,initialCustomer="",onReceive,scanTarget}:{entry:PaymentEntry;onClose:()=>void;initialBillType?:BillType;initialCustomer?:string;onReceive?:()=>void;scanTarget?:ReactNode}) {
  const [view,setView]=useState<View>(()=>initialView(entry));
  const [trail,setTrail]=useState<View[]>([]);
  const [ledger,setLedger]=useState<Ledger>(INITIAL);
  const [ready,setReady]=useState(false);
  const [kind,setKind]=useState<Kind>(entry==="topup"?"topup":"payment");
  const [source,setSource]=useState<"wallet"|"bank">("wallet");
  const [amount,setAmount]=useState("");
  const [merchantCode,setMerchantCode]=useState("");
  const [billType,setBillType]=useState<BillType>("electricity");
  const [customer,setCustomer]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  const [receipt,setReceipt]=useState<Transaction|null>(null);
  const [historyFilter,setHistoryFilter]=useState<"all"|Kind>("all");
  const [cameraStatus,setCameraStatus]=useState<"off"|"starting"|"on"|"denied"|"unsupported"|"error">("off");
  const video=useRef<HTMLVideoElement>(null);
  const camera=useRef<CameraState>({stream:null,timer:null,session:0,starting:false,detecting:false});
  const commitLock=useRef(false);
  const bill=BILL_TYPES[billType];
  const money=Number(amount.replace(/\D/g,""))||0;
  const sourceLabel=source==="wallet"?"Ví VinPay":"Techcombank ·· 1234";
  const go=(next:View)=>{setError("");setTrail(t=>[...t,view]);setView(next);};
  const back=()=>{setError("");if(trail.length){setView(trail[trail.length-1]);setTrail(t=>t.slice(0,-1));}else onClose();};
  useEffect(()=>{try{const raw=localStorage.getItem(KEY);if(raw){const saved=JSON.parse(raw) as Ledger;if(typeof saved.balance==="number"&&Array.isArray(saved.transactions)&&Array.isArray(saved.bills))setLedger(saved);}}catch{/* Keep local fixture usable when storage is blocked. */}setReady(true);},[]);
  useEffect(()=>{if(ready){try{localStorage.setItem(KEY,JSON.stringify(ledger));window.dispatchEvent(new CustomEvent("vinclub:wallet-change",{detail:{balance:ledger.balance}}));}catch{/* Session still works. */}}},[ledger,ready]);
  useEffect(()=>{const direct=Boolean(initialBillType&&entry==="bills"&&initialCustomer);setView(initialBillType && entry==="bills" ? (direct?"bill":"customer") : initialView(entry));if(initialBillType)setBillType(initialBillType);setCustomer(initialCustomer);setTrail([]);setError("");if(entry==="topup")setKind("topup");else if(direct&&initialBillType){setKind("bill");setAmount(String(BILL_TYPES[initialBillType].amount));}setSource("wallet");},[entry,initialBillType,initialCustomer]);
  // Camera lifecycle: any view change or unmount invalidates the session, so a late getUserMedia/detect result can never revive the stream.
  useEffect(()=>{const cam=camera.current;const el=video.current;if(view!=="scanner"){releaseCamera(cam,el);setCameraStatus("off");}return()=>releaseCamera(cam,el);},[view]);
  const startCamera=async()=>{
    const cam=camera.current;
    if(cam.starting||cam.stream)return;
    const session=++cam.session;cam.starting=true;setError("");
    const Detector=(window as unknown as {BarcodeDetector?:DetectorCtor}).BarcodeDetector;
    if(!navigator.mediaDevices?.getUserMedia||!Detector){cam.starting=false;setCameraStatus("unsupported");return;}
    let detector:QrDetector;
    try{const formats=await Detector.getSupportedFormats?.();if(formats&&!formats.includes("qr_code"))throw new Error("qr_code unsupported");detector=new Detector({formats:["qr_code"]});}catch{if(session===cam.session){cam.starting=false;setCameraStatus("unsupported");}return;}
    if(session!==cam.session)return;
    setCameraStatus("starting");
    try{
      const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
      if(session!==cam.session){media.getTracks().forEach(t=>t.stop());return;}
      cam.stream=media;
      if(video.current){video.current.srcObject=media;await video.current.play();}
      if(session!==cam.session)return;
      cam.starting=false;setCameraStatus("on");
      cam.timer=setInterval(async()=>{
        const el=video.current;
        if(cam.detecting||session!==cam.session||!el||el.readyState<2)return;
        cam.detecting=true;
        try{const codes=await detector.detect(el);if(session!==cam.session||!codes.length)return;
          const value=codes[0].rawValue.trim().toUpperCase();
          if(value==="VC001"){releaseCamera(cam,el);setMerchantCode(value);setKind("payment");setAmount("");setError("");setTrail(t=>[...t,"scanner"]);setView("merchant");}
          else setError("Mã QR này không phải mã cửa hàng được hỗ trợ. Thử lại hoặc nhập mã cửa hàng.");
        }catch{/* Retry while camera remains active. */}finally{cam.detecting=false;}
      },900);
    }catch(e){
      if(session!==cam.session)return;
      releaseCamera(cam,video.current);
      const name=e instanceof DOMException?e.name:"";
      setCameraStatus(name==="NotAllowedError"||name==="SecurityError"?"denied":"error");
    }
  };
  const checkMerchant=()=>{const code=merchantCode.trim().toUpperCase();if(!code)return;if(code!=="VC001"){setError("Không tìm thấy cửa hàng với mã này. Vui lòng kiểm tra lại.");return;}setMerchantCode(code);setKind("payment");setAmount("");go("merchant");};
  const chooseBill=(type:BillType,saved?:SavedBill)=>{setBillType(type);setCustomer(saved?.customer||"");setSource("wallet");go("customer");};
  const lookupBill=()=>{if(customer.trim().length<6){setError("Nhập mã khách hàng có ít nhất 6 ký tự.");return;}if(ledger.bills.some(b=>b.type===billType&&b.customer===customer.trim()&&b.paid)){setError("Hóa đơn kỳ này đã được thanh toán. Bạn có thể xem trong lịch sử.");return;}setKind("bill");setAmount(String(bill.amount));go("bill");};
  const proceed=()=>{if(!Number.isSafeInteger(money)){setError("Số tiền không hợp lệ.");return;}if(money<1000){setError("Nhập số tiền từ 1.000 ₫.");return;}if((kind==="withdraw"||source==="wallet")&&kind!=="topup"&&money>ledger.balance){setError("Số dư ví chưa đủ. Nạp thêm tiền hoặc chọn nguồn tiền khác.");return;}if((kind==="topup"||kind==="withdraw"||source==="bank")&&!ledger.linked){setError("Liên kết ngân hàng trước khi tiếp tục.");return;}go("confirm");};
  const commit=()=>{
    if(commitLock.current)return;
    if(kind!=="topup"&&(kind==="withdraw"||source==="wallet")&&money>ledger.balance){setError("Số dư đã thay đổi. Vui lòng kiểm tra nguồn tiền.");return;}
    commitLock.current=true;setBusy(true);
    const transaction:Transaction={id:`VC${Date.now()}`,title:kind==="topup"?"Nạp tiền từ Techcombank":kind==="withdraw"?"Rút tiền về Techcombank":kind==="bill"?`${bill.title} · ${bill.provider}`:"Vincom Center Đồng Khởi",amount:money,kind,at:new Date().toISOString(),source:kind==="topup"?"Techcombank ·· 1234":sourceLabel,detail:kind==="bill"?`${customer.trim()} · ${bill.period}`:kind==="payment"?"Thanh toán tại cửa hàng · VC001":"Tài khoản ·· 1234"};
    setLedger(old=>{const change=kind==="topup"?money:kind==="withdraw"||source==="wallet"?-money:0;let bills=old.bills;if(kind==="bill"){const id=`${billType}-${customer.trim()}`;const saved={id,type:billType,customer:customer.trim(),reminder:true,paid:true};bills=[saved,...bills.filter(b=>b.id!==id)];}return{...old,balance:old.balance+change,transactions:[transaction,...old.transactions],bills};});
    setReceipt(transaction);setBusy(false);setView("result");setTrail([]);commitLock.current=false;
  };
  const errorNode=error?<p className="dp-error text-danger" role="alert">{error}</p>:null;
  const icon=(I:typeof Wallet)=><I size={21} aria-hidden/>;
  const sourceRows=<ReleaseCard className="dp-source-card"><ReleaseRow title="Ví VinPay" sub={`Số dư ${formatMoney(ledger.balance)}`} icon={icon(Wallet)} value={source==="wallet"?"Đang chọn":""} onClick={()=>setSource("wallet")}/>{ledger.linked?<ReleaseRow title="Techcombank" sub="Tài khoản ·· 1234" value={source==="bank"?"Đang chọn":""} icon={icon(Landmark)} onClick={()=>setSource("bank")}/>:<ReleaseRow title="Liên kết ngân hàng" sub="Thêm nguồn tiền thanh toán" icon={icon(Landmark)} onClick={()=>go("bank")}/>}</ReleaseCard>;

  if(view==="scanner")return <ReleaseScreen title="Quét để thanh toán" subtitle="Quét mã QR tại cửa hàng." onBack={back} footer={<><Button variant="primary" size="48" className="w-full" onClick={()=>go("manual")}>Nhập mã cửa hàng</Button>{onReceive&&<Button variant="secondary" size="48" className="w-full" onClick={onReceive}>Mã nhận tiền của tôi</Button>}</>}><ReleaseSection><div className="dp-scanner rounded-28 bg-secondary"><video ref={video} playsInline muted aria-label="Camera quét mã"/><div className="dp-scan-target"><QrCode size={86} strokeWidth={1}/></div>{(cameraStatus==="off"||cameraStatus==="denied"||cameraStatus==="error")&&<Button variant="secondary" size="48" onClick={startCamera}><Camera size={19}/>{cameraStatus==="off"?"Bật camera":"Thử lại"}</Button>}</div>{scanTarget}<p className="dp-note text-foreground-secondary" role="status">{cameraStatus==="denied"?"Chưa có quyền camera. Cấp quyền trong cài đặt trình duyệt rồi thử lại, hoặc nhập mã cửa hàng.":cameraStatus==="error"?"Không mở được camera. Thử lại hoặc nhập mã cửa hàng.":cameraStatus==="unsupported"?"Thiết bị chưa hỗ trợ quét QR. Bạn có thể nhập mã cửa hàng.":cameraStatus==="starting"?"Đang mở camera…":"Đưa mã QR vào giữa khung. Kiểm tra người nhận trước khi thanh toán."}</p>{errorNode}</ReleaseSection><ReleaseSection title="Mã thanh toán"><ReleaseCard><ReleaseRow title="Mã cửa hàng đã lưu" sub="Vincom Center Đồng Khởi · VC001" icon={icon(ReceiptText)} onClick={()=>{setMerchantCode("VC001");setKind("payment");setAmount("");go("merchant");}}/></ReleaseCard></ReleaseSection></ReleaseScreen>;
  if(view==="manual")return <ReleaseScreen title="Nhập mã cửa hàng" subtitle="Mã do cửa hàng cung cấp tại quầy." onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={checkMerchant} disabled={!merchantCode.trim()}>Kiểm tra cửa hàng</Button>}><ReleaseSection><TextField aria-label="Mã cửa hàng" label="Mã cửa hàng" placeholder="Ví dụ VC001" value={merchantCode} onChange={e=>{setMerchantCode(e.target.value);setError("");}} onKeyDown={e=>{if(e.key==="Enter"&&!e.nativeEvent.isComposing){e.preventDefault();checkMerchant();}}} autoCapitalize="characters" autoComplete="off" enterKeyHint="go" maxLength={20}/>{errorNode}</ReleaseSection><ReleaseSection title="Đã lưu"><ReleaseRow title="Vincom Center Đồng Khởi" sub="VC001" onClick={()=>{setMerchantCode("VC001");setError("");}}/></ReleaseSection></ReleaseScreen>;
  if(view==="merchant")return <ReleaseScreen title="Thanh toán cửa hàng" onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={proceed} disabled={money<1000}>Tiếp tục</Button>}><ReleaseSection><div className="dp-recipient"><span className="dp-icon bg-secondary rounded-full"><Landmark size={30}/></span><h2>Vincom Center<br/>Đồng Khởi</h2><p className="text-foreground-secondary">Mã cửa hàng VC001 · TP. Hồ Chí Minh</p></div><TextField aria-label="Số tiền thanh toán" label="Số tiền thanh toán" inputMode="numeric" placeholder="0 ₫" value={amount} onChange={e=>{setAmount(e.target.value.replace(/\D/g,""));setError("");}}/>{money>0&&<p className="dp-amount-preview">{formatMoney(money)}</p>}{errorNode}</ReleaseSection><ReleaseSection title="Nguồn tiền">{sourceRows}</ReleaseSection></ReleaseScreen>;
  if(view==="categories")return <ReleaseScreen title="Thanh toán hóa đơn" subtitle="Thanh toán, lưu mã và nhắc kỳ tiếp theo." onBack={back}><ReleaseSection title="Hóa đơn đã lưu">{ledger.bills.length?<ReleaseCard>{ledger.bills.map(saved=>{const info=BILL_TYPES[saved.type];return <ReleaseRow key={saved.id} title={info.provider} sub={`${saved.customer} · ${saved.paid?"Đã thanh toán kỳ này":"Chưa thanh toán kỳ này"}`} icon={icon(info.icon)} onClick={()=>chooseBill(saved.type,saved)}/>;})}</ReleaseCard>:<p className="text-foreground-secondary">Chưa có hóa đơn được lưu.</p>}</ReleaseSection><ReleaseSection title="Chọn dịch vụ"><ReleaseCard>{(Object.keys(BILL_TYPES) as BillType[]).map(type=>{const item=BILL_TYPES[type];return <ReleaseRow key={type} title={item.title} sub={item.provider} icon={icon(item.icon)} onClick={()=>chooseBill(type)}/>;})}</ReleaseCard></ReleaseSection><ReleaseSection title="Nhắc kỳ thanh toán">{ledger.bills.map(saved=><ReleaseRow key={saved.id} title={BILL_TYPES[saved.type].title} sub={saved.reminder?"Đang bật nhắc kỳ tiếp theo":"Chưa bật nhắc"} icon={icon(Bell)} value={saved.reminder?"Tắt":"Bật"} onClick={()=>setLedger(old=>({...old,bills:old.bills.map(b=>b.id===saved.id?{...b,reminder:!b.reminder}:b)}))}/>)}</ReleaseSection></ReleaseScreen>;
  if(view==="customer")return <ReleaseScreen title={bill.title} subtitle={bill.provider} onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={lookupBill}>Tra cứu hóa đơn</Button>}><ReleaseSection><TextField aria-label="Mã khách hàng" label="Mã khách hàng" placeholder="Nhập mã trên hóa đơn" value={customer} onChange={e=>{setCustomer(e.target.value);setError("");}} helpText="Bạn có thể tìm mã trên hóa đơn hoặc thông báo của nhà cung cấp."/>{errorNode}<div className="dp-spaced"><ReleaseLink onClick={()=>setCustomer(bill.customer)}>Dùng mã đã lưu</ReleaseLink></div></ReleaseSection></ReleaseScreen>;
  if(view==="bill")return <ReleaseScreen title="Thông tin hóa đơn" onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={proceed}>Tiếp tục thanh toán</Button>}><ReleaseSection><div className="dp-hero"><p className="text-foreground-secondary">{bill.provider} · {bill.period}</p><h2>{formatMoney(bill.amount)}</h2><p>Mã khách hàng {customer}</p></div><ReleaseCard><ReleaseRow title="Chủ hợp đồng" value="Nguyễn Minh"/><ReleaseRow title="Trạng thái" value="Chưa thanh toán"/><ReleaseRow title="Phí dịch vụ" value="Miễn phí"/></ReleaseCard>{errorNode}</ReleaseSection><ReleaseSection><ReleaseLink onClick={()=>{const id=`${billType}-${customer.trim()}`;const next={...ledger,bills:[{id,type:billType,customer:customer.trim(),reminder:true,paid:false},...ledger.bills.filter(b=>b.id!==id)]};try{localStorage.setItem(KEY,JSON.stringify(next));window.dispatchEvent(new CustomEvent("vinclub:wallet-change",{detail:{balance:next.balance}}));}catch{setError("Chưa lưu được hóa đơn. Vui lòng thử lại.");return;}setLedger(next);onClose();}}>Lưu hóa đơn</ReleaseLink></ReleaseSection><ReleaseSection title="Nguồn tiền">{sourceRows}</ReleaseSection></ReleaseScreen>;
  if(view==="topup"||view==="withdraw")return <ReleaseScreen title={view==="topup"?"Nạp tiền":"Rút tiền"} subtitle={view==="topup"?"Từ ngân hàng vào ví của bạn.":"Từ ví về ngân hàng đã liên kết."} onBack={back} footer={<Button variant="primary" size="48" className="w-full" disabled={money<1000} onClick={proceed}>Tiếp tục</Button>}><ReleaseSection><TextField aria-label="Số tiền" label="Số tiền" inputMode="numeric" value={amount} placeholder="0 ₫" onChange={e=>{setAmount(e.target.value.replace(/\D/g,""));setError("");}}/><div className="dp-quick">{[100000,500000,1000000].map(n=><Button key={n} variant="secondary" size="32" onClick={()=>setAmount(String(n))}>{n.toLocaleString("vi-VN")}</Button>)}</div><p className="dp-note text-foreground-secondary">Số dư ví {formatMoney(ledger.balance)}</p>{errorNode}</ReleaseSection><ReleaseSection title={view==="topup"?"Nguồn nạp":"Ngân hàng nhận"}><ReleaseCard><ReleaseRow title={ledger.linked?"Techcombank ·· 1234":"Chưa liên kết ngân hàng"} sub={ledger.linked?"Nguyễn Minh":"Liên kết để tiếp tục"} icon={icon(Landmark)} onClick={()=>go("bank")}/></ReleaseCard></ReleaseSection></ReleaseScreen>;
  if(view==="confirm")return <ReleaseScreen title={kind==="topup"?"Xác nhận nạp tiền":kind==="withdraw"?"Xác nhận rút tiền":"Xác nhận thanh toán"} onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={commit} isLoading={busy}>Xác nhận {formatMoney(money)}</Button>}><ReleaseSection><div className="dp-hero"><span className="dp-icon rounded-full bg-secondary"><ShieldCheck size={32}/></span><h2>{formatMoney(money)}</h2><p className="text-foreground-secondary">{kind==="bill"?bill.provider:kind==="payment"?"Vincom Center Đồng Khởi":kind==="topup"?"Nạp vào Ví VinPay":"Rút về Techcombank"}</p></div><ReleaseCard><ReleaseRow title="Nguồn tiền" value={kind==="topup"?"Techcombank ·· 1234":kind==="withdraw"?"Ví VinPay":sourceLabel}/><ReleaseRow title="Phí" value="Miễn phí"/>{kind==="bill"&&<ReleaseRow title="Mã khách hàng" value={customer}/>}<ReleaseRow title="Tổng thanh toán" value={formatMoney(money)}/></ReleaseCard>{errorNode}<p className="dp-note text-foreground-secondary">Kiểm tra thông tin trước khi xác nhận.</p></ReleaseSection></ReleaseScreen>;
  if((view==="result"||view==="receipt")&&receipt)return <ReleaseScreen title={view==="result"?"Hoàn tất":"Chi tiết giao dịch"} onBack={()=>{if(view==="receipt")back();else onClose();}} footer={<Button variant="primary" size="48" className="w-full" onClick={()=>{if(view==="result"){setView("receipt");setTrail(["history"]);}else onClose();}}>{view==="result"?"Xem chi tiết giao dịch":"Về trang chủ"}</Button>}><ReleaseSection><div className="dp-hero"><CircleCheck size={62} strokeWidth={1.3}/><h2>{formatMoney(receipt.amount)}</h2><h3>{receipt.kind==="topup"?"Nạp tiền thành công":receipt.kind==="withdraw"?"Rút tiền thành công":"Thanh toán thành công"}</h3><p className="text-foreground-secondary">{receipt.title}</p></div><ReleaseCard><ReleaseRow title="Trạng thái" value="Thành công"/><ReleaseRow title="Nguồn tiền" value={receipt.source}/><ReleaseRow title="Thời gian" value={dateLabel(receipt.at)}/><ReleaseRow title="Mã giao dịch" value={receipt.id}/><ReleaseRow title="Phí" value="Miễn phí"/></ReleaseCard><p className="dp-note text-foreground-secondary">{receipt.detail}</p>{receipt.kind==="bill"&&<ReleaseCard><ReleaseRow title="Đã lưu hóa đơn" sub="Nhắc bạn ở kỳ thanh toán tiếp theo" icon={icon(Bell)}/></ReleaseCard>}</ReleaseSection></ReleaseScreen>;
  if(view==="history")return <ReleaseScreen title="Lịch sử giao dịch" onBack={back}><ReleaseSection><div className="dp-filters">{([['all','Tất cả'],['payment','Thanh toán'],['bill','Hóa đơn'],['topup','Nạp tiền'],['withdraw','Rút tiền']] as const).map(([value,label])=><Button key={value} variant="secondary" size="32" aria-pressed={historyFilter===value} onClick={()=>setHistoryFilter(value)}>{label}</Button>)}</div>{ledger.transactions.filter(t=>historyFilter==="all"||t.kind===historyFilter).length?<ReleaseCard className="dp-history-card">{ledger.transactions.filter(t=>historyFilter==="all"||t.kind===historyFilter).map(t=><ReleaseRow key={t.id} title={t.title} sub={dateLabel(t.at)} value={`${t.kind==="topup"?"+":"−"}${formatMoney(t.amount)}`} icon={icon(t.kind==="topup"?ArrowDownLeft:ArrowUpRight)} onClick={()=>{setReceipt(t);go("receipt");}}/>)}</ReleaseCard>:<div className="dp-empty"><History size={42}/><h2>Chưa có giao dịch</h2><p className="text-foreground-secondary">Giao dịch hoàn tất sẽ được lưu tại đây.</p></div>}</ReleaseSection></ReleaseScreen>;
  if(view==="bank")return <ReleaseScreen title="Ngân hàng liên kết" onBack={back} footer={!ledger.linked?<Button variant="primary" size="48" className="w-full" onClick={()=>{setLedger(old=>({...old,linked:true}));back();}}>Xác nhận liên kết</Button>:undefined}><ReleaseSection><ReleaseCard><ReleaseRow title="Techcombank" sub="Nguyễn Minh · Tài khoản ·· 1234" value={ledger.linked?"Đã liên kết":"Chưa liên kết"} icon={icon(Landmark)}/></ReleaseCard><p className="dp-note text-foreground-secondary">Dùng tài khoản cùng tên để nạp, rút và thanh toán.</p></ReleaseSection></ReleaseScreen>;
  return <ReleaseScreen title="Ví VinPay" onBack={back} right={<Button variant="secondary" size="32" aria-label="Lịch sử giao dịch" onClick={()=>go("history")}><History size={21}/></Button>}><ReleaseSection><div className="dp-hero dp-wallet-hero"><p className="text-foreground-secondary">Số dư khả dụng</p><h2>{formatMoney(ledger.balance)}</h2><div className="dp-wallet-actions"><Button variant="primary" size="48" onClick={()=>{setKind("topup");setAmount("");go("topup");}}><ArrowDownLeft size={19}/>Nạp tiền</Button><Button variant="secondary" size="48" onClick={()=>{setKind("withdraw");setAmount("");go("withdraw");}}><ArrowUpRight size={19}/>Rút tiền</Button></div></div></ReleaseSection><ReleaseSection title="Thanh toán"><ReleaseCard><ReleaseRow title="Quét để thanh toán" sub="Quét QR tại cửa hàng" icon={icon(QrCode)} onClick={()=>go("scanner")}/><ReleaseRow title="Thanh toán hóa đơn" sub="Điện, nước, Internet" icon={icon(ReceiptText)} onClick={()=>go("categories")}/></ReleaseCard></ReleaseSection><ReleaseSection title="Quản lý ví"><ReleaseCard><ReleaseRow title="Ngân hàng liên kết" sub={ledger.linked?"Techcombank ·· 1234":"Thêm nguồn tiền"} icon={icon(Landmark)} onClick={()=>go("bank")}/><ReleaseRow title="Lịch sử giao dịch" sub={`${ledger.transactions.length} giao dịch`} icon={icon(History)} onClick={()=>go("history")}/></ReleaseCard></ReleaseSection></ReleaseScreen>;
}
