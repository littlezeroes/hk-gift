"use client";
import type {HomeReviewConfig} from './home-review-config';
export function WidgetStateControls({config,onChange}:{config:HomeReviewConfig;onChange:(value:HomeReviewConfig)=>void}){
 return <fieldset style={{display:'flex',flexWrap:'wrap',justifyContent:'center',alignItems:'center',gap:16,border:0,padding:16,margin:0,borderRadius:16,background:'var(--background)',color:'var(--foreground)'}}>
  <legend style={{fontSize:14,fontWeight:600}}>Trạng thái widget · Tiện ích</legend>
  <label style={{display:'grid',gap:6,fontSize:13}}>Hóa đơn<select aria-label="Trạng thái widget Hóa đơn" value={config.bills} onChange={e=>onChange({...config,bills:e.target.value as HomeReviewConfig['bills']})} style={{padding:8,borderRadius:8,border:'1px solid var(--border)',background:'inherit',color:'inherit'}}>
   <option value="auto">Theo dữ liệu hiện tại</option><option value="new">Chưa có hóa đơn</option><option value="saved">Đã có hóa đơn</option><option value="due">Đến hạn hôm nay</option><option value="overdue">Quá hạn</option><option value="paid">Đã thanh toán hết</option>
  </select></label>
  <label style={{display:'grid',gap:6,fontSize:13}}>Sinh lời<select aria-label="Trạng thái widget Sinh lời" value={config.earn} onChange={e=>onChange({...config,earn:e.target.value as HomeReviewConfig['earn']})} style={{padding:8,borderRadius:8,border:'1px solid var(--border)',background:'inherit',color:'inherit'}}>
   <option value="auto">Theo dữ liệu hiện tại</option><option value="0">Chưa bật</option><option value="empty">Đã bật · Chưa có tiền</option><option value="1">Đang sinh lời</option>
  </select></label>
 </fieldset>
}
