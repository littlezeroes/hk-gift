'use client';
import {useState, type ComponentType} from 'react';
import {ArrowUpDown,ArrowUpRight,ArrowDownLeft,ChevronRight,Eye,EyeOff,X,Check,ChevronLeft} from "../../components/base/icon/icon";
import './styles/wallet-layouts/wallet-layouts.css';

type WalletLayoutIcons = Record<'ArrowUpDown' | 'ArrowUpRight' | 'ArrowDownLeft' | 'ChevronRight' | 'Eye' | 'EyeOff' | 'X' | 'Check' | 'ChevronLeft' , ComponentType<{size?:number; strokeWidth?:number}>>;
const defaultIcons: WalletLayoutIcons = { ArrowUpDown, ArrowUpRight, ArrowDownLeft, ChevronRight, Eye, EyeOff, X, Check, ChevronLeft };

const OPTIONS=[
 ['01','Tài sản mở','Số dư chính trên nền trống. Hai tài sản phụ thành hai ô riêng.'],
 ['02','Một thẻ chính','Thẻ đen làm tâm điểm; Sinh lời và VPoint nằm dưới, không chồng lớp.'],
 ['03','Chuyển bằng tab','Một vùng số dư cố định, ba tab chọn tài sản.'],
 ['04','Danh sách tài khoản','Ba hàng, đọc và so số dư cùng lúc.'],
 ['05','Vuốt từng thẻ','Một thẻ ở trước; mép thẻ kế tiếp gợi ý vuốt.'],
 ['06','Ba dải tài sản','Ba thẻ ngang thấp, ưu tiên thấy đủ thông tin.'],
 ['07','VPoint ở trên','Làm rõ điểm có thể thanh toán; hai tài khoản tiền phía dưới.'],
 ['08','Bố cục bất đối xứng','Tài khoản chính lớn, Sinh lời hẹp hơn; VPoint thành một dải.'],
 ['09','Một bảng tài sản','Gộp số dư vào một mặt đen, phân cấp bằng chữ và khoảng cách.'],
 ['10','Bộ thẻ tối giản','Giữ cảm giác xếp thẻ; bỏ túi ví và thanh thao tác dạng viên thuốc.'],
] as const;
const ASSETS=[{id:'balance',label:'Tài khoản chính',amount:'2.328.000',unit:'₫',note:'Số dư khả dụng'},{id:'earn',label:'Số dư Sinh lời',amount:'12.500.000',unit:'₫',note:'Đến 5,7%/năm'},{id:'vpoint',label:'VPoint',amount:'12.450',unit:'điểm',note:'Thanh toán tại điểm chấp nhận'}];
function Wallet({option, icons}:{option:string; icons:WalletLayoutIcons}){
 const {ArrowUpDown,ArrowUpRight,ArrowDownLeft,ChevronRight,Eye,EyeOff,X,Check}=icons;
 const[hidden,setHidden]=useState(false),[selected,setSelected]=useState('balance'),[detail,setDetail]=useState('');
 const chosen=ASSETS.find(a=>a.id===selected)!;
 const amount=(id:string)=>{let a=ASSETS.find(a=>a.id===id)!;return <strong className="wl-amount">{hidden?'••••••':a.amount}<em>{a.unit}</em></strong>};
 const asset=(id:string,extra='')=>{const a=ASSETS.find(a=>a.id===id)!;return <button type="button" className={`wl-asset wl-${id} ${extra}`} onClick={()=>setDetail(id)}><span className="wl-asset-label">{a.label}<ChevronRight size={14}/></span>{amount(id)}<small>{a.note}</small></button>};
 const tabs=<div className="wl-tabs" role="tablist" aria-label="Tài sản">{ASSETS.map(a=><button type="button" key={a.id} role="tab" aria-selected={selected===a.id} onClick={()=>setSelected(a.id)}>{a.id==='balance'?'VinPay':a.id==='earn'?'Sinh lời':'VPoint'}</button>)}</div>;
 return <section className={`wl-wallet wl-option-${option}`} aria-label={`Phương án ${option}`}><header className="wl-wallet-head"><span>Ví của bạn</span><button type="button" aria-label={hidden?'Hiện số dư':'Ẩn số dư'} aria-pressed={hidden} onClick={()=>setHidden(v=>!v)}>{hidden?<EyeOff size={18}/>:<Eye size={18}/>}</button></header>
 {option==='01'&&<><div className="wl-open-balance"><span>Tài khoản chính</span>{amount('balance')}</div><div className="wl-pair">{asset('earn')}{asset('vpoint')}</div></>}
 {option==='02'&&<>{asset('balance','wl-hero')}<div className="wl-pair">{asset('earn')}{asset('vpoint')}</div></>}
 {option==='03'&&<>{tabs}<div className={'wl-tab-panel wl-'+selected} role="tabpanel"><span>{chosen.label}</span>{amount(selected)}<button type="button" onClick={()=>setDetail(selected)}>{chosen.note}<ChevronRight size={14}/></button></div></>}
 {option==='04'&&<div className="wl-account-list">{ASSETS.map(a=><button type="button" key={a.id} onClick={()=>setDetail(a.id)}><span className={'wl-list-mark wl-'+a.id}>{a.id==='vpoint'?'V':a.id==='earn'?<ArrowUpRight size={20}/>:<ArrowUpDown size={20}/>}</span><span><b>{a.label}</b><small>{a.note}</small></span>{amount(a.id)}<ChevronRight size={16}/></button>)}</div>}
 {option==='05'&&<><div className="wl-swipe" aria-label="Vuốt để xem ba tài khoản">{ASSETS.map(a=><div key={a.id}>{asset(a.id,'wl-hero')}</div>)}</div><p className="wl-swipe-hint">Vuốt để xem Sinh lời và VPoint <ArrowUpRight size={12}/></p></>}
 {option==='06'&&<div className="wl-ribbons">{ASSETS.map(a=><div key={a.id}>{asset(a.id)}</div>)}</div>}
 {option==='07'&&<>{asset('vpoint','wl-point-hero')}<div className="wl-pair">{asset('balance')}{asset('earn')}</div></>}
 {option==='08'&&<><div className="wl-asymmetric">{asset('balance')}{asset('earn')}</div>{asset('vpoint','wl-strip')}</>}
 {option==='09'&&<div className="wl-ledger"><span className="wl-wordmark">VinPay <i>✦</i></span><div className="wl-open-balance"><span>Tài khoản chính</span>{amount('balance')}</div><div className="wl-ledger-rows">{['earn','vpoint'].map(id=><button type="button" key={id} onClick={()=>setDetail(id)}><span>{id==='earn'?'Số dư Sinh lời':'VPoint'}<small>{id==='earn'?'Đến 5,7%/năm':'Có thể dùng để thanh toán'}</small></span>{amount(id)}<ChevronRight size={14}/></button>)}</div></div>}
 {option==='10'&&<><div className="wl-minimal-deck"><button type="button" className="wl-deck-back wl-vpoint" onClick={()=>setSelected('vpoint')}>VPoint <b>{hidden?'••••':ASSETS[2].amount}</b></button><button type="button" className="wl-deck-middle" onClick={()=>setSelected('earn')}>Sinh lời <b>{hidden?'••••':ASSETS[1].amount} ₫</b></button><div className={'wl-deck-front wl-'+selected}><span>{chosen.label}</span>{amount(selected)}<small>{chosen.note}</small></div></div><div className="wl-deck-reset">{ASSETS.map(a=><button type="button" key={a.id} aria-pressed={selected===a.id} onClick={()=>setSelected(a.id)}>{a.id==='balance'?'VinPay':a.id==='earn'?'Sinh lời':'VPoint'}</button>)}</div></>}
 <nav className="wl-actions" aria-label="Thao tác ví">{[[ArrowUpDown,'Nạp / Rút'],[ArrowUpRight,'Chuyển tiền'],[ArrowDownLeft,'Nhận tiền']].map(([Icon,label])=>{const I=Icon as typeof Eye;return <button type="button" key={String(label)} onClick={()=>setDetail(String(label))}><span><I size={22} strokeWidth={1.6}/></span>{String(label)}</button>})}</nav>
 {detail&&<div className="wl-dialog-backdrop" onClick={()=>setDetail('')}><section className="wl-dialog" role="dialog" aria-modal="true" aria-label="Chi tiết phương án" onClick={e=>e.stopPropagation()}><button type="button" className="wl-close" aria-label="Đóng" onClick={()=>setDetail('')}><X size={20}/></button>{ASSETS.some(a=>a.id===detail)?<><span>{ASSETS.find(a=>a.id===detail)!.label}</span>{amount(detail)}<p>{ASSETS.find(a=>a.id===detail)!.note}</p>{detail==='vpoint'&&<p>Chọn “Thanh toán bằng VPoint” tại điểm chấp nhận. Kiểm tra số điểm dùng và số tiền cần trả thêm trước khi xác nhận.</p>}</>:<><h3>{detail}</h3><p>Bản này để thử bố cục và cách chạm. Giao dịch chưa được thực hiện.</p></>}<button type="button" className="wl-done" onClick={()=>setDetail('')}>Đã hiểu<Check size={16}/></button></section></div>}
 </section>;
}
export default function WalletLayouts({icons = defaultIcons}:{icons?:WalletLayoutIcons}={}){const {ChevronLeft,ChevronRight}=icons;const[width,setWidth]=useState(393);return <main className="wl-gallery"><header className="wl-gallery-head"><a href="/vinclub-home/v15"><ChevronLeft size={16}/>Về Home V15</a><p>VINCLUB · WALLET LAYOUT STUDY</p><h1>10 cách sắp lại ví.</h1><div><span>Cùng ba tài sản. Cùng số dư. Khác cách đọc và chọn.</span><label>Cỡ màn<select aria-label="Cỡ màn" value={width} onChange={e=>setWidth(Number(e.target.value))}><option value={375}>375px</option><option value={393}>393px</option><option value={430}>430px</option><option value={440}>440px</option></select></label></div></header><section className="wl-gallery-grid">{OPTIONS.map(([id,name,description])=><article key={id} id={'option-'+id}><header><span>{id}</span><h2>{name}</h2><p>{description}</p></header><div className="wl-device" style={{maxWidth:width}}><div className="wl-device-title"><span>Tiện ích</span><span>VinClub</span></div><Wallet option={id} icons={icons}/><div className="wl-screen-tail"><span>Thanh toán bằng VPoint</span><p>Dùng điểm tại điểm chấp nhận VPoint <ChevronRight size={14}/></p></div></div></article>)}</section><footer>Chạm thẻ để xem thông tin, thử ẩn số dư và đổi tài sản. Đây là các phương án tương tác để review; chưa thay bố cục ví đang dùng.</footer></main>}
