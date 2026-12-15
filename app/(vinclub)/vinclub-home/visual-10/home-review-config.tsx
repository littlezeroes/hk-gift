"use client";
import {useEffect,useState} from 'react';
export type HomeReviewConfig={bar:'labels'|'icons';bills:'auto'|'new'|'saved'|'due'|'overdue'|'paid';earn:'auto'|'0'|'empty'|'1'};
export const HOME_REVIEW_DEFAULTS:HomeReviewConfig={bar:'labels',bills:'auto',earn:'auto'};
export const HOME_REVIEW_KEY='vinclub:v15:home-review:v1';
export function normalizeHomeReview(value:Partial<HomeReviewConfig>):HomeReviewConfig{return {bar:value.bar==='icons'?'icons':'labels',bills:['new','saved','due','overdue','paid'].includes(value.bills??'')?value.bills!:'auto',earn:['0','empty','1'].includes(value.earn??'')?value.earn!:'auto'}}
export function readHomeReview(){let value:Partial<HomeReviewConfig>={};try{value=JSON.parse(localStorage.getItem(HOME_REVIEW_KEY)||'{}')}catch{}const q=new URLSearchParams(location.search);if(q.has('bar'))value.bar=q.get('bar') as HomeReviewConfig['bar'];if(q.has('bills'))value.bills=q.get('bills') as HomeReviewConfig['bills'];if(q.has('earn'))value.earn=q.get('earn') as HomeReviewConfig['earn'];return normalizeHomeReview(value)}
export function useHomeReviewConfig(){const [value,setValue]=useState(HOME_REVIEW_DEFAULTS);useEffect(()=>{setValue(readHomeReview());const receive=(event:MessageEvent)=>{if(event.origin!==location.origin||event.source!==window.parent||event.data?.type!=='vinclub:home-config')return;setValue(normalizeHomeReview(event.data.config??{}))};window.addEventListener('message',receive);return()=>window.removeEventListener('message',receive)},[]);return value}
