"use client"
import type { UITemplate, Snapshot } from "../../_template-browser/types"
import { WalletHome, SearchEmpty, SearchResults, Settings, Account, KeepWallets, LogoutConfirmation, Welcome, PhoneEmail, Verification, SetupPasskey, SetPassword } from "./screens"

const search={id:"283a003b-e8c6-45ae-8eed-5694980ae803",name:"Searching Family"}
const settings={id:"5e17c747-f8d7-4552-941b-831cf90fd767",name:"Settings"}
const account={id:"f7278405-ff1d-4ae2-a9db-fa4bedf621f7",name:"Account"}
const onboarding={id:"5ac87c2e-c039-4387-b89f-ebb40edeb2d3",name:"Onboarding"}
const logout={id:"3384ba9b-2bdb-49fa-ae53-1333644d0c2a",name:"Logging out"}
export const templates: UITemplate[] = [
 {id:"wallet-home",name:"Wallet · token portfolio",category:"Portfolio",sourceId:"b07d3437-1f4b-4312-8fbb-92aac0ea2fb0",flows:[{...search,position:1}],component:WalletHome,description:"Token tabs, balance, single asset row, floating add action and bottom navigation."},
 {id:"search-empty",name:"Search · empty state + keyboard",category:"Search",sourceId:"5f43227e-5e38-4194-8cd8-b3a8cdde7753",flows:[{...search,position:2}],component:SearchEmpty,description:"Search field, suggested category chips, empty illustration and keyboard."},
 {id:"search-results",name:"Search · tokens + sites",category:"Search",sourceId:"013d85e1-ec9c-49c1-9bd4-a35afbc89ff7",flows:[{...search,position:3}],component:SearchResults,description:"Results grouped into tokens and websites; price column with daily change."},
 {id:"settings",name:"Your Family · settings",category:"Settings",sourceId:"8fa7cc4f-070f-44fc-a8e7-59f9e8bf6d32",flows:[{...settings,position:2},{...account,position:1}],component:Settings,description:"Leading icons, account shortcuts, grouped preferences and trailing values."},
 {id:"account",name:"Account · identity + security",category:"Settings",sourceId:"e97d68bc-729f-4fb2-91bd-df49835c4c23",flows:[{...account,position:2},{...logout,position:1}],component:Account,description:"Account avatar, explanatory settings rows, recovery badge and authenticator switch."},
 {id:"keep-wallets",name:"Logout · keep wallets",category:"Selection",sourceId:"94c54831-f671-4e94-98a6-874c377d62bf",flows:[{...logout,position:2}],component:KeepWallets,description:"Wallet group selection with a fixed Continue action."},
 {id:"logout-confirmation",name:"Logout · destructive confirmation",category:"Confirmation",sourceId:"5faa23ca-c784-4e57-8aef-87e89b4e8962",flows:[{...logout,position:4}],component:LogoutConfirmation,description:"Dismissible confirmation sheet with selected wallet and destructive CTA."},
 {id:"welcome",name:"Welcome · create or import wallet",category:"Onboarding",sourceId:"a750954b-2bca-4ef2-ab40-d7c16a0a68f0",flows:[{...logout,position:6},{...onboarding,position:1}],component:Welcome,description:"Illustrated welcome, product headline and wallet creation/import actions. Decorative artwork is approximated in CSS."},
 {id:"phone-email",name:"Onboarding · phone or email",category:"Onboarding",sourceId:"e28cc3a7-f339-477c-ae41-abe4db00ffab",flows:[{...onboarding,position:2}],component:PhoneEmail,description:"Progress header, contact input, manual creation link, action above the keyboard."},
 {id:"verification",name:"Onboarding · verification code",category:"Authentication",sourceId:"6b1492e9-3c66-4514-802f-a5ebd4de0a7c",flows:[{...onboarding,position:5}],component:Verification,description:"Six code slots, resend link and interactive numeric keypad."},
 {id:"passkey",name:"Onboarding · setup passkey",category:"Authentication",sourceId:"ca9c2476-db62-4598-919e-fbaaff8c665f",flows:[{...onboarding,position:7}],component:SetupPasskey,description:"Three security benefits with leading icons and a fixed passkey setup action."},
 {id:"password",name:"Onboarding · set password",category:"Authentication",sourceId:"86f07aa3-1ccd-4ec6-b969-4c3c27cc40f3",flows:[{...onboarding,position:8}],component:SetPassword,description:"Password field with visibility control, live strength indicator and keyboard."},
]
export const snapshot: Snapshot = {date:"2026-10-19",versionId:"ddba2205-37d4-499f-9902-39121348ef72",sourceUrl:"https://mobbin.com/apps/family-ios-91274a89-9f29-40f9-9b83-c7dae12d40b6",verified:false,note:"12 layout khác nhau từ snapshot 19/10/2026; đã loại toàn bộ nguồn 2025. Mobbin chưa cung cấp danh sách version để xác nhận đây là snapshot mới nhất toàn bộ app."}
