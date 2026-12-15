'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Check, ExternalLink, Layers, Route, ShieldCheck } from 'lucide-react'
import { PaymentHeader as Header } from '@vsp/design-system/components/composite/header/surface-header'
import { PaymentSection as Section } from '@vsp/design-system/components/composite/section/section'
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentTab as Tab } from '@vsp/design-system/components/composite/tab/tab'
import { PaymentBadge as Badge } from '@vsp/design-system/components/base/badge/badge'
import { PaymentFixedBottom as FixedBottom } from '@vsp/design-system/components/composite/fixed-bottom/fixed-bottom'
import { modules, navigation, allScreens, sharedScreens, dataObjects, qrFlows, allFlows, eventEntrypoints, type IAScreen } from './model'

const actors = [
  ['Nhân viên / người dùng', 'Khám phá, xác nhận, mua, xuất trình và gửi yêu cầu. Không tự xác nhận thanh toán/check-in.'],
  ['Merchant / đơn vị tổ chức', 'Xác nhận voucher, phát hành/kiểm tra vé và check-in trong hệ thống có quyền.'],
  ['Nhân sự / IAM', 'Xác minh tư cách và cập nhật trạng thái nhân viên. Không mặc định quyết định hạng bằng chức danh.'],
  ['Hệ thống nghiệp vụ', 'Kiểm eligibility/quota, giữ ghế/điểm, đối soát, xét hạng và cấp thưởng đúng một lần.'],
]

function ScreenButton({ node, active, onSelect }: { node: IAScreen; active: boolean; onSelect: () => void }) {
  return <Button variant='secondary' aria-pressed={active} className={`h-auto min-h-[56px] w-full justify-start whitespace-normal rounded-14 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding-compact)] text-left [&>span:last-child]:w-full [&>span:last-child]:gap-[var(--vp-space-inline-lg)] ${active ? 'ring-2 ring-foreground' : ''}`} onClick={onSelect}>
    <span className='typo-caption-m text-foreground-secondary'>{node.id}</span><span className='min-w-0 flex-1 typo-title-xs'>{node.title}</span><Badge>{node.preview ? 'Có demo một phần' : 'Cần dựng'}</Badge><ChevronRight size={16} className='shrink-0' />
  </Button>
}

export default function IABoard() {
  const [tab, setTab] = useState('overview')
  const mainRef = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState('V01')
  const current = modules.find(m => m.id === tab)
  const node = allScreens.find(s => s.id === selected) ?? allScreens[0]
  const moduleScreens = current?.groups.flatMap(g => g.screens) ?? []
  const partial = allScreens.filter(s => !!s.preview).length
  function selectModule(id: string) {
    mainRef.current?.scrollTo({ top: 0 })
    setTab(id)
    const selectedModule = modules.find(m => m.id === id)
    if (selectedModule) setSelected(selectedModule.groups[0].screens[0].id)
    else if (id === 'shared') setSelected('S01')
    else if (id === 'qr') setSelected('S07')
  }
  function selectNode(id: string) {
    mainRef.current?.scrollTo({ top: 0 })
    const owner = modules.find(m => m.groups.some(g => g.screens.some(s => s.id === id)))
    if (owner) { setTab(owner.id); setSelected(id) }
    else { setTab(['S07','S08','S09'].includes(id) ? 'qr' : 'shared'); setSelected(id) }
  }
  const detail = <Section variant='card' className='flex flex-col gap-[var(--vp-space-stack-lg)]'>
    <div className='flex items-center justify-between gap-[var(--vp-space-inline-md)]'><Badge>{node.id}</Badge><span className='typo-body-xs text-foreground-secondary'>Màn / nhóm trạng thái</span></div>
    <h2 className='typo-title-l'>{node.title}</h2><p className='typo-body-m text-foreground-secondary'>{node.purpose}</p>
    <div><h3 className='typo-title-s'>Trạng thái phải thiết kế</h3><ul className='mt-[var(--vp-space-stack-md)] flex flex-col gap-[var(--vp-space-stack-sm)]'>{node.states.map(s => <li key={s} className='flex items-start gap-[var(--vp-space-inline-md)] typo-body-s'><Check size={16} className='mt-[var(--vp-space-detail-gap)] shrink-0' />{s}</li>)}</ul></div>
    <div className='rounded-14 bg-background p-[var(--vp-space-card-padding)]'><h3 className='typo-title-xs'>Khoảng trống so với bản local</h3><p className='mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary'>{node.gap}</p></div>
    {node.preview && <Button variant='primary' className='whitespace-normal' onClick={() => window.open(`/vinclub?screen=${node.preview}`, '_blank', 'noopener,noreferrer')}>Mở demo hiện có<ExternalLink size={16} /></Button>}
    <p className='typo-body-xs text-foreground-secondary'>Có demo một phần không đồng nghĩa đã đủ state, policy hoặc backend.</p>
  </Section>

  return <div className='flex h-dvh flex-col bg-background text-foreground' lang='vi'>
    <div className='mx-auto w-full max-w-[1200px] shrink-0'><Header variant='vp-header' title='VinClub · Kiến trúc thông tin' leading={<Button variant='secondary' aria-label='Về VinClub' className='size-[44px] min-w-0 p-0' onClick={() => window.location.assign('/vinclub')}><ChevronLeft size={22} /></Button>} />
      <Tab tabs={[{value:'overview',label:'Tổng quan'},...modules.map(m=>({value:m.id,label:m.title})),{value:'qr',label:'Quét QR'},{value:'shared',label:'Dùng chung & kiểm tra'}]} activeTab={tab} onTabChange={selectModule} />
    </div>
    <main ref={mainRef} className='min-h-0 flex-1 overflow-y-auto pb-[var(--vp-space-section-group-gap)]' aria-label='Bản thiết kế IA'>
      <div className='mx-auto w-full max-w-[1200px]'>
        <Section variant='page' paddingBottom={false} contentClassName='gap-[var(--vp-space-item-gap)]'>
          <div className='flex flex-wrap items-center gap-[var(--vp-space-inline-md)]'><Badge>IA v1.1 · Đề xuất</Badge><Badge>4 mảng nghiệp vụ</Badge><Badge>{allScreens.length} nhóm màn</Badge><Badge>{allFlows.length} hành trình</Badge></div>
          <h1 className='max-w-[880px] typo-title-xl'>{current ? current.goal : tab === 'qr' ? 'Quét đúng mã. Mở đúng tác vụ. Xuất trình đúng quyền lợi.' : tab === 'shared' ? 'Một hệ thống đối tượng và trạng thái thống nhất.' : 'Bốn mảng rõ ràng. Một đường đi từ khám phá đến sử dụng quyền lợi.'}</h1>
          {tab === 'overview' && <p className='max-w-[880px] typo-body-m text-foreground-secondary'>Scope: voucher, bán vé, gamification và hạng thành viên cho nhân viên tập đoàn. IA là baseline cần thiết kế; không lấy số màn demo hiện tại làm mẫu số hoàn tất.</p>}
        </Section>

        {tab === 'overview' && <>
          <Section variant='page' title='01 · Điều hướng: 4 tab + thao tác Quét QR' paddingBottom={false}>
            <div className='grid gap-[var(--vp-space-inline-lg)] sm:grid-cols-2 lg:grid-cols-5'>{navigation.map((n,i)=><Section key={n.target} variant='card' className='flex flex-col gap-[var(--vp-space-stack-md)]'><span className='typo-caption-m text-foreground-secondary'>{n.kind === 'action' ? 'THAO TÁC TRUNG TÂM' : `TAB ${i < 2 ? i+1 : i}`}</span><h3 className='typo-title-m'>{n.title}</h3><p className='typo-body-s text-foreground-secondary'>{n.detail}</p><Button variant='secondary' className='mt-auto min-h-[44px]' onClick={()=>selectNode(n.target)}>Xem IA<ChevronRight size={16}/></Button></Section>)}</div>
          </Section>
          <Section variant='page' title='Sự kiện vẫn đầy đủ, không có tab riêng' paddingBottom={false} contentClassName='gap-[var(--vp-space-inline-lg)]'><p className='typo-body-m text-foreground-secondary'>Bán vé là một mảng nghiệp vụ, không bắt buộc là một tab điều hướng. Lối khám phá nằm ở Trang chủ; vé và đơn đã mua truy cập trực tiếp từ Hội viên.</p><div className='grid gap-[var(--vp-space-inline-lg)] md:grid-cols-2'>{eventEntrypoints.map(e=><Section key={e.from} variant='card' className='flex flex-col gap-[var(--vp-space-stack-sm)]'><h3 className='typo-title-s'>{e.from}</h3><p className='typo-body-s text-foreground-secondary'>{e.purpose}</p><Button variant='secondary' onClick={()=>selectNode(e.target)}>Xem {e.target}<ChevronRight size={16}/></Button></Section>)}</div></Section>
          <Section variant='page' title='02 · IA chi tiết theo từng mảng' paddingBottom={false}>
            <div className='grid gap-[var(--vp-space-item-gap)] md:grid-cols-2'>{modules.map(m=><Section key={m.id} variant='card' className='flex flex-col gap-[var(--vp-space-stack-lg)]'><div className='flex items-center gap-[var(--vp-space-inline-md)]'><Layers size={22}/><h3 className='typo-title-m'>{m.title}</h3><Badge className='ml-auto'>{m.groups.flatMap(g=>g.screens).length} nhóm màn</Badge></div><p className='typo-body-s text-foreground-secondary'>{m.goal}</p><ol className='flex flex-col gap-[var(--vp-space-stack-md)]'>{m.groups.map((g,i)=><li key={g.title} className='flex items-start gap-[var(--vp-space-inline-lg)]'><span className='typo-caption-m text-foreground-secondary'>0{i+1}</span><div><h4 className='typo-title-xs'>{g.title}</h4><p className='mt-[var(--vp-space-stack-xs)] typo-body-s text-foreground-secondary'>{g.screens.map(s=>s.title).join(' · ')}</p></div></li>)}</ol><Button variant='secondary' className='mt-auto' onClick={()=>selectModule(m.id)}>Mở cây IA {m.title}</Button></Section>)}</div>
          </Section>
          <Section variant='page' title='03 · Các nhánh liên thông bắt buộc' paddingBottom={false} contentClassName='gap-[var(--vp-space-inline-lg)]'>
            {[['Hạng → Voucher','M03 → M05 → M08 → V02 → V03 → V05','Quyền lợi theo hạng dẫn tới đúng ưu đãi, kiểm điều kiện và đi vào ví voucher chung.'],['Hạng → Bán vé','M03 → M05 → M08 → E02 → E03 → E04 → E05 → E07','Quyền mua sớm hoặc quota nhân viên được kiểm lại khi đặt và xác nhận đơn.'],['Gamification → Voucher / VPoint','G04 → G05 → G06 → G07 → V05 / S03','Nhiệm vụ được xác minh, claim được cấp; thưởng hiện ở đúng nơi sử dụng.']].map(([title,path,description])=><Section key={title} variant='card' className='flex flex-col gap-[var(--vp-space-stack-sm)]'><h3 className='typo-title-s'>{title}</h3><p className='break-words typo-caption-m text-foreground-secondary'>{path}</p><p className='typo-body-s'>{description}</p></Section>)}
          </Section>
          <Section variant='page' title='04 · Phạm vi và quyết định còn mở' contentClassName='gap-[var(--vp-space-inline-lg)]'>
            <Section variant='card' className='flex flex-col gap-[var(--vp-space-stack-md)]'><h3 className='typo-title-s'>Đối tượng</h3><p className='typo-body-m text-foreground-secondary'>Đã rõ: hạng dành cho nhân viên tập đoàn. Chưa xác nhận cả voucher, bán vé và gamification chỉ dành cho nhân viên hay có đối tượng khác. Chưa khóa xác minh nhân viên thành cổng bắt buộc toàn app.</p></Section>
            <Section variant='card' className='flex flex-col gap-[var(--vp-space-stack-md)]'><h3 className='typo-title-s'>Không tự đặt chính sách</h3><p className='typo-body-m text-foreground-secondary'>Tên/ngưỡng hạng, kỳ xét, cơ chế thưởng, quota nhân viên và điều kiện hoàn là dữ liệu cần nguồn xác nhận. IA giữ chỗ hiển thị và xử lý; không coi điểm game hoặc thâm niên tự động là điều kiện hạng.</p></Section>
            <p className='typo-body-s text-foreground-secondary'>Tin tức và thương hiệu là nội dung hỗ trợ ưu đãi/sự kiện. Referral nằm trong gamification nếu chương trình cho phép. Không mở rộng sang mạng xã hội, merchant portal, tài chính hoặc thương mại ngoài 4 mảng.</p>
          </Section>
        </>}

        {current && <>
          <Section variant='page' title={`Cây IA · ${current.title}`} paddingBottom={false}>
            <div className='grid items-start gap-[var(--vp-space-section-gap)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]'>
              <div className='flex min-w-0 flex-col gap-[var(--vp-space-section-gap)]'>{current.groups.map((g,i)=><div key={g.title}><h2 className='mb-[var(--vp-space-stack-md)] flex items-center gap-[var(--vp-space-inline-md)] typo-title-s'><span className='typo-caption-m text-foreground-secondary'>0{i+1}</span>{g.title}</h2><div className='flex flex-col gap-[var(--vp-space-stack-sm)]'>{g.screens.map(s=><ScreenButton key={s.id} node={s} active={s.id===selected} onSelect={()=>setSelected(s.id)}/>)}</div></div>)}</div>
              <div className='min-w-0 lg:sticky lg:top-[var(--vp-space-stack-lg)]'>{detail}</div>
            </div>
          </Section>
          <Section variant='page' title='Hành trình và đường khôi phục' paddingBottom={false} contentClassName='gap-[var(--vp-space-item-gap)]'>{current.flows.map(flow=><Section key={flow.id} variant='card' className='flex flex-col gap-[var(--vp-space-stack-md)]'><div className='flex items-center gap-[var(--vp-space-inline-md)]'><Route size={20}/><h3 className='typo-title-s'>{flow.id} · {flow.title}</h3></div><div className='flex flex-wrap items-center gap-[var(--vp-space-inline-md)]'>{flow.steps.map((id,i)=><span key={`${id}:${i}`} className='flex items-center gap-[var(--vp-space-inline-md)]'><Button variant='secondary' className='min-h-[44px]' onClick={()=>selectNode(id)}>{id} · {allScreens.find(s=>s.id===id)?.title}</Button>{i<flow.steps.length-1&&<ChevronRight size={16}/>}</span>)}</div><p className='typo-body-s text-foreground-secondary'>Khôi phục: {flow.recovery}</p></Section>)}</Section>
          <Section variant='page' title='Điều kiện nghiệm thu IA' paddingBottom={false}><Section variant='card' className='flex flex-col gap-[var(--vp-space-stack-md)]'>{current.acceptance.map(a=><p key={a} className='flex items-start gap-[var(--vp-space-inline-md)] typo-body-m'><ShieldCheck size={20} className='mt-[var(--vp-space-detail-gap)] shrink-0'/>{a}</p>)}</Section></Section>
          <Section variant='page' title='Policy cần xác nhận'><ul className='flex flex-col gap-[var(--vp-space-stack-md)]'>{current.policies.map(p=><li key={p} className='typo-body-m text-foreground-secondary'>{p}</li>)}</ul></Section>
        </>}

        {tab === 'qr' && <>
          <Section variant='page' title='Quét QR và Mã của tôi' paddingBottom={false}><div className='grid items-start gap-[var(--vp-space-section-gap)] lg:grid-cols-2'><div className='flex flex-col gap-[var(--vp-space-stack-sm)]'>{sharedScreens.filter(s=>['S07','S08','S09'].includes(s.id)).map(s=><ScreenButton key={s.id} node={s} active={s.id===selected} onSelect={()=>setSelected(s.id)}/>)}</div><div>{detail}</div></div></Section>
          <Section variant='page' title='Quét mã ≠ tự xác nhận quyền lợi' paddingBottom={false} contentClassName='gap-[var(--vp-space-inline-lg)]'><p className='typo-body-m'>Người dùng quét mã được hỗ trợ để mở ưu đãi, sự kiện hoặc nhiệm vụ. Merchant xác nhận dùng voucher, organizer xác nhận check-in và hệ thống xác minh nhiệm vụ.</p><div className='flex flex-wrap gap-[var(--vp-space-inline-md)]'>{[['M07','Thẻ hội viên'],['V05','Voucher của tôi'],['E06','Vé của tôi']].map(([id,title])=><Button key={id} variant='secondary' onClick={()=>selectNode(id)}>{title}<ChevronRight size={16}/></Button>)}</div></Section>
          <Section variant='page' title='Các hành trình Quét QR' contentClassName='gap-[var(--vp-space-item-gap)]'>{qrFlows.map(f=><Section key={f.id} variant='card' className='flex flex-col gap-[var(--vp-space-stack-md)]'><h3 className='typo-title-s'>{f.id} · {f.title}</h3><div className='flex flex-wrap gap-[var(--vp-space-inline-md)]'>{f.steps.map((id,i)=><Button key={`${id}:${i}`} variant='secondary' className='min-h-[44px]' onClick={()=>selectNode(id)}>{id} · {allScreens.find(s=>s.id===id)?.title}</Button>)}</div><p className='typo-body-s text-foreground-secondary'>{f.recovery}</p></Section>)}</Section>
        </>}

        {tab === 'shared' && <>
          <Section variant='page' title='Các màn dùng chung' paddingBottom={false}>
            <div className='grid items-start gap-[var(--vp-space-section-gap)] lg:grid-cols-2'><div className='flex flex-col gap-[var(--vp-space-stack-sm)]'>{sharedScreens.map(s=><ScreenButton key={s.id} node={s} active={s.id===selected} onSelect={()=>setSelected(s.id)}/>)}</div><div>{detail}</div></div>
          </Section>
          <Section variant='page' title='Đối tượng dữ liệu và quyền quyết định' paddingBottom={false} contentClassName='gap-[var(--vp-space-inline-lg)]'>{dataObjects.map(o=><Section key={o.name} variant='card' className='flex flex-col gap-[var(--vp-space-stack-sm)]'><h3 className='typo-title-s'>{o.name}</h3><p className='typo-caption-m text-foreground-secondary'>{o.owner}</p><p className='typo-body-m'>{o.rule}</p></Section>)}</Section>
          <Section variant='page' title='Ai được chuyển trạng thái?' paddingBottom={false} contentClassName='gap-[var(--vp-space-inline-lg)]'>{actors.map(([actor,rule])=><Section key={actor} variant='card' className='flex flex-col gap-[var(--vp-space-stack-sm)]'><h3 className='typo-title-s'>{actor}</h3><p className='typo-body-m text-foreground-secondary'>{rule}</p></Section>)}</Section>
          <Section variant='page' title='Coverage trước khi dựng UI' contentClassName='gap-[var(--vp-space-inline-lg)]'><Section variant='card' className='flex flex-col gap-[var(--vp-space-stack-md)]'><p className='typo-body-m'>{allScreens.length} nhóm màn bắt buộc trong IA. {partial} nhóm có liên kết tới demo một phần, {allScreens.length-partial} nhóm chưa có màn tương ứng.</p><p className='typo-body-m text-foreground-secondary'>Đây là mapping, không phải phần trăm hoàn tất. Mỗi nhóm phải qua toàn bộ state áp dụng, policy, interaction và QA trước khi được ghi hoàn thành.</p><p className='typo-body-m text-foreground-secondary'>Mỗi journey cần đủ entry → eligibility → hành động → chờ xử lý → kết quả → lịch sử/tài sản → hỗ trợ. Retry an toàn, đối soát và actor có quyền phải được mô tả.</p></Section></Section>
        </>}
      </div>
    </main>
    <FixedBottom showHomeIndicator className='static shrink-0 py-0 [&>div:last-child]:mt-[var(--vp-space-stack-xs)]'><div className='mx-auto flex w-full max-w-[1168px] items-center justify-between gap-[var(--vp-space-inline-md)] pt-[var(--vp-space-stack-sm)]'><span className='typo-body-xs text-foreground-secondary'>{current ? `${moduleScreens.length} nhóm màn · ${current.flows.length} hành trình` : 'IA v1.1 · 4 mảng · Quét QR dùng chung'}</span><span className='typo-caption-m'>VSP DLS</span></div></FixedBottom>
  </div>
}
