"use client";
import type {ReactNode} from 'react';
import {Button} from './payment-button';
export function PaymentEducation({icon,chevron,onGuide}:{icon:ReactNode;chevron:ReactNode;onGuide:()=>void}){return <section className="vp-payment-hint" aria-label="Thanh toán bằng VPoint"><span>{icon}<span><strong>VPoint dùng để thanh toán</strong><small>Tại điểm chấp nhận VPoint</small></span></span><Button variant="secondary" onClick={onGuide}>Cách dùng{chevron}</Button></section>}
