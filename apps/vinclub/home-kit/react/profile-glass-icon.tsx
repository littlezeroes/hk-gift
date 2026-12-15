"use client";
import {useId,type SVGProps} from "react";

// Original profile silhouette, rendered as translucent glass rather than a solid fill.
export function ProfileGlassIcon(props:SVGProps<SVGSVGElement>){
 const id=useId().replace(/:/g,"");
 return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
  <defs>
   <linearGradient id={id+"-fill"} x1="5" y1="2" x2="19" y2="23" gradientUnits="userSpaceOnUse">
    <stop stopColor="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))" stopOpacity=".9"/>
    <stop offset=".22" stopColor="var(--member-icon-mid,var(--vsp-v15-profile-icon-e8f0f5))" stopOpacity=".36"/>
    <stop offset=".5" stopColor="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))" stopOpacity=".18"/>
    <stop offset=".76" stopColor="var(--member-icon-shadow,var(--vsp-v15-profile-icon-cfdee8))" stopOpacity=".36"/>
    <stop offset="1" stopColor="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))" stopOpacity=".70"/>
   </linearGradient>
   <linearGradient id={id+"-holo"} x1="2" y1="3" x2="22" y2="20" gradientUnits="userSpaceOnUse">
    <stop stopColor="var(--member-icon-holo-a,var(--vsp-v15-profile-icon-ffffff))" stopOpacity="0"/>
    <stop offset=".3" stopColor="var(--member-icon-holo-a,var(--vsp-v15-profile-icon-ffffff))"/>
    <stop offset=".58" stopColor="var(--member-icon-holo-b,var(--vsp-v15-profile-icon-ffffff))"/>
    <stop offset=".8" stopColor="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))"/>
    <stop offset="1" stopColor="var(--member-icon-holo-a,var(--vsp-v15-profile-icon-ffffff))" stopOpacity="0"/>
   </linearGradient>
   <linearGradient id={id+"-edge"} x1="6" y1="2" x2="19" y2="23" gradientUnits="userSpaceOnUse">
    <stop stopColor="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))"/>
    <stop offset=".3" stopColor="var(--member-icon-light,var(--vsp-v15-profile-icon-f0f7ff))" stopOpacity=".75"/>
    <stop offset=".52" stopColor="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))" stopOpacity=".18"/>
    <stop offset=".83" stopColor="var(--member-icon-mid,var(--vsp-v15-profile-icon-e3eff8))" stopOpacity=".65"/>
    <stop offset="1" stopColor="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))"/>
   </linearGradient>
   <clipPath id={id+"-clip"}><path d="M17.8063 14.8372C17.9226 14.9064 18.0663 14.9875 18.229 15.0793C18.9418 15.4814 20.0193 16.0893 20.7575 16.8118C21.2191 17.2637 21.6578 17.8592 21.7375 18.5888C21.8223 19.3646 21.4839 20.0927 20.8048 20.7396C19.6334 21.8556 18.2276 22.75 16.4093 22.75H7.59104C5.77274 22.75 4.36695 21.8556 3.1955 20.7396C2.51649 20.0927 2.17802 19.3646 2.26283 18.5888C2.34257 17.8592 2.78123 17.2637 3.2429 16.8118C3.98106 16.0893 5.05857 15.4814 5.77139 15.0793C5.93404 14.9875 6.07773 14.9064 6.19404 14.8372C9.74809 12.7209 14.2523 12.7209 17.8063 14.8372Z"/><path d="M6.75018 6.5C6.75018 3.6005 9.10068 1.25 12.0002 1.25C14.8997 1.25 17.2502 3.6005 17.2502 6.5C17.2502 9.39949 14.8997 11.75 12.0002 11.75C9.10068 11.75 6.75018 9.39949 6.75018 6.5Z"/></clipPath>
  </defs>
  <g fill={"url(#"+id+"-fill)"} stroke={"url(#"+id+"-edge)"} strokeWidth=".9" strokeLinejoin="round">
   <path d="M17.8063 14.8372C17.9226 14.9064 18.0663 14.9875 18.229 15.0793C18.9418 15.4814 20.0193 16.0893 20.7575 16.8118C21.2191 17.2637 21.6578 17.8592 21.7375 18.5888C21.8223 19.3646 21.4839 20.0927 20.8048 20.7396C19.6334 21.8556 18.2276 22.75 16.4093 22.75H7.59104C5.77274 22.75 4.36695 21.8556 3.1955 20.7396C2.51649 20.0927 2.17802 19.3646 2.26283 18.5888C2.34257 17.8592 2.78123 17.2637 3.2429 16.8118C3.98106 16.0893 5.05857 15.4814 5.77139 15.0793C5.93404 14.9875 6.07773 14.9064 6.19404 14.8372C9.74809 12.7209 14.2523 12.7209 17.8063 14.8372Z"/>
   <path d="M6.75018 6.5C6.75018 3.6005 9.10068 1.25 12.0002 1.25C14.8997 1.25 17.2502 3.6005 17.2502 6.5C17.2502 9.39949 14.8997 11.75 12.0002 11.75C9.10068 11.75 6.75018 9.39949 6.75018 6.5Z"/>
  </g>
  <rect x="1" y="1" width="22" height="22" clipPath={"url(#"+id+"-clip)"} fill={"url(#"+id+"-holo)"} style={{opacity:"var(--member-icon-holo-opacity,0)"}}/>
  <g clipPath={"url(#"+id+"-clip)"} fill="none" strokeLinecap="round">
   <path d="M8.2 5.6C8.6 3.9 10.1 2.8 11.8 2.8" stroke="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))" strokeOpacity=".9" strokeWidth=".6"/>
   <path d="M4.7 18.1C7.4 15.7 10.5 14.9 13.6 15.4" stroke="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))" strokeOpacity=".75" strokeWidth=".55"/>
   <path d="M7 21.5H16.5" stroke="var(--member-icon-light,var(--vsp-v15-profile-icon-ffffff))" strokeOpacity=".5" strokeWidth=".5"/>
  </g>
 </svg>;
}
