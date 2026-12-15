"use client";
import {useEffect} from "react";
import "./visual-10/themes.css";
import "./directions-20/light-glass.css";
import "./visual-10/revolut-20/themes.css";
export function useHomeVisual(){useEffect(()=>{const params=new URLSearchParams(location.search);const look=params.get('look');if(look&&/^R(0[1-9]|1[0-9]|20)$/.test(look))document.documentElement.dataset.v20=look;const value=(params.get('visual')||'V11');if(value&&/^V(0[1-9]|1[0-3])$/.test(value))document.documentElement.dataset.v10=value;return()=>{delete document.documentElement.dataset.v10;delete document.documentElement.dataset.v20;};},[]);}

import "./directions-20/scroll-fix.css";

import "./directions-20/interaction-fix.css";
