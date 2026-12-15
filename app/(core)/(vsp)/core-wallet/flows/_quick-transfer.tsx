'use client';
import {setPreviewQuery} from "./_model";
import {useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {flushSync} from 'react-dom';
import {useRouter,useSearchParams} from '@registry/lib/preview-navigation';
import {PAYMENT_LEDGER_KEY} from '@vinpay/lib/wallet-history';
import {Header} from '@vsp/design-system/components/composite/header/header';
import {Tab} from '@vsp/design-system/components/composite/tab/tab';
import { WalletIconButton as IconButton } from '@vsp/design-system/components/base/icon-button/wallet-icon-button';
import {CoreSearchBar as SearchBar} from '@vsp/design-system/components/composite/search-bar/search-bar';
import {ItemListItem} from '@vsp/design-system/components/composite/item-list/item-list';
import { WalletBottomSheet as BottomSheet } from '@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet';
import {HistoryKeyboard} from './_history-keyboard';
import {usePhoneOverlayFocus} from './_overlay-focus';
import {ToastBar} from '@vsp/design-system/components/composite/toast-bar/toast-bar';
import {PasteAction} from "./_ui";
import { WalletEmptyState as EmptyState } from '@vsp/design-system/components/composite/feedback-state/feedback-state';
import {MoneyScreen} from './_money-screens';
import {RecipientScreen,AccountScreen,ContactsScreen,BankPicker,lookupAccountName,ACCOUNT_MAX,type ContactAccess} from './_recipient-screens';
import {useWalletPreviewTheme} from '../_preview-theme';
import {CorePaymentApp,hostSkin,HOST_ACCENT,SUMERIA_EMBED_CSS,HOST_STATUS_CSS} from './_app';
import {ContactIdentity as ContactAvatar} from './_ui';
import {PEOPLE,BANKS,lastDigits,seedDraft,totalOf,sourceOptions,DEFAULT_FILTERS,type Draft,type Transaction} from './_model';
import {findScenario,FLOWS,type Scenario,type View} from './_catalog';
import type {ScreenProps} from './_types';
import css from './quick-transfer.module.css';
/* DLS Header alignment (back 44 at x 6, title at x 52, screen inset 22) shared with the QR screens. */
import {Icon} from '@vsp/design-system/components/base/icon/icon';
import {InlineTextButton} from '@vsp/design-system/components/base/text-button/text-button';
import {ImageFrame} from '@vsp/design-system/components/composite/image-frame/image-frame';
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

type Recipient={name:string;account:string;bank:string;contactName?:string};
type Overlay='recipients'|'amount';
/** Recent bank recipients; the lookup returns the account holder in bank format (uppercase, no diacritics). */
type RecentTransfer=Recipient&{amount:number;when:string};
const RECENT:RecentTransfer[]=[
 {name:'Nguyễn Văn A',account:'0939 399 222',bank:'VinPay',amount:500000,when:'Hôm nay'},
 {name:'NGUYEN VAN MANH',account:'190033282393',bank:'Techcombank',amount:2500000,when:'Hôm qua'},
 {name:'TRAN THI LAN',account:'1023456789',bank:'Vietcombank',amount:1200000,when:'12/11'},
 {name:'Trần Thị Thu Thảo',account:'0916 788 828',bank:'VinPay',amount:150000,when:'10/11'},
 {name:'LE HOANG NAM',account:'0451000276018',bank:'MB Bank',amount:3000000,when:'05/11'},
];
/** Saved recipients, listed under the "Đã lưu" tab. */
const FAVORITES:Recipient[]=[
 {name:'NGUYEN VAN MANH',account:'190033282393',bank:'Techcombank'},
 {name:'Phạm Minh Nhật',account:'0907 781 921',bank:'VinPay'},
 {name:'PHAM THU HA',account:'3141592653',bank:'BIDV'},
 {name:'Minh Anh',account:'0904 883 192',bank:'VinPay'},
 {name:'TRAN THI LAN',account:'1023456789',bank:'Vietcombank'},
];
/** Lookup fixture outside the saved recipients and address book. Unknown numbers have no resolved recipient. */
const WALLET_DIRECTORY:Recipient[]=[{name:"Trần Bảo Ngọc",account:"0912345679",bank:"VinPay"}];
/* Review CD-hub-saved 29/11 "thay bằng Agribank": ô thứ 6 của lưới là Agribank thay cho ACB (ACB vẫn có trong Chọn ngân hàng / Khác). */
const DESTINATION_BANKS=[...BANKS.slice(0,5),'Agribank'];
/** VSP-DLS `_Bank logo` set (Figma KzwbNKTQUkX6xnRSJhx411 · 4638:10985), exported to /vsp-dls/bank-logos. */
const BANK_LOGO_FILES:Record<string,string>={techcombank:'techcombank',vietcombank:'vietcombank',vietinbank:'vietinbank',bidv:'bidv',mbbank:'mbbank',acb:'acb',agribank:'agribank',vpbank:'vpbank',sacombank:'sacombank',vinpay:'vinpay-glass'}; /* VinPay = glass icon option 2 (user 2026-11-17) */
/** PRD Lịch sử v2: tài khoản ngân hàng chỉ hiện 4 số cuối. */
const mask=lastDigits;
function BankMark({bank,size=44}:{bank:string;size?:number}){
 const file=BANK_LOGO_FILES[bank.toLowerCase().replace(/\s+/g,'')]??'empty';
 return <ImageFrame className={css.bankMark} src={`/vsp-dls/bank-logos/${file}.svg`} style={{width:size,height:size}} alt="" aria-hidden="true"/>;
}
/** "Chuyển đến" destination tile: 44 logo mark + caption. */
function DestinationTile({mark,label,onClick,jump,more,markStyle}:{mark:ReactNode;label:string;onClick:()=>void;jump?:boolean;more?:boolean;markStyle?:CSSProperties}){
 /* user 2026-11-17: no hop. The tapped mark flies up into the grey "đến" of the title (view transition qt-destination). */
 const flight:CSSProperties|undefined=jump&&!more?{...markStyle,viewTransitionName:'qt-destination'}:markStyle;
 return <InlineTextButton type="button" className={css.destination} onClick={onClick}><span className={more?css.moreMark:css.flyMark} style={flight} aria-hidden={more||undefined}>{mark}</span><span>{label}</span></InlineTextButton>;
}
const normalize=(text:string)=>text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/\s/g,'');
const validBalance=(value:string|null,fallback:number)=>value!==null&&/^\d{1,12}$/.test(value)?Number(value):fallback;
/** R17: lần đầu chạm VinPay mới xin quyền danh bạ; lựa chọn được nhớ cho các lần sau ("lần 2" tự focus ô tìm). */
const ACCESS_KEY='vsp:transfer-contacts-access';
const readAccess=():ContactAccess|null=>{try{const v=localStorage.getItem(ACCESS_KEY);return v&&['skipped','full','limited','later','denied'].includes(v)?v as ContactAccess:null}catch{return null}};
const writeAccess=(v:ContactAccess)=>{try{localStorage.setItem(ACCESS_KEY,v)}catch{/* preview storage can be unavailable */}};

/* Hub → bước con (R17): VinPay → Người nhận VinPay (F06/F08), ngân hàng → Thông tin người nhận (F07), Khác → sheet Chọn ngân hàng trên Chuyển tiền đến.
   Bước con là đúng component của flow catalog, không dựng bản thứ hai. */
type Sub={scenario:Scenario;account?:string};
const scenarioOf=(flow:string,index:number)=>FLOWS.find(f=>f.id===flow)!.states[index];
const subOf=(view:View,variant:string,base:Scenario=scenarioOf('F07',0)):Scenario=>({...base,id:`live-${view}-${variant}`,view,variant});
const VINPAY_SUB=():Sub=>({scenario:{...subOf('recipients','live',scenarioOf('F06',6)),id:`live-recipients-${Date.now()}`}});
const ACCOUNT_SUB=(account?:string):Sub=>({scenario:subOf('account','empty',scenarioOf('F07',4)),account});
const BANKS_SUB=():Sub=>({scenario:subOf('banks','default',scenarioOf('F07',0))});

/** Review entry states (?state=…): Design Engine opens each step of the real transfer flow directly. Unknown → default. */
/* Phiếu transfer 2026-11-19: fido / pin / note / source mở sẵn lớp phủ của MoneyScreen trên màn Chuyển tiền (D031 Face ID → PIN Smart OTP,
   D010 nội dung, D011 nguồn) — chỉ cho lần mở đầu theo ?state=, quay lại Người nhận rồi vào lại là màn sạch. */
type Seed={variant?:string;tab?:string;search?:string;bank?:string;stack?:()=>Sub[];recipient?:Recipient;amount?:string;fee?:number;auth?:boolean;funding?:boolean;fido?:'scan'|'retry'|'failed';pin?:'pin'|'pin-wrong';note?:boolean;source?:string};
const WALLET_PICK:Recipient={name:'Phạm Minh Nhật',account:'0907 781 921',bank:'VinPay'},BANK_PICK:Recipient={name:'NGUYEN VAN MANH',account:'190033282393',bank:'Techcombank'};
const SEEDS:Record<string,Seed>={
 saved:{},recent:{tab:'recent'},
 'search-name':{search:'Minh'},'search-phone':{search:'0912345679'},'search-account':{search:'9704123456'},'search-bank':{search:'Vietcom'},'search-empty':{search:'zzz'},
 'dest-vinpay':{stack:()=>[VINPAY_SUB()]},'dest-bank':{bank:'Techcombank',stack:()=>[ACCOUNT_SUB()]},'dest-bank-short':{bank:'Techcombank',stack:()=>[ACCOUNT_SUB('1234')]},'dest-bank-found':{bank:'Techcombank',stack:()=>[ACCOUNT_SUB('190033282393')]},
 banks:{stack:()=>[BANKS_SUB()]},account:{bank:'Techcombank',stack:()=>[ACCOUNT_SUB()]},'account-found':{bank:'Techcombank',stack:()=>[ACCOUNT_SUB('190033282393')]},
 amount:{recipient:WALLET_PICK},'amount-ready':{recipient:WALLET_PICK,amount:'500000'},'amount-bank':{recipient:BANK_PICK,amount:'2000000'},
 /* Figma 40030173:239903 "Trường hợp KHÔNG phí": same bank amount, fee 0 → shared Total shows "Miễn phí giao dịch" (amount-bank = CÓ phí 40032883:147856). */
 'amount-bank-free':{recipient:BANK_PICK,amount:'2000000',fee:0},
 'amount-min':{recipient:WALLET_PICK,amount:'5000'},'amount-max':{recipient:WALLET_PICK,amount:'60000000'},'amount-insufficient':{recipient:WALLET_PICK,amount:'3000000'},
 /* MoneyScreen variants on the real transfer shell (Figma Chuyển tiền states). */
 'amount-loading':{recipient:WALLET_PICK,amount:'500000',variant:'loading'},'amount-day':{recipient:WALLET_PICK,amount:'500000',variant:'daily'},'amount-month':{recipient:WALLET_PICK,amount:'500000',variant:'monthly'},'amount-ineligible':{recipient:WALLET_PICK,amount:'500000',variant:'recipient-error'},
 'amount-bank-empty':{recipient:BANK_PICK},'amount-bank-min':{recipient:BANK_PICK,amount:'5000'},'amount-bank-max':{recipient:BANK_PICK,amount:'60000000'},'amount-bank-insufficient':{recipient:BANK_PICK,amount:'3000000'},
 /* Bank edges keep their own seeds (F07-S10/S13/S14): same MoneyScreen variants, bank recipient and copy. */
 'amount-bank-day':{recipient:BANK_PICK,amount:'2000000',variant:'daily'},'amount-bank-month':{recipient:BANK_PICK,amount:'2000000',variant:'monthly'},'amount-bank-other':{recipient:BANK_PICK,amount:'2000000',variant:'recipient-error'},
 /* Phiếu transfer 2026-11-19: xác thực trên chính màn Chuyển tiền (D031) · nội dung (D010) · nguồn (D011) · hạn mức còn lại / người nhận vượt sức chứa (PRD). */
 'amount-fido':{recipient:WALLET_PICK,amount:'500000',fido:'scan'},'amount-fido-retry':{recipient:WALLET_PICK,amount:'500000',fido:'retry'},'amount-fido-failed':{recipient:WALLET_PICK,amount:'500000',fido:'failed'},
 'amount-pin':{recipient:WALLET_PICK,amount:'500000',pin:'pin'},'amount-bank-fido':{recipient:BANK_PICK,amount:'2000000',fido:'scan'},
 'amount-note-edit':{recipient:WALLET_PICK,amount:'500000',variant:'filled',note:true},'amount-note-empty':{recipient:WALLET_PICK,amount:'500000',variant:'empty',note:true},
 'amount-bank-note':{recipient:BANK_PICK,amount:'2000000',variant:'long',note:true},
 'amount-source-sheet':{recipient:WALLET_PICK,amount:'500000',variant:'account-list'},'amount-bank-source-linked':{recipient:BANK_PICK,amount:'2000000',source:'bank'},
 'amount-limit-left':{recipient:WALLET_PICK,amount:'500000',variant:'limit-left'},'amount-recipient-capacity':{recipient:WALLET_PICK,amount:'500000',variant:'recipient-capacity'},
 auth:{recipient:WALLET_PICK,amount:'500000',auth:true},'auth-bank':{recipient:BANK_PICK,amount:'2000000',auth:true},funding:{recipient:WALLET_PICK,amount:'3000000',funding:true},
};
/* Huy 10/12 "Chuyển tiền cho họ và tên": lời nhắn mặc định theo người nhận; ngân hàng nhận nội dung không dấu. */
const plain=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
const defaultNote=(p:Recipient)=>{const name=p.contactName??p.name;return p.bank==='VinPay'?`Chuyển tiền cho ${name}`:plain(`Chuyen tien cho ${name}`)};
const pickPatch=(p:Recipient)=>({note:defaultNote(p),beneficiary:p.name,contactName:p.contactName,account:p.account,bank:p.bank,fee:p.bank==='VinPay'?0:1100,origin:p.bank==='VinPay'?'F06':'F07'});

export default function QuickTransfer({bankVariant,onBankPick,onExit}:{bankVariant?:string;onBankPick?:(bank:string)=>void;onExit?:()=>void}={}){
 const query=useSearchParams(),router=useRouter();
 setPreviewQuery(query);
 /* The host may sit on another origin (Design Engine proxy :3312). Posting to our own origin there is silently dropped,
    which left "về trang chủ" stuck on the transfer screen. Address the parent instead. */
 const hostOrigin=()=>{try{return document.referrer?new URL(document.referrer).origin:location.origin}catch{return location.origin}};
 /* hostStatus=1: the host page already draws the 9:41 status bar over this frame (VinClub Tiện ích preview). Keep the 54px
    status row for spacing but hide its contents, on every step (recipients, amount, auth), so the clock is not drawn twice. */
 const hostStatus=query.get('hostStatus')==='1';
 useEffect(()=>{if(!hostStatus)return;const style=document.createElement('style');style.textContent='.h-\\[54px\\].shrink-0>*,.vp-header-status-bar>*{visibility:hidden!important}'+HOST_STATUS_CSS;/* 02/12: Header DLS tự vẽ 9:41 (.vp-header-status-bar) → chồng với status bar host, ẩn luôn */document.head.appendChild(style);return()=>style.remove()},[hostStatus]);
 useWalletPreviewTheme();
 const [seed]=useState<Seed>(()=>bankVariant?{}:SEEDS[query.get('state')??'']??{});
 const [draft,setDraft]=useState<Draft>(()=>({...seedDraft(findScenario('F06')),amount:seed.amount??'',beneficiary:'',account:'',bank:seed.bank??'VinPay',note:'Chuyển tiền',fee:0,source:'wallet',walletBalance:validBalance(query.get('walletBalance'),2328000),earnBalance:validBalance(query.get('earnBalance'),0),...(seed.recipient?pickPatch(seed.recipient):{}),...(seed.fee!==undefined?{fee:seed.fee}:{}),...(seed.source?{source:seed.source}:{})}));
 const [recipient,setRecipient]=useState<Recipient|null>(seed.recipient??null),[overlay,setOverlay]=useState<Overlay>(seed.recipient?'amount':'recipients'),[search,setSearch]=useState(seed.search??''),[bottomTab,setBottomTab]=useState(seed.tab??'saved'),[jumping,setJumping]=useState(''),[pasteHint,setPasteHint]=useState(''),[auth,setAuth]=useState(!!seed.auth),[funding,setFunding]=useState(!!seed.funding);
 const [seeded,setSeeded]=useState(true),[stack,setStack]=useState<Sub[]>(()=>seed.stack?.()??[]),[access,setAccess]=useState<ContactAccess|null>(null),[toast,setToast]=useState('');
 const [bankSheetOpen,setBankSheetOpen]=useState(!!bankVariant);
 const [bankQuery,setBankQuery]=useState(bankVariant==='results'?'Tech':bankVariant==='empty'?'#':bankVariant==='loading'?'T':'');
 const [bankDirty,setBankDirty]=useState(false),[bankKeyboard,setBankKeyboard]=useState(!!bankVariant&&!['default','maintenance'].includes(bankVariant));
 const completed=useRef(false),lastCompletion=useRef(''),stepTransition=useRef<{skipTransition:()=>void}|null>(null),pending=useRef<Partial<Draft>>({}),toastTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const amount=Number(draft.amount||0),selected=sourceOptions(draft).find(s=>s.id===draft.source),total=totalOf(draft);
 const available=selected?.id==='earn'?(draft.earnBalance??0):selected?.balance;
 const error=amount>0&&amount<10000?'Số tiền tối thiểu là 10.000đ':amount>50000000?'Số tiền vượt hạn mức giao dịch':available!==undefined&&total>available?'Số dư không đủ. Chọn nguồn khác hoặc giảm số tiền.':undefined;
 const valid=amount>=10000&&!error;
 const update=(patch:Partial<Draft>)=>{pending.current={...pending.current,...patch};setDraft(prev=>({...prev,...patch}))};
 useEffect(()=>{setAccess(readAccess())},[]);
 useEffect(()=>()=>{if(toastTimer.current)clearTimeout(toastTimer.current)},[]);
 const showToast=(text:string)=>{if(toastTimer.current)clearTimeout(toastTimer.current);setToast(text);toastTimer.current=setTimeout(()=>setToast(''),3000)};
 useEffect(()=>{
  if(window.parent===window)return;
  /* The host may sit on another origin (e.g. Design Engine proxy :3312); address it, not ourselves. The message carries no data. */
  const parentOrigin=(()=>{try{return document.referrer?new URL(document.referrer).origin:location.origin}catch{return location.origin}})();
  let frame=0,second=0,cancelled=false;
  /* Two frames after fonts are ready; a timer backs it up because a hidden cross-origin iframe gets no animation frames. */
  let sent=false,timer=0;const send=()=>{if(cancelled||sent)return;sent=true;window.parent.postMessage({type:'vsp:transfer-ready'},parentOrigin)};
  void document.fonts.ready.then(()=>{if(cancelled)return;frame=requestAnimationFrame(()=>{second=requestAnimationFrame(send)});timer=window.setTimeout(send,120)});
  return()=>{cancelled=true;cancelAnimationFrame(frame);cancelAnimationFrame(second);clearTimeout(timer)};
 },[]);
 useEffect(()=>()=>stepTransition.current?.skipTransition(),[]);
 const animate=(direction:'forward'|'back',apply:()=>void)=>{
  if(flying.current||!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){apply();return}
  stepTransition.current?.skipTransition();
  document.documentElement.dataset.transferDirection=direction;
  const transition=document.startViewTransition(()=>flushSync(apply));stepTransition.current=transition;
  void transition.finished.catch(()=>{}).finally(()=>{if(stepTransition.current===transition){delete document.documentElement.dataset.transferDirection;stepTransition.current=null}});
 };
 const navigateStep=(next:Overlay,change?:()=>void)=>{
  const apply=()=>{change?.();setOverlay(next)};
  if(next===overlay){apply();return}
  animate(next==='amount'?'forward':'back',apply);
 };
 /* Sub-step stack: a view already open (e.g. Thông tin người nhận after changing bank) is replaced, not stacked twice. */
 const pushSub=(sub:Sub)=>{if(sub.scenario.view==='banks'){setBankQuery('');setBankDirty(false);setBankKeyboard(false);setStack([...stack,sub]);return}const at=stack.findIndex(x=>x.scenario.view===sub.scenario.view);animate(at>=0?'back':'forward',()=>setStack(at>=0?[...stack.slice(0,at),sub]:[...stack,sub]))};
 const popSub=()=>animate('back',()=>setStack(stack.slice(0,-1)));
 const openBank=(bank:string,account?:string)=>{setBankSheetOpen(false);if(onBankPick){onBankPick(bank);return}update({bank});pushSub(ACCOUNT_SUB(account))};
 const pick=(person:Recipient)=>navigateStep('amount',()=>{setRecipient(person);update(pickPatch(person))});
 const openRecipients=()=>navigateStep('recipients',()=>{setSearch('');setSeeded(false)});
 /* `done` must stay a plain boolean: postMessage cannot clone a click event, so a handler passed straight to onClick would throw and the host never closes. */
 const closeFlow=(done=false)=>{if(window.parent!==window)window.parent.postMessage({type:'vsp:home',purpose:'transfer',done:done===true},hostOrigin());else router.push('/home?wallet=active')};
 const exitAuthentication=()=>{
  if(funding){setAuth(false);setFunding(false);completed.current=false;setOverlay('amount');return}
  if(completed.current){completed.current=false;closeFlow(true);
   /* Keep the result on screen while the host dismisses it; reset only after it is gone. */
   setTimeout(()=>{setAuth(false);setOverlay('recipients');setRecipient(null);setStack([]);setSearch('');update({amount:'',beneficiary:'',account:'',note:'Chuyển tiền',bank:'VinPay',fee:0,origin:'F06'})},600);return}
  setAuth(false);setOverlay('amount');
 };
 const onTransactionComplete=(transaction:Transaction)=>{
  if(transaction.status!=='success'||lastCompletion.current===transaction.id)return;
  lastCompletion.current=transaction.id;completed.current=true;
  const paid=Math.abs(transaction.amount),topup=transaction.draft?.purpose==='topup',walletBalance=topup?draft.walletBalance+paid:draft.source==='wallet'?Math.max(0,draft.walletBalance-paid):draft.walletBalance,earnBalance=!topup&&draft.source==='earn'?Math.max(0,(draft.earnBalance??0)-paid):draft.earnBalance??0;
  update({walletBalance,earnBalance,...(topup?{source:"wallet"}:{})});
  try{
   const raw=localStorage.getItem(PAYMENT_LEDGER_KEY),ledger=raw?JSON.parse(raw):{balance:draft.walletBalance,linked:true,transactions:[],bills:[]};
   if(!Array.isArray(ledger.transactions))throw new Error('Invalid preview ledger');
   const entry={id:transaction.id,title:transaction.title,amount:paid,kind:topup?'topup':'transfer',at:new Date().toISOString(),source:draft.source,detail:topup?'Nạp vào ví VinPay':`${transaction.recipient} · ${draft.bank} · ${draft.bank==='VinPay'?draft.account:mask(draft.account)}`};
   const next={...ledger,balance:walletBalance,earnBalance,transactions:[entry,...ledger.transactions.filter((t:{id:string})=>t.id!==transaction.id)]};
   localStorage.setItem(PAYMENT_LEDGER_KEY,JSON.stringify(next));window.dispatchEvent(new CustomEvent('vinclub:wallet-change',{detail:{balance:walletBalance}}));
  }catch{/* Browser preview storage can be unavailable; the receipt remains in the active flow. */}
  if(window.parent!==window)window.parent.postMessage({type:'vsp:earn-balance',id:transaction.id,walletBalance,earnBalance},hostOrigin());
 };
 const startAuthentication=()=>{if(!valid||!recipient||!draft.note.trim())return;completed.current=false;setAuth(true)};
 const paste=async()=>{
  let text='';
  try{text=await navigator.clipboard.readText()}catch{/* iframe / no permission: prototype pastes a sample number */}
  /* user 2026-11-17 "click Dán được": an empty or blocked clipboard pastes a sample phone number so the flow continues. */
  const value=text.replace(/\D/g,'').slice(0,ACCOUNT_MAX).length>=8?text.replace(/\D/g,'').slice(0,ACCOUNT_MAX):'0901232512';
  setPasteHint('');setSearch(value);
 };
 const digits=search.replace(/\D/g,'').slice(0,ACCOUNT_MAX),textQuery=normalize(search);
 const found=search?PEOPLE.filter(p=>normalize(p.name+p.phone).includes(textQuery)):PEOPLE;
 const pool=[...RECENT,...FAVORITES].filter((p,i,all)=>all.findIndex(q=>q.bank===p.bank&&q.account===p.account)===i);
 const listed=pool.filter(p=>normalize(p.name+p.account+p.bank).includes(textQuery)&&!(p.bank==='VinPay'&&found.some(f=>f.phone===p.account)));
 const bankStep=stack.at(-1)?.scenario;
 const bankMode=bankSheetOpen||bankStep?.view==='banks';
 const bankFrame=useRef<HTMLDivElement>(null);
 usePhoneOverlayFocus(bankFrame,bankMode);
 const bankState=bankVariant??bankStep?.variant;
 const matchedBanks=search&&!digits?BANKS.filter(b=>normalize(b).includes(textQuery)):[];
 const closeBanks=()=>{setBankSheetOpen(false);setBankKeyboard(false);setBankQuery('');setBankDirty(false);if(bankStep?.view==='banks')setStack(stack.slice(0,-1))};
 useEffect(()=>{if(!bankMode)return;const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')closeBanks()};window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)},[bankMode,stack]);
 const newPhone=/^0\d{9}$/.test(digits)&&!PEOPLE.some(p=>p.phone.replace(/\D/g,'')===digits)?WALLET_DIRECTORY.find(p=>p.account===digits):undefined;
 /* Số tài khoản 8–16 chữ số (ô Thông tin người nhận cũng giới hạn 16). */
 const newAccount=digits.length>=8&&digits===search.replace(/\s/g,'')&&!/^0\d{9}$/.test(digits)&&lookupAccountName(digits)?digits:'';
 const isWallet=(p:Recipient)=>p.bank==='VinPay';
 const identity=(p:Recipient)=>isWallet(p)?<ContactAvatar name={p.name}/>:<BankMark bank={p.bank}/>;
 /* Review CD-hub-saved 29/11 + 05/12 "dòng này thiếu tên ngân hàng": mọi người nhận = {Họ tên} + {SĐT/STK} - {Tên ngân hàng} (ví ghi VinPay). */
 const detail=(p:Recipient)=>`${p.account} - ${p.bank}`;
 const recipientRow=(p:Recipient)=><ItemListItem prefixType="avatar" key={`${p.bank}-${p.account}`} label={p.name} subtitle={detail(p)} prefix={identity(p)} onPress={()=>pick(p)}/>;
 const recentRow=(p:RecentTransfer)=><ItemListItem prefixType="avatar" key={`${p.bank}-${p.account}-${p.when}`} label={p.name} subtitle={`${p.when} · ${detail(p)}`} prefix={identity(p)} onPress={()=>pick(p)}/>;
 const contactRow=(p:typeof PEOPLE[number])=><ItemListItem prefixType="avatar" key={p.phone} label={p.name} subtitle={p.phone} prefix={<ContactAvatar name={p.name}/>} onPress={()=>pick({name:p.name,account:p.phone,bank:'VinPay'})}/>;
 const nothing=search&&!found.length&&!listed.length&&!matchedBanks.length&&!newPhone&&!newAccount;
 /** Tapped icon hops up first (Cash App feel), then the next step opens. */
 /* Tap a destination: one view transition carries its mark from the tile to the title pill sitting where the grey "đến" was.
    The sub-step's own transition is skipped inside it (flying), so only one transition runs. */
 const flying=useRef(false);
 const jump=(key:string,then:()=>void)=>{
  if(jumping)return;
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches||key==='all'){then();return}
  stepTransition.current?.skipTransition();
  flushSync(()=>setJumping(key));
  document.documentElement.dataset.transferFly='1';
  const transition=document.startViewTransition(()=>{flying.current=true;try{flushSync(()=>{setJumping('');then()})}finally{flying.current=false}});
  stepTransition.current=transition;
  void transition.finished.catch(()=>{}).finally(()=>{delete document.documentElement.dataset.transferFly;if(stepTransition.current===transition)stepTransition.current=null});
 };
 const listPane=<>
  <SearchBar aria-label="Tìm người nhận" value={search} onChange={setSearch} placeholder="Tìm kiếm người nhận" action={<PasteAction onClick={paste}/>}/>
  {pasteHint&&<p className={css.hint} role="status">{pasteHint}</p>}
  {search?<>
   {(newPhone||newAccount)&&<div>
    {newPhone&&<ItemListItem prefixType="avatar" label={newPhone.name} subtitle={newPhone.account.replace(/(\d{4})(\d{3})(\d{3})/,'$1 $2 $3')} prefix={<ContactAvatar name={newPhone.name}/>} onPress={()=>pick(newPhone)}/>}
    {newAccount&&<ItemListItem prefixType="avatar" label={`Số tài khoản ${newAccount}`} subtitle="Chọn ngân hàng để chuyển" prefix={<BankMark bank=""/>} showChevron onPress={()=>{update({account:newAccount});pushSub(BANKS_SUB())}}/>}
   </div>}
   {found.length>0&&<section className={css.section} aria-label="Danh bạ"><h2 className={css.sectionTitle}>Danh bạ</h2><div>{found.map(contactRow)}</div></section>}
   {listed.length>0&&<section className={css.section} aria-label="Người nhận"><h2 className={css.sectionTitle}>Người nhận</h2><div>{listed.map(recipientRow)}</div></section>}
   {matchedBanks.length>0&&<section className={css.section} aria-label="Ngân hàng"><h2 className={css.sectionTitle}>Ngân hàng</h2><div>{matchedBanks.map(b=><ItemListItem prefixType="avatar" key={b} label={b} subtitle="Chuyển đến số tài khoản" prefix={<BankMark bank={b}/>} showChevron onPress={()=>openBank(b)}/>)}</div></section>}
   {nothing&&<EmptyState emptyKind="search" title="Không tìm thấy người nhận" description="Nhập số điện thoại ví VinPay hoặc số tài khoản ngân hàng."/>}
  </>:<>
   <section className={css.destinationCard} aria-label="Chuyển đến">
    <DestinationTile label="VinPay" jump={jumping==='VinPay'} mark={<BankMark bank="VinPay" size={44}/>} onClick={()=>jump('VinPay',()=>pushSub(VINPAY_SUB()))}/>
    {DESTINATION_BANKS.map(b=><DestinationTile key={b} label={b} jump={jumping===b} mark={<BankMark bank={b} size={44}/>} onClick={()=>jump(b,()=>openBank(b))}/>)}
    <DestinationTile label="Khác" more jump={jumping==='all'} mark={<Icon icon={ArrowRight01Icon} size={20}/>} onClick={()=>jump('all',()=>{setSearch('');pushSub(BANKS_SUB())})}/>
   </section>
   <section className={css.bottomTabs} aria-label="Người nhận">
    <Tab variant="primary" size="40" tabs={[{label:'Đã lưu',value:'saved'},{label:'Gần đây',value:'recent'}]} activeTab={bottomTab} onTabChange={setBottomTab}/>
    <div id="qt-list-panel" role="tabpanel">{bottomTab==='saved'?FAVORITES.map(recipientRow):RECENT.map(recentRow)}</div>
   </section>
  </>}
 </>;
 const toastNode=toast?<div className="fixed inset-x-[var(--vp-space-card-padding)] bottom-[var(--vp-space-section-gap)] z-[100]" role="status" aria-live="polite"><ToastBar type="success" body={toast}/></div>:null;
 if(funding)return <CorePaymentApp initialFlow="F01" initialState="F01-S02" initialDraft={{walletBalance:draft.walletBalance,earnBalance:draft.earnBalance,amount:String(Math.max(500000,total-draft.walletBalance))}} embedded onExit={exitAuthentication} onTransactionComplete={onTransactionComplete}/>;
 if(auth)return <CorePaymentApp initialFlow={draft.origin} initialDraft={draft} startAuthentication embedded onExit={exitAuthentication} onTransactionComplete={onTransactionComplete} onRepeatTransfer={()=>{setAuth(false);completed.current=false;setOverlay('amount');update({amount:''})}}/>;
 const top=stack.at(-1);
 if((overlay==='recipients'||!recipient)&&top&&top.scenario.view!=='banks'){
  const props:ScreenProps={scenario:top.scenario,draft,update,
   go:(flow,index=0)=>{const next=scenarioOf(flow,index);if(!next)return;
    /* Cài đặt iOS › Danh bạ: chọn lại quyền rồi quay về app (Figma 40027148:47492) → Người nhận với quyền mới. */
    if(flow==='F08'&&(index===4||index===7)){const granted:ContactAccess=index===4?'full':'limited';setAccess(granted);writeAccess(granted);pushSub(VINPAY_SUB());return}
    if(flow==='F07')pushSub(index===0?BANKS_SUB():ACCOUNT_SUB());else pushSub({scenario:next})},
   show:(view,variant='default')=>{
    if(view==='amount'){const d={...draft,...pending.current};pending.current={};pick({name:d.beneficiary,account:d.account,bank:d.bank});return}
    /* Bank picked → Thông tin người nhận keeps the account typed / pasted on the hub. */
    pushSub(view==='account'?ACCOUNT_SUB(pending.current.account):{scenario:subOf(view,variant,top.scenario)});
   },
   back:popSub,complete:()=>{},transactions:[],transaction:null,inspect:()=>{},filters:DEFAULT_FILTERS,setFilters:()=>{},toast:showToast,fund:()=>{},resume:()=>{},home:()=>closeFlow(),canResume:false,service:''};
  const v=top.scenario.view;
  const screen=v==='recipients'?<RecipientScreen key={top.scenario.id} {...props} live={{access,onAccess:a=>{setAccess(a);writeAccess(a)},onPick:person=>pick({name:person.name,contactName:person.contactName,account:person.phone,bank:'VinPay'}),onBank:()=>pushSub(BANKS_SUB())}}/>
   :v==='account'?<AccountScreen key={`${top.scenario.id}-${draft.bank}`} {...props} initialAccount={top.account}/>
   :<ContactsScreen key={top.scenario.id} {...props}/>;
  return <main className={css.canvas} data-quick-transfer data-core-embedded data-sub-step={v}>
   <style>{hostSkin(HOST_ACCENT,query.get('theme')==='dark',false)+SUMERIA_EMBED_CSS}</style>
   {screen}{toastNode}
  </main>;
 }
 if(overlay==='recipients'||!recipient)return <div ref={bankFrame} className={css.canvas} data-quick-transfer>
  <div inert={bankMode||undefined} aria-hidden={bankMode||undefined} className={css.recipientScreen} data-transfer-recipients data-pane="list">
   <Header hostTypography variant="large-title" largeTitle={<span className={css.sentence}><span className={css.sentenceLead}>Chuyển tiền</span><span className={css.muted}>đến</span></span>} leading={<IconButton icon="back" label="Đóng chuyển tiền" onClick={()=>onExit?onExit():closeFlow()}/>}/>
   <main className={css.recipientScroll}><div className={css.recipientContent}>{listPane}</div></main>
  </div>
  {/* dls-allow: sheet-max-height — The scrollable bank directory shares this sheet with the search keyboard. */}
  {bankMode&&<BottomSheet open height="max" title="Chọn ngân hàng" onClose={closeBanks} onBack={closeBanks} closeIcon="x">
   <div className="flex flex-col gap-[var(--vp-space-stack-sm)] pt-[var(--vp-space-stack-lg)]" data-bank-picker-sheet>
    <BankPicker query={bankQuery} onQuery={q=>{setBankQuery(q);setBankDirty(true)}} loading={bankState==='loading'&&!bankDirty} maintenance={bankState==='maintenance'?['BIDV','Sacombank']:undefined} onSearchFocus={()=>setBankKeyboard(true)} onPick={bank=>openBank(bank,draft.account||undefined)}/>
    {bankKeyboard&&<HistoryKeyboard onKey={key=>{setBankQuery(q=>key==='delete'?q.slice(0,-1):q+key);setBankDirty(true)}} onSubmit={()=>setBankKeyboard(false)} onAccessory={()=>showToast('Bạn có thể nhập trực tiếp bằng bàn phím thiết bị')}/>}
   </div>
  </BottomSheet>}
  {toastNode}
 </div>;
 /* Amount step reuses the Nạp tiền screen inside the same VinClub host skin. */
 return <main className={css.canvas} data-quick-transfer data-core-embedded data-amount-step>
  <style>{hostSkin(HOST_ACCENT,query.get('theme')==='dark',false)+SUMERIA_EMBED_CSS}</style>
  <MoneyScreen
   scenario={{...findScenario(draft.origin),id:'live-quick-transfer-amount',view:'amount',variant:seed.variant??'ready'}}
   draft={draft} update={update} back={openRecipients} home={()=>closeFlow()}
   go={openRecipients} show={startAuthentication}
   fund={()=>{completed.current=false;setFunding(true)}}
   transfer={{onRecipient:openRecipients,onContinue:startAuthentication}}
   {...(seeded?{fido:seed.fido,pinSheet:seed.pin,noteSheet:seed.note}:{})}
  />
 </main>;
}
