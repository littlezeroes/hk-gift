"use client";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { Header } from "@vinclub/components/ui/header";
import { Card } from "@vinclub/components/ui/card";
import { ItemListItem } from "@vinclub/components/ui/item-list";
export function ReleaseScreen({title,subtitle,onBack,children,footer,right}:{title:string;subtitle?:string;onBack:()=>void;children:ReactNode;footer?:ReactNode;right?:ReactNode}){return <section className="dc-screen bg-background text-foreground" aria-label={title}><Header variant="large-title" largeTitle={title} description={subtitle} leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={onBack}><ChevronLeft size={22}/></Button>} trailing={right}/><div className="dc-content">{children}</div><footer className="dc-bottom px-[22px]">{footer}<div className="dc-indicator"><i className="w-[139px] h-[5px] rounded-full bg-foreground"/></div></footer></section>}
export function ReleaseSection({title,children,action}:{title?:string;children:ReactNode;action?:ReactNode}){return <section className="dc-section px-[22px]">{title&&<div className="dc-section-heading pt-[24px] pb-[12px]"><h2>{title}</h2>{action}</div>}{children}</section>}
export function ReleaseCard({children,className=""}:{children:ReactNode;className?:string}){return <Card className={`dc-card rounded-28 border-0 shadow-none p-[12px] gap-0 ${className}`}>{children}</Card>}
export function ReleaseRow({title,sub,value,icon,onClick}:{title:string;sub?:string;value?:string;icon?:ReactNode;onClick?:()=>void}){return <ItemListItem label={title} sublabel={sub} metadata={value} prefix={icon} showChevron={!!onClick} onPress={onClick} className="dc-row"/>}
export function ReleaseLink({children,onClick}:{children:ReactNode;onClick:()=>void}){return <Button variant="secondary" size="32" className="dc-link" onClick={onClick}>{children}<ChevronRight size={15}/></Button>}
export const formatMoney=(n:number)=>`${n.toLocaleString("vi-VN")} ₫`;
export const formatPoints=(n:number)=>`${n.toLocaleString("vi-VN")} VPoint`;
