"use client"

import * as React from 'react'
import {SectionedCard,SectionedCardHeader,SectionedCardTitle,SectionedCardDescription,SectionedCardAction} from '@vsp/design-system/components/composite/card/card'
import {Checkbox} from '@vsp/design-system/components/base/checkbox/checkbox'

/* Teams UXUI 08/12 (Trâm, PRD "VinPay - VinClub PRD Chia sẻ dữ liệu eKYC"): ô hỏi chia sẻ định danh eKYC VinPay để nâng cấp định danh VinClub.
 * Dùng chung ở màn eKYC thành công (A-verified, không bắt buộc) và sheet trước khi Nạp / Chuyển VPoint. Câu chữ nguyên văn PRD. */
export const EKYC_SHARE_TITLE='Sử dụng thông tin định danh từ VinPay để nâng cấp định danh VinClub'
export const EKYC_SHARE_BODY='Chia sẻ thông tin eKYC đã được xác thực trên VinPay để hoàn tất định danh VinClub nhanh chóng, tiết kiệm thời gian và không cần thực hiện lại các bước xác thực thông tin cá nhân.'

export function EkycShareConsent({checked,onChange}:{checked:boolean;onChange:(checked:boolean)=>void}){
 const id=React.useId()
 return <SectionedCard data-ekyc-share-consent>
  <SectionedCardHeader>
   <SectionedCardTitle className="vp-type-title-s"><label htmlFor={id}>{EKYC_SHARE_TITLE}</label></SectionedCardTitle>
   <SectionedCardDescription>{EKYC_SHARE_BODY}</SectionedCardDescription>
   <SectionedCardAction><Checkbox id={id} checked={checked} onChange={onChange} aria-label="Đồng ý chia sẻ thông tin eKYC VinPay cho VinClub"/></SectionedCardAction>
  </SectionedCardHeader>
 </SectionedCard>
}
