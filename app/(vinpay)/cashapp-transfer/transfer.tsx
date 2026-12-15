'use client';
import { StatusBatteryGlyph } from "@vsp/design-system/components/composite/screen/device-battery";
import {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {ArrowLeft,Check,ChevronDown,ChevronLeft,Clock,Delete,Mic,QrCode,Search,Signal,Smile,Sparkles,UserRound,Wifi,X} from 'lucide-react';
import './transfer.css';
const steps=['amount','recipient','note','review','success'] as const;
type Step=typeof steps[number];
const contacts=[{name:'Alex Smith Jr.',detail:'Invite · (650) 213-7379',letter:'A',color:'var(--vp-color-component-reference-cashapp-avatar-pink)'},{name:'Demo contact',detail:'Invite · (650) 213-7380',letter:'L',color:'var(--vp-color-component-reference-cashapp-avatar-pink)'},{name:'Sam Lee',detail:'Invite · (650) 213-7552',letter:'S',color:'var(--vp-color-component-reference-cashapp-avatar-purple)'}];
function cents(value:string){const [whole,fraction='']=value.split('.');return Number(whole)*100+Number(fraction.padEnd(2,'0'))}
function edit(value:string,key:string){if(key==='delete')return value.slice(0,-1)||'0';if(key==='.')return value.includes('.')?value:value+'.';if(value.includes('.')&&value.split('.')[1].length===2)return value;const next=value==='0'?key:value+key;return next.replace('.','').length<=7?next:value}
function Status(){return <div className="ct-status" aria-hidden="true"><b>9:41</b><span><Signal size={19}/><Wifi size={19}/><StatusBatteryGlyph appearance="cash-transfer" /></span></div>}
function Avatar({person=contacts[2]}:{person?:typeof contacts[number]}){return <span className="ct-avatar" style={{background:person.color}}>{person.letter}</span>}
export default function CashTransfer(){
 const params=useSearchParams();const requested=params.get('step');
 const [step,setStep]=useState<Step>(steps.includes(requested as Step)?requested as Step:'amount');
 const [amount,setAmount]=useState('1'),[query,setQuery]=useState(''),[note,setNote]=useState(requested==='review'||requested==='success'?'Here you go':''),[person,setPerson]=useState(contacts[2]),[receipt,setReceipt]=useState(false),[source,setSource]=useState(false),[coach,setCoach]=useState(true),[shift,setShift]=useState(false);
 const valid=cents(amount)>0, enough=cents(amount)<=191;
 const reset=()=>{setStep('amount');setAmount('1');setNote('');setQuery('');setReceipt(false);setSource(false)};
 const filtered=contacts.filter(p=>(p.name+' '+p.detail).toLowerCase().includes(query.toLowerCase()));
 const back=()=>setStep(step==='recipient'?'amount':step==='note'?'recipient':'note');
 return <main className="cash-clone-host"><div className="cash-clone" data-step={step} aria-label="Cash App transfer prototype">
 <Status/>
 <div className="ct-top"><button className="ct-round" aria-label="Cash App home" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M7 7v3m10-3v3M4 16q8 5 16 0"/></svg></button><button className="ct-round" aria-label="Nearby payments" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="9" r="2.5"/><path d="M7 16a7 7 0 1 1 10 0M4 19a11 11 0 1 1 16 0m-8-7v9"/></svg></button><span/><button className="ct-round" aria-label="Scan QR code" disabled><QrCode/></button><button className="ct-round" aria-label="Search recipients" onClick={()=>valid&&setStep('recipient')}><Search/></button><span className="ct-round ct-user" aria-label="Demo profile"><UserRound/></span></div>
 <output className="ct-amount" aria-label="Amount" style={{fontSize:amount.length>6?'16cqw':undefined}}>${amount}</output>
 <div className="ct-keypad">{['1','2','3','4','5','6','7','8','9','.','0','delete'].map(k=><button key={k} aria-label={k==='delete'?'Delete last digit':k==='.'?'Decimal point':k} onClick={()=>setAmount(v=>edit(v,k))}>{k==='delete'?<ChevronLeft/>:k}</button>)}</div>
 <div className="ct-actions"><div><button className="ct-pill ct-soft" disabled>Pool</button><button className="ct-pill ct-soft" disabled>Request</button></div><button className="ct-pill" disabled={!valid} onClick={()=>setStep('recipient')}>Pay</button></div>
 <div className="ct-tabs" aria-hidden="true"><b>$1</b><b className="ct-tab-active">$</b><Clock/></div>
 {step!=='amount'&&step!=='success'&&<><div className="ct-scrim"/><section className="ct-sheet" role="dialog" aria-label="Send payment" aria-modal="true" onKeyDown={e=>{if(e.key==='Escape')back()}}>
 <div className="ct-grabber"/><button className="ct-back" aria-label={step==='recipient'?'Close recipients':'Back'} onClick={back}>{step==='recipient'?<X/>:<ArrowLeft/>}</button>
 <h1>Pay ${amount} <span>to</span></h1>
 {step==='recipient'?<>
 <div className="ct-search"><label><Search/><input aria-label="Search recipients" placeholder="Name, $cashtag, email, phone" value={query} onChange={e=>{setQuery(e.target.value);setCoach(false)}}/></label><QrCode/></div>
 {coach&&!query&&<button className="ct-coach" onClick={()=>setCoach(false)}>Send USDC by pasting a<br/>Solana or Ethereum address</button>}
 <div className="ct-contacts"><h2>{query?'Results':'Contacts'}</h2>{filtered.map(p=><button className="ct-contact" key={p.name} onClick={()=>{setPerson(p);setStep('note')}}><Avatar person={p}/><span><b>{p.name}</b><small>{p.detail}</small></span></button>)}{!filtered.length&&<p>No results</p>}</div>
 </>:<><div className="ct-payee"><Avatar person={person}/><b>{person.name}</b><span>for</span></div>
 {step==='note'?<div className="ct-note-area"><form className="ct-note-input" onSubmit={e=>{e.preventDefault();if(note.trim())setStep('review')}}><input aria-label="Payment note" placeholder="Note (Required)" value={note} maxLength={140} onChange={e=>setNote(e.target.value)}/><button className="ct-pill" disabled={!note.trim()}>Review</button></form>
 <div className="ct-keyboard" aria-label="Onscreen keyboard"><div className="ct-suggestions"><span>I</span><span>The</span><span>I’m</span></div>{['qwertyuiop','asdfghjkl','zxcvbnm'].map((row,i)=><div className="ct-key-row" key={row}>{i===2&&<button aria-label="Shift" onClick={()=>setShift(!shift)}>⇧</button>}{Array.from(row).map(k=><button key={k} aria-label={'Type '+k} onClick={()=>setNote(v=>(v+(shift?k.toUpperCase():k)).slice(0,140))}>{k.toUpperCase()}</button>)}{i===2&&<button aria-label="Delete letter" onClick={()=>setNote(v=>v.slice(0,-1))}><Delete size={21}/></button>}</div>)}<div className="ct-key-row ct-key-last"><button disabled>123</button><button aria-label="Space" onClick={()=>setNote(v=>(v+' ').slice(0,140))}/><button aria-label="Review note" disabled={!note.trim()} onClick={()=>setStep('review')}>›</button></div><div className="ct-key-footer"><Smile/><Mic/></div></div></div>:<>
 <p className="ct-note-copy">{note}</p><button className="ct-style" disabled><Sparkles size={19}/>Style it</button>
 <div className="ct-review-footer"><button className="ct-source" aria-expanded={source} onClick={()=>setSource(!source)}><i>$</i><b>Cash balance</b><span>$1.91</span><ChevronDown size={19}/></button>{source&&<p className="ct-source-detail">Cash balance · $1.91 available</p>}<p className={enough?'':'ct-error'}>{enough?'Payments can’t be canceled once they’re sent.':'Insufficient cash balance.'}</p><button className="ct-pill" disabled={!enough} onClick={()=>setStep('success')}>Pay</button></div>
 </>}
 </>}
 </section></>}
 {step==='success'&&<section className="ct-success" aria-label="Payment completed"><Status/><button className="ct-back" aria-label="Close payment" onClick={reset}><X/></button><div className="ct-check"><Check/></div><h1>You sent ${amount} to {person.name}</h1>{receipt&&<dl className="ct-receipt"><dt>Amount</dt><dd>${(cents(amount)/100).toFixed(2)}</dd><dt>To</dt><dd>{person.name}</dd><dt>For</dt><dd>{note}</dd><dt>Cash balance</dt><dd>${((191-cents(amount))/100).toFixed(2)}</dd></dl>}<div className="ct-success-footer"><button className="ct-pill ct-gray" onClick={()=>setReceipt(!receipt)}>{receipt?'Hide receipt':'Receipt'}</button><button className="ct-pill" onClick={reset}>Done</button></div></section>}
 </div></main>
}
