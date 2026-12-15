"use client";
import {Button} from "@vinclub/components/ui/button";
import "./perspective-card.css";
export function PerspectiveCard({open}:{open:()=>void}){return <Button variant="secondary" className="p3-stage" aria-label="Thẻ Vàng VinClub" onClick={open}><span className="p3-shadow"/><span className="p3-face rounded-14"><span className="p3-grain"/><img className="p3-chip" src="/vinclub-visual-10/source-card/chip.png" alt=""/><img className="p3-logo" src="/vinclub-visual-10/source-card/logo-white.png" alt="VinClub"/><span className="p3-holder"><strong>NGUYỄN VĂN MINH</strong><small>HẠNG VÀNG · 0386 2481 7710</small></span><span className="p3-light"/></span></Button>}
