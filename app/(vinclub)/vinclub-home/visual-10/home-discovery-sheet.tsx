"use client";
import {HomeDiscoverySheet as Sheet} from "@vsp-dls/discovery-sheet";
import {HomeSearch} from "./home-search";
import type {ComponentProps} from "react";
export {SHEET_MIN} from "@vsp-dls/discovery-sheet";
export function HomeDiscoverySheet({onOpen,...props}:Omit<ComponentProps<typeof Sheet>,"search">&{onOpen:(target:string)=>void}){return <Sheet {...props} search={<HomeSearch onOpen={onOpen}/>}/>;}
