'use client';
import { StatusBatteryGlyph } from "@vsp/design-system/components/composite/screen/device-battery";
import {useEffect,useRef,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {ArrowLeft,Check,ChevronDown,ChevronRight,Delete,Edit3,Plus,Search,Signal,Smile,TriangleAlert,Wifi,X} from 'lucide-react';
import './transfer.css';
const STEPS=['recipient','amount','review','confirm','success'] as const;
type Step=typeof STEPS[number];type Rail='user'|'bank'|'card';
type Person={name:string;tag:string;initials:string;color:string;rail:Rail};
const PEOPLE:Person[]=[{name:'Sam Lee',tag:'@samlee',initials:'SL',color:'var(--vp-color-component-reference-revolut-avatar-sage)',rail:'user'},{name:'Tan',tag:'Visa · 4401',initials:'TN',color:'var(--vp-color-component-reference-revolut-avatar-green)',rail:'card'},{name:'Alex Smith',tag:'@alexsmith',initials:'A-',color:'var(--vp-color-component-reference-revolut-avatar-pink)',rail:'user'},{name:'Ellen Lee',tag:'@ellenlee',initials:'EL',color:'var(--vp-color-component-reference-revolut-avatar-blue)',rail:'user'}];
const BANK:Person={...PEOPLE[0],tag:'DBS BANK · 1082',rail:'bank'};
const WARNING='If you’re unsure, don’t pay them, as we may not be able to help you get your money back. Remember, fraudsters can impersonate others, and we will never ask you to make a payment.';
function cents(value:string){const [whole,fraction='']=value.split('.');return Number(whole)*100+Number(fraction.padEnd(2,'0'))}
function edit(value:string,key:string){if(key==='delete')return value.slice(0,-1)||'0';if(key==='.')return value.includes('.')?value:value+'.';if(value.includes('.')&&value.split('.')[1].length>=2)return value;const next=value==='0'?key:value+key;return next.replace('.','').length<=7?next:value}
function Status(){return <div className="rt-status" aria-hidden="true"><b>9:41</b><span><Signal size={18}/><Wifi size={18}/><StatusBatteryGlyph appearance="revolut-transfer" /></span></div>}
function Avatar({person,small=false}:{person:Person;small?:boolean}){return <span className={'rt-avatar'+(small?' rt-avatar-small':'')} style={{background:person.color}}>{person.initials}<i>{person.rail==='card'?'VISA':'R'}</i></span>}
function Flag(){return <svg className="rt-flag" viewBox="0 0 32 32" aria-hidden="true"><defs><clipPath id="rt-sg-clip"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clipPath="url(#rt-sg-clip)"><path fill="#fff" d="M0 0h32v32H0z"/><path fill="#ed2939" d="M0 0h32v16H0z"/><path fill="#fff" d="M13 2a6.6 6.6 0 1 0 0 12 5.6 5.6 0 1 1 0-12Z"/>{[[15,3],[19,6],[18,11],[13,11],[11,6]].map(([x,y],i)=><path key={i} d="m0-1.4.4 1 1.1.1-.85.7.25 1.1L0 .9l-.9.6.25-1.1-.85-.7 1.1-.1Z" transform={`translate(${x} ${y})`} fill="#fff"/>)}</g></svg>}
export default function RevolutTransfer(){
 const params=useSearchParams();const requested=params.get('step');const initial=STEPS.includes(requested as Step)?requested as Step:'recipient';
 const [step,setStep]=useState<Step>(initial),[person,setPerson]=useState<Person>(initial==='review'&&params.get('rail')!=='user'?BANK:PEOPLE[0]);
 const [amount,setAmount]=useState(initial==='confirm'?'10.10':'1'),[note,setNote]=useState(''),[query,setQuery]=useState(''),[category,setCategory]=useState<Rail>('user'),[tip,setTip]=useState(true),[sourceOpen,setSourceOpen]=useState(false),[editing,setEditing]=useState(false),[receipt,setReceipt]=useState(false),[calculationError,setCalculationError]=useState(false);
 const calculator=useRef<{left:number;op:string;replace:boolean}|null>(null),dialog=useRef<HTMLDivElement>(null),send=useRef<HTMLButtonElement>(null);
 const enough=cents(amount)>0&&cents(amount)<=1145&&!calculationError;
 useEffect(()=>{if(step!=='confirm')return;dialog.current?.querySelector<HTMLButtonElement>('button')?.focus();return()=>send.current?.focus({preventScroll:true})},[step]);
 const pick=(p:Person)=>{setPerson(p);setStep('amount')};
 const reset=()=>{setStep('recipient');setAmount('1');setNote('');setQuery('');setCategory('user');setReceipt(false);setSourceOpen(false);calculator.current=null;setCalculationError(false)};
 const number=(key:string)=>{setCalculationError(false);if(calculator.current?.replace){calculator.current.replace=false;setAmount(edit('0',key))}else setAmount(v=>edit(v,key))};
 const calculate=(op:string)=>{const prior=calculator.current;let total=cents(amount);if(prior&&!prior.replace){if(prior.op==='+')total=prior.left+total;if(prior.op==='−')total=prior.left-total;if(prior.op==='×')total=prior.left*total/100;if(prior.op==='÷')total=total?prior.left/total*100:NaN;if(!Number.isFinite(total)||total<0||total>999999999){setCalculationError(true);calculator.current=null;return}setAmount((Math.round(total)/100).toFixed(2).replace(/\.00$/,''))}calculator.current=op==='='?null:{left:total,op,replace:true}};
 const list=category==='bank'?[BANK]:PEOPLE.filter(p=>p.rail===category);
 const filtered=list.filter(p=>(p.name+' '+p.tag).toLowerCase().includes(query.toLowerCase()));
 const suggested=query||category!=='user'?filtered:PEOPLE.slice(0,2);
 const mainStep=step==='confirm'?'review':step;
 return <main className="revolut-transfer-host"><section className="revolut-transfer" data-step={step} aria-label="Revolut transfer prototype">
 <div className="rt-underlay" inert={step==='confirm'} aria-hidden={step==='confirm'?true:undefined}>
 <Status/>
 <nav className="rt-nav"><button className="rt-icon" aria-label="Back" disabled={step==='recipient'} onClick={()=>setStep(step==='amount'?'recipient':'amount')}><ArrowLeft/></button><span/>{mainStep==='recipient'?<button className="rt-add" aria-label="Add recipient unavailable in prototype" disabled><Plus/></button>:mainStep==='amount'?<Avatar person={person} small/>:null}</nav>
 {mainStep==='recipient'?<>
 <h1 className="rt-title">Who to pay</h1>
 <label className="rt-search"><Search/><input aria-label="Search recipients" placeholder="Name, @Revtag, phone, email" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <div className="rt-categories" role="group" aria-label="Recipient type">{([['user','Friends · 13'],['bank','Accounts'],['card','Cards · 1']] as const).map(([rail,label])=><button key={rail} aria-pressed={category===rail} onClick={()=>setCategory(rail)}>{rail==='user'&&<b>R</b>}{label}</button>)}</div>
 <div className="rt-directory"><h2>Suggested</h2><div className="rt-card rt-suggested">{suggested.slice(0,2).map(p=><button key={p.tag} aria-label={'Pay '+p.name} onClick={()=>pick(p)}><Avatar person={p}/><span>{p.name}</span></button>)}{!suggested.length&&<p className="rt-muted">No recipients found</p>}</div>
 {tip&&<div className="rt-card rt-tip"><p>Some people are not shown as Revolut users until you pay them</p><button className="rt-icon" aria-label="Dismiss tip" onClick={()=>setTip(false)}><X/></button></div>}
 {filtered.filter(p=>query||p.name!=='Sam Lee'||category!=='user').map(p=><div className="rt-group" id={'rt-letter-'+p.name[0]} key={p.tag}><h2>{p.name[0]}</h2><button className="rt-card rt-person" onClick={()=>pick(p)} aria-label={'Select '+p.name}><Avatar person={p} small/><span><strong>{p.name}</strong><small>{p.tag}</small></span></button></div>)}
 </div><div className="rt-alphabet" aria-hidden="true">{'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('').map(c=><span key={c}>{c}</span>)}</div>
 </>:mainStep==='amount'?<div className="rt-amount-view">
 <div className="rt-amount-hero"><output aria-label="Amount" style={{fontSize:amount.length>6?'9.16cqw':undefined}}>${amount}<i/></output><p className={enough?'rt-muted':'rt-error'}>{calculationError?'Check calculation':cents(amount)>1145?'Insufficient balance':'No fees'}</p><button className="rt-source" aria-expanded={sourceOpen} onClick={()=>setSourceOpen(!sourceOpen)}><Flag/>Main · $11.45<ChevronDown size={16}/></button>{sourceOpen&&<p className="rt-source-info">Main SGD · $11.45 available</p>}</div>
 <label className="rt-note"><input aria-label="Transfer note" placeholder="Add note" value={note} maxLength={140} onChange={e=>setNote(e.target.value)}/><Smile/></label>
 <div className="rt-continue"><button className="rt-pill" disabled={!enough} onClick={()=>setStep('review')}>Continue</button></div>
 <div className="rt-keyboard"><div className="rt-operators">{['+','−','×','÷','='].map(op=><button key={op} aria-label={'Calculate '+op} onClick={()=>calculate(op)}>{op}</button>)}</div><div className="rt-keypad">{['1','2','3','4','5','6','7','8','9','.','0','delete'].map((k,i)=><button key={k} className={k==='.'||k==='delete'?'rt-key-clear':''} aria-label={k==='delete'?'Delete last digit':k==='.'?'Decimal point':k} onClick={()=>number(k)}>{k==='delete'?<Delete/>:<><span>{k}</span>{i>0&&i<9&&<small>{['','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ'][i]}</small>}</>}</button>)}</div></div>
 </div>:mainStep==='review'?<>
 <h1 className="rt-title">Review transfer</h1>
 <div className="rt-review-scroll"><section className="rt-card rt-warning"><div><h2>Do you know and trust the payee?</h2><TriangleAlert/></div><p>{WARNING}</p></section>
 <section className="rt-card rt-payee"><div><small>To</small><strong className="rt-link">{person.name}</strong></div>{person.rail==='bank'?<><div><small>Bank name</small><strong>DBS BANK</strong></div><div><small>Account number</small><strong>0052101082</strong></div><div><small>Estimated arrival</small><strong>Today</strong></div></>:<div><small>{person.rail==='card'?'Card':'Revtag'}</small><strong>{person.tag}</strong></div>}</section>
 <section className="rt-card rt-reference"><div><small>Reference</small><button className="rt-link" aria-label="Edit reference" onClick={()=>setEditing(!editing)}><Edit3 size={15}/>{editing?'Done':'Edit'}</button></div>{editing?<input autoFocus aria-label="Transfer reference" maxLength={140} placeholder="Sent from Revolut" value={note} onChange={e=>setNote(e.target.value)}/>:<p>{note||'Sent from Revolut'}</p>}</section>
 <section className="rt-card rt-totals"><div><small>Recipient gets</small><span>${amount}</span></div><div><small>Fees</small><span>No fees</span></div></section>
 <div className="rt-metal"><b>Metal</b><span>Get 100% off transfer fees</span><ChevronRight/></div>
 </div><div className="rt-send"><button ref={send} className="rt-pill" disabled={!enough} onClick={()=>setStep('confirm')}>Send</button></div>
 </>:<div className="rt-success"><div className="rt-check"><Check/></div><h1>Transfer sent</h1><p>${(cents(amount)/100).toFixed(2)} to {person.name}</p><small>Demo completion · No money moved</small>{receipt&&<dl><dt>To</dt><dd>{person.name}</dd><dt>Amount</dt><dd>${(cents(amount)/100).toFixed(2)}</dd><dt>Reference</dt><dd>{note||'Sent from Revolut'}</dd><dt>Main balance</dt><dd>${((1145-cents(amount))/100).toFixed(2)}</dd></dl>}<div><button className="rt-pill rt-secondary" onClick={()=>setReceipt(!receipt)}>{receipt?'Hide receipt':'Receipt'}</button><button className="rt-pill" onClick={reset}>Done</button></div></div>}
 <div className="rt-home-indicator" aria-hidden="true"/>
 </div>
 {step==='confirm'&&<><div className="rt-scrim"/><div ref={dialog} className="rt-confirm" role="dialog" aria-modal="true" aria-label="Confirm transfer" onKeyDown={e=>{if(e.key==='Escape')setStep('review');if(e.key==='Tab'){const buttons=e.currentTarget.querySelectorAll('button');if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons[1].focus()}else if(!e.shiftKey&&document.activeElement===buttons[1]){e.preventDefault();buttons[0].focus()}}}}><div className="rt-grabber"/><h2>Are the payee and transfer details correct?</h2><p>Once confirmed, the payment can’t be unsent</p><button className="rt-pill" onClick={()=>setStep('success')}>Send</button><button className="rt-pill rt-secondary" onClick={()=>setStep('review')}>No, go back</button><div className="rt-home-indicator" aria-hidden="true"/></div></>}
 </section></main>
}
