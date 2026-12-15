"use client";
import { useEffect, useState } from "react";
export const SPRING_EVENT={title:"Đảo Ngọc đón Xuân",image:"/vinclub-december/dao-ngoc-don-xuan-v1.png",copy:"Hẹn nhau một đêm nhạc giữa biển trời Phú Quốc."};
export function useSpringTheme(){const [spring,setSpring]=useState(false);useEffect(()=>{setSpring(["tet","tet-village"].includes(new URLSearchParams(window.location.search).get("bg")||""))},[]);return spring;}
